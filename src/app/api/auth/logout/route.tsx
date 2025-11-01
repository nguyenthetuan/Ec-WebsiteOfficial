import { NextResponse } from "next/server";

export async function POST() {
  const response = NextResponse.json({ success: true });

  response.cookies.set({
    name: "auth_token",
    value: "",
    httpOnly: true,
    path: "/",
    expires: new Date(0), // immediately expire cookie
    sameSite: "lax", // prevent CSRF issues
    secure: process.env.NODE_ENV === "production", // secure in production
  });

  return response;
}
