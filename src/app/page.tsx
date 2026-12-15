import Link from "next/link";

export default function Home() {
  return (
    <main>
      <h1>Link Account</h1>
      <p className="muted">로그인 연동 연습 프로젝트</p>
      <hr />
      <ul>
        <li>
          <Link href="/login">로그인</Link>
        </li>
        <li>
          <Link href="/signup">회원가입</Link>
        </li>
        <li>
          <Link href="/account">내 계정 (연결 관리)</Link>
        </li>
      </ul>
    </main>
  );
}
