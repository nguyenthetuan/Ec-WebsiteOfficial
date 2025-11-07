import { NextResponse } from "next/server";
import { createSearchHistory } from "@/lib/api/searchHistory";

export async function POST(request: Request) {
  try {
    // 🧩 Lấy form data (vì curl dùng multipart/form-data)
    const formData = await request.formData();
    console.log("formData", formData);

    // Lấy từng field
    const userId = Number(formData.get("UserId"));
    const searchType = String(formData.get("SearchType") || "");
    const searchTerm = String(formData.get("SearchTerm") || "");
    const imageFile = formData.get("ImageFile");

    // 🧠 Chuẩn bị body để truyền xuống API backend
    const payload: any = {
      UserId: userId,
      SearchType: searchType,
      SearchTerm: searchTerm,
    };

    // Nếu có file upload (ImageFile)
    if (imageFile && imageFile instanceof File) {
      payload.ImageFile = imageFile;
    }

    // 🔥 Gọi API backend
    const result = await createSearchHistory(payload);

    return NextResponse.json(result, { status: 201 });
  } catch (error: any) {
    console.error("Error creating search history:", error);
    return NextResponse.json(
      { error: "Failed to create search history", message: error.message },
      { status: 500 }
    );
  }
}
