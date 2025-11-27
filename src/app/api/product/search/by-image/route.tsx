import { NextResponse } from "next/server";
import { deleteLocation } from "@/lib/api/location";
import { searchProductsByImage } from "@/lib/api/products";

export async function POST(req: Request) {
  try {
    const formData = await req.formData();

    const searchType = String(formData.get("SearchType") || "");
    const imageFile = formData.get("ImageFile");
    const pageIndex = String(formData.get("pageIndex") || "1");
    const pageSize = String(formData.get("pageSize") || "40");

    if (searchType !== "photo") {
      return NextResponse.json(
        { error: "Invalid searchType. Expected 'photo'" },
        { status: 400 }
      );
    }

    if (!imageFile || !(imageFile instanceof File)) {
      return NextResponse.json(
        { error: "ImageFile is required for photo search" },
        { status: 400 }
      );
    }

    const data = await searchProductsByImage(
      imageFile as File,
      pageIndex,
      pageSize
    );

    return NextResponse.json(data, { status: 200 });
  } catch (error: any) {
    console.error("Error in photo search:", error);
    return NextResponse.json(
      { error: "Failed to search products by image", message: error.message },
      { status: 500 }
    );
  }
}
