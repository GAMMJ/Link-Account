import Link from "next/link";
import GoogleButton from "@/components/GoogleButton";

export default function LoginPage() {
  return (
    <main>
      <h1>로그인</h1>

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
        {/* TODO: password_hash 비교 → 세션 발급 */}
        <button type="button" className="btn btn-primary">
          로그인
        </button>
      </form>

      <div className="divider">또는</div>

      {/* 3-A 진입점: 소셜 → 기존 이메일 계정 연동 */}
      <GoogleButton label="Google로 로그인" />

      <hr />

      <p className="center">
        <Link href="/signup">계정이 없으신가요? 회원가입</Link>
      </p>
    </main>
  );
}
