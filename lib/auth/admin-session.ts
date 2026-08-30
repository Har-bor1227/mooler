import { cookies } from "next/headers";
import {
  createHmac,
  timingSafeEqual,
} from "node:crypto";

export const ADMIN_SESSION_COOKIE =
  "molr_admin_session";

const SESSION_DURATION_SECONDS =
  60 * 60 * 24 * 7;

type SessionPayload = {
  exp: number;
};

function getSecret() {
  const secret =
    process.env.ADMIN_SESSION_SECRET;

  if (!secret) {
    throw new Error(
      "ADMIN_SESSION_SECRET is not defined.",
    );
  }

  if (secret.length < 32) {
    throw new Error(
      "ADMIN_SESSION_SECRET must be at least 32 characters long.",
    );
  }

  return secret;
}

function sign(value: string) {
  return createHmac(
    "sha256",
    getSecret(),
  )
    .update(value)
    .digest("base64url");
}

function safeEqual(
  left: string,
  right: string,
) {
  const leftBuffer =
    Buffer.from(left);

  const rightBuffer =
    Buffer.from(right);

  if (
    leftBuffer.length !==
    rightBuffer.length
  ) {
    return false;
  }

  return timingSafeEqual(
    leftBuffer,
    rightBuffer,
  );
}

export function createAdminSession() {
  const exp =
    Math.floor(Date.now() / 1000) +
    SESSION_DURATION_SECONDS;

  const payload = String(exp);

  return `${payload}.${sign(payload)}`;
}

export function verifyAdminSession(
  token: string | undefined,
) {
  if (!token) {
    return false;
  }

  const [expValue, signature] =
    token.split(".");

  if (!expValue || !signature) {
    return false;
  }

  const exp = Number(expValue);

  if (
    !Number.isFinite(exp) ||
    exp <= Math.floor(Date.now() / 1000)
  ) {
    return false;
  }

  return safeEqual(
    signature,
    sign(expValue),
  );
}

export function getAdminCredentials() {
  const username =
    process.env.ADMIN_USERNAME;

  const password =
    process.env.ADMIN_PASSWORD;

  if (!username || !password) {
    throw new Error(
      "ADMIN_USERNAME and ADMIN_PASSWORD must be defined.",
    );
  }

  return {
    username,
    password,
  };
}

export function isValidAdminCredentials(
  username: string,
  password: string,
) {
  const credentials =
    getAdminCredentials();

  return (
    username === credentials.username &&
    password === credentials.password
  );
}

export async function isAdminAuthenticated() {
  const cookieStore = await cookies();

  const token =
    cookieStore.get(
      ADMIN_SESSION_COOKIE,
    )?.value;

  return verifyAdminSession(token);
}

export async function requireAdminSession() {
  const authenticated =
    await isAdminAuthenticated();

  if (!authenticated) {
    throw new Error(
      "UNAUTHORIZED_ADMIN_ACTION",
    );
  }
}