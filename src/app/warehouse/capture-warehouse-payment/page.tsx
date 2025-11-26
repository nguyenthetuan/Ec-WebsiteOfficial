"use client";

import React, { useEffect, useState, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import axios from "axios";
import Loading from "@/components/UI/Loading";

function CaptureWarehousePaymentContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [status, setStatus] = useState<"init" | "capturing" | "done" | "error">("init");

  useEffect(() => {
    const run = async () => {
      const token = searchParams.get("token") || searchParams.get("paypalOrderId") || "";
      const idsParam = searchParams.get("warehouseItemIds") || ""; // e.g. "12,15,18"

      if (!token) {
        setStatus("error");
        return;
      }

      // Determine which items to capture for:
      // 1) Prefer explicit query `warehouseItemIds`
      // 2) Fallback to `pendingConsolidation` in sessionStorage
      let warehouseItemIds: number[] = [];
      if (idsParam) {
        warehouseItemIds = idsParam
          .split(",")
          .map((s) => parseInt(s.trim(), 10))
          .filter((n) => !Number.isNaN(n));
      } else {
        try {
          const pendingRaw = typeof window !== "undefined" ? sessionStorage.getItem("pendingConsolidation") : null;
          if (pendingRaw) {
            const pending = JSON.parse(pendingRaw) as { warehouseItemIds?: number[] };
            if (Array.isArray(pending?.warehouseItemIds)) {
              warehouseItemIds = pending.warehouseItemIds;
            }
          }
        } catch {}
      }

      if (!warehouseItemIds.length) {
        setStatus("error");
        return;
      }

      try {
        setStatus("capturing");

        for (const wid of warehouseItemIds) {
          const capRes = await axios.post(
            `${process.env.NEXT_PUBLIC_BASE_URL}/api/PayPal/capture-warehouse-payment`,
            {},
            {
              params: {
                token,
                warehouseItemId: wid,
              },
              headers: { "Content-Type": "application/json" },
            }
          );
          if (!capRes.data?.Success) {
            throw new Error(capRes.data?.Message || `Failed to capture PayPal for item ${wid}.`);
          }
        }

        setStatus("done");
        router.replace("/account/warehouse?paid=1");
      } catch (err: any) {
        console.error("Capture warehouse payment error:", err);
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
          {status === "capturing" && "Processing Payment"}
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

const CaptureWarehousePaymentPage: React.FC = () => {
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
      <CaptureWarehousePaymentContent />
    </Suspense>
  );
};

export default CaptureWarehousePaymentPage;


