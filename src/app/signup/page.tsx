import Link from "next/link";

export default function SignupPage() {
  return (
    <main>
      <h1>회원가입</h1>

      {/* 이메일 + 비밀번호 가입 — 3-B 진입점 */}
      <form>
        <label>
          <span>이메일</span>
          <input type="email" name="email" autoComplete="email" />
        </label>
        <label>
          <span>비밀번호</span>
          <input type="password" name="password" autoComplete="new-password" />
        </label>
        {/* TODO: 이메일 중복 확인 → 소셜 전용 계정이면 연동 안내로 분기 */}
        <button type="button" className="primary">
          가입하기
        </button>
      </form>

      <hr />

      {/* TODO: GET /api/auth/google/start 로 이동 */}
      <button type="button">Google로 가입</button>

      <hr />

      <Link href="/login">이미 계정이 있으신가요? 로그인</Link>
    </main>
  );
}
