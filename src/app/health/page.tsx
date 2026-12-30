import { Suspense } from "react";
import Link from "next/link";
import { query } from "@/lib/db";

export default function HealthPage() {
  return (
    <main>
      <h1>DB 연결 확인</h1>

      {/* DbStatus 는 DB 를 읽는 동안 기다려야 한다.
          그동안 fallback 을 먼저 보여주고, 준비되면 바꿔 끼운다. */}
      <Suspense fallback={<p className="muted">확인 중…</p>}>
        <DbStatus />
      </Suspense>

      <hr />
      <p className="center">
        <Link href="/">홈으로</Link>
      </p>
    </main>
  );
}

type DbStatusResult =
  | { ok: true; version: string; now: Date; users: string; identities: string }
  | { ok: false; message: string };

/**
 * 에러를 사람이 읽을 수 있는 문장으로 바꾼다.
 *
 * Node 는 localhost 연결에 실패하면 IPv6(::1)와 IPv4(127.0.0.1) 양쪽 실패를
 * AggregateError 하나로 묶어서 던진다. 이 객체는 message 가 비어 있고
 * 진짜 원인은 errors 배열 안에 들어 있다.
 */
function describeError(error: unknown): string {
  if (error instanceof AggregateError) {
    return error.errors.map(describeError).join(" / ");
  }
  if (error instanceof Error) {
    return error.message || error.name;
  }
  return String(error);
}

/** DB 를 읽어 결과를 "값"으로 돌려준다. 화면은 만들지 않는다. */
async function loadDbStatus(): Promise<DbStatusResult> {
  try {
    const [info] = await query<{ now: Date; version: string }>(
      "SELECT now() AS now, version() AS version",
    );

    const [counts] = await query<{ users: string; identities: string }>(
      `SELECT (SELECT count(*) FROM users)      AS users,
              (SELECT count(*) FROM identities) AS identities`,
    );

    return { ok: true, ...info, ...counts };
  } catch (error) {
    return { ok: false, message: describeError(error) };
  }
}

/** 서버에서 실행되는 컴포넌트. 브라우저로 전송되지 않는다. */
async function DbStatus() {
  const status = await loadDbStatus();
  //   status = {
  //   ok: true,
  //   now: new Date(),
  //   version: "PostgreSQL 17...",
  //   users: "3",
  //   identities: "5"
  // }

  if (!status.ok) {
    return (
      <>
        <p>연결 실패 ❌</p>
        <p className="muted">{status.message}</p>
        <p className="muted">
          Docker 가 켜져 있는지(<code>docker compose ps</code>),{" "}
          <code>.env.local</code> 의 DATABASE_URL 이 맞는지 확인하세요.
        </p>
      </>
    );
  }

  return (
    <>
      <p>연결됨 ✅</p>
      <ul className="methods">
        <li>
          <span>버전</span>
          <span className="muted">{status.version.split(" on ")[0]}</span>
        </li>
        <li>
          <span>서버 시각</span>
          <span className="muted">{status.now.toISOString()}</span>
        </li>
        <li>
          <span>users</span>
          <span className="muted">{status.users}건</span>
        </li>
        <li>
          <span>identities</span>
          <span className="muted">{status.identities}건</span>
        </li>
      </ul>
    </>
  );
}
