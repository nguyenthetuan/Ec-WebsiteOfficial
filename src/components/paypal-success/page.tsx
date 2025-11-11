"use client";
import { useEffect } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import axios from "axios";

export default function PayPalSuccess() {
  const params = useSearchParams();
  const router = useRouter();
  const token = params.get("token");
  const orderId = params.get("orderId"); // nội bộ

  useEffect(() => {
    const capture = async () => {
      if (!token) return;
      const res = await axios.post(
        `${process.env.NEXT_PUBLIC_BASE_URL}/api/paypal/capture-order/${token}`
      );

      if (res.data.status === "COMPLETED") {
        router.push(`/thanks?orderId=${orderId}`);
      } else {
        alert("Payment not completed");
      }
    };

    capture();
  }, [token, orderId, router]);

  return (
    <div className="flex items-center justify-center h-screen text-white">
      <h1>Processing PayPal payment...</h1>
    </div>
  );
}
