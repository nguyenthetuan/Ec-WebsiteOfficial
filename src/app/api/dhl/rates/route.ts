import { NextRequest, NextResponse } from "next/server";
import { getDHLRates } from "@/lib/api/dhl";
import { getPlannedShippingDate } from "@/utils";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    const shipperAddress = {
      OriginPostalCode: "1360082",
      OriginCityName: "Tokyo",
      OriginCountryCode: "JP",
    };

    const data = await getDHLRates({
      ...body,
      ...shipperAddress,
      // Tăng lên 10 ngày để đảm bảo DHL có thể xử lý
      PlannedShippingDate: getPlannedShippingDate(10),
      // Đảm bảo có ProductCode
      ProductCode: body.ProductCode || "P",
    });

    if (!data?.Success) {
      return NextResponse.json(
        {
          error: "Failed to fetch rates data",
          message: data?.Message || "Unknown error",
        },
        { status: 422 }
      );
    }

    // Backend trả về { Success: true, Data: { products: [...] } }
    const products = data.Data?.products || data.Data || [];
    
    return NextResponse.json(Array.isArray(products) ? products : [products], { status: 200 });
  } catch (error: any) {
    return NextResponse.json(
      { error: "Failed to fetch DHL rates", message: error.message },
      { status: 500 }
    );
  }
}
