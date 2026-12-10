# Needs 인터넷에 올리기 (배포 가이드)

두 가지 무료 서비스를 써요.

| 서비스 | 하는 일 |
| --- | --- |
| **Neon** (neon.tech) | 데이터베이스. 가입 정보, 프로필, 아이디어, 연락 요청을 저장해요 |
| **Render** (render.com) | 앱 서버. 사람들이 접속하는 주소(`https://needs-xxxx.onrender.com`)를 만들어줘요 |

전체 30분 정도 걸려요. 카드 등록 없이 무료로 시작할 수 있어요.

---

## 1단계: Neon에서 데이터베이스 만들기

1. https://neon.tech 에 들어가 **Sign up**을 누르고 GitHub 계정으로 가입해요.
2. 새 프로젝트를 만들어요.
   - Project name: `needs`
   - Region: **AWS Asia Pacific (Singapore)** 처럼 한국과 가까운 곳
3. 만들고 나면 **Connection string**이 보여요. 이렇게 생겼어요.
   ```
   postgresql://neondb_owner:비밀번호@ep-xxxx.ap-southeast-1.aws.neon.tech/neondb?sslmode=require
   ```
4. **Copy**를 눌러 복사해 두세요. 2단계에서 써요.

> ⚠️ 이 주소에는 비밀번호가 들어 있어요. 다른 사람이나 채팅에 공유하지 마세요.

## 2단계: Render에서 앱 올리기

1. https://render.com 에 들어가 GitHub 계정으로 가입해요.
2. 오른쪽 위 **New +** 를 누르고 **Blueprint**를 골라요.
3. GitHub 저장소 목록에서 **AI-STUDENT-APP**을 골라요.
   - 목록에 없으면 **Configure account**를 눌러 Render가 이 저장소를 볼 수 있게 허락해 주세요.
4. Branch는 **main**으로 둬요. (Pull Request를 먼저 main에 합쳐야 해요.)
5. Render가 `render.yaml`을 읽어 **needs**라는 서비스를 보여줘요. 그리고 `DATABASE_URL` 값을 물어봐요.
   → 1단계에서 복사한 Neon 주소를 붙여넣어요.
6. **Apply**를 누르면 빌드가 시작돼요. 3~5분쯤 걸려요.
7. 화면에 **Live**가 뜨면 끝이에요. 위쪽의 `https://needs-xxxx.onrender.com` 주소를 눌러 열어보세요.

## 3단계: 휴대폰에 앱처럼 설치하기

- **아이폰 (Safari)**: 주소를 연 뒤 아래쪽 공유 버튼(⬆︎)을 누르고 **홈 화면에 추가**를 골라요.
- **안드로이드 (Chrome)**: 홈 화면의 **홈 화면에 추가** 버튼을 누르거나, 메뉴(⋮)에서 **앱 설치**를 골라요.

---

## 알아두기

- **무료 요금제의 한계**: Render 무료 서버는 15분 동안 아무도 접속하지 않으면 잠들어요. 그다음 첫 접속은 30초~1분 정도 걸려요. 사람들이 많이 쓰기 시작하면 유료 요금제(월 7달러부터)로 올리면 돼요.
- **데이터는 안전해요**: 데이터는 Neon에 저장돼요. Render 서버가 다시 시작돼도 사라지지 않아요.
- **코드를 고치면 자동으로 반영돼요**: main 브랜치에 새 코드가 합쳐지면 Render가 알아서 다시 배포해요.
- **데모 계정**: 실제 서비스에서는 꺼져 있어요(`SEED_DEMO=false`). 시험 삼아 켜려면 Render의 **Environment** 메뉴에서 값을 `true`로 바꾸면 돼요. 다만 데모 계정 비밀번호는 공개되어 있으니, 실제 사용자를 받기 전에는 꼭 다시 `false`로 바꿔주세요.
- **나만의 주소**: `needs.kr` 같은 도메인을 사서 Render의 **Settings → Custom Domains**에 연결할 수 있어요.

## 문제가 생기면

| 증상 | 확인할 것 |
| --- | --- |
| 빌드 실패 | Render의 **Logs** 화면 내용을 Claude에게 보여주세요 |
| "서버에 문제가 생겼어요" | `DATABASE_URL`이 정확한지 확인하세요. 끝에 `?sslmode=require`가 있어야 해요 |
| 첫 접속이 느림 | 무료 서버가 잠에서 깨는 중이에요. 잠시 기다리면 열려요 |
