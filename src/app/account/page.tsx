import Link from "next/link";

export default function AccountPage() {
  return (
    <main>
      <h1>내 계정</h1>
      <p className="muted">kim@example.com</p>

      <h2>로그인 수단</h2>
      <ul className="methods">
        <li>
          <span>비밀번호</span>
          {/* TODO: password_hash 가 NULL 이면 '설정', 있으면 '변경' */}
          <button type="button" className="btn">
            변경
          </button>
        </li>
        <li>
          <span>Google</span>
          {/* TODO: 연결 상태에 따라 연결 / 연결 해제 분기
                    해제는 로그인 수단이 1개만 남으면 차단 */}
          <button type="button" className="btn btn-google">
            연결
          </button>
        </li>
      </ul>

      <hr />

      <p className="center">
        <Link href="/">홈으로</Link>
      </p>
    </main>
  );
}
