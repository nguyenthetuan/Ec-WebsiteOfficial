"use client";

import React, { useEffect, useState, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import axios from "axios";
import Loading from "@/components/UI/Loading";

function PaymentSuccessContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [status, setStatus] = useState<"init" | "capturing" | "combining" | "done" | "error">("init");

  useEffect(() => {
    const run = async () => {
      const paypalOrderId = searchParams.get("paypalOrderId") || searchParams.get("token") || "";
      const referenceId = searchParams.get("referenceId") || "";
      const payerId = searchParams.get("payerId") || searchParams.get("PayerID") || "";

      if (!paypalOrderId) {
        setStatus("error");
        return;
      }

      try {
        setStatus("capturing");

        // 1) Resume consolidation from sessionStorage
        const pendingRaw = typeof window !== "undefined" ? sessionStorage.getItem("pendingConsolidation") : null;
        if (!pendingRaw) {
          // If we can't find the pending payload, just go back to warehouse page
          setStatus("done");
          router.replace("/account/warehouse?paid=1");
          return;
        }

        const pending = JSON.parse(pendingRaw) as {
          warehouseItemIds: number[];
          totalCombineShippingCost: number;
          trackingNumber: string;
          shippingAddressId: number;
          paymentMethod: string;
          paypalOrderId: string;
          paypalReferenceId: string;
        };

        // 2) Capture PayPal payment ONCE using the first warehouse item, then proceed
        // Backend will update billing for that item; consolidation step will handle statuses.
        const firstItemId = pending.warehouseItemIds[0];
        try {
          const capRes = await axios.post(
            `${process.env.NEXT_PUBLIC_BASE_URL}/api/PayPal/capture-warehouse-payment`,
            {},
            {
              params: {
                token: paypalOrderId,
                warehouseItemId: firstItemId,
              },
              headers: { "Content-Type": "application/json" },
            }
          );
          if (!capRes.data?.Success) {
            // If the order is already captured, continue gracefully
            const msg: string = capRes.data?.Message || "";
            if (!/ORDER_ALREADY_CAPTURED/i.test(msg)) {
              throw new Error(capRes.data?.Message || `Failed to capture PayPal for item ${firstItemId}.`);
            }
          }
        } catch (capErr: any) {
          const raw = capErr?.response?.data;
          const rawStr = typeof raw === "string" ? raw : JSON.stringify(raw || {});
          if (!/ORDER_ALREADY_CAPTURED/i.test(rawStr)) {
            throw capErr;
          }
          // Proceed if already captured
        }

        setStatus("combining");

        const combineBody = {
          UserId: localStorage.getItem("userId") ? Number(localStorage.getItem("userId")) : null, // TODO: replace with real user id from auth context
          WarehouseItemIds: pending.warehouseItemIds,
          TotalCombineShippingCost: pending.totalCombineShippingCost,
          TrackingNumber: pending.trackingNumber,
        };

        const combineRes = await axios.post(
          `${process.env.NEXT_PUBLIC_BASE_URL}/api/OrderWarehouse/combine-orders`,
          combineBody,
          { headers: { "Content-Type": "application/json" } }
        );

        if (!combineRes.data?.Success) {
          throw new Error(combineRes.data?.Message || "Failed to combine orders.");
        }

        // Clear pending payload
        try {
          sessionStorage.removeItem("pendingConsolidation");
        } catch {}

        setStatus("done");

        // If your Thanks page expects orderCode, we don't have it here from combine API.
        // Redirect to warehouse overview instead.
        router.replace("/account/warehouse?success=1");
      } catch (err: any) {
        console.error("Payment success flow error:", err);
        setStatus("error");
      }
    };

    run();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="min-h-[60vh] flex items-center justify-center px-6">
      <div className="max-w-md w-full bg-white/5 border border-white/10 rounded-2xl p-8 text-center">
        <div className="flex items-center justify-center mb-4">
          <Loading height={28} color="#22d3ee" />
        </div>
        <h1 className="text-xl font-bold text-white mb-2">
          {status === "capturing" && "Confirming Payment"}
          {status === "combining" && "Finalizing Your Shipment"}
          {status === "done" && "All Set!"}
          {status === "error" && "We Hit a Snag"}
          {status === "init" && "Please wait..."}
        </h1>
        {status === "error" && (
          <div className="mt-6">
            <button
              className="px-6 py-3 bg-gradient-to-r from-cyan-500 to-blue-500 text-black font-bold rounded-lg hover:from-cyan-400 hover:to-blue-400 transition-colors"
              onClick={() => router.replace("/account/warehouse")}
            >
              Back to Warehouse
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

const PaymentSuccessPage: React.FC = () => {
  return (
    <Suspense fallback={
      <div className="min-h-[60vh] flex items-center justify-center px-6">
        <div className="max-w-md w-full bg-white/5 border border-white/10 rounded-2xl p-8 text-center">
          <div className="flex items-center justify-center mb-4">
            <Loading height={28} color="#22d3ee" />
          </div>
          <h1 className="text-xl font-bold text-white mb-2">Please wait...</h1>
        </div>
      </div>
    }>
      <PaymentSuccessContent />
    </Suspense>
  );
};

export default PaymentSuccessPage;


