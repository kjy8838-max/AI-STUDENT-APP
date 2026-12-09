import { DatabaseSync } from 'node:sqlite';
import fs from 'node:fs';
import path from 'node:path';
import { hashPassword } from './auth.ts';

const DB_PATH = process.env.DB_PATH || path.resolve('data', 'needs.db');
fs.mkdirSync(path.dirname(DB_PATH), { recursive: true });

export const db = new DatabaseSync(DB_PATH);

db.exec(`
PRAGMA journal_mode = WAL;
PRAGMA foreign_keys = ON;

CREATE TABLE IF NOT EXISTS users (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  email TEXT NOT NULL UNIQUE,
  password_hash TEXT NOT NULL,
  is_demo INTEGER NOT NULL DEFAULT 0,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS sessions (
  token TEXT PRIMARY KEY,
  user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  expires_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS profiles (
  user_id INTEGER PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  intro TEXT NOT NULL,
  status TEXT NOT NULL,
  look TEXT NOT NULL,
  skills TEXT NOT NULL DEFAULT '',
  education TEXT NOT NULL DEFAULT '',
  career TEXT NOT NULL DEFAULT '',
  bio TEXT NOT NULL DEFAULT '',
  contact_type TEXT NOT NULL DEFAULT '',
  contact_value TEXT NOT NULL DEFAULT '',
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  updated_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS ideas (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  industry TEXT NOT NULL,
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  updated_at TEXT NOT NULL DEFAULT (datetime('now'))
);

-- One connection request per pair of people (sender -> receiver).
CREATE TABLE IF NOT EXISTS requests (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  from_user INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  to_user INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  idea_id INTEGER REFERENCES ideas(id) ON DELETE SET NULL,
  message TEXT NOT NULL DEFAULT '',
  status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending','accepted','declined')),
  sender_seen INTEGER NOT NULL DEFAULT 1,
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  updated_at TEXT NOT NULL DEFAULT (datetime('now')),
  UNIQUE (from_user, to_user)
);

CREATE INDEX IF NOT EXISTS idx_ideas_created ON ideas(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_requests_to ON requests(to_user, status);
`);

/**
 * Demo accounts so a fresh install is not empty and the accept flow can be
 * tried by logging in as two people. Turn off with SEED_DEMO=false.
 */
export function seedDemo() {
  if (process.env.SEED_DEMO === 'false') return;
  const row = db.prepare('SELECT COUNT(*) AS n FROM users').get() as { n: number };
  if (row.n > 0) return;

  const pw = hashPassword('needs1234');
  const people = [
    { email: 'minjun@demo.needs', name: '민준', intro: '배달 앱 운영 3년차, 새 서비스를 함께 만들 개발자를 찾아요', status: '초기 창업자', look: '공동 창업자', skills: '운영, 영업', education: '○○대학교 경영학과 졸업', career: '배달 플랫폼 운영 3년', contact: '카톡 ID', value: 'minjun_demo',
      ideas: [{ title: '동네 소상공인을 위한 공동구매 플랫폼', description: '근처 가게들이 재료를 함께 주문해 단가를 낮추는 서비스입니다. 영업을 맡아줄 파트너를 찾고 있어요.', industry: '커머스·유통' }] },
    { email: 'seoyeon@demo.needs', name: '서연', intro: '초기 스타트업에 투자하고 싶은 엔젤 투자자예요', status: '투자자', look: '투자자', skills: '투자, 재무', education: '△△대학교 경제학과 졸업', career: '벤처캐피털 심사역 5년', contact: '이메일', value: 'seoyeon@demo.needs',
      ideas: [{ title: '직장인 점심 구독 서비스', description: '사무실 근처 식당과 연결해 매일 점심을 정기 구독으로 해결해요. 식당 섭외를 도와줄 분을 찾습니다.', industry: '식음료·외식' }] },
    { email: 'jiho@demo.needs', name: '지호', intro: '교육 서비스 창업을 준비 중인 예비 창업자', status: '예비 창업자', look: '공동 창업자', skills: '기획, 콘텐츠', education: '□□대학교 교육학과 재학', career: '교육 스타트업 인턴 1년', contact: '오픈채팅 링크', value: 'https://open.kakao.com/o/demo',
      ideas: [{ title: '청소년 진로 멘토링 앱', description: '현직자와 학생을 15분 단위로 연결해요. 개발과 디자인 파트너를 구합니다.', industry: '교육' }] },
    { email: 'haeun@demo.needs', name: '하은', intro: '소규모 제조 공장을 운영해요. 제품을 함께 만들 브랜드를 찾습니다', status: '운영 중인 사업가', look: '협력업체', skills: '제조, 납품', education: '◇◇대학교 기계공학과 졸업', career: '제조업 공장 운영 10년', contact: '카톡 ID', value: 'haeun_factory', ideas: [] },
  ];

  const insUser = db.prepare('INSERT INTO users (email, password_hash, is_demo) VALUES (?, ?, 1)');
  const insProfile = db.prepare(`INSERT INTO profiles (user_id, name, intro, status, look, skills, education, career, bio, contact_type, contact_value)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, '', ?, ?)`);
  const insIdea = db.prepare('INSERT INTO ideas (user_id, title, description, industry) VALUES (?, ?, ?, ?)');

  db.exec('BEGIN');
  try {
    for (const p of people) {
      const uid = Number(insUser.run(p.email, pw).lastInsertRowid);
      insProfile.run(uid, p.name, p.intro, p.status, p.look, p.skills, p.education, p.career, p.contact, p.value);
      for (const i of p.ideas) insIdea.run(uid, i.title, i.description, i.industry);
    }
    db.exec('COMMIT');
  } catch (e) {
    db.exec('ROLLBACK');
    throw e;
  }
  console.log('[needs] 데모 계정 4개를 만들었어요 (비밀번호: needs1234)');
}
