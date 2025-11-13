import { registerApi } from "@/lib/api/auth";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const { firstName, lastName, email, password } = await req.json();

    const data = await registerApi({
      FirstName: firstName,
      LastName: lastName,
      Email: email,
      Password: password,
    });
    if (!data?.Success) {
      return NextResponse.json(
        { success: false, message: data?.Message },
        { status: 400 }
      );
    }

    const res = NextResponse.json({
      success: true,
    });

    return res;
  } catch (error: any) {
    console.error("Login error:", error);
    return NextResponse.json(
      { success: false, message: error.message },
      { status: 500 }
    );
  }
}
