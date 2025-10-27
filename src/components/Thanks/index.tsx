"use client";

import ProductOrderList from "@/components/Thanks/ProductOrderList";
import Loading from "@/components/UI/Loading";
import { formatDateTime } from "@/utils";
import axios from "axios";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect } from "react";
import useSWR from "swr";

const fetcher = async (url: string) => {
  const res = await axios.get(url);
  return res.data;
};

export default function Thanks() {
  const searchParams = useSearchParams();
  const orderId = searchParams.get("orderId");
  const orderCode = searchParams.get("orderCode");
  const trackingNumber = searchParams.get("trackingNumber");
  const isPayPalOrder = searchParams.get("paypal") === "true";
  
  // Xác định API URL dựa trên loại thanh toán
  let apiUrl = null;
  if (isPayPalOrder && orderCode) {
    // PayPal: dùng orderCode
    apiUrl = `${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000'}/api/Order/GetOrderByCode/${orderCode}`;
  } else if (orderId) {
    // Thanh toán thường: dùng orderId
    apiUrl = `${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000'}/api/Order/getOrderDetail?orderId=${orderId}`;
  }

  const { data, error, isLoading } = useSWR(
    apiUrl,
    fetcher,
    { revalidateOnFocus: false, dedupingInterval: 30000 }
  );

  if (isLoading)
    return (
      <div className="flex items-center justify-center h-[50vh]">
        <Loading />
      </div>
    );

  if (error || !data || !data.Data) {
    return (
      <div className="flex items-center justify-center h-[50vh]">
        <div className="text-center text-white">
          <p className="text-xl mb-4">Failed to load order details</p>
          <Link href="/">
            <button className="bg-cyan-500 text-black px-6 py-3 rounded-lg">
              Back to Home
            </button>
          </Link>
        </div>
      </div>
    );
  }

  const orderDetail = data.Data.Order;
  const products = data.Data.Products;

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 relative z-10">
      <div className="backdrop-blur-sm rounded-2xl shadow-lg p-8 text-center bg-black/30 border border-white/10">
        {/* Success Icon */}
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="lucide lucide-check-circle w-24 h-24 text-green-400 mx-auto mb-6 animate-bounce"
        >
          <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
          <path d="m9 11 3 3L22 4"></path>
        </svg>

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
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="lucide lucide-copy w-4 h-4"
                  >
                    <rect
                      width="14"
                      height="14"
                      x="8"
                      y="8"
                      rx="2"
                      ry="2"
                    ></rect>
                    <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"></path>
                  </svg>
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
                ${orderDetail.GrandTotal.toLocaleString()}
              </span>
            </div>

            <div className="flex items-center justify-between">
              <span className="text-white/60">Shipping Service:</span>
              <span className="font-bold text-white">
                {orderDetail.ShippingMethod}
              </span>
            </div>

            {(trackingNumber || orderDetail.TrackingNumber) && (
              <div className="flex items-center justify-between border-t border-white/10 pt-4">
                <span className="text-white/60">DHL Tracking Number:</span>
                <div className="flex items-center space-x-2">
                  <span className="font-bold pixel-font text-cyan-400">
                    {trackingNumber || orderDetail.TrackingNumber}
                  </span>
                  <button 
                    onClick={() => {
                      const tracking = trackingNumber || orderDetail.TrackingNumber;
                      navigator.clipboard.writeText(tracking);
                      alert('Tracking number copied!');
                    }}
                    className="text-white/60 hover:text-cyan-400"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="lucide lucide-copy w-4 h-4"
                    >
                      <rect
                        width="14"
                        height="14"
                        x="8"
                        y="8"
                        rx="2"
                        ry="2"
                      ></rect>
                      <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"></path>
                    </svg>
                  </button>
                </div>
              </div>
            )}
          </div>
        ) : (
          <div className="flex items-center justify-center my-20">
            <Loading />
          </div>
        )}

        {/* Points Earned */}
        <div className="bg-gradient-to-r from-green-500/20 to-emerald-500/20 border border-green-500/30 rounded-lg p-4 mb-8">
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
        </div>

        {/* Order Summary */}
        <h2 className="text-2xl font-bold mb-6 pixel-font text-white">
          Order Summary
        </h2>

        {products && <ProductOrderList products={products} />}

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link href="/account/orders">
            <button className="hover-lift press focus-glow ring-0 bg-gradient-to-r from-cyan-500 to-blue-500 text-black py-4 px-6 rounded-lg text-lg font-bold hover:from-cyan-400 hover:to-blue-400 transition-colors pixel-button">
              View purchase history
            </button>
          </Link>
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
