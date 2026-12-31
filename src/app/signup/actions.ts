"use server";

import { createUser } from "@/lib/user";

export type SignupState = {
  ok: boolean;
  error: string | null;
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MIN_PASSWORD_LENGTH = 8;

/**
 * 회원가입 Server Action.
 *
 * "use server" 가 붙은 함수는 서버에서만 실행된다. 브라우저는 이 코드를
 * 받지 않고, 폼을 제출하면 Next.js 가 서버의 이 함수를 대신 호출해 준다.
 *
 * 첫 번째 인자는 이전 상태, 두 번째가 폼 내용이다 (useActionState 규약).
 */
export async function signupAction(
  _prevState: SignupState,
  formData: FormData,
): Promise<SignupState> {
  const email = String(formData.get("email") ?? "").trim();
  const password = String(formData.get("password") ?? "");

  // 브라우저 검증은 건너뛸 수 있으므로 서버에서 다시 확인한다.
  if (!EMAIL_PATTERN.test(email)) {
    return { ok: false, error: "이메일 형식이 올바르지 않습니다." };
  }

  if (password.length < MIN_PASSWORD_LENGTH) {
    return {
      ok: false,
      error: `비밀번호는 ${MIN_PASSWORD_LENGTH}자 이상이어야 합니다.`,
    };
  }

  const result = await createUser(email, password);

  if (!result.ok) {
    // 지금은 이미 가입된 이메일이라고 알려준다.
    // PR #8 에서 "소셜로 가입된 계정입니다" 분기가 여기에 들어간다.
    return { ok: false, error: "이미 가입된 이메일입니다." };
  }

  return { ok: true, error: null };
}
