"use client";

import { useState, useRef, useEffect } from "react";
import {
  Bell,
  Package,
  Truck,
  AlertTriangle,
  DollarSign,
  Info,
} from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import type { RootState, AppDispatch } from "@/lib/store";
import {
  markAllNotificationsRead,
  markNotificationRead,
} from "@/lib/store/fcmSlice";
import Link from "next/link";

const formatRelativeTime = (isoString: string) => {
  const now = Date.now();
  const received = new Date(isoString).getTime();
  if (Number.isNaN(received)) return "";

  const diff = now - received;
  const seconds = Math.floor(diff / 1000);
  if (seconds < 60) return `${seconds}s ago`;
  const minutes = Math.floor(seconds / 60);
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  if (days < 7) return `${days}d ago`;
  return new Date(received).toLocaleDateString();
};

const getNotificationIcon = (notificationType?: string) => {
  switch (notificationType) {
    case "warehouse_bill":
      return <DollarSign className="w-5 h-5 text-amber-400" />;
    case "warehouse_bill_created":
      return <DollarSign className="w-5 h-5 text-green-400" />;
    case "shipping_update":
      return <Truck className="w-5 h-5 text-green-400" />;
    case "warehouse_update":
      return <Package className="w-5 h-5 text-cyan-400" />;
    case "warning":
      return <AlertTriangle className="w-5 h-5 text-red-400" />;
    default:
      return <Info className="w-5 h-5 text-white/70" />;
  }
};

const NotificationDropdown = () => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const dispatch = useDispatch<AppDispatch>();

  const notifications = useSelector(
    (state: RootState) => state.fcm.notifications
  );
  const unreadCount = notifications.filter((item) => !item.read).length;

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleNotificationClick = (id: string, data?: Record<string, string>) => {
    dispatch(markNotificationRead(id));

    if (data?.paymentLink) {
      window.open(data.paymentLink, "_blank");
    } else if (data?.type === "warehouse_bill" && data?.warehouseItemId) {
      window.location.href = `/warehouse/${data.warehouseItemId}`;
    } else if (data?.type === "payment_success" && data?.orderCode) {
      window.location.href = `/orders/${data.orderCode}`;
    }
  };

  const handleMarkAllRead = () => {
    if (notifications.length > 0) {
      dispatch(markAllNotificationsRead());
    }
  };

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        className="relative p-2 rounded-lg hover:bg-gray-700 transition-colors"
        onClick={() => setIsOpen((prev) => !prev)}
      >
        <Bell className="w-6 h-6 text-white" />
        {unreadCount > 0 && (
          <span className="absolute top-1 right-1 bg-red-500 text-white text-[10px] font-bold min-w-[16px] h-4 px-1 flex items-center justify-center rounded-full">
            {unreadCount > 9 ? "9+" : unreadCount}
          </span>
        )}
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-2 w-80 bg-gray-800 border border-gray-700 rounded-xl shadow-lg overflow-hidden z-50">
          <div className="px-4 py-2 border-b border-gray-700 flex justify-between items-center">
            <span className="font-semibold text-white">Notifications</span>
            <button
              onClick={handleMarkAllRead}
              className="text-xs text-gray-400 hover:text-white"
              disabled={notifications.length === 0}
            >
              Mark all read
            </button>
          </div>

          <div className="max-h-96 overflow-y-auto">
            {notifications.length === 0 ? (
              <div className="px-4 py-6 text-center text-sm text-white/50">
                You&apos;re all caught up! 🎉
              </div>
            ) : (
              notifications.map((notification) => {
                const paymentLink = notification.data?.paymentLink;
                const amount = notification.data?.amount;
                const showPayNow =
                  notification.data?.type === "warehouse_bill" && paymentLink;

                return (
                  <div
                    key={notification.id}
                    className={`px-4 py-3 transition-colors border-b border-white/5 last:border-b-0 ${
                      notification.read
                        ? "hover:bg-gray-700/40"
                        : "bg-cyan-500/10 hover:bg-cyan-500/20"
                    }`}
                  >
                    <button
                      onClick={() =>
                        handleNotificationClick(notification.id, notification.data)
                      }
                      className="w-full text-left flex items-start gap-3"
                    >
                      <div className="p-2 bg-gray-700 rounded-lg">
                        {getNotificationIcon(notification.data?.type)}
                      </div>
                      <div className="flex-1">
                        <p className="text-sm font-medium text-white line-clamp-2">
                          {notification.title}
                        </p>
                        <p className="text-xs text-gray-400 mt-1 line-clamp-3">
                          {notification.body}
                        </p>
                        <p className="text-[11px] text-gray-500 mt-2">
                          {formatRelativeTime(notification.receivedAt)}
                        </p>
                      </div>
                    </button>

                    {showPayNow && (
                      <div className="mt-3 flex items-center justify-between gap-2">
                        <div className="text-xs text-white/60">
                          Amount due:{" "}
                          <span className="text-cyan-300 font-semibold">
                            ${amount}
                          </span>
                        </div>
                        <button
                          onClick={() => window.open(paymentLink, "_blank")}
                          className="inline-flex items-center gap-2 px-3 py-1.5 bg-gradient-to-r from-cyan-500 to-blue-500 text-black text-xs font-semibold rounded-lg hover:from-cyan-400 hover:to-blue-400 transition-colors"
                        >
                          Pay now
                          <DollarSign className="w-3 h-3" />
                        </button>
                      </div>
                    )}
                  </div>
                );
              })
            )}
          </div>

          <div className="border-t border-gray-700 text-center py-2">
            <button
              className="text-sm text-cyan-400 hover:underline disabled:text-white/30"
              disabled={notifications.length === 0}
              onClick={() => (window.location.href = "/account/notifications")}
            >
              View all notifications
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default NotificationDropdown;
