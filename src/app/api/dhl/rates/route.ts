import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const originPostalCode = searchParams.get("originPostalCode") || "1000001";
    const originCityName = searchParams.get("originCityName") || "Tokyo";
    const destinationPostalCode =
      searchParams.get("destinationPostalCode") || "700000";
    const destinationCityName =
      searchParams.get("destinationCityName") || "Ho Chi Minh City";
    const destinationCountryCode =
      searchParams.get("destinationCountryCode") || "VN";
    const weight = searchParams.get("weight") || "20";
    const length = searchParams.get("length") || "30";
    const width = searchParams.get("width") || "20";
    const height = searchParams.get("height") || "10";
    const plannedShippingDate =
      searchParams.get("plannedShippingDate") ||
      new Date().toISOString().split("T")[0];

    const dhlUrl = new URL("https://api-mock.dhl.com/mydhlapi/rates");
    dhlUrl.searchParams.append("accountNumber", "123456789");
    dhlUrl.searchParams.append("originCountryCode", "JP");
    dhlUrl.searchParams.append("originPostalCode", originPostalCode);
    dhlUrl.searchParams.append("originCityName", originCityName);
    dhlUrl.searchParams.append(
      "destinationCountryCode",
      destinationCountryCode
    );
    dhlUrl.searchParams.append("destinationPostalCode", destinationPostalCode);
    dhlUrl.searchParams.append("destinationCityName", destinationCityName);
    dhlUrl.searchParams.append("weight", weight);
    dhlUrl.searchParams.append("length", length);
    dhlUrl.searchParams.append("width", width);
    dhlUrl.searchParams.append("height", height);
    dhlUrl.searchParams.append("plannedShippingDate", plannedShippingDate);
    dhlUrl.searchParams.append("isCustomsDeclarable", "true");
    dhlUrl.searchParams.append("unitOfMeasurement", "metric");
    dhlUrl.searchParams.append("nextBusinessDay", "false");
    dhlUrl.searchParams.append("strictValidation", "false");
    dhlUrl.searchParams.append("getAllValueAddedServices", "false");
    dhlUrl.searchParams.append("requestEstimatedDeliveryDate", "true");
    dhlUrl.searchParams.append("estimatedDeliveryDateType", "QDDF");

    const basicAuth = Buffer.from(`demo-key:demo-secret`).toString("base64");

    const headers = {
      accept: "application/json",
      "Message-Reference": `d0e7832e-5c98-11ea-bc55-0242ac13-${Date.now()}`,
      "Message-Reference-Date": new Date().toUTCString(),
      "Plugin-Name": "SumixEC",
      "Plugin-Version": "1.0.0",
      "Shipping-System-Platform-Name": "Next.js",
      "Shipping-System-Platform-Version": "14.2",
      "Webstore-Platform-Name": "SumixEC",
      "Webstore-Platform-Version": "1.0.0",
      "x-version": "3.1.0",
      Authorization: `Basic ${basicAuth}`,
    };

    const response = await fetch(dhlUrl.toString(), {
      method: "GET",
      headers,
    });

    const text = await response.text();

    if (!response.ok) {
      return NextResponse.json(
        {
          error: `DHL Mock API error: ${response.status}`,
          details: text || "No response body",
        },
        { status: response.status }
      );
    }

    let data;
    try {
      data = text ? JSON.parse(text) : {};
    } catch {
      data = { raw: text };
    }

    return NextResponse.json(data, { status: 200 });
  } catch (error: any) {
    return NextResponse.json(
      { error: "Failed to fetch DHL rates", message: error.message },
      { status: 500 }
    );
  }
}
