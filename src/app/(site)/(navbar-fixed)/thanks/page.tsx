import ProductOrderList from "@/components/Thanks/ProductOrderList";
import Loading from "@/components/UI/Loading";
import { getOrderDetail } from "@/lib/api/order";
import { Product } from "@/types/product";
import { formatDateTime } from "@/utils";
import Link from "next/link";

interface Props {
  searchParams: {
    orderId: string;
  };
}

interface DataResponse {
  Order: {
    OrderCode: string;
    CreatedDate: string;
    GrandTotal: number;
    ShippingMethod: string;
  };
  Products: Product[];
}

import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Thank You for Your Order | Pakku",
  description:
    "Your order was placed successfully. You can view your order details and shipping information below.",
  robots: { index: false, follow: false },
};

export async function ThanksPage({ searchParams }: Props) {
  const params = await searchParams;

  const { orderId = "0" } = params;

  const data = (await getOrderDetail(orderId)) as DataResponse;

  const orderDetail = await data.Order;
  const products = await data.Products;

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

export default ThanksPage;
