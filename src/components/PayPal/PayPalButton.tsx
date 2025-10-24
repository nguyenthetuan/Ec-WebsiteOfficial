"use client";

import { PayPalButtons, usePayPalScriptReducer } from "@paypal/react-paypal-js";
import { useState } from "react";
import { createPayPalOrder, capturePayPalOrder } from "@/lib/api/paypal";

interface PayPalButtonProps {
  amount: number;
  onSuccess?: (orderId: string) => void;
  onError?: (error: string) => void;
  disabled?: boolean;
  className?: string;
  // Order information
  userId?: number;
  products?: Array<{
    productId: number;
    quantity: number;
    unitPrice: number;
    totalPrice: number;
  }>;
  shippingAddress?: any;
  billingAddress?: any;
  shippingMethod?: string;
  shippingCost?: number;
  paymentMethod?: string;
}

export default function PayPalButton({ 
  amount, 
  onSuccess, 
  onError, 
  disabled = false,
  className = "",
  userId = 1,
  products = [],
  shippingAddress = {},
  billingAddress = {},
  shippingMethod = "N/A",
  shippingCost = 0,
  paymentMethod = "PayPal"
}: PayPalButtonProps) {
  const [{ isPending }] = usePayPalScriptReducer();
  const [isLoading, setIsLoading] = useState(false);

  const createOrder = async (data: any, actions: any) => {
    try {
      setIsLoading(true);
      const internalOrderId = `ORDER_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
      const result = await createPayPalOrder({
        amount: amount.toFixed(2),
        referenceId: internalOrderId,
        userId,
        shippingAddress,
        billingAddress,
        products,
        shippingMethod,
        shippingCost,
        paymentMethod
      });

      if (result.orderId) {
        localStorage.setItem('pendingPayPalOrder', JSON.stringify({
          orderId: result.orderId,
          internalOrderId,
          amount
        }));
        
        return result.orderId;
      } else {
        throw new Error(result.error || "Failed to create PayPal order");
      }
    } catch (error: any) {
      console.error("PayPal order creation error:", error);
      onError?.(error?.message || "Failed to create PayPal order");
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  const onApprove = async (data: any, actions: any) => {
    try {
      console.log("PayPal onApprove called with orderID:", data.orderID);
      
      // Don't capture here - let PayPal redirect to success page
      // The success page will handle the capture
      console.log("PayPal approved, redirecting to success page");
      
      // Redirect to success page manually if PayPal doesn't redirect
      setTimeout(() => {
        window.location.href = `/paypal/success?token=${data.orderID}&PayerID=${data.payerID || 'PAYER123'}`;
      }, 1000);
      
    } catch (error: any) {
      console.error("PayPal onApprove error:", error);
      onError?.(error?.message || "PayPal approval failed");
    }
  };

  const handleError = (err: any) => {
    console.error("PayPal error:", err);
    onError?.(err?.message || "PayPal payment failed");
  };

  if (isPending) {
    return (
      <div className={`w-full bg-gray-200 text-gray-500 py-3 px-6 rounded-lg font-bold flex items-center justify-center space-x-2 ${className}`}>
        <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-gray-500"></div>
        <span>Loading PayPal...</span>
      </div>
    );
  }

  return (
    <div className={className}>
      <PayPalButtons
        createOrder={createOrder}
        onApprove={onApprove}
        onError={handleError}
        disabled={disabled}
        style={{
          layout: "vertical",
          color: "gold",
          shape: "rect",
          label: "paypal"
        }}
      />
    </div>
  );
}
