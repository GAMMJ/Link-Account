# Link Account

소셜 로그인과 이메일 계정을 **연동(account linking)** 하는 흐름을 처음부터 직접 구현해 보는 학습용 프로젝트.

- 기존 이메일 계정이 있는 사람이 소셜로 로그인 → 기존 계정에 연결
- 기존 소셜 계정이 있는 사람이 이메일로 가입 → 기존 계정에 연결

**Stack** — Next.js 16 (App Router) / TypeScript / PostgreSQL 17 / Docker

---

## 시작하기

### 1. DB 띄우기

```bash
docker compose up -d      # Postgres 실행 (백그라운드)
docker compose ps         # STATUS 가 (healthy) 인지 확인
```

최초 실행 시 `db/schema.sql` 이 자동으로 적용되어 테이블이 만들어진다.

### 2. 환경변수

`.env.local.example` 을 복사해 `.env.local` 을 만든다. 이 파일은 Git 에 올라가지 않는다.

```bash
cp .env.local.example .env.local
```

### 3. 앱 실행

```bash
npm install
npm run dev               # http://localhost:3000
```

연결이 잘 됐는지는 <http://localhost:3000/health> 에서 확인한다.

---

## DB

| 명령 | 설명 | 데이터 |
| --- | --- | --- |
| `docker compose up -d` | 띄운다 (백그라운드) | — |
| `docker compose ps` | 상태 확인 | — |
| `docker compose logs db` | 로그 확인 | — |
| `docker compose down` | 끈다 | **보존** |
| `docker compose down -v` | 끄고 볼륨까지 삭제 | **삭제** |

### psql 접속

```bash
docker compose exec db psql -U linkaccount -d linkaccount
```

`\dt` 테이블 목록 · `\d users` 테이블 구조 · `\q` 종료

### 스키마를 수정했다면

`db/schema.sql` 은 **볼륨이 비어 있을 때만** 실행된다. 이미 DB가 있는 상태에서
파일만 고치면 반영되지 않으므로, 초기화 후 다시 띄운다.

```bash
docker compose down -v && docker compose up -d
```

> 아직 마이그레이션 도구를 쓰지 않으므로 스키마 변경 = 전체 초기화다.

### 테이블

```
users                                identities
  id                                   id
  email           (citext, UNIQUE)     user_id          → users.id
  email_verified                       provider         google|kakao|naver|apple
  password_hash   NULL = 소셜 전용      provider_user_id provider 의 영구 고유 ID
  created_at                           email            참고용 (신뢰 근거 아님)
  updated_at                           created_at
```

`users` 1 : N `identities` — **연동이란 같은 `user_id` 를 가진 `identities` 행이
하나 더 생기는 것**을 뜻한다.

제약:
- `UNIQUE (provider, provider_user_id)` — 소셜 계정 하나가 두 user 에 붙는 것을 차단 (보안)
- `UNIQUE (user_id, provider)` — 한 user 당 같은 provider 는 하나 (정책)

---

## 진행 상황

- [x] 화면 (로그인 / 회원가입 / 내 계정) — UI only
- [x] **PR #1** DB 띄우기 + 스키마
- [x] **PR #2** Next.js ↔ Postgres 연결
- [x] **PR #3** 이메일 회원가입 (bcrypt)
- [ ] PR #4 이메일 로그인 + 세션
- [ ] PR #5 Google 연결 (로그인된 상태)
- [ ] PR #6 Google 로 신규 로그인 / 가입
- [ ] PR #7 소셜 → 기존 이메일 계정 연동
- [ ] PR #8 이메일 가입 → 기존 소셜 계정 연동
- [ ] PR #9 연결 해제 (마지막 수단 보호)
