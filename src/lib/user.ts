import { query } from "@/lib/db";
import { hashPassword } from "@/lib/password";

/**
 * 화면이나 세션에 실어도 되는 사용자 정보.
 * password_hash 는 일부러 넣지 않는다 — 꺼내지 않으면 샐 일도 없다.
 */
export type PublicUser = {
  /** bigint 는 JS number 범위를 넘을 수 있어 pg 가 문자열로 준다 */
  id: string;
  email: string;
  email_verified: boolean;
  created_at: Date;
};

export type CreateUserResult =
  | { ok: true; user: PublicUser }
  | { ok: false; reason: "EMAIL_TAKEN" };

/** pg 가 던지는 에러에서 필요한 필드만 꺼내 본다 */
function asPgError(error: unknown): { code?: string; constraint?: string } {
  return typeof error === "object" && error !== null ? error : {};
}

/**
 * 이메일 + 비밀번호로 계정을 만든다.
 *
 * 중복 이메일은 "먼저 조회해서 있으면 거부" 하지 않는다.
 * 조회와 삽입 사이에 틈이 있어서, 동시 요청 두 개가 둘 다 통과할 수 있다.
 * 대신 INSERT 를 그냥 시도하고 DB 의 UNIQUE 제약이 거부하면 그걸 받는다.
 */
export async function createUser(
  email: string,
  password: string,
): Promise<CreateUserResult> {
  const passwordHash = await hashPassword(password);

  try {
    const [user] = await query<PublicUser>(
      `INSERT INTO users (email, password_hash)
       VALUES ($1, $2)
       RETURNING id, email, email_verified, created_at`,
      [email.trim(), passwordHash],
    );

    return { ok: true, user };
  } catch (error) {
    const { code, constraint } = asPgError(error);
    // {
    //   code: "23505",
    //   constraint: "users_email_key"
    // }

    // 23505 = unique_violation, users_email_key = PR #1 에서 건 제약
    if (code === "23505" && constraint === "users_email_key") {
      return { ok: false, reason: "EMAIL_TAKEN" };
    }

    throw error;
  }
}
