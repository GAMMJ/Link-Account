import Link from "next/link";
import GoogleButton from "@/components/GoogleButton";

export default function SignupPage() {
  return (
    <main>
      <h1>회원가입</h1>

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
        <button type="button" className="btn btn-primary">
          가입하기
        </button>
      </form>

      <div className="divider">또는</div>

      {/* 3-B 진입점: 이메일 가입 → 기존 소셜 계정 연동 */}
      <GoogleButton label="Google로 가입" />

      <hr />

      <p className="center">
        <Link href="/login">이미 계정이 있으신가요? 로그인</Link>
      </p>
    </main>
  );
}
