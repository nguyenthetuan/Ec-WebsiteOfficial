import { NextResponse } from "next/server";
import { getAllProducts, searchProductsByImage } from "@/lib/api/products";
import { config } from "@/constants/config";

// ✅ GET: Word search (mặc định)
export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);

    const categoryId = searchParams.get("categoryId") || "0";
    const nameSearch = searchParams.get("nameSearch") || "";
    const market = searchParams.get("market") || "";
    const pageIndex = searchParams.get("pageIndex") || "1";
    const pageSize = searchParams.get("pageSize") || "20";

    const data = await getAllProducts({
      categoryId,
      nameSearch,
      market,
      pageIndex,
      pageSize,
    });

    return NextResponse.json(data, {
      headers: {
        "Cache-Control": "public, s-maxage=60, stale-while-revalidate=120",
      },
    });
  } catch (error) {
    console.error("Error fetching products:", error);
    return NextResponse.json(
      { error: "Failed to fetch products" },
      { status: 500 }
    );
  }
}

// ✅ POST: Photo search với FormData (giống như /api/account/history/create)
export async function POST(req: Request) {
  try {
    // 🧩 Lấy form data (vì client gửi multipart/form-data)
    const formData = await req.formData();
    console.log("Photo search formData:", formData);

    // Lấy từng field
    const searchType = String(formData.get("SearchType") || "");
    const imageFile = formData.get("ImageFile");
    const pageIndex = String(formData.get("pageIndex") || "1");
    const pageSize = String(formData.get("pageSize") || "20");

    // Validate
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

    // 🔥 Gọi API backend để search products by image (giống như /api/account/history/create)
    const result = await searchProductsByImage(
      imageFile as File,
      pageIndex,
      pageSize
    );

    return NextResponse.json(result, { status: 200 });
  } catch (error: any) {
    console.error("Error in photo search:", error);
    return NextResponse.json(
      { error: "Failed to search products by image", message: error.message },
      { status: 500 }
    );
  }
}
