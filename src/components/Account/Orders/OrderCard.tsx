import { OrderItem } from "@/types/order";

export default function OrderCard({ order }: { order: OrderItem }) {
  return (
    <div className="bg-black/30 border border-white/10 rounded-2xl p-6 cursor-pointer hover:border-cyan-400/40 hover:shadow-lg transition-all">
      <div className="flex justify-between items-center mb-4">
        <div className="flex items-center space-x-3">
          <span className="text-lg font-bold text-white pixel-font">
            ORD-700811
          </span>
          <button
            className="text-white/60 hover:text-cyan-400"
            aria-label="Copy Order ID"
            title="Copy Order ID"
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
              <rect width="14" height="14" x="8" y="8" rx="2" ry="2" />
              <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />
            </svg>
          </button>
        </div>
        <span className="px-3 py-1 rounded-full text-sm font-medium bg-gray-500/20 text-gray-400">
          Completed
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-white/80">
        <div className="flex items-center space-x-2">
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
            className="lucide lucide-calendar w-5 h-5 text-cyan-400"
          >
            <path d="M8 2v4" />
            <path d="M16 2v4" />
            <rect width="18" height="18" x="3" y="4" rx="2" />
            <path d="M3 10h18" />
          </svg>
          <span>10/16/2025</span>
        </div>

        <div className="flex items-center space-x-2">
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
            className="lucide lucide-dollar-sign w-5 h-5 text-cyan-400"
          >
            <line x1="12" x2="12" y1="2" y2="22" />
            <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
          </svg>
          <span>$37.27</span>
        </div>

        <div className="flex items-center space-x-2">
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
            className="lucide lucide-file-text w-5 h-5 text-cyan-400"
          >
            <path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z" />
            <path d="M14 2v4a2 2 0 0 0 2 2h4" />
            <path d="M10 9H8" />
            <path d="M16 13H8" />
            <path d="M16 17H8" />
          </svg>
          <span>1 items</span>
        </div>
      </div>

      <div className="mt-3 flex items-center space-x-2 text-xs text-white/60">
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
          className="lucide lucide-map-pin w-4 h-4 text-cyan-300"
        >
          <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
          <circle cx="12" cy="10" r="3" />
        </svg>
        <span>Tracking: JP03701457 ・ Surface Mail</span>
      </div>

      <div className="mt-4 flex flex-wrap gap-2 text-xs">
        <button className="rounded-lg border border-cyan-400/40 px-3 py-2 font-semibold text-cyan-200 hover:bg-cyan-500/10">
          Order again
        </button>
        <button className="rounded-lg border border-white/20 px-3 py-2 font-semibold text-white/70 hover:border-cyan-400/40 hover:text-cyan-200">
          View details
        </button>
      </div>
    </div>
  );
}
