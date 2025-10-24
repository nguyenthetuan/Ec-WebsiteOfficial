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
}

export default function PayPalButton({ 
  amount, 
  onSuccess, 
  onError, 
  disabled = false,
  className = ""
}: PayPalButtonProps) {
  const [{ isPending }] = usePayPalScriptReducer();
  const [isLoading, setIsLoading] = useState(false);

  const createOrder = async (data: any, actions: any) => {
    try {
      setIsLoading(true);
      const internalOrderId = `ORDER_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
      const result = await createPayPalOrder({
        amount: amount.toFixed(2),
        referenceId: internalOrderId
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
      setIsLoading(true);
      
      // Capture the PayPal order first
      const result = await capturePayPalOrder(data.orderID);

      if (result.success) {
        onSuccess?.(data.orderID);
        // Redirect directly to thanks page
        window.location.href = `/thanks?orderId=PAYPAL_${data.orderID}&orderCode=PAYPAL_${data.orderID}`;
      } else {
        onError?.(result.error || "Payment capture failed");
      }
    } catch (error: any) {
      console.error("PayPal capture error:", error);
      onError?.(error?.message || "Payment capture failed");
    } finally {
      setIsLoading(false);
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
