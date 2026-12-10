import express, { type Request, type Response, type NextFunction } from 'express';
import { db, type Row } from './db.ts';
import { hashPassword, verifyPassword, newToken, parseCookies } from './auth.ts';
import { INDUSTRIES, STATUSES, PARTNER_TYPES, CONTACT_TYPES, LIMITS } from '../shared/constants.ts';

const COOKIE = 'needs_session';
const SESSION_DAYS = 30;

type AuthedRequest = Request & { userId?: number };

export const api = express.Router();
api.use(express.json({ limit: '32kb' }));

// ---------- helpers ----------

class HttpError extends Error {
  constructor(public status: number, message: string) {
    super(message);
  }
}

function str(v: unknown, field: string, max: number, required = false): string {
  const s = typeof v === 'string' ? v.trim() : '';
  if (required && !s) throw new HttpError(400, `${field}을(를) 입력해주세요`);
  if (s.length > max) throw new HttpError(400, `${field}은(는) ${max}자 이내로 적어주세요`);
  return s;
}

function oneOf<T extends readonly string[]>(v: unknown, list: T, field: string): T[number] {
  if (typeof v !== 'string' || !list.includes(v)) throw new HttpError(400, `${field} 값이 올바르지 않아요`);
  return v as T[number];
}

function intParam(v: unknown): number {
  const n = Number(v);
  if (!Number.isInteger(n) || n <= 0 || n > 2 ** 31 - 1) throw new HttpError(404, '찾을 수 없어요');
  return n;
}

function setSessionCookie(res: Response, token: string, maxAgeSec: number) {
  const secure = process.env.NODE_ENV === 'production' ? '; Secure' : '';
  res.setHeader('Set-Cookie', `${COOKIE}=${token}; Path=/; HttpOnly; SameSite=Lax; Max-Age=${maxAgeSec}${secure}`);
}

async function startSession(res: Response, userId: number) {
  const token = newToken();
  await db.query("DELETE FROM sessions WHERE user_id = $1 AND expires_at < now()", [userId]);
  await db.query(`INSERT INTO sessions (token, user_id, expires_at) VALUES ($1, $2, now() + interval '${SESSION_DAYS} days')`, [token, userId]);
  setSessionCookie(res, token, SESSION_DAYS * 86400);
}

const wrap =
  (fn: (req: AuthedRequest, res: Response) => Promise<unknown>) =>
  (req: AuthedRequest, res: Response, next: NextFunction) => {
    fn(req, res)
      .then((out) => {
        if (out !== undefined) res.json(out);
      })
      .catch(next);
  };

// Attach userId when a valid session cookie is present.
api.use((req: AuthedRequest, _res, next) => {
  const token = parseCookies(req.headers.cookie)[COOKIE];
  if (!token || token.length !== 64) return next();
  db.one('SELECT user_id FROM sessions WHERE token = $1 AND expires_at > now()', [token])
    .then((s) => {
      if (s) req.userId = s.user_id;
      next();
    })
    .catch(next);
});

function requireUser(req: AuthedRequest): number {
  if (!req.userId) throw new HttpError(401, '로그인이 필요해요');
  return req.userId;
}

async function requireProfile(userId: number) {
  const p = await db.one('SELECT user_id FROM profiles WHERE user_id = $1', [userId]);
  if (!p) throw new HttpError(400, '먼저 프로필을 만들어주세요');
}

function publicProfile(r: Row) {
  return {
    userId: r.user_id, name: r.name, intro: r.intro, status: r.status, look: r.look,
    skills: r.skills, education: r.education, career: r.career, bio: r.bio,
    isDemo: !!r.is_demo, createdAt: r.created_at,
  };
}

function ownProfile(r: Row) {
  return { ...publicProfile(r), contactType: r.contact_type, contactValue: r.contact_value };
}

function idea(r: Row) {
  return {
    id: r.id, userId: r.user_id, title: r.title, description: r.description, industry: r.industry,
    authorName: r.author_name ?? '알 수 없음', createdAt: r.created_at,
  };
}

// Very small in-memory limiter for login/signup attempts.
const attempts = new Map<string, { n: number; until: number }>();
function limit(key: string) {
  const now = Date.now();
  const a = attempts.get(key);
  if (a && a.until > now && a.n >= 10) throw new HttpError(429, '시도가 너무 많아요. 잠시 후 다시 해주세요');
  if (!a || a.until <= now) attempts.set(key, { n: 1, until: now + 10 * 60e3 });
  else a.n++;
  if (attempts.size > 10_000) for (const [k, v] of attempts) if (v.until <= now) attempts.delete(k);
}

