import Link from "next/link";

export default function Home() {
  return (
    <main>
      <h1>Link Account</h1>
      <p className="muted">소셜 로그인 ↔ 이메일 계정 연동 연습</p>
      <hr />

      <Link href="/login" className="btn btn-primary">
        로그인
      </Link>
      <Link href="/signup" className="btn">
        회원가입
      </Link>
      <Link href="/account" className="btn">
        내 계정
      </Link>
    </main>
  );
}
