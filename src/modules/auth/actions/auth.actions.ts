"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { jwtDecode } from "jwt-decode";

interface JwtPayload {
  user_id?: string;
  username?: string;
  role_id?: string;
  exp?: number;
}

/**
 * Menyimpan JWT Token dan claims ke cookies browser secara aman
 */
export async function setAuthCookiesAction(token: string): Promise<void> {
  const decoded: JwtPayload = jwtDecode(token);
  const cookieStore = await cookies();
  const isProd = process.env.NODE_ENV === "production";

  // Token rahasia: HttpOnly = true (Mencegah pencurian XSS)
  cookieStore.set("token", token, {
    path: "/",
    httpOnly: true,
    secure: isProd,
    sameSite: "strict",
  });

  // Metadata tampilan: HttpOnly = false (Dapat dibaca layout/client)
  if (decoded.username) {
    cookieStore.set("username", decoded.username, {
      path: "/",
      httpOnly: false,
      secure: isProd,
      sameSite: "strict",
    });
  }

  if (decoded.user_id) {
    cookieStore.set("user_id", decoded.user_id, {
      path: "/",
      httpOnly: false,
      secure: isProd,
      sameSite: "strict",
    });
  }

  if (decoded.role_id) {
    cookieStore.set("role_id", decoded.role_id, {
      path: "/",
      httpOnly: false,
      secure: isProd,
      sameSite: "strict",
    });
  }

  if (decoded.exp) {
    cookieStore.set("exp", String(decoded.exp), {
      path: "/",
      httpOnly: false,
      secure: isProd,
      sameSite: "strict",
    });
  }
}

/**
 * Mengambil JWT Token dari cookie server-side secara aman
 */
export async function getAuthTokenAction(): Promise<string | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get("token")?.value;
  return token || null;
}

/**
 * Menghapus seluruh cookies autentikasi dan me-redirect pengguna ke halaman /login
 */
export async function logoutAction(): Promise<void> {
  const cookieStore = await cookies();

  cookieStore.delete("token");
  cookieStore.delete("username");
  cookieStore.delete("user_id");
  cookieStore.delete("role_id");
  cookieStore.delete("exp");

  redirect("/login");
}