// ---------- auth ----------

api.post('/auth/signup', wrap(async (req, res) => {
  limit(`signup:${req.ip}`);
  const email = str(req.body?.email, '이메일', 120, true).toLowerCase();
  const password = typeof req.body?.password === 'string' ? req.body.password : '';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) throw new HttpError(400, '이메일 형식이 올바르지 않아요');
  if (password.length < 8) throw new HttpError(400, '비밀번호는 8자 이상이어야 해요');
  if (password.length > 200) throw new HttpError(400, '비밀번호가 너무 길어요');
  const u = await db.one<{ id: number }>(
    'INSERT INTO users (email, password_hash) VALUES ($1, $2) ON CONFLICT (email) DO NOTHING RETURNING id',
    [email, hashPassword(password)],
  );
  if (!u) throw new HttpError(409, '이미 가입된 이메일이에요');
  await startSession(res, u.id);
  return { ok: true };
}));

api.post('/auth/login', wrap(async (req, res) => {
  const email = str(req.body?.email, '이메일', 120, true).toLowerCase();
  limit(`login:${req.ip}:${email}`);
  const password = typeof req.body?.password === 'string' ? req.body.password : '';
  const u = await db.one('SELECT id, password_hash FROM users WHERE email = $1', [email]);
  if (!u || !verifyPassword(password, u.password_hash)) throw new HttpError(401, '이메일 또는 비밀번호가 맞지 않아요');
  attempts.delete(`login:${req.ip}:${email}`);
  await startSession(res, u.id);
  return { ok: true };
}));

api.post('/auth/logout', wrap(async (req, res) => {
  const token = parseCookies(req.headers.cookie)[COOKIE];
  if (token) await db.query('DELETE FROM sessions WHERE token = $1', [token]);
  setSessionCookie(res, '', 0);
  return { ok: true };
}));

api.get('/auth/me', wrap(async (req) => {
  if (!req.userId) return { user: null };
  const u = await db.one('SELECT id, email FROM users WHERE id = $1', [req.userId]);
  if (!u) return { user: null };
  const p = await db.one('SELECT p.*, u.is_demo FROM profiles p JOIN users u ON u.id = p.user_id WHERE p.user_id = $1', [req.userId]);
  return { user: { id: u.id, email: u.email }, profile: p ? ownProfile(p) : null };
}));

// ---------- profiles ----------

api.get('/profiles', wrap(async (req) => {
  const q = typeof req.query.q === 'string' ? req.query.q.trim().slice(0, 50) : '';
  const look = typeof req.query.look === 'string' ? req.query.look : '';
  const rows = await db.query(`
    SELECT p.*, u.is_demo FROM profiles p JOIN users u ON u.id = p.user_id
    WHERE ($1 = '' OR p.look = $1)
      AND ($2 = '' OR strpos(lower(p.name || ' ' || p.intro || ' ' || p.skills || ' ' || p.bio), lower($2)) > 0)
    ORDER BY p.created_at DESC, p.user_id DESC LIMIT 100`, [look, q]);
  return rows.map(publicProfile);
}));

api.put('/profile', wrap(async (req) => {
  const uid = requireUser(req);
  const b = req.body ?? {};
  const v = [
    str(b.name, '이름', LIMITS.name, true),
    str(b.intro, '한 줄 소개', LIMITS.intro, true),
    oneOf(b.status, STATUSES, '내 상태'),
    oneOf(b.look, PARTNER_TYPES, '찾는 파트너'),
    str(b.skills, '역량', LIMITS.skills),
    str(b.education, '학력', LIMITS.education),
    str(b.career, '경력', LIMITS.career),
    str(b.bio, '자세한 소개', LIMITS.bio),
    oneOf(b.contactType, CONTACT_TYPES, '연락 수단'),
    str(b.contactValue, '연락처', LIMITS.contact, true),
  ];
  await db.query(`
    INSERT INTO profiles (user_id, name, intro, status, look, skills, education, career, bio, contact_type, contact_value)
    VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11)
    ON CONFLICT (user_id) DO UPDATE SET name = excluded.name, intro = excluded.intro, status = excluded.status, look = excluded.look,
      skills = excluded.skills, education = excluded.education, career = excluded.career, bio = excluded.bio,
      contact_type = excluded.contact_type, contact_value = excluded.contact_value, updated_at = now()`, [uid, ...v]);
  return { ok: true };
}));

