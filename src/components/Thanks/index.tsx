"use client";

import ProductOrderList from "@/components/Thanks/ProductOrderList";
import Loading from "@/components/UI/Loading";
import { formatDateTime } from "@/utils";
import axios from "axios";
import { CheckCircle, Copy } from "lucide-react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import useSWR from "swr";

const fetcher = async (url: string) => {
  const res = await axios.get(url);
  return res.data;
};

export default function Thanks() {
  const searchParams = useSearchParams();
  const orderCode = searchParams.get("orderCode");
  const deliType = searchParams.get("deliType");
  console.log("deliType111", deliType);
  const [isProcessingConsolidation, setIsProcessingConsolidation] =
    useState(false);
  const [consolidationError, setConsolidationError] = useState<string | null>(
    null
  );

  // Xử lý consolidation order nếu có trong sessionStorage
  // useEffect(() => {
  //   const processConsolidation = async () => {
  //     const pendingDataStr = sessionStorage.getItem("pendingConsolidation");

  //     if (!pendingDataStr) return; // Không phải consolidation order

  //     setIsProcessingConsolidation(true);

  //     try {
  //       const pendingData = JSON.parse(pendingDataStr);
  //       const {
  //         warehouseItemIds,
  //         totalCombineShippingCost,
  //         trackingNumber,
  //         shippingAddressId,
  //         paymentMethod,
  //       } = pendingData;

  //       // Gọi API combine-orders để xác nhận đơn hàng
  //       const response = await axios.post(
  //         `${process.env.NEXT_PUBLIC_BASE_URL}/api/OrderWarehouse/combine-orders`,
  //         {
  //           UserId: 7, // TODO: Get from auth context
  //           WarehouseItemIds: warehouseItemIds,
  //           TotalCombineShippingCost: totalCombineShippingCost,
  //           TrackingNumber: trackingNumber,
  //           ShippingAddressId: shippingAddressId,
  //           PaymentMethod: paymentMethod,
  //         },
  //         {
  //           headers: {
  //             "Content-Type": "application/json",
  //           },
  //         }
  //       );

  //       if (!response.data?.Success) {
  //         setConsolidationError(
  //           response.data?.Message || "Failed to complete order"
  //         );
  //         return;
  //       }

  //       // Xóa sessionStorage sau khi thành công
  //       sessionStorage.removeItem("pendingConsolidation");

  //       // Reload page để fetch order mới với orderCode từ response
  //       const newOrderCode = response.data.Data?.OrderCode || orderCode;
  //       if (newOrderCode && newOrderCode !== orderCode) {
  //         window.location.href = `/thanks?orderCode=${newOrderCode}`;
  //       }
  //     } catch (err: any) {
  //       console.error("Consolidation completion error:", err);
  //       setConsolidationError(
  //         err.response?.data?.Message || "An error occurred"
  //       );
  //     } finally {
  //       setIsProcessingConsolidation(false);
  //     }
  //   };

  //   processConsolidation();
  // }, [orderCode]);

  const { data, error, isLoading } = useSWR(
    orderCode ? `/api/order?orderCode=${orderCode}` : null,
    fetcher,
    {
      revalidateOnFocus: false,
      dedupingInterval: 30000,
    }
  );

  if (isLoading || isProcessingConsolidation)
    return (
      <div className="flex items-center justify-center h-[50vh]">
        <div className="text-center">
          <Loading />
          {isProcessingConsolidation && (
            <p className="text-white/70 mt-4">
              Processing your consolidation order...
            </p>
          )}
        </div>
      </div>
    );

  // if (error || !data || !data.Data) {
  //   return (
  //     <div className="flex items-center justify-center h-[50vh]">
  //       <div className="text-center text-white">
  //         <p className="text-xl mb-4">Failed to load order details</p>
  //         <Link href="/">
  //           <button className="bg-cyan-500 text-black px-6 py-3 rounded-lg">
  //             Back to Home
  //           </button>
  //         </Link>
  //       </div>
  //     </div>
  //   );
  // }

  const orderDetail = data?.data?.Order;
  const products = data?.data?.Products;

  console.log("Order detail: ", data?.data);

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 relative z-10">
      <div className="backdrop-blur-sm rounded-2xl shadow-lg p-8 text-center bg-black/30 border border-white/10">
        {/* Error Message nếu consolidation fail */}
        {consolidationError && (
          <div className="mb-6 p-4 bg-red-500/20 border border-red-500/30 rounded-lg">
            <p className="text-red-400">{consolidationError}</p>
            <button
              onClick={() => (window.location.href = "/account/warehouse")}
              className="mt-2 px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600"
            >
              Back to Warehouse
            </button>
          </div>
        )}

        {/* Success Icon */}
        <CheckCircle className="w-24 h-24 text-green-400 mx-auto mb-6 animate-bounce" />

        <h1 className="text-4xl font-bold mb-4 pixel-font text-white">
          Thank you for your purchase!
        </h1>
        <p className="text-lg mb-8 text-white/80">
          Your order has been placed successfully.
        </p>

        {/* Order Details */}
        {orderDetail ? (
          <div className="space-y-4 mb-8 text-left p-6 rounded-lg bg-white/5 border border-white/10">
            <div className="flex items-center justify-between">
              <span className="text-white/60">Order Number:</span>
              <div className="flex items-center space-x-2">
                <span className="font-bold pixel-font text-white">
                  {orderDetail.OrderCode}
                </span>
                <button className="text-white/60 hover:text-cyan-400">
                  <Copy className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <span className="text-white/60">Purchase Date:</span>
              <span className="font-bold text-white">
                {formatDateTime(orderDetail.CreatedDate)}
              </span>
            </div>

            <div className="flex items-center justify-between">
              <span className="text-white/60">Total Amount:</span>
              <span className="font-bold text-xl neo-gradient pixel-font text-white">
                ${orderDetail.TotalAmount.toLocaleString()}
              </span>
            </div>

            {/* <div className="flex items-center justify-between">
              <span className="text-white/60">Shipping Service:</span>
              <span className="font-bold text-white">
                {orderDetail.ShippingMethod}
              </span>
            </div> */}
          </div>
        ) : (
          <div className="flex items-center justify-center my-20">
            <Loading />
          </div>
        )}

        {/* Points Earned */}
        {/* <div className="bg-gradient-to-r from-green-500/20 to-emerald-500/20 border border-green-500/30 rounded-lg p-4 mb-8">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-gradient-to-r from-green-500 to-emerald-500 rounded-full flex items-center justify-center">
              <span className="text-black font-bold text-lg">🎉</span>
            </div>
            <div>
              <h3 className="text-lg font-bold text-green-400 pixel-font">
                Points Earned!
              </h3>
              <p className="text-white/80">
                You earned{" "}
                <span className="font-bold text-green-400">689 points</span>{" "}
                from this purchase
              </p>
              <p className="text-sm text-white/60">
                ≈ $6.89 USD value • Use in your next order
              </p>
            </div>
          </div>
        </div> */}
        

        {/* Order Summary */}
        <h2 className="text-2xl font-bold mb-6 pixel-font text-white">
          Order Summary
        </h2>

        {products && <ProductOrderList products={products} />}

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          {deliType === "direct" ? (
            <Link href="/account/orders">
              <button className="hover-lift press focus-glow ring-0 bg-gradient-to-r from-cyan-500 to-blue-500 text-black py-4 px-6 rounded-lg text-lg font-bold hover:from-cyan-400 hover:to-blue-400 transition-colors pixel-button">
                View purchase history
              </button>
            </Link>
          ) : (
            <Link href="/account/warehouse">
              <button className="hover-lift press focus-glow ring-0 bg-gradient-to-r from-cyan-500 to-blue-500 text-black py-4 px-6 rounded-lg text-lg font-bold hover:from-cyan-400 hover:to-blue-400 transition-colors pixel-button">
                View your warehouse inventory
              </button>
            </Link>
          )}
          <Link href="/">
            <button className="hover-lift press focus-glow ring-0 bg-white/10 text-white py-4 px-6 rounded-lg text-lg font-bold hover:bg-white/20 transition-colors pixel-button">
              Back to home
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
}
