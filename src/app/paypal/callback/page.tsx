"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import Loading from "@/components/UI/Loading";

export default function PayPalCallback() {
  const searchParams = useSearchParams();
  const [status, setStatus] = useState<"processing" | "success" | "error" | "cancelled">("processing");
  const [message, setMessage] = useState("Processing payment...");

  useEffect(() => {
    const paymentStatus = searchParams.get("status");
    const orderCode = searchParams.get("orderCode");
    const paymentId = searchParams.get("paymentId");
    const token = searchParams.get("token");
    const payerId = searchParams.get("PayerID");

    // Xác định trạng thái thanh toán
    if (paymentStatus === "success" || (token && payerId)) {
      setStatus("success");
      setMessage("Payment completed successfully!");

      // Gửi message về parent window (nếu là popup)
      if (window.opener && !window.opener.closed) {
        window.opener.postMessage(
          {
            type: "PAYPAL_PAYMENT_SUCCESS",
            orderCode: orderCode || "",
            paymentId: paymentId || token,
          },
          window.location.origin
        );
        
        // Tự động đóng popup sau 2 giây
        setTimeout(() => {
          window.close();
        }, 2000);
      } else {
        // Nếu không phải popup (redirect trực tiếp), redirect thẳng về thanks page
        // Thanks page sẽ tự động xử lý consolidation order nếu có
        setTimeout(() => {
          window.location.href = `/thanks?orderCode=${orderCode || ""}`;
        }, 2000);
      }
    } else if (paymentStatus === "cancelled" || searchParams.get("cancelled") === "true") {
      setStatus("cancelled");
      setMessage("Payment was cancelled");

      // Gửi message về parent window (nếu là popup)
      if (window.opener && !window.opener.closed) {
        window.opener.postMessage(
          {
            type: "PAYPAL_PAYMENT_CANCELLED",
          },
          window.location.origin
        );
        
        // Tự động đóng popup sau 2 giây
        setTimeout(() => {
          window.close();
        }, 2000);
      } else {
        // Nếu không phải popup, redirect về warehouse hoặc cart
        setTimeout(() => {
          window.location.href = "/account/warehouse";
        }, 2000);
      }
    } else if (paymentStatus === "error") {
      setStatus("error");
      setMessage("Payment failed. Please try again.");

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
      // Nếu không có status rõ ràng, kiểm tra các params khác
      setStatus("error");
      setMessage("Invalid payment status");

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
      <div className="bg-black/50 border border-white/10 backdrop-blur-sm rounded-2xl shadow-2xl p-8 max-w-md w-full mx-4">
        <div className="text-center">
          {status === "processing" && (
            <>
              <Loading height={60} color="#06b6d4" />
              <h2 className="text-2xl font-bold text-white mt-6 pixel-font">
                Processing Payment
              </h2>
              <p className="text-white/70 mt-2">{message}</p>
            </>
          )}

          {status === "success" && (
            <>
              <div className="w-20 h-20 mx-auto bg-green-500/20 rounded-full flex items-center justify-center mb-4">
                <span className="text-5xl">✓</span>
              </div>
              <h2 className="text-2xl font-bold text-green-400 pixel-font">
                Payment Successful!
              </h2>
              <p className="text-white/70 mt-2">{message}</p>
              <p className="text-white/50 mt-4 text-sm">
                This window will close automatically...
              </p>
            </>
          )}

          {status === "cancelled" && (
            <>
              <div className="w-20 h-20 mx-auto bg-yellow-500/20 rounded-full flex items-center justify-center mb-4">
                <span className="text-5xl">⚠</span>
              </div>
              <h2 className="text-2xl font-bold text-yellow-400 pixel-font">
                Payment Cancelled
              </h2>
              <p className="text-white/70 mt-2">{message}</p>
              <p className="text-white/50 mt-4 text-sm">
                This window will close automatically...
              </p>
            </>
          )}

          {status === "error" && (
            <>
              <div className="w-20 h-20 mx-auto bg-red-500/20 rounded-full flex items-center justify-center mb-4">
                <span className="text-5xl">✗</span>
              </div>
              <h2 className="text-2xl font-bold text-red-400 pixel-font">
                Payment Failed
              </h2>
              <p className="text-white/70 mt-2">{message}</p>
              <p className="text-white/50 mt-4 text-sm">
                This window will close automatically...
              </p>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