// ---------- ideas ----------

const IDEA_SELECT = 'SELECT i.*, p.name AS author_name FROM ideas i LEFT JOIN profiles p ON p.user_id = i.user_id';

api.get('/ideas', wrap(async (req) => {
  const q = typeof req.query.q === 'string' ? req.query.q.trim().slice(0, 50) : '';
  const industry = typeof req.query.industry === 'string' ? req.query.industry : '';
  const mine = req.query.mine === '1' ? requireUser(req) : 0;
  const rows = await db.query(`${IDEA_SELECT}
    WHERE ($1 = '' OR i.industry = $1)
      AND ($2::int = 0 OR i.user_id = $2::int)
      AND ($3 = '' OR strpos(lower(i.title || ' ' || i.description || ' ' || coalesce(p.name, '')), lower($3)) > 0)
    ORDER BY i.created_at DESC, i.id DESC LIMIT 100`, [industry, mine, q]);
  return rows.map(idea);
}));

function ideaInput(b: any) {
  return [
    str(b?.title, '제목', LIMITS.title, true),
    str(b?.description, '설명', LIMITS.description, true),
    oneOf(b?.industry, INDUSTRIES, '분야'),
  ];
}

async function ownIdea(id: number, uid: number) {
  const r = await db.one('SELECT user_id FROM ideas WHERE id = $1', [id]);
  if (!r) throw new HttpError(404, '아이디어를 찾을 수 없어요');
  if (r.user_id !== uid) throw new HttpError(403, '내가 올린 아이디어만 바꿀 수 있어요');
}

api.post('/ideas', wrap(async (req) => {
  const uid = requireUser(req);
  await requireProfile(uid);
  const r = await db.one<{ id: number }>('INSERT INTO ideas (user_id, title, description, industry) VALUES ($1, $2, $3, $4) RETURNING id', [uid, ...ideaInput(req.body)]);
  return idea((await db.one(`${IDEA_SELECT} WHERE i.id = $1`, [r!.id]))!);
}));

api.put('/ideas/:id', wrap(async (req) => {
  const uid = requireUser(req);
  const id = intParam(req.params.id);
  await ownIdea(id, uid);
  await db.query('UPDATE ideas SET title = $1, description = $2, industry = $3, updated_at = now() WHERE id = $4', [...ideaInput(req.body), id]);
  return { ok: true };
}));

api.delete('/ideas/:id', wrap(async (req) => {
  const uid = requireUser(req);
  const id = intParam(req.params.id);
  await ownIdea(id, uid);
  await db.query('DELETE FROM ideas WHERE id = $1', [id]);
  return { ok: true };
}));

// ---------- connection requests ----------

function requestView(r: Row, side: 'sent' | 'received') {
  const accepted = r.status === 'accepted';
  return {
    id: r.id, status: r.status, message: r.message, ideaId: r.idea_id, ideaTitle: r.idea_title,
    createdAt: r.created_at, updatedAt: r.updated_at,
    unseen: side === 'sent' ? !r.sender_seen : r.status === 'pending',
    other: { userId: r.other_id, name: r.other_name ?? '알 수 없음', intro: r.other_intro ?? '' },
    // The core rule: contact details only travel once the request is accepted.
    contact: accepted && r.other_ct ? { type: r.other_ct, value: r.other_cv } : null,
  };
}

const REQUEST_SELECT = (otherCol: string, whereCol: string) => `
  SELECT r.*, i.title AS idea_title, p.user_id AS other_id, p.name AS other_name, p.intro AS other_intro,
    p.contact_type AS other_ct, p.contact_value AS other_cv
  FROM requests r
  LEFT JOIN ideas i ON i.id = r.idea_id
  LEFT JOIN profiles p ON p.user_id = r.${otherCol}
  WHERE r.${whereCol} = $1 ORDER BY r.updated_at DESC, r.id DESC`;

