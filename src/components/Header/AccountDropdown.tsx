import { useEffect } from "react";
import { AppDispatch, RootState } from "@/lib/store";
import { logoutUser } from "@/lib/store/authSlice";
import { clearCart } from "@/lib/store/cartSlice";
import { markAllNotificationsRead } from "@/lib/store/fcmSlice";
import {
  Clock,
  Coins,
  ExternalLink,
  FileText,
  Heart,
  LogOut,
  ShoppingCart,
  User,
} from "lucide-react";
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
              <User className="w-4 h-4" />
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
              <Coins className="w-4 h-4 text-cyan-400" />
              <span className="text-white font-medium text-sm">0</span>
            </div>
          </div>
        </button>

        <Link href="/account/wishlist">
          <button className="block w-full text-left px-4 py-2 text-sm text-white/80 hover:text-cyan-400 transition-colors hover:bg-white/10 rounded">
            <div className="flex items-center space-x-2">
              <Heart className="w-4 h-4" />
              <span>Your Wishlist</span>
            </div>
          </button>
        </Link>

        <Link href="/account/history">
          <button className="block w-full text-left px-4 py-2 text-sm text-white/80 hover:text-cyan-400 transition-colors hover:bg-white/10 rounded">
            <div className="flex items-center space-x-2">
              <Clock className="w-4 h-4" />
              <span>Search History</span>
            </div>
          </button>
        </Link>

        <Link href="/account/orders">
          <button className="block w-full text-left px-4 py-2 text-sm text-white/80 hover:text-cyan-400 transition-colors hover:bg-white/10 rounded">
            <div className="flex items-center space-x-2">
              <FileText className="w-4 h-4" />
              <span>Purchase History</span>
            </div>
          </button>
        </Link>
        <Link href="/account/warehouse">
          <button className="block w-full text-left px-4 py-2 text-sm text-white/80 hover:text-cyan-400 transition-colors hover:bg-white/10 rounded">
            <div className="flex items-center space-x-2">
              <ShoppingCart className="w-4 h-4" />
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
            <ExternalLink className="w-3 h-3" />
          </div>
        </button>
      </div>

      <div className="border-t border-white/10 p-2">
        <button
          onClick={handleLogout}
          className="block w-full text-left px-4 py-2 text-sm text-white/80 hover:text-red-400 transition-colors hover:bg-white/10 rounded"
        >
          <div className="flex items-center space-x-2">
            <LogOut className="w-4 h-4" />
            <span>Sign Out</span>
          </div>
        </button>
      </div>
    </div>
  );
}
