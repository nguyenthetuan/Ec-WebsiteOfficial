"use client";

import { useEffect, useMemo, useState } from "react";
import { useSelector } from "react-redux";
import type { RootState } from "@/lib/store";
import { Truck, Package, CheckCircle2, Clock, XCircle } from "lucide-react";
import Link from "next/link";
import type { FCMNotificationPayload } from "@/lib/store/fcmSlice";
import { mapNotificationToFCM } from "@/utils/notifications";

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


const getShippingStatusIcon = (status?: string) => {
  switch (status?.toLowerCase()) {
    case "shipped":
    case "in_transit":
      return <Truck className="w-5 h-5 text-green-400" />;
    case "delivered":
      return <CheckCircle2 className="w-5 h-5 text-green-500" />;
    case "pending":
    case "processing":
      return <Clock className="w-5 h-5 text-yellow-400" />;
    case "cancelled":
    case "failed":
      return <XCircle className="w-5 h-5 text-red-400" />;
    default:
      return <Package className="w-5 h-5 text-cyan-400" />;
  }
};

const getShippingStatusColor = (status?: string) => {
  switch (status?.toLowerCase()) {
    case "shipped":
    case "in_transit":
      return "bg-green-500/20 text-green-400 border-green-500/30";
    case "delivered":
      return "bg-green-500/20 text-green-500 border-green-500/30";
    case "pending":
    case "processing":
      return "bg-yellow-500/20 text-yellow-400 border-yellow-500/30";
    case "cancelled":
    case "failed":
      return "bg-red-500/20 text-red-400 border-red-500/30";
    default:
      return "bg-cyan-500/20 text-cyan-400 border-cyan-500/30";
  }
};

