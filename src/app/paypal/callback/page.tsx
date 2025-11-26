"use client";

import { useEffect, useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Loading from "@/components/UI/Loading";

function PayPalCallbackContent() {
  const searchParams = useSearchParams();
  const [status, setStatus] = useState<"processing" | "success" | "error" | "cancelled">("processing");

  useEffect(() => {
    const paymentStatus = searchParams.get("status");
    const orderCode = searchParams.get("orderCode");
    const paymentId = searchParams.get("paymentId");
    const token = searchParams.get("token");
    const payerId = searchParams.get("PayerID");
    const paymentType = searchParams.get("type"); // warehouse_bill, consolidation, hoặc null (order payment)

    // Xác định trạng thái thanh toán
    if (paymentStatus === "success" || (token && payerId)) {
      setStatus("success");
      // setMessage("Payment completed successfully!");

      // Gửi message về parent window (nếu là popup)
      if (window.opener && !window.opener.closed) {
        window.opener.postMessage(
          {
            type: "PAYPAL_PAYMENT_SUCCESS",
            orderCode: orderCode || "",
            paymentId: paymentId || token,
            paymentType: paymentType || "",
          },
          window.location.origin
        );
        
        // Tự động đóng popup sau 2 giây
        setTimeout(() => {
          window.close();
        }, 2000);
      } else {
        // Nếu không phải popup (redirect trực tiếp), xử lý redirect theo payment type
        setTimeout(() => {
          if (paymentType === "warehouse_bill" || paymentType === "consolidation") {
            // Redirect về trang warehouse khi thanh toán warehouse bill hoặc consolidation
            window.location.href = "/account/warehouse?payment=success";
          } else {
            // Redirect về thanks page cho order payment thông thường
            window.location.href = `/thanks?orderCode=${orderCode || ""}`;
          }
        }, 2000);
      }
    } else if (paymentStatus === "cancelled" || searchParams.get("cancelled") === "true") {
      setStatus("cancelled");

      if (window.opener && !window.opener.closed) {
        window.opener.postMessage(
          {
            type: "PAYPAL_PAYMENT_CANCELLED",
          },
          window.location.origin
        );
        
        setTimeout(() => {
          window.close();
        }, 2000);
      } else {
        setTimeout(() => {
          window.location.href = "/account/warehouse";
        }, 2000);
      }
    } else if (paymentStatus === "error") {
      setStatus("error");

      // Gửi message về parent window (nếu là popup)
      if (window.opener && !window.opener.closed) {
        window.opener.postMessage(
          {
            type: "PAYPAL_PAYMENT_FAILED",
            message: searchParams.get("message") || "Payment failed",
          },
          window.location.origin
        );
        
        // Tự động đóng popup sau 3 giây
        setTimeout(() => {
          window.close();
        }, 3000);
      } else {
        // Nếu không phải popup, redirect về warehouse hoặc cart
        setTimeout(() => {
          window.location.href = "/account/warehouse";
        }, 3000);
      }
    } else {
      setStatus("error");

      if (window.opener && !window.opener.closed) {
        window.opener.postMessage(
          {
            type: "PAYPAL_PAYMENT_FAILED",
            message: "Invalid payment status",
          },
          window.location.origin
        );
        
        setTimeout(() => {
          window.close();
        }, 3000);
      } else {
        setTimeout(() => {
          window.location.href = "/account/warehouse";
        }, 3000);
      }
    }
  }, [searchParams]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 via-black to-gray-900">
      <Loading />
    </div>
  );
}

export default function PayPalCallback() {
  return (
    <Suspense fallback={
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 via-black to-gray-900">
        <Loading />
      </div>
    }>
      <PayPalCallbackContent />
    </Suspense>
  );
}

