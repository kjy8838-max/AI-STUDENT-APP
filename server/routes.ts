import express, { type Request, type Response, type NextFunction } from 'express';
import { db } from './db.ts';
import { hashPassword, verifyPassword, newToken, parseCookies } from './auth.ts';
import { INDUSTRIES, STATUSES, PARTNER_TYPES, CONTACT_TYPES, LIMITS } from '../shared/constants.ts';

const COOKIE = 'needs_session';
const SESSION_DAYS = 30;

type Row = Record<string, any>;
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

function setSessionCookie(res: Response, token: string, maxAgeSec: number) {
  const secure = process.env.NODE_ENV === 'production' ? '; Secure' : '';
  res.setHeader('Set-Cookie', `${COOKIE}=${token}; Path=/; HttpOnly; SameSite=Lax; Max-Age=${maxAgeSec}${secure}`);
}

function startSession(res: Response, userId: number) {
  const token = newToken();
  const expires = new Date(Date.now() + SESSION_DAYS * 864e5).toISOString();
  db.prepare('INSERT INTO sessions (token, user_id, expires_at) VALUES (?, ?, ?)').run(token, userId, expires);
  setSessionCookie(res, token, SESSION_DAYS * 86400);
}

// Attach userId when a valid session cookie is present.
api.use((req: AuthedRequest, _res, next) => {
  const token = parseCookies(req.headers.cookie)[COOKIE];
  if (token) {
    const s = db.prepare('SELECT user_id, expires_at FROM sessions WHERE token = ?').get(token) as Row | undefined;
    if (s && s.expires_at > new Date().toISOString()) req.userId = s.user_id;
  }
  next();
});

function requireUser(req: AuthedRequest): number {
  if (!req.userId) throw new HttpError(401, '로그인이 필요해요');
  return req.userId;
}

function requireProfile(userId: number) {
  const p = db.prepare('SELECT user_id FROM profiles WHERE user_id = ?').get(userId);
  if (!p) throw new HttpError(400, '먼저 프로필을 만들어주세요');
}

const wrap =
  (fn: (req: AuthedRequest, res: Response) => unknown) =>
  (req: AuthedRequest, res: Response, next: NextFunction) => {
    try {
      const out = fn(req, res);
      if (out !== undefined) res.json(out);
    } catch (e) {
      next(e);
    }
  };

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
}

// ---------- auth ----------

api.post('/auth/signup', wrap((req, res) => {
  limit(`signup:${req.ip}`);
  const email = str(req.body?.email, '이메일', 120, true).toLowerCase();
  const password = typeof req.body?.password === 'string' ? req.body.password : '';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) throw new HttpError(400, '이메일 형식이 올바르지 않아요');
  if (password.length < 8) throw new HttpError(400, '비밀번호는 8자 이상이어야 해요');
  if (password.length > 200) throw new HttpError(400, '비밀번호가 너무 길어요');
  if (db.prepare('SELECT 1 FROM users WHERE email = ?').get(email)) throw new HttpError(409, '이미 가입된 이메일이에요');
  const id = Number(db.prepare('INSERT INTO users (email, password_hash) VALUES (?, ?)').run(email, hashPassword(password)).lastInsertRowid);
  startSession(res, id);
  return { ok: true };
}));

api.post('/auth/login', wrap((req, res) => {
  const email = str(req.body?.email, '이메일', 120, true).toLowerCase();
  limit(`login:${req.ip}:${email}`);
  const password = typeof req.body?.password === 'string' ? req.body.password : '';
  const u = db.prepare('SELECT id, password_hash FROM users WHERE email = ?').get(email) as Row | undefined;
  if (!u || !verifyPassword(password, u.password_hash)) throw new HttpError(401, '이메일 또는 비밀번호가 맞지 않아요');
  attempts.delete(`login:${req.ip}:${email}`);
  startSession(res, u.id);
  return { ok: true };
}));

api.post('/auth/logout', wrap((req, res) => {
  const token = parseCookies(req.headers.cookie)[COOKIE];
  if (token) db.prepare('DELETE FROM sessions WHERE token = ?').run(token);
  setSessionCookie(res, '', 0);
  return { ok: true };
}));

api.get('/auth/me', wrap((req) => {
  if (!req.userId) return { user: null };
  const u = db.prepare('SELECT id, email FROM users WHERE id = ?').get(req.userId) as Row | undefined;
  if (!u) return { user: null };
  const p = db.prepare('SELECT p.*, u.is_demo FROM profiles p JOIN users u ON u.id = p.user_id WHERE p.user_id = ?').get(req.userId) as Row | undefined;
  return { user: { id: u.id, email: u.email }, profile: p ? ownProfile(p) : null };
}));

