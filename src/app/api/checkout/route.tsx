import { createOrder } from "@/lib/api/order";
import { createDHLShipment } from "@/lib/api/dhl";
import { DHLShipmentRequest } from "@/types/dhl";
import { NextResponse } from "next/server";
import { OrderDetail } from "@/types/order";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const orderDetail: OrderDetail = body;

    const result = await createOrder(orderDetail);

    if (!result?.Data) {
      return NextResponse.json(
        { success: false, message: "Failed to create order" },
        { status: 500 }
      );
    }
    let trackingNumber = null;
    const shippingMethodUpper = orderDetail.shippingMethod?.toUpperCase() || "";
    const isDHLShipping = shippingMethodUpper.includes("DHL") || 
                         shippingMethodUpper.includes("EXPRESS") ||
                         shippingMethodUpper.includes("DOMESTIC");

    if (isDHLShipping && body.products && body.products.length > 0 && body.shippingAddress) {
      try {
        
        const dhlShipmentRequest: DHLShipmentRequest = {
          orderId: result.Data.OrderId,
          orderCode: result.Data.OrderCode,
          receiver: {
            name: body.shippingAddress.fullName || body.shippingAddress.name || "Customer",
            postalCode: body.shippingAddress.postalCode || body.shippingAddress.zip || "700000",
            cityName: body.shippingAddress.city || "Ho Chi Minh City",
            countryCode: body.shippingAddress.countryCode || body.shippingAddress.country || "VN",
            addressLine1: body.shippingAddress.addressLine1 || body.shippingAddress.address || "123 Main Street",
            email: body.shippingAddress.email || "customer@example.com",
            phone: body.shippingAddress.phone || "+84-90-0000-000",
          },
          packages: body.products.map((product: any) => ({
            productName: (product.productName || product.name || "Product").substring(0, 100),
            description: (product.description || product.productName || "Product").substring(0, 100),
            quantity: product.quantity || 1,
            unitPrice: Math.max(1, Math.round((product.unitPrice || product.price || 0) / 25000)),
            weight: product.weight || 1,
            dimensions: {
              length: product.length || 30,
              width: product.width || 20,
              height: product.height || 10,
            },
          })),
          declaredValueCurrency: "USD",
          productCode: "P",
        };

        const dhlData = await createDHLShipment(dhlShipmentRequest);
        
        if (dhlData.success) {
          trackingNumber = dhlData.trackingNumber;
          console.log("Service Type:", dhlData.serviceType);

          if (trackingNumber) {
            try {
              const updateResponse = await fetch(`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000'}/api/Order/updateTracking`, {
                method: "POST",
                headers: {
                  "Content-Type": "application/json",
                },
                body: JSON.stringify({
                  orderId: result.Data.OrderId,
                  trackingNumber: trackingNumber,
                }),
              });

              if (!updateResponse.ok) {
                console.error("Failed to update tracking number in backend");
              }
            } catch (updateError) {
              console.error("Error updating tracking number:", updateError);
            }
          }
        }
      } catch (dhlError: any) {
        console.error("❌ Exception creating DHL shipment:", dhlError.message);
        console.error("Stack:", dhlError.stack);
      }
    } else {
      console.log("Has address:", !!body.shippingAddress);
    }

    return NextResponse.json({
      success: true,
      data: {
        ...result.Data,
        TrackingNumber: trackingNumber,
      },
    });
  } catch (error: any) {
    console.error("Checkout error:", error);
    return NextResponse.json(
      { success: false, message: error.message },
      { status: 500 }
    );
  }
}