export default function ShippingNotifications() {
  const userId = useSelector((state: RootState) => state.auth.userId);
  const numericUserId = Number(userId);
  const canFetch = Number.isFinite(numericUserId) && numericUserId > 0;
  const [notifications, setNotifications] = useState<FCMNotificationPayload[]>(
    []
  );
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (!canFetch) return;

    let isMounted = true;

    const fetchNotifications = async () => {
      setIsLoading(true);
      try {
        const res = await fetch(
          `/api/notification/get-by-user?userId=${numericUserId}`,
          { cache: "no-store" }
        );
        if (!res.ok) {
          throw new Error(`Request failed with status ${res.status}`);
        }
        const payload = await res.json();
        if (!isMounted) return;
        const list = Array.isArray(payload?.data) ? payload.data : [];
        const mapped = list.map(mapNotificationToFCM);
        setNotifications(mapped);
      } catch (error) {
        console.error(
          "[ShippingNotifications] Failed to fetch notifications",
          error
        );
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    };

    fetchNotifications();

    return () => {
      isMounted = false;
    };
  }, [canFetch, numericUserId]);

  // Filter only shipping-related notifications
  const shippingNotifications = useMemo(
    () =>
      notifications.filter(
        (notification) =>
          notification.data?.type === "shipping_update" ||
          notification.title?.toLowerCase().includes("shipping") ||
          notification.title?.toLowerCase().includes("shipment") ||
          notification.title?.toLowerCase().includes("delivery") ||
          notification.body?.toLowerCase().includes("shipping") ||
          notification.body?.toLowerCase().includes("shipment") ||
          notification.body?.toLowerCase().includes("delivery")
      ),
    [notifications]
  );

  const unreadCount = shippingNotifications.filter((n) => !n.read).length;

  const handleNotificationClick = (
    id: string,
    data?: FCMNotificationPayload["data"]
  ) => {
    setNotifications((prev) =>
      prev.map((notification) =>
        notification.id === id ? { ...notification, read: true } : notification
      )
    );

    if (data?.orderCode) {
      window.location.href = `/account/orders`;
    } else if (data?.trackingNumber) {
      // Could open tracking page if available
      window.open(`https://www.dhl.com/en/express/tracking.html?AWB=${data.trackingNumber}`, "_blank");
    }
  };

  const handleMarkAllRead = () => {
    if (shippingNotifications.length === 0) return;
    setNotifications((prev) =>
      prev.map((notification) => ({ ...notification, read: true }))
    );
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 relative z-10">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h1 className="text-4xl font-bold text-white mb-2 pixel-font">
              Shipping Notifications
            </h1>
            <p className="text-white/60">
            View and manage your shipping notifications and payments


            </p>
          </div>
          {unreadCount > 0 && (
            <button
              onClick={handleMarkAllRead}
              className="px-4 py-2 bg-cyan-500/20 text-cyan-400 border border-cyan-500/30 rounded-lg hover:bg-cyan-500/30 transition-colors text-sm font-medium"
            >
              Mark all read ({unreadCount})
            </button>
          )}
        </div>
        
      </div>

      {/* Notifications List */}
      <div className="space-y-4">
        {isLoading ? (
          <div className="bg-gray-800/50 border border-gray-700 rounded-xl p-12 text-center">
            <Truck className="w-16 h-16 text-gray-600 mx-auto mb-4 animate-pulse" />
            <h3 className="text-xl font-semibold text-white mb-2">
              Loading shipping notifications...
            </h3>
            <p className="text-white/60">Please wait a moment.</p>
          </div>
        ) : shippingNotifications.length === 0 ? (
          <div className="bg-gray-800/50 border border-gray-700 rounded-xl p-12 text-center">
            <Truck className="w-16 h-16 text-gray-600 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-white mb-2">
              No Shipping Notifications
            </h3>
            <p className="text-white/60 mb-6">
              You don't have any shipping updates yet. Check back later!
            </p>
          </div>
        ) : (
            shippingNotifications.map((notification) => {
            const status = notification.data?.status || notification.data?.type;
            const orderCode = notification.data?.orderCode;
            const trackingNumber = notification.data?.trackingNumber;

            return (
              <div
                key={notification.id}
                className={`bg-gray-800/50 border rounded-xl p-6 transition-all hover:bg-gray-800/70 ${
                  notification.read
                    ? "border-gray-700"
                    : "border-cyan-500/50 bg-cyan-500/5"
                }`}
              >
                <div className="flex items-start gap-4">
                  {/* Icon */}
                  <div className="p-3 bg-gray-700 rounded-lg">
                    {getShippingStatusIcon(status)}
                  </div>

                  {/* Content */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-4 mb-2">
                      <div className="flex-1">
                        <h3 className="text-lg font-semibold text-white mb-1">
                          {notification.title}
                        </h3>
                        <p className="text-white/70 text-sm leading-relaxed">
                          {notification.body}
                        </p>
                      </div>
                      {!notification.read && (
                        <div className="w-2 h-2 bg-cyan-500 rounded-full flex-shrink-0 mt-2" />
                      )}
                    </div>

                    {/* Metadata */}
                      <div className="flex flex-wrap items-center gap-4 mt-4 text-xs text-white/50">
                        <span>{formatRelativeTime(notification.receivedAt)}</span>
                      {status && (
                        <span
                          className={`px-2 py-1 rounded border ${getShippingStatusColor(
                            status
                          )}`}
                        >
                          {status.replace("_", " ").toUpperCase()}
                        </span>
                      )}
                      {orderCode && (
                        <span className="text-cyan-400">
                          Order: {orderCode}
                        </span>
                      )}
                      {trackingNumber && (
                        <span className="text-green-400">
                          Tracking: {trackingNumber}
                        </span>
                      )}
                    </div>

                    {/* Actions */}
                
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* Back Link */}
      <div className="mt-8 text-center">
        <Link
          href="/account/orders"
          className="inline-flex items-center gap-2 text-cyan-400 hover:text-cyan-300 transition-colors"
        >
          ← Back to Orders
        </Link>
      </div>
    </div>
  );
}