api.get('/requests', wrap(async (req) => {
  const uid = requireUser(req);
  const [sent, received] = await Promise.all([
    db.query(REQUEST_SELECT('to_user', 'from_user'), [uid]),
    db.query(REQUEST_SELECT('from_user', 'to_user'), [uid]),
  ]);
  return { sent: sent.map((r) => requestView(r, 'sent')), received: received.map((r) => requestView(r, 'received')) };
}));

api.post('/requests', wrap(async (req) => {
  const uid = requireUser(req);
  await requireProfile(uid);
  const to = Number(req.body?.toUserId);
  const ideaId = req.body?.ideaId != null ? Number(req.body.ideaId) : null;
  const message = str(req.body?.message, '메시지', LIMITS.message);
  if (!Number.isInteger(to) || to <= 0 || to === uid) throw new HttpError(400, '요청을 보낼 수 없는 상대예요');
  if (!(await db.one('SELECT 1 FROM profiles WHERE user_id = $1', [to]))) throw new HttpError(404, '상대를 찾을 수 없어요');
  if (ideaId != null) {
    if (!Number.isInteger(ideaId)) throw new HttpError(400, '아이디어 정보가 올바르지 않아요');
    const i = await db.one('SELECT user_id FROM ideas WHERE id = $1', [ideaId]);
    if (!i || i.user_id !== to) throw new HttpError(400, '아이디어 정보가 올바르지 않아요');
  }
  // If they already asked me, accepting is the right move, not a second request.
  if (await db.one("SELECT 1 FROM requests WHERE from_user = $1 AND to_user = $2 AND status = 'pending'", [to, uid])) {
    throw new HttpError(409, '이분이 이미 나에게 요청을 보냈어요. 내 정보에서 수락해주세요');
  }
  const r = await db.one(
    'INSERT INTO requests (from_user, to_user, idea_id, message) VALUES ($1, $2, $3, $4) ON CONFLICT (from_user, to_user) DO NOTHING RETURNING id',
    [uid, to, ideaId, message],
  );
  if (!r) throw new HttpError(409, '이미 이 분에게 요청을 보냈어요');
  return { ok: true };
}));

function answer(status: 'accepted' | 'declined') {
  return wrap(async (req) => {
    const uid = requireUser(req);
    const id = intParam(req.params.id);
    // Only the receiver can answer, and only once: the WHERE clause enforces both atomically.
    const r = await db.one(
      `UPDATE requests SET status = $1, sender_seen = FALSE, updated_at = now()
       WHERE id = $2 AND to_user = $3 AND status = 'pending' RETURNING id`, [status, id, uid]);
    if (!r) {
      const exists = await db.one('SELECT 1 FROM requests WHERE id = $1 AND to_user = $2', [id, uid]);
      throw exists ? new HttpError(409, '이미 답한 요청이에요') : new HttpError(404, '요청을 찾을 수 없어요');
    }
    return { ok: true };
  });
}
api.post('/requests/:id/accept', answer('accepted'));
api.post('/requests/:id/decline', answer('declined'));

api.delete('/requests/:id', wrap(async (req) => {
  const uid = requireUser(req);
  const id = intParam(req.params.id);
  const r = await db.one("DELETE FROM requests WHERE id = $1 AND from_user = $2 AND status = 'pending' RETURNING id", [id, uid]);
  if (!r) {
    const exists = await db.one('SELECT 1 FROM requests WHERE id = $1 AND from_user = $2', [id, uid]);
    throw exists ? new HttpError(409, '상대가 이미 답한 요청은 취소할 수 없어요') : new HttpError(404, '요청을 찾을 수 없어요');
  }
  return { ok: true };
}));

api.post('/requests/seen', wrap(async (req) => {
  const uid = requireUser(req);
  await db.query('UPDATE requests SET sender_seen = TRUE WHERE from_user = $1 AND NOT sender_seen', [uid]);
  return { ok: true };
}));

// ---------- errors ----------

api.use((_req, res) => res.status(404).json({ error: '없는 주소예요' }));

api.use((err: any, _req: Request, res: Response, _next: NextFunction) => {
  if (err instanceof HttpError) return res.status(err.status).json({ error: err.message });
  if (err?.type === 'entity.parse.failed') return res.status(400).json({ error: '요청 형식이 올바르지 않아요' });
  console.error(err);
  res.status(500).json({ error: '서버에 문제가 생겼어요. 잠시 후 다시 해주세요' });
});
