"use client";

import Link from "next/link";
import { useActionState } from "react";
import { signupAction, type SignupState } from "@/app/signup/actions";

const INITIAL: SignupState = { ok: false, error: null };

export default function SignupForm() {
  // state   : signupAction 이 돌려준 값
  // action  : form 의 action 에 그대로 넘긴다
  // pending : 서버가 처리 중인 동안 true
  const [state, action, pending] = useActionState(signupAction, INITIAL);

  if (state.ok) {
    return (
      <>
        <p className="notice notice-ok">가입이 완료되었습니다 ✅</p>
        <Link href="/login" className="btn btn-primary">
          로그인하러 가기
        </Link>
      </>
    );
  }

  return (
    <form action={action}>
      <label>
        <span>이메일</span>
        <input type="email" name="email" autoComplete="email" required />
      </label>
      <label>
        <span>비밀번호 (8자 이상)</span>
        <input
          type="password"
          name="password"
          autoComplete="new-password"
          minLength={8}
          required
        />
      </label>

      {state.error && <p className="notice notice-error">{state.error}</p>}

      <button type="submit" className="btn btn-primary" disabled={pending}>
        {pending ? "처리 중…" : "가입하기"}
      </button>
    </form>
  );
}
