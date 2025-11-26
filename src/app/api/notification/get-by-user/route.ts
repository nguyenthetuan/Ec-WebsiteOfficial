import { NextRequest, NextResponse } from "next/server";
import { getNotificationsByUser } from "@/lib/api/notifications";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const userIdParam = searchParams.get("userId");
  const userId = Number(userIdParam);

  if (!userIdParam || !Number.isFinite(userId) || userId <= 0) {
    return NextResponse.json(
      { success: false, message: "Invalid or missing userId." },
      { status: 400 }
    );
  }

  try {
    const notifications = await getNotificationsByUser(userId);
    return NextResponse.json({ success: true, data: notifications });
  } catch (error) {
    const message =
      error instanceof Error
        ? error.message
        : "Failed to fetch notifications.";
    console.error("[notification/get-by-user] error:", error);
    return NextResponse.json(
      { success: false, message },
      { status: 500 }
    );
  }
}

