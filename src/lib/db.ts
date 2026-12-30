import { Pool, type QueryResultRow } from "pg";

// Next.js 개발 모드는 파일을 저장할 때마다 모듈을 다시 불러온다.
// 그때마다 new Pool() 이 실행되면 풀이 계속 쌓여 연결이 고갈된다.
// globalThis 는 모듈이 다시 로드돼도 살아남으므로, 여기에 보관해 재사용한다.
const globalForDb = globalThis as unknown as { pool?: Pool };

function createPool() {
  const connectionString = process.env.DATABASE_URL;

  if (!connectionString) {
    throw new Error("DATABASE_URL 이 없습니다. .env.local 을 확인하세요.");
  }

  return new Pool({
    connectionString,
    max: 10, // 동시에 열어둘 수 있는 연결 수
    connectionTimeoutMillis: 5000, // 5초 안에 연결 못 하면 에러
  });
}

export const pool = globalForDb.pool ?? createPool();

// 운영 환경은 모듈이 한 번만 로드되므로 이 보관이 필요 없다.
if (process.env.NODE_ENV !== "production") {
  globalForDb.pool = pool;
}

/**
 * SQL 을 실행하고 결과 행 배열을 돌려준다.
 *
 * 값은 반드시 params 로 넘긴다:
 *   query("SELECT * FROM users WHERE email = $1", [email])   // O
 *   query(`SELECT * FROM users WHERE email = '${email}'`)    // X SQL 인젝션
 */
export async function query<T extends QueryResultRow>(
  text: string,
  params?: unknown[],
): Promise<T[]> {
  const result = await pool.query<T>(text, params);
  return result.rows;
}
