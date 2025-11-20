import { updateUser } from "@/lib/api/profile";
import { NextRequest, NextResponse } from "next/server";

export async function PUT(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const FirstName = String(searchParams.get("firstName"));
  const LastName = String(searchParams.get("lastName"));
  const Email = String(searchParams.get("email"));
  const PhoneNumber = String(searchParams.get("phone"));
  console.log("FirstName", FirstName);
  console.log("LastName", LastName);
  console.log("Email", Email);
  console.log("PhoneNumber", PhoneNumber);

  try {
    const result = await updateUser(FirstName, LastName, Email, PhoneNumber);
    return NextResponse.json({ success: true, data: result });
  } catch (error: any) {
    console.error("Error send mail:", error);
    return NextResponse.json(
      { success: false, message: error.message || "Failed send mail" },
      { status: 500 }
    );
  }
}
