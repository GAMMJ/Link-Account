-- ============================================================
--  Link Account — 초기 스키마
--  이 파일은 docker-compose 의 /docker-entrypoint-initdb.d 에
--  마운트되어, DB 볼륨이 비어 있을 때 자동으로 1회 실행된다.
-- ============================================================

-- citext = case-insensitive text.
-- Kim@Gmail.com 과 kim@gmail.com 을 같은 값으로 취급해 준다.
-- (이메일로 계정을 찾는 게 연동의 핵심이라 대소문자 때문에 틀리면 안 됨)
CREATE EXTENSION IF NOT EXISTS citext;


-- ------------------------------------------------------------
--  users — "사람" 한 명
-- ------------------------------------------------------------
CREATE TABLE users (
  id              bigserial     PRIMARY KEY,
  email           citext        NOT NULL UNIQUE,
  email_verified  boolean       NOT NULL DEFAULT false,

  -- NULL = 소셜 전용 계정 (비밀번호가 아예 없는 사람)
  -- 값 있음 = 비밀번호 로그인 가능
  password_hash   text,

  created_at      timestamptz   NOT NULL DEFAULT now(),
  updated_at      timestamptz   NOT NULL DEFAULT now()
);


-- ------------------------------------------------------------
--  identities — 그 사람에게 연결된 "소셜 로그인 수단"
--  users 1 : N identities
-- ------------------------------------------------------------
CREATE TABLE identities (
  id                bigserial    PRIMARY KEY,

  -- 어느 user 에게 붙은 수단인가. 연동의 실체가 바로 이 컬럼이다.
  -- ON DELETE CASCADE: user 가 지워지면 연결된 수단도 같이 지워진다.
  user_id           bigint       NOT NULL REFERENCES users(id) ON DELETE CASCADE,

  provider          text         NOT NULL,

  -- provider 가 주는 그 계정의 영구 고유 ID (Google 의 sub 등).
  -- 이메일은 바뀔 수 있지만 이 값은 안 바뀐다 → 정체성은 항상 이걸로 판단.
  provider_user_id  text         NOT NULL,

  -- provider 가 알려준 이메일. 참고용이며 신뢰의 근거로 쓰지 않는다.
  email             text,

  created_at        timestamptz  NOT NULL DEFAULT now(),

  CONSTRAINT identities_provider_check
    CHECK (provider IN ('google', 'kakao', 'naver', 'apple')),

  -- [보안] 소셜 계정 하나가 서로 다른 두 user 에 붙는 것을 DB 레벨에서 차단.
  CONSTRAINT identities_provider_uid_key
    UNIQUE (provider, provider_user_id),

  -- [정책] 한 user 가 같은 provider 를 두 개 연결하는 것을 막는다.
  --        허용하고 싶으면 이 제약만 빼면 된다.
  CONSTRAINT identities_user_provider_key
    UNIQUE (user_id, provider)
);

-- "이 유저에게 연결된 수단 목록" 조회가 잦으므로 인덱스를 둔다.
CREATE INDEX identities_user_id_idx ON identities (user_id);