// ---------- profiles ----------

api.get('/profiles', wrap((req) => {
  const q = typeof req.query.q === 'string' ? req.query.q.trim() : '';
  const look = typeof req.query.look === 'string' ? req.query.look : '';
  const rows = db.prepare(`
    SELECT p.*, u.is_demo FROM profiles p JOIN users u ON u.id = p.user_id
    WHERE (? = '' OR p.look = ?)
      AND (? = '' OR instr(lower(p.name || ' ' || p.intro || ' ' || p.skills || ' ' || p.bio), lower(?)) > 0)
    ORDER BY p.created_at DESC, p.user_id DESC LIMIT 100`).all(look, look, q, q) as Row[];
  return rows.map(publicProfile);
}));

api.put('/profile', wrap((req) => {
  const uid = requireUser(req);
  const b = req.body ?? {};
  const v = {
    name: str(b.name, '이름', LIMITS.name, true),
    intro: str(b.intro, '한 줄 소개', LIMITS.intro, true),
    status: oneOf(b.status, STATUSES, '내 상태'),
    look: oneOf(b.look, PARTNER_TYPES, '찾는 파트너'),
    skills: str(b.skills, '역량', LIMITS.skills),
    education: str(b.education, '학력', LIMITS.education),
    career: str(b.career, '경력', LIMITS.career),
    bio: str(b.bio, '자세한 소개', LIMITS.bio),
    contactType: oneOf(b.contactType, CONTACT_TYPES, '연락 수단'),
    contactValue: str(b.contactValue, '연락처', LIMITS.contact, true),
  };
  db.prepare(`
    INSERT INTO profiles (user_id, name, intro, status, look, skills, education, career, bio, contact_type, contact_value)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    ON CONFLICT(user_id) DO UPDATE SET name=excluded.name, intro=excluded.intro, status=excluded.status, look=excluded.look,
      skills=excluded.skills, education=excluded.education, career=excluded.career, bio=excluded.bio,
      contact_type=excluded.contact_type, contact_value=excluded.contact_value, updated_at=datetime('now')`)
    .run(uid, v.name, v.intro, v.status, v.look, v.skills, v.education, v.career, v.bio, v.contactType, v.contactValue);
  return { ok: true };
}));

// ---------- ideas ----------

const IDEA_SELECT = `SELECT i.*, p.name AS author_name FROM ideas i LEFT JOIN profiles p ON p.user_id = i.user_id`;

api.get('/ideas', wrap((req) => {
  const q = typeof req.query.q === 'string' ? req.query.q.trim() : '';
  const industry = typeof req.query.industry === 'string' ? req.query.industry : '';
  const mine = req.query.mine === '1' ? requireUser(req) : 0;
  const rows = db.prepare(`${IDEA_SELECT}
    WHERE (? = '' OR i.industry = ?)
      AND (? = 0 OR i.user_id = ?)
      AND (? = '' OR instr(lower(i.title || ' ' || i.description || ' ' || coalesce(p.name, '')), lower(?)) > 0)
    ORDER BY i.created_at DESC, i.id DESC LIMIT 100`).all(industry, industry, mine, mine, q, q) as Row[];
  return rows.map(idea);
}));

function ideaInput(b: any) {
  return {
    title: str(b?.title, '제목', LIMITS.title, true),
    description: str(b?.description, '설명', LIMITS.description, true),
    industry: oneOf(b?.industry, INDUSTRIES, '분야'),
  };
}

function ownIdea(id: number, uid: number) {
  const r = db.prepare('SELECT user_id FROM ideas WHERE id = ?').get(id) as Row | undefined;
  if (!r) throw new HttpError(404, '아이디어를 찾을 수 없어요');
  if (r.user_id !== uid) throw new HttpError(403, '내가 올린 아이디어만 바꿀 수 있어요');
}

api.post('/ideas', wrap((req) => {
  const uid = requireUser(req);
  requireProfile(uid);
  const v = ideaInput(req.body);
  const id = db.prepare('INSERT INTO ideas (user_id, title, description, industry) VALUES (?, ?, ?, ?)').run(uid, v.title, v.description, v.industry).lastInsertRowid;
  return idea(db.prepare(`${IDEA_SELECT} WHERE i.id = ?`).get(id) as Row);
}));

