import { useEffect } from "react";
import { AppDispatch, RootState } from "@/lib/store";
import { logoutUser } from "@/lib/store/authSlice";
import { clearCart } from "@/lib/store/cartSlice";
import { markAllNotificationsRead } from "@/lib/store/fcmSlice";
import Link from "next/link";
import { useDispatch, useSelector } from "react-redux";

export default function AccountDropdown() {
  const dispatch = useDispatch<AppDispatch>();
  const notifications = useSelector(
    (state: RootState) => state.fcm.notifications
  );

  useEffect(() => {
    if (notifications.length > 0) {
      dispatch(markAllNotificationsRead());
    }
  }, [dispatch, notifications.length]);

  const handleLogout = async () => {
    try {
      await dispatch(logoutUser()).unwrap();
      dispatch(clearCart());
      window.location.href = "/";
    } catch (err) {
      console.error("Logout failed:", err);
    }
  };
  return (
    <div className="absolute right-0 top-full mt-2 w-56 bg-black/90 border border-cyan-500/30 rounded-lg shadow-lg overflow-hidden">
      <div className="p-2">
        <Link href={"/account/profile"}>
          <button className="block w-full text-left px-4 py-2 text-sm text-white/80 hover:text-cyan-400 transition-colors hover:bg-white/10 rounded">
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
                className="lucide lucide-user w-4 h-4"
              >
                <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"></path>
                <circle cx="12" cy="7" r="4"></circle>
              </svg>
              <span>Profile</span>
            </div>
          </button>
        </Link>

        <button className="block w-full text-left px-4 py-2 text-sm text-white/80 hover:text-cyan-400 transition-colors hover:bg-white/10 rounded">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <span>💰</span>
              <span>Points</span>
            </div>
            <div
              className="flex items-center space-x-1"
              title="$0.00 USD equivalent"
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
                className="lucide lucide-coins w-4 h-4 text-cyan-400"
              >
                <circle cx="8" cy="8" r="6"></circle>
                <path d="M18.09 10.37A6 6 0 1 1 10.34 18"></path>
                <path d="M7 6h1v4"></path>
                <path d="m16.71 13.88.7.71-2.82 2.82"></path>
              </svg>
              <span className="text-white font-medium text-sm">0</span>
            </div>
          </div>
        </button>
        <Link href="/account/history">
          <button className="block w-full text-left px-4 py-2 text-sm text-white/80 hover:text-cyan-400 transition-colors hover:bg-white/10 rounded">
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
                className="lucide lucide-clock w-4 h-4"
              >
                <circle cx="12" cy="12" r="10"></circle>
                <polyline points="12 6 12 12 16 14"></polyline>
              </svg>
              <span>Search History</span>
            </div>
          </button>
        </Link>

        <Link href="/account/orders">
          <button className="block w-full text-left px-4 py-2 text-sm text-white/80 hover:text-cyan-400 transition-colors hover:bg-white/10 rounded">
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
                className="lucide lucide-file-text w-4 h-4"
              >
                <path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"></path>
                <path d="M14 2v4a2 2 0 0 0 2 2h4"></path>
                <path d="M10 9H8"></path>
                <path d="M16 13H8"></path>
                <path d="M16 17H8"></path>
              </svg>
              <span>Purchase History</span>
            </div>
          </button>
        </Link>
        <Link href="/account/warehouse">
          <button className="block w-full text-left px-4 py-2 text-sm text-white/80 hover:text-cyan-400 transition-colors hover:bg-white/10 rounded">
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
                className="lucide lucide-shopping-cart w-4 h-4"
              >
                <circle cx="8" cy="21" r="1"></circle>
                <circle cx="19" cy="21" r="1"></circle>
                <path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"></path>
              </svg>
              <span>Warehouse Inventory</span>
            </div>
          </button>
        </Link>
      </div>

      <div className="border-t border-white/10 p-2">
        <div className="px-4 py-2 text-xs font-medium text-white/60 uppercase tracking-wider">
          Services
        </div>
        <button className="block w-full text-left px-4 py-2 text-sm text-white/80 hover:text-cyan-400 transition-colors hover:bg-white/10 rounded">
          <div className="flex items-center space-x-2">
            <span>📦</span>
            <span>Bulk Purchase</span>
          </div>
        </button>
        <button className="block w-full text-left px-4 py-2 text-sm text-white/80 hover:text-cyan-400 transition-colors hover:bg-white/10 rounded">
          <div className="flex items-center space-x-2">
            <span>🔗</span>
            <span>eBay Integration</span>
          </div>
        </button>
      </div>

      <div className="border-t border-white/10 p-2">
        <button className="block w-full text-left px-4 py-2 text-sm text-white/80 hover:text-cyan-400 transition-colors hover:bg-white/10 rounded">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <span>🤝</span>
              <span>Pakku Connect</span>
            </div>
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
              className="lucide lucide-external-link w-3 h-3"
            >
              <path d="M15 3h6v6"></path>
              <path d="M10 14 21 3"></path>
              <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>
            </svg>
          </div>
        </button>
      </div>

      <div className="border-t border-white/10 p-2">
        <button
          onClick={handleLogout}
          className="block w-full text-left px-4 py-2 text-sm text-white/80 hover:text-red-400 transition-colors hover:bg-white/10 rounded"
        >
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
              className="lucide lucide-log-out w-4 h-4"
            >
              <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path>
              <polyline points="16 17 21 12 16 7"></polyline>
              <line x1="21" x2="9" y1="12" y2="12"></line>
            </svg>
            <span>Sign Out</span>
          </div>
        </button>
      </div>
    </div>
  );
}
