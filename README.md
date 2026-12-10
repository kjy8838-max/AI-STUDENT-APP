# Needs – 사업 파트너를 찾아보세요

> 여러분의 니즈를 채워드립니다. 사업 파트너를 찾는 가장 쉬운 방법.

아이디어와 프로필을 올리고, 마음에 드는 사람에게 **연락 요청**을 보내요.
상대가 **수락하면** 그때 서로의 연락 수단(카톡 ID, 오픈채팅, 이메일)이 공개돼요.

## 기능
- 회원가입과 로그인 (이메일 + 비밀번호)
- 프로필 만들기와 고치기 (상태, 찾는 파트너, 역량, 학력, 경력, 연락 수단)
- 아이디어 올리기, 고치기, 지우기
- 아이디어 검색 (키워드, 분야), 사람 검색 (키워드, 파트너 유형)
- 연락 요청 보내기, 취소, 수락, 거절. 수락한 뒤에만 연락처가 공개돼요
- 🔔 알림: 새로 받은 요청, 내가 보낸 요청에 대한 답
- 📱 휴대폰 홈 화면에 앱처럼 설치 (PWA)

## 인터넷에 올리기
👉 **[DEPLOY.md](DEPLOY.md)** 에 Neon(데이터베이스)과 Render(서버)로 무료 배포하는 방법을 단계별로 적어뒀어요.

## 실행하기
Node.js 20 이상이 필요해요. 데이터베이스는 따로 설치하지 않아도 돼요. `DATABASE_URL`이 없으면 내장 Postgres(PGlite)가 `data/` 폴더에 저장해요.

```bash
npm install
npm run dev        # 개발 모드: http://localhost:3000
npm run build      # 화면과 서버를 빌드 (dist/, server.js)
npm start          # 빌드한 앱 실행
```

## 데모 계정
처음 실행하면 데모 계정 4개가 자동으로 만들어져요. 비밀번호는 모두 `needs1234`예요.

| 이름 | 이메일 |
| --- | --- |
| 민준 | minjun@demo.needs |
| 서연 | seoyeon@demo.needs |
| 지호 | jiho@demo.needs |
| 하은 | haeun@demo.needs |

새 계정으로 요청을 보낸 뒤 데모 계정으로 로그인해 수락해 보면, 연락처 공개 흐름을 확인할 수 있어요.

⚠️ **실제로 서비스를 열 때는** `SEED_DEMO=false`로 실행하고, 이미 만들어진 데모 계정은 지워주세요. 비밀번호가 공개되어 있어요.

## 설정 (환경 변수)
| 이름 | 설명 | 기본값 |
| --- | --- | --- |
| `PORT` | 서버 포트 | `3000` |
| `DATABASE_URL` | Postgres 연결 주소 (배포할 때 필요) | 없으면 내장 Postgres |
| `DB_PATH` | 내장 Postgres 저장 폴더 | `data/pglite` |
| `SEED_DEMO` | `false`이면 데모 계정을 만들지 않아요 | 만듦 |

## 구조
```
server/      Express API와 Postgres 데이터베이스
  index.ts   서버 시작 (개발: Vite 연결, 운영: dist 제공)
  db.ts      DB 연결(Postgres 또는 내장 PGlite), 테이블, 데모 데이터
  routes.ts  /api 주소들
  auth.ts    비밀번호 암호화, 세션
shared/      서버와 화면이 함께 쓰는 선택지 (분야, 상태 등)
public/      앱 아이콘, PWA 설정(manifest), 서비스 워커
src/         React 화면
  pages/     홈, 아이디어, 사람, 올리기, 내 정보
  components/ 카드, 연락 요청 버튼, 로그인 폼
```

## 알아두기
- 배포할 때는 꼭 `DATABASE_URL`(Postgres)을 설정하세요. 내장 Postgres는 서버 폴더에 저장돼서, 파일이 유지되지 않는 서버에서는 다시 시작하면 데이터가 사라져요.
- 아직 없는 기능: 비밀번호 찾기, 회원 탈퇴, 신고와 차단, 이메일 알림
