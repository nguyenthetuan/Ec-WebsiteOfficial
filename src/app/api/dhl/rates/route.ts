import { NextRequest, NextResponse } from "next/server";
import { getDHLRates } from "@/lib/api/dhl";
import { DHLRateRequest } from "@/types/dhl";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);

    const params: DHLRateRequest = {
      originPostalCode: searchParams.get("originPostalCode") || "1000001",
      originCityName: searchParams.get("originCityName") || "Tokyo",
      destinationPostalCode:
        searchParams.get("destinationPostalCode") || "700000",
      destinationCityName:
        searchParams.get("destinationCityName") || "Ho Chi Minh City",
      destinationCountryCode:
        searchParams.get("destinationCountryCode") || "VN",
      weight: parseFloat(searchParams.get("weight") || "2"),
      dimensions: {
        length: parseFloat(searchParams.get("length") || "30"),
        width: parseFloat(searchParams.get("width") || "20"),
        height: parseFloat(searchParams.get("height") || "10"),
      },
      plannedShippingDate:
        searchParams.get("plannedShippingDate") ||
        new Date().toISOString().split("T")[0],
    };

    const data = await getDHLRates(params);

    return NextResponse.json(data, { status: 200 });
  } catch (error: any) {
    return NextResponse.json(
      { error: "Failed to fetch DHL rates", message: error.message },
      { status: 500 }
    );
  }
}
