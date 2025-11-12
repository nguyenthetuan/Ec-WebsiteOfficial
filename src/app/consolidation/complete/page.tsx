"use client";

import { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Loading from "@/components/UI/Loading";
import axios from "axios";

export default function ConsolidationCompletePage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [status, setStatus] = useState<"processing" | "success" | "error">("processing");
  const [message, setMessage] = useState("Processing your order...");

  useEffect(() => {
    const completeConsolidation = async () => {
      try {
        // Lấy data từ sessionStorage (đã lưu trước khi redirect đến PayPal)
        const pendingDataStr = sessionStorage.getItem("pendingConsolidation");
        
        if (!pendingDataStr) {
          setStatus("error");
          setMessage("No pending consolidation found. Please try again.");
          setTimeout(() => {
            router.push("/account/warehouse");
          }, 3000);
          return;
        }

        const pendingData = JSON.parse(pendingDataStr);
        const {
          warehouseItemIds,
          totalCombineShippingCost,
          trackingNumber,
          shippingAddressId,
          paymentMethod,
        } = pendingData;

        // Kiểm tra orderCode từ URL (nếu có từ PayPal callback)
        const orderCode = searchParams.get("orderCode");

        // Gọi API combine-orders để xác nhận đơn hàng
        const response = await axios.post(
          `${process.env.NEXT_PUBLIC_BASE_URL}/api/OrderWarehouse/combine-orders`,
          {
            UserId: 7, // TODO: Get from auth context
            WarehouseItemIds: warehouseItemIds,
            TotalCombineShippingCost: totalCombineShippingCost,
            TrackingNumber: trackingNumber,
            ShippingAddressId: shippingAddressId,
            PaymentMethod: paymentMethod,
          },
          {
            headers: {
              "Content-Type": "application/json",
            },
          }
        );

        if (!response.data?.Success) {
          setStatus("error");
          setMessage(response.data?.Message || "Failed to complete order. Please contact support.");
          setTimeout(() => {
            router.push("/account/warehouse");
          }, 3000);
          return;
        }

        // Xóa sessionStorage sau khi thành công
        sessionStorage.removeItem("pendingConsolidation");

        const orderData = response.data.Data;
        const finalOrderCode = orderCode || orderData?.OrderCode || "";

        setStatus("success");
        setMessage("Order completed successfully!");

        // Redirect về trang thanks sau 2 giây
        setTimeout(() => {
          router.push(`/thanks?orderCode=${finalOrderCode}`);
        }, 2000);
      } catch (err: any) {
        console.error("Consolidation completion error:", err);
        setStatus("error");
        setMessage(err.response?.data?.Message || "An error occurred. Please try again.");
        setTimeout(() => {
          router.push("/account/warehouse");
        }, 3000);
      }
    };

    completeConsolidation();
  }, [router, searchParams]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 via-black to-gray-900">
      <div className="bg-black/50 border border-white/10 backdrop-blur-sm rounded-2xl shadow-2xl p-8 max-w-md w-full mx-4">
        <div className="text-center">
          {status === "processing" && (
            <>
              <Loading height={60} color="#06b6d4" />
              <h2 className="text-2xl font-bold text-white mt-6 pixel-font">
                Processing Order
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
                Order Completed!
              </h2>
              <p className="text-white/70 mt-2">{message}</p>
              <p className="text-white/50 mt-4 text-sm">
                Redirecting to order confirmation...
              </p>
            </>
          )}

          {status === "error" && (
            <>
              <div className="w-20 h-20 mx-auto bg-red-500/20 rounded-full flex items-center justify-center mb-4">
                <span className="text-5xl">✗</span>
              </div>
              <h2 className="text-2xl font-bold text-red-400 pixel-font">
                Error
              </h2>
              <p className="text-white/70 mt-2">{message}</p>
              <p className="text-white/50 mt-4 text-sm">
                Redirecting back to warehouse...
              </p>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

