import { NextRequest, NextResponse } from 'next/server';

export async function GET(request: NextRequest) {
  try {
    // 🔑 Get credentials from server-side env
    const apiKey = process.env.NEXT_PUBLIC_DHL_API_KEY;
    const apiSecret = process.env.NEXT_PUBLIC_DHL_API_SECRET;
    const accountNumber = process.env.NEXT_PUBLIC_DHL_ACCOUNT_NUMBER;

    // 🧪 MOCK MODE: Return fake data for testing UI
    // ⚠️ Remove this block when you have real DHL credentials
    const isMockMode = !apiKey || !apiSecret || 
                       apiKey === "demo_api_key" || 
                       apiKey === "your_api_key_here" ||
                       accountNumber === "123456789" || 
                       accountNumber === "987654321";
    
    if (isMockMode) {
      console.log("🧪 MOCK MODE: Using fake DHL data (no real API call)");
      return NextResponse.json({
        products: [
          {
            productName: "DHL Express Worldwide",
            productCode: "P",
            localProductCode: "P",
            totalPrice: { amount: "45.50", currency: "USD" },
            weight: { volumetric: 2.5, provided: 2 },
            deliveryTime: "2025-10-25T12:00:00",
            pickupCutoffTime: "2025-10-23T17:00:00",
            networkTypeCode: "DD"
          },
          {
            productName: "DHL Express 12:00",
            productCode: "Y",
            localProductCode: "Y",
            totalPrice: { amount: "68.90", currency: "USD" },
            weight: { volumetric: 2.5, provided: 2 },
            deliveryTime: "2025-10-24T12:00:00",
            pickupCutoffTime: "2025-10-23T17:00:00",
            networkTypeCode: "DD"
          },
          {
            productName: "DHL Express Economy Select",
            productCode: "W",
            localProductCode: "W",
            totalPrice: { amount: "32.75", currency: "USD" },
            weight: { volumetric: 2.5, provided: 2 },
            deliveryTime: "2025-10-26T18:00:00",
            pickupCutoffTime: "2025-10-23T17:00:00",
            networkTypeCode: "DD"
          }
        ]
      });
    }

    if (!apiKey || !apiSecret) {
      return NextResponse.json(
        { error: 'DHL API credentials not configured' },
        { status: 500 }
      );
    }

    // 🔐 Create Basic Auth
    const basicAuth = Buffer.from(`${apiKey}:${apiSecret}`).toString('base64');

    // 📝 Get query parameters from client request
    const { searchParams } = new URL(request.url);
    const originPostalCode = searchParams.get('originPostalCode') || '1000001';
    const originCityName = searchParams.get('originCityName') || 'Tokyo';
    const destinationPostalCode = searchParams.get('destinationPostalCode') || '700000';
    const destinationCityName = searchParams.get('destinationCityName') || 'Ho Chi Minh City';
    const destinationCountryCode = searchParams.get('destinationCountryCode') || 'VN';
    const weight = searchParams.get('weight') || '2';
    const length = searchParams.get('length') || '30';
    const width = searchParams.get('width') || '20';
    const height = searchParams.get('height') || '10';
    const plannedShippingDate = searchParams.get('plannedShippingDate') || new Date().toISOString().split('T')[0];

    // 🌐 Build DHL API URL
    const dhlUrl = new URL('https://api-mock.dhl.com/mydhlapi/rates');
    dhlUrl.searchParams.append('accountNumber', accountNumber || '');
    dhlUrl.searchParams.append('originCountryCode', 'JP');
    dhlUrl.searchParams.append('originPostalCode', originPostalCode);
    dhlUrl.searchParams.append('originCityName', originCityName);
    dhlUrl.searchParams.append('destinationCountryCode', destinationCountryCode);
    dhlUrl.searchParams.append('destinationPostalCode', destinationPostalCode);
    dhlUrl.searchParams.append('destinationCityName', destinationCityName);
    dhlUrl.searchParams.append('weight', weight);
    dhlUrl.searchParams.append('length', length);
    dhlUrl.searchParams.append('width', width);
    dhlUrl.searchParams.append('height', height);
    dhlUrl.searchParams.append('plannedShippingDate', plannedShippingDate);
    dhlUrl.searchParams.append('isCustomsDeclarable', 'true');
    dhlUrl.searchParams.append('unitOfMeasurement', 'metric');

    console.log('🚚 Calling DHL API:', dhlUrl.toString());

    // 📨 Call DHL API from server-side (no CORS issue)
    const response = await fetch(dhlUrl.toString(), {
      method: 'GET',
      headers: {
        'Authorization': `Basic ${basicAuth}`,
        'Content-Type': 'application/json',
        'Accept': 'application/json',
        'Message-Reference': `SUMIX-${Date.now()}`,
        'Message-Reference-Date': new Date().toISOString(),
        'Plugin-Name': 'Sumix',
        'Plugin-Version': '1.0.0',
        'Shipping-System-Platform-Name': 'Sumix',
        'Shipping-System-Platform-Version': '1.0.0',
        'Webstore-Platform-Name': 'Next.js',
        'Webstore-Platform-Version': '14.0',
      },
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error('❌ DHL API Error:', errorText);
      return NextResponse.json(
        { error: `DHL API error: ${response.status}`, details: errorText },
        { status: response.status }
      );
    }

    const data = await response.json();
    console.log('✅ DHL API Success:', data);

    // ✅ Return data to frontend
    return NextResponse.json(data);

  } catch (error: any) {
    console.error('❌ Server Error:', error);
    return NextResponse.json(
      { error: 'Failed to fetch DHL rates', message: error.message },
      { status: 500 }
    );
  }
}

