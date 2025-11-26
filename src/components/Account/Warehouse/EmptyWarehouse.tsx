export default function EmptyWarehouse() {
  return (
    <div className="text-center py-16 bg-black/30 border border-white/10 rounded-2xl">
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
        className="lucide lucide-package w-24 h-24 text-white/40 mx-auto mb-6"
      >
        <path d="m7.5 4.27 9 5.15" />
        <path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z" />
        <path d="m3.3 7 8.7 5 8.7-5" />
        <path d="M12 22V12" />
      </svg>
      <h3 className="text-xl font-semibold text-white mb-2 pixel-font">
        No items in warehouse
      </h3>
      <p className="text-white/60 mb-4">
        Items will appear here when they arrive at our warehouse
      </p>
      <div className="text-sm text-cyan-400 bg-cyan-500/10 border border-cyan-500/30 rounded-lg p-4 max-w-md mx-auto">
        <p className="font-semibold mb-2">How to add items:</p>
        <ol className="text-left space-y-1 text-white/80">
          <li>1. Add products to your cart</li>
          <li>2. Select &quot;Warehouse Storage&quot; as delivery option</li>
          <li>3. Complete checkout</li>
          <li>4. Items will appear here as &quot;Awaiting Arrival&quot;</li>
        </ol>
      </div>
    </div>
  );
}
