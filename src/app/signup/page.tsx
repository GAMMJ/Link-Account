import Link from "next/link";
import GoogleButton from "@/components/GoogleButton";
import SignupForm from "@/components/SignupForm";

export default function SignupPage() {
  return (
    <main>
      <h1>회원가입</h1>

      {/* 3-B 진입점: 이메일 가입 → 기존 소셜 계정 연동 */}
      <SignupForm />

      <div className="divider">또는</div>

      {/* TODO: GET /api/auth/google/start 로 이동 */}
      <GoogleButton label="Google로 가입" />

      <hr />

      <p className="center">
        <Link href="/login">이미 계정이 있으신가요? 로그인</Link>
      </p>
    </main>
  );
}
