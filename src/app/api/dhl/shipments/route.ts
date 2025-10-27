import { NextRequest, NextResponse } from 'next/server';
import { createDHLShipment, getDHLTracking } from '@/lib/api/dhl';
import { DHLShipmentRequest } from '@/types/dhl';

export async function POST(request: NextRequest) {
  try {
    const body: DHLShipmentRequest = await request.json();

    if (!body.orderCode || !body.receiver || !body.packages || body.packages.length === 0) {
      return NextResponse.json(
        { error: 'Missing required fields: orderCode, receiver, packages' },
        { status: 400 }
      );
    }

    const result = await createDHLShipment(body);

    return NextResponse.json(result, { status: 200 });
  } catch (error: any) {
    console.error('Error in shipments POST:', error);
    return NextResponse.json(
      { error: 'Failed to create DHL shipment', message: error.message },
      { status: 500 }
    );
  }
}

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const trackingNumber = searchParams.get('trackingNumber');

    if (!trackingNumber) {
      return NextResponse.json(
        { error: 'Missing trackingNumber parameter' },
        { status: 400 }
      );
    }

    const result = await getDHLTracking(trackingNumber);

    return NextResponse.json(result, { status: 200 });
  } catch (error: any) {
    console.error('Error in shipments GET:', error);
    return NextResponse.json(
      { error: 'Failed to fetch DHL tracking', message: error.message },
      { status: 500 }
    );
  }
}