api.put('/ideas/:id', wrap((req) => {
  const uid = requireUser(req);
  const id = Number(req.params.id);
  ownIdea(id, uid);
  const v = ideaInput(req.body);
  db.prepare("UPDATE ideas SET title = ?, description = ?, industry = ?, updated_at = datetime('now') WHERE id = ?").run(v.title, v.description, v.industry, id);
  return { ok: true };
}));

api.delete('/ideas/:id', wrap((req) => {
  const uid = requireUser(req);
  const id = Number(req.params.id);
  ownIdea(id, uid);
  db.prepare('DELETE FROM ideas WHERE id = ?').run(id);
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

api.get('/requests', wrap((req) => {
  const uid = requireUser(req);
  const base = (otherCol: string, whereCol: string) => `
    SELECT r.*, i.title AS idea_title, p.user_id AS other_id, p.name AS other_name, p.intro AS other_intro,
      p.contact_type AS other_ct, p.contact_value AS other_cv
    FROM requests r
    LEFT JOIN ideas i ON i.id = r.idea_id
    LEFT JOIN profiles p ON p.user_id = r.${otherCol}
    WHERE r.${whereCol} = ? ORDER BY r.updated_at DESC, r.id DESC`;
  const sent = (db.prepare(base('to_user', 'from_user')).all(uid) as Row[]).map((r) => requestView(r, 'sent'));
  const received = (db.prepare(base('from_user', 'to_user')).all(uid) as Row[]).map((r) => requestView(r, 'received'));
  return { sent, received };
}));

api.post('/requests', wrap((req) => {
  const uid = requireUser(req);
  requireProfile(uid);
  const to = Number(req.body?.toUserId);
  const ideaId = req.body?.ideaId != null ? Number(req.body.ideaId) : null;
  const message = str(req.body?.message, '메시지', LIMITS.message);
  if (!Number.isInteger(to) || to === uid) throw new HttpError(400, '요청을 보낼 수 없는 상대예요');
  if (!db.prepare('SELECT 1 FROM profiles WHERE user_id = ?').get(to)) throw new HttpError(404, '상대를 찾을 수 없어요');
  if (ideaId != null) {
    const i = db.prepare('SELECT user_id FROM ideas WHERE id = ?').get(ideaId) as Row | undefined;
    if (!i || i.user_id !== to) throw new HttpError(400, '아이디어 정보가 올바르지 않아요');
  }
  if (db.prepare('SELECT 1 FROM requests WHERE from_user = ? AND to_user = ?').get(uid, to)) {
    throw new HttpError(409, '이미 이 분에게 요청을 보냈어요');
  }
  // If they already asked me, accepting is the right move, not a second request.
  const reverse = db.prepare("SELECT id FROM requests WHERE from_user = ? AND to_user = ? AND status = 'pending'").get(to, uid) as Row | undefined;
  if (reverse) throw new HttpError(409, '이분이 이미 나에게 요청을 보냈어요. 내 정보에서 수락해주세요');
  db.prepare('INSERT INTO requests (from_user, to_user, idea_id, message) VALUES (?, ?, ?, ?)').run(uid, to, ideaId, message);
  return { ok: true };
}));

function answer(status: 'accepted' | 'declined') {
  return wrap((req) => {
    const uid = requireUser(req);
    const id = Number(req.params.id);
    const r = db.prepare('SELECT to_user, status FROM requests WHERE id = ?').get(id) as Row | undefined;
    if (!r || r.to_user !== uid) throw new HttpError(404, '요청을 찾을 수 없어요');
    if (r.status !== 'pending') throw new HttpError(409, '이미 답한 요청이에요');
    db.prepare("UPDATE requests SET status = ?, sender_seen = 0, updated_at = datetime('now') WHERE id = ?").run(status, id);
    return { ok: true };
  });
}
api.post('/requests/:id/accept', answer('accepted'));
api.post('/requests/:id/decline', answer('declined'));

api.delete('/requests/:id', wrap((req) => {
  const uid = requireUser(req);
  const id = Number(req.params.id);
  const r = db.prepare('SELECT from_user, status FROM requests WHERE id = ?').get(id) as Row | undefined;
  if (!r || r.from_user !== uid) throw new HttpError(404, '요청을 찾을 수 없어요');
  if (r.status !== 'pending') throw new HttpError(409, '상대가 이미 답한 요청은 취소할 수 없어요');
  db.prepare('DELETE FROM requests WHERE id = ?').run(id);
  return { ok: true };
}));

api.post('/requests/seen', wrap((req) => {
  const uid = requireUser(req);
  db.prepare('UPDATE requests SET sender_seen = 1 WHERE from_user = ?').run(uid);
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
