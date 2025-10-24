"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function PayPalCancel() {
  const router = useRouter();

  useEffect(() => {
    localStorage.removeItem('pendingPayPalOrder');
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex items-center justify-center">
      <div className="bg-yellow-500/10 border border-yellow-500/30 rounded-2xl p-8 max-w-md mx-4 text-center">
        <h1 className="text-2xl font-bold text-white mb-4">Payment Cancelled</h1>
        <p className="text-yellow-400 mb-6">
          Your PayPal payment was cancelled. No charges have been made to your account.
        </p>
        
        <div className="space-y-3">
          <button
            onClick={() => router.push('/cart')}
            className="w-full bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-400 hover:to-blue-400 text-black py-3 px-6 rounded-lg font-bold transition-colors"
          >
            Back to Cart
          </button>
          <button
            onClick={() => router.push('/')}
            className="w-full bg-white/10 hover:bg-white/20 text-white py-3 px-6 rounded-lg font-semibold transition-colors"
          >
            Continue Shopping
          </button>
        </div>
      </div>
    </div>
  );
}
