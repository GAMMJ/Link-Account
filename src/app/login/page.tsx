import Link from "next/link";

export default function LoginPage() {
  return (
    <main>
      <h1>로그인</h1>

      {/* 이메일 + 비밀번호 로그인 */}
      <form>
        <label>
          <span>이메일</span>
          <input type="email" name="email" autoComplete="email" />
        </label>
        <label>
          <span>비밀번호</span>
          <input
            type="password"
            name="password"
            autoComplete="current-password"
          />
        </label>
        {/* TODO: 비밀번호 검증 → 세션 발급 */}
        <button type="button" className="primary">
          로그인
        </button>
      </form>

      <hr />

      {/* 소셜 로그인 — 3-A 진입점 */}
      {/* TODO: GET /api/auth/google/start 로 이동 */}
      <button type="button">Google로 로그인</button>

      <hr />

      <Link href="/signup">계정이 없으신가요? 회원가입</Link>
    </main>
  );
}
