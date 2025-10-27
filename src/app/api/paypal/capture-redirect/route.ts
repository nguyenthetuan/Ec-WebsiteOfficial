import { NextRequest, NextResponse } from 'next/server';
import { createDHLShipment } from '@/lib/api/dhl';
import { DHLShipmentRequest } from '@/types/dhl';
import { capturePayPalOrder } from '@/lib/api/paypal';
import { getOrderByCode, updateTracking, clearCustomerNote } from '@/lib/api/order';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const token = searchParams.get('token'); 
    const captureData = await capturePayPalOrder(token);

    const responseData = captureData;

    let orderId = '';
    let orderCode = token;

    orderId = responseData.Data?.OrderId.toString();
    orderCode = responseData.Data?.OrderCode;
    
    let trackingNumber = '';
    try {
      const orderData = await getOrderByCode(orderCode);
      if (orderData && (orderData as any).Order) {
        const order = (orderData as any).Order;
        const customerNote = order.CustomerNote;
        
        if (customerNote) {
          const orderInfo = JSON.parse(customerNote);
          const shippingMethod = orderInfo.shippingMethod;
          const isDHLShipping = shippingMethod.toUpperCase().includes('DHL') || 
                               shippingMethod.toUpperCase().includes('EXPRESS') ||
                               shippingMethod.toUpperCase().includes('DOMESTIC');
          

          if (isDHLShipping && orderInfo.products && orderInfo.products.length > 0 && orderInfo.shippingAddress) {
            const shippingAddr = orderInfo.shippingAddress;

            const dhlRequest: DHLShipmentRequest = {
              orderId: parseInt(orderId.toString()),
              orderCode: orderCode,
              receiver: {
                name: shippingAddr.fullName || shippingAddr.name || "Customer",
                postalCode: shippingAddr.postalCode || shippingAddr.zip || "700000",
                cityName: shippingAddr.city || "Ho Chi Minh City",
                countryCode: shippingAddr.countryCode || shippingAddr.country || "VN",
                addressLine1: shippingAddr.addressLine1 || shippingAddr.address || "123 Main Street",
                email: shippingAddr.email || "customer@example.com",
                phone: shippingAddr.phone || "+84-90-0000-000",
              },
              packages: orderInfo.products.map((product: any) => ({
                productName: (product.productName || product.name || "Product").substring(0, 100),
                description: (product.description || product.productName || "Product").substring(0, 100),
                quantity: product.quantity || 1,
                unitPrice: Math.max(1, Math.round((product.unitPrice || 0) / 25000)),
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

            const dhlData = await createDHLShipment(dhlRequest);

            if (dhlData.success) {
              trackingNumber = dhlData.trackingNumber;
              await updateTracking(orderId, trackingNumber);
              await clearCustomerNote(orderId);
            } else {
              console.error('DHL shipment failed:', dhlData);
            }
          } else {
            if (!orderInfo.shippingAddress) console.log('  - No shipping address');
          }
        }
      } else {
        console.error('Order not found or invalid response:', orderData);
      }
    } catch (dhlError: any) {
      console.error(' Error details:', {
        orderCode,
        orderId,
        error: dhlError
      });
    }
    const thanksUrl = new URL('/thanks', request.url);
    thanksUrl.searchParams.set('orderId', orderId.toString());
    thanksUrl.searchParams.set('orderCode', orderCode);
    if (trackingNumber) {
      thanksUrl.searchParams.set('trackingNumber', trackingNumber);
    }
    thanksUrl.searchParams.set('paypal', 'true');
    return NextResponse.redirect(thanksUrl);

  } catch (error: any) {
    console.error('PayPal capture error:', error);
    return NextResponse.redirect(new URL('/cart?error=unknown', request.url));
  }
}

