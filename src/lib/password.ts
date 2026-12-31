import bcrypt from "bcrypt";

/**
 * 해싱 비용. 2^12 = 4096번 반복한다.
 *
 * 비밀번호 해싱은 "느린 것"이 장점이다. 빠르면 공격자가 초당 수억 번
 * 대입할 수 있기 때문이다. 로그인 1회에 0.1초 정도 걸리도록 맞춘다.
 * (SHA-256 같은 빠른 해시를 비밀번호에 쓰면 안 되는 이유이기도 하다)
 */
const COST = 12;

/** 비밀번호를 해시로 바꾼다. 같은 비밀번호라도 매번 다른 값이 나온다. */
export function hashPassword(plain: string): Promise<string> {
  return bcrypt.hash(plain, COST);
}

/**
 * 입력한 비밀번호가 저장된 해시와 맞는지 확인한다.
 *
 * 해시는 되돌릴 수 없으므로 "복호화해서 비교"가 아니라
 * "같은 방식으로 다시 해싱해서 비교"한다. salt 는 해시 문자열 안에
 * 들어 있어서 bcrypt 가 알아서 꺼내 쓴다.
 */
export function verifyPassword(
  plain: string,
  hash: string,
): Promise<boolean> {
  return bcrypt.compare(plain, hash);
}
