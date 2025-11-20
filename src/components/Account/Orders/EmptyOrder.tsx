import { Package } from "lucide-react";

export default function NoOrders({ status }: { status: string }) {
  return (
    <div className="text-center py-16 bg-black/30 border border-white/10 rounded-2xl">
      <Package className="w-24 h-24 text-white/40 mx-auto mb-6" />
      <h3 className="text-xl font-semibold text-white mb-2 pixel-font">
        No orders found
      </h3>
      <p className="text-white/60">
        No orders with status &quot;{status}&quot;.
      </p>
    </div>
  );
}
