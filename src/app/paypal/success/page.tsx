"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { capturePayPalOrder } from "@/lib/api/paypal";

export default function PayPalSuccess() {
  const searchParams = useSearchParams();
  const [status, setStatus] = useState<"loading" | "success" | "error">("loading");
  const [message, setMessage] = useState("");

  useEffect(() => {
    const handleCapture = async () => {
      try {
        const token = searchParams.get("token");
        const payerId = searchParams.get("PayerID");
        
        if (!token) {
          throw new Error("Missing PayPal token");
        }

        console.log("PayPal success page - capturing order:", token);
        
        // Capture the PayPal order
        const result = await capturePayPalOrder(token);
        
        console.log("Capture result:", result);

        if (result.success) {
          setStatus("success");
          setMessage("Payment successful! Redirecting...");
          
          // Redirect to thanks page
          setTimeout(() => {
            window.location.href = `/thanks?orderId=${token}&orderCode=${token}`;
          }, 2000);
        } else {
          throw new Error(result.error || "Payment capture failed");
        }
      } catch (error: any) {
        console.error("PayPal capture error:", error);
        setStatus("error");
        setMessage(error.message || "Payment failed");
      }
    };

    handleCapture();
  }, [searchParams]);

  return (
    <div className="min-h-screen bg-gray-900 flex items-center justify-center">
      <div className="bg-white rounded-lg p-8 max-w-md w-full mx-4">
        <div className="text-center">
          {status === "loading" && (
            <>
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto mb-4"></div>
              <h2 className="text-xl font-semibold text-gray-800 mb-2">Processing Payment...</h2>
              <p className="text-gray-600">Please wait while we confirm your payment.</p>
            </>
          )}
          
          {status === "success" && (
            <>
              <div className="text-green-500 text-6xl mb-4">✓</div>
              <h2 className="text-xl font-semibold text-gray-800 mb-2">Payment Successful!</h2>
              <p className="text-gray-600">{message}</p>
            </>
          )}
          
          {status === "error" && (
            <>
              <div className="text-red-500 text-6xl mb-4">✗</div>
              <h2 className="text-xl font-semibold text-gray-800 mb-2">Payment Failed</h2>
              <p className="text-gray-600">{message}</p>
              <button 
                onClick={() => window.location.href = "/cart"}
                className="mt-4 bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
              >
                Return to Cart
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
