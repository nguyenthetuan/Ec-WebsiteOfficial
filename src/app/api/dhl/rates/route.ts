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
      PlannedShippingDate: getPlannedShippingDate(6),
    });

    console.log("DATA: ", data.Data.products);

    if (!data?.Success) {
      return NextResponse.json(
        {
          error: "Failed to fetch rates data",
        },
        { status: 422 }
      );
    }

    return NextResponse.json(data.Data?.products, { status: 200 });
  } catch (error: any) {
    return NextResponse.json(
      { error: "Failed to fetch DHL rates", message: error.message },
      { status: 500 }
    );
  }
}
