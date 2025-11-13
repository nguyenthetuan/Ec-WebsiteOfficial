import { NextRequest, NextResponse } from "next/server";
import axios from "axios";
import { createDHLShipment } from "@/lib/api/dhl";
import { DHLShipmentRequest } from "@/types/dhl";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const token = searchParams.get('token'); // PayPal Order ID
    const referenceId = searchParams.get('referenceId'); // Reference ID from create-order
    const userId = searchParams.get('userId'); // User ID
    
    // Check if this is a consolidation shipment payment
    // If referenceId starts with "CONSOL-", it's a consolidation shipment
    if (referenceId && referenceId.startsWith('CONSOL-')) {
      // This is a consolidation shipment payment
      // Capture PayPal payment first
      const captureResponse = await axios.post(
        `${process.env.NEXT_PUBLIC_BASE_URL}/api/PayPal/capture-order/${token}`
      );

      if (!captureResponse.data?.Success) {
        console.error('PayPal capture failed:', captureResponse.data);
        return NextResponse.redirect(new URL('/account/warehouse?error=payment_failed', request.url));
      }

      // Note: Tracking number is stored in sessionStorage on client-side (saved when DHL shipment was created)
      // We'll redirect to warehouse page and client will handle combining orders with tracking number
      // This is because we don't have access to sessionStorage in server-side route
      const warehouseUrl = new URL('/account/warehouse', request.url);
      warehouseUrl.searchParams.set('paypalSuccess', 'true');
      warehouseUrl.searchParams.set('token', token);
      warehouseUrl.searchParams.set('referenceId', referenceId);
      if (userId) {
        warehouseUrl.searchParams.set('userId', userId);
      }
      return NextResponse.redirect(warehouseUrl);
    }
    
    // Determine if this is a Direct International Shipping order
    // First, try to get order by referenceId (OrderCode) to check delivery method
    let isDirectShipping = false;
    let orderDataForCheck = null;
    
    try {
      // Try to find order by referenceId (OrderCode) to check delivery method
      if (referenceId) {
        console.log("=== Checking order delivery method ===");
        console.log("ReferenceId (OrderCode):", referenceId);
        
        const orderCheckResponse = await axios.get(
          `${process.env.NEXT_PUBLIC_BASE_URL}/api/Order/GetOrderByCode/${referenceId}`
        );
        
        orderDataForCheck = orderCheckResponse.data?.Data?.Order || orderCheckResponse.data?.data?.Order;
        if (orderDataForCheck) {
          const deliveryMethod = orderDataForCheck.DeliveryMethod?.toLowerCase();
          isDirectShipping = deliveryMethod === "direct" || deliveryMethod === "1";
          console.log("✅ Order found - DeliveryMethod:", deliveryMethod, "isDirectShipping:", isDirectShipping);
          console.log("Order PaymentStatus:", orderDataForCheck.PaymentStatus);
        } else {
          console.warn("⚠️ Order data not found in response");
        }
      } else {
        console.warn("⚠️ No referenceId provided, cannot check delivery method");
      }
    } catch (error: any) {
      console.error("❌ Could not check order delivery method:", error.message);
      console.error("Error details:", error.response?.data || error);
    }

    // Capture PayPal payment
    // Use capture-direct-order for Direct International Shipping, otherwise use warehouse API
    let captureResponse;
    if (isDirectShipping && referenceId && token) {
      console.log("=== Using capture-direct-order for Direct International Shipping ===");
      console.log("Token (PayPal Order ID):", token);
      console.log("ReferenceId (OrderCode):", referenceId);
      
      try {
        captureResponse = await axios.post(
          `${process.env.NEXT_PUBLIC_BASE_URL}/api/PayPal/capture-direct-order`,
          null,
          {
            params: {
              token: token, // PayPal Order ID
              referenceId: referenceId // OrderCode
            }
          }
        );
        console.log("✅ capture-direct-order response:", captureResponse.data);
      } catch (error: any) {
        console.error("❌ capture-direct-order failed:", error.message);
        console.error("Error details:", error.response?.data || error);
        throw error;
      }
    } else {
      console.log("=== Using capture-paypal for Warehouse order ===");
      console.log("isDirectShipping:", isDirectShipping, "referenceId:", referenceId, "token:", token);
      captureResponse = await axios.post(
        `${process.env.NEXT_PUBLIC_BASE_URL}/api/OrderWarehouse/capture-paypal/${token}`
      );
    }

    if (!captureResponse.data?.Success) {
      console.error("PayPal capture failed:", captureResponse.data);
      return NextResponse.redirect(
        new URL("/cart?error=payment_failed", request.url)
      );
    }

    const responseData = captureResponse.data.Data;
    const orderId = responseData.OrderId?.toString() || "";
    const orderCode =
      responseData.OrderCode || responseData.PayPalOrderId || referenceId || token;
    let trackingNumber = responseData.TrackingNumber || "";

    console.log("=== PayPal Capture Success ===");
    console.log("OrderId:", orderId);
    console.log("OrderCode:", orderCode);
    console.log("PaymentStatus:", responseData.PaymentStatus || "N/A");

    // Create DHL shipment and get tracking number
    try {
      console.log("Fetching order details...");
      const orderResponse = await axios.get(
        `${process.env.NEXT_PUBLIC_BASE_URL}/api/Order/getOrderDetail`,
        {
          params: { orderId: orderId },
        }
      );

      const orderData =
        orderResponse.data?.Data?.Order || orderResponse.data?.data?.Order;
      const orderDetails =
        orderResponse.data?.Data?.Products ||
        orderResponse.data?.data?.Products ||
        [];

      console.log("Order DeliveryMethod:", orderData?.DeliveryMethod);
      console.log("Order details count:", orderDetails.length);

      // Check if Direct Ship (case insensitive)
      const deliveryMethod = orderData?.DeliveryMethod?.toLowerCase();
      if (deliveryMethod === "direct") {
        console.log("=== Creating DHL Shipment for Direct Ship ===");

        // Get shipping address
        const addressResponse = await axios.get(
          `${process.env.NEXT_PUBLIC_BASE_URL}/api/Location/${orderData.ShippingAddressId}`
        );

        const shippingAddr =
          addressResponse.data?.Data || addressResponse.data?.data;
        console.log(
          "Shipping address loaded:",
          shippingAddr?.FullName || shippingAddr?.Name
        );

        if (shippingAddr && orderDetails.length > 0) {
          const dhlRequest: DHLShipmentRequest = {
            orderId: parseInt(orderId),
            orderCode: orderCode,
            receiver: {
              name: shippingAddr.FullName || shippingAddr.Name || "Customer",
              postalCode:
                shippingAddr.PostalCode || shippingAddr.Zip || "700000",
              cityName: shippingAddr.City || "Ho Chi Minh City",
              countryCode:
                shippingAddr.CountryCode || shippingAddr.Country || "VN",
              addressLine1:
                shippingAddr.AddressLine1 ||
                shippingAddr.Address ||
                "123 Main Street",
              email: shippingAddr.Email || "customer@example.com",
              phone: shippingAddr.Phone || "+84-90-0000-000",
            },
            packages: orderDetails.map((detail: any) => ({
              productName: (detail.ProductName || "Product").substring(0, 100),
              description: (detail.ProductName || "Product").substring(0, 100),
              quantity: detail.Quantity || 1,
              unitPrice: Math.max(
                1,
                Math.round((detail.UnitPrice || 0) / 25000)
              ),
              weight: 1,
              dimensions: {
                length: 30,
                width: 20,
                height: 10,
              },
            })),
            declaredValueCurrency: "USD",
            productCode: "P",
          };

          console.log("Calling DHL API...");
          const dhlData = await createDHLShipment(dhlRequest);
          console.log("DHL Response:", {
            success: dhlData.success,
            trackingNumber: dhlData.trackingNumber,
          });

          if (dhlData.success && dhlData.trackingNumber) {
            trackingNumber = dhlData.trackingNumber;
            console.log("✅ DHL Tracking Number:", trackingNumber);

            // Update tracking number in backend
            console.log("Updating tracking number in database...");
            const updateResult = await axios.post(
              `${process.env.NEXT_PUBLIC_BASE_URL}/api/OrderWarehouse/update-tracking`,
              {
                OrderId: parseInt(orderId),
                TrackingNumber: trackingNumber,
              }
            );
            console.log("✅ Tracking number saved to database");
          } else {
            console.error("❌ DHL did not return tracking number");
          }
        } else {
          console.error("❌ Missing shipping address or order details");
        }
      } else {
        console.log(
          "⚠️ Not a Direct Ship order, skipping DHL shipment creation"
        );
      }
    } catch (dhlError: any) {
      console.error("❌ DHL shipment creation error:", dhlError.message);
      console.error("Error details:", dhlError.response?.data || dhlError);
    }

    const thanksUrl = new URL("/thanks", request.url);
    thanksUrl.searchParams.set("orderId", orderId.toString());
    thanksUrl.searchParams.set("orderCode", orderCode);
    if (trackingNumber) {
      thanksUrl.searchParams.set("trackingNumber", trackingNumber);
    }
    thanksUrl.searchParams.set("paypal", "true");
    return NextResponse.redirect(thanksUrl);
  } catch (error: any) {
    console.error("PayPal capture error:", error);
    return NextResponse.redirect(new URL("/cart?error=unknown", request.url));
  }
}
