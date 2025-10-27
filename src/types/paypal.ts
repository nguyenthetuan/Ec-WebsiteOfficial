
export interface PayPalOrderRequest {
    amount: string;
    referenceId?: string;
    userId?: number;
    shippingAddress?: any;
    billingAddress?: any;
    products?: Array<{
      productId: number;
      quantity: number;
      unitPrice: number;
      totalPrice: number;
    }>;
    shippingMethod?: string;
    shippingCost?: number;
    paymentMethod?: string;
  }
  
  export interface PayPalOrderResponse {
    orderId: string;
    links: Array<{
      href: string;
      rel: string;
      method?: string;
    }>;
    error?: string;
  }
  
  export interface PayPalCaptureResponse {
    success: boolean;
    status: string;
    data: {
      status: string;
      id?: string;
      purchase_units?: Array<{
        reference_id?: string;
        payments?: string;
      }>;
    };
    error?: string;
  }
  