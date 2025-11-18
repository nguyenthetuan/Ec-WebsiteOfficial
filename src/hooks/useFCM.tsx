"use client";

import { useEffect, useState } from "react";
import { requestFCMToken, onMessageListener } from "@/lib/firebase";
import { useDispatch, useSelector } from "react-redux";
import type { RootState, AppDispatch } from "@/lib/store";
import { addNotification } from "@/lib/store/fcmSlice";
import { store } from "@/lib/store";
import axios from "axios";
import { log } from "console";

interface FCMNotification {
  title: string;
  body: string;
  data?: {
    type?: string;
    warehouseItemId?: string;
    amount?: string;
    paymentLink?: string;
    orderCode?: string;
  };
}

// Module-level flag to ensure onMessage listener is only set up once globally
let foregroundListenerInitialized = false;
// Callback registry for component-specific notification handlers
const notificationCallbacks = new Set<
  (notification: FCMNotification) => void
>();

export const useFCM = () => {
  const [notification, setNotification] = useState<FCMNotification | null>(
    null
  );
  const [fcmToken, setFcmToken] = useState<string | null>(null);
  const userId = useSelector((state: RootState) => state.auth?.userId);
  const dispatch = useDispatch<AppDispatch>();
  const existing = useSelector((state: RootState) => state.fcm.notifications);
  const resolvedUserId =
    typeof window !== "undefined"
      ? Number(userId ?? localStorage.getItem("userId") ?? NaN)
      : Number(userId ?? NaN);

  // Always listen for SW postMessage and foreground FCM messages
  useEffect(() => {
    if (typeof window === "undefined") return;

    let isMounted = true;

    const handleServiceWorkerMessage = (event: MessageEvent) => {
      console.log("[useFCM] Service worker message received:", event.data);
      if (event.data?.type !== "FCM_BACKGROUND_MESSAGE") {
        console.log(
          "[useFCM] Message type is not FCM_BACKGROUND_MESSAGE, ignoring"
        );
        return;
      }

      const payload = event.data.payload;
      if (!payload) {
        console.warn("[useFCM] No payload in service worker message");
        return;
      }

      console.log("[useFCM] Processing service worker payload:", payload);
      const notificationData: FCMNotification = {
        title:
          payload.notification?.title ||
          payload.data?.title ||
          "New Notification",
        body: payload.notification?.body || payload.data?.body || "",
        data: payload.data,
      };
      console.log(
        "[useFCM] notificationData from service worker:",
        notificationData
      );

      // Dispatch to Redux store
      store.dispatch(
        addNotification({
          id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
          title: notificationData.title,
          body: notificationData.body,
          data: notificationData.data,
          receivedAt: new Date().toISOString(),
          read: false,
        })
      );

      // Notify all registered callbacks (for toast notifications)
      notificationCallbacks.forEach((callback) => {
        try {
          callback(notificationData);
        } catch (error) {
          console.error("Error in notification callback:", error);
        }
      });
    };

    // Set up continuous listener for foreground messages
    // This will keep listening for all incoming messages
    // Only set up once globally to avoid duplicate listeners
    // Note: We use a closure to access the current dispatch and setNotification
    if (!foregroundListenerInitialized) {
      foregroundListenerInitialized = true;
      console.log("[useFCM] Setting up foreground message listener...");
      onMessageListener((payload: any) => {
        console.log("[useFCM] Foreground notification received:", payload);
        console.log("[useFCM] Payload structure:", {
          hasNotification: !!payload.notification,
          hasData: !!payload.data,
          notification: payload.notification,
          data: payload.data,
        });

        const notificationData: FCMNotification = {
          title:
            payload.notification?.title ||
            payload.data?.title ||
            "New Notification",
          body: payload.notification?.body || payload.data?.body || "",
          data: payload.data,
        };

        console.log("[useFCM] Processed notification data:", notificationData);

        // Dispatch to Redux store (this will be available globally)
        const notificationId = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
        console.log("[useFCM] Dispatching to Redux with ID:", notificationId);
        store.dispatch(
          addNotification({
            id: notificationId,
            title: notificationData.title,
            body: notificationData.body,
            data: notificationData.data,
            receivedAt: new Date().toISOString(),
            read: false,
          })
        );
        console.log(
          "[useFCM] Notification dispatched to Redux. Current notifications:",
          store.getState().fcm.notifications.length
        );

        // Notify all registered callbacks (for toast notifications)
        console.log(
          "[useFCM] Notifying",
          notificationCallbacks.size,
          "registered callbacks"
        );
        let callbackIndex = 0;
        notificationCallbacks.forEach((callback) => {
          try {
            callbackIndex++;
            console.log(`[useFCM] Calling callback ${callbackIndex}`);
            callback(notificationData);
          } catch (error) {
            console.error(
              `[useFCM] Error in notification callback ${callbackIndex}:`,
              error
            );
          }
        });

        if (Notification.permission === "granted") {
          console.log("[useFCM] Creating browser notification");
          new Notification(notificationData.title, {
            body: notificationData.body,
            icon: "/images/logo/logo.svg",
            data: notificationData.data,
          });
        } else {
          console.warn(
            "[useFCM] Notification permission not granted:",
            Notification.permission
          );
        }
      });
      console.log("[useFCM] Foreground message listener set up successfully");
    } else {
      console.log(
        "[useFCM] Foreground listener already initialized, skipping setup"
      );
    }

    // Register this component's notification handler
    const handleNotification = (notificationData: FCMNotification) => {
      if (!isMounted) return;
      setNotification(notificationData);
    };
    notificationCallbacks.add(handleNotification);

    if ("serviceWorker" in navigator) {
      navigator.serviceWorker.addEventListener(
        "message",
        handleServiceWorkerMessage
      );
    }

    return () => {
      isMounted = false;
      // Unregister this component's notification handler
      notificationCallbacks.delete(handleNotification);
      // Note: onMessage listener is permanent and cannot be unsubscribed
      // We use isMounted flag to prevent callbacks after unmount
      if ("serviceWorker" in navigator) {
        navigator.serviceWorker.removeEventListener(
          "message",
          handleServiceWorkerMessage
        );
      }
    };
  }, [dispatch]);

  // Register token and fetch initial notifications for this user
  useEffect(() => {
    if (typeof window === "undefined") return;
    if (!resolvedUserId || Number.isNaN(resolvedUserId)) return;

    let isMounted = true;

    const fetchInitialNotifications = async () => {
      try {
        console.log(
          "[useFCM] Fetching notifications for userId:",
          resolvedUserId
        );
        const base = process.env.NEXT_PUBLIC_BASE_URL || "";
        const res = await fetch(
          `${base}api/Notification/by-user?userId=${resolvedUserId}`,
          {
            headers: { "Content-Type": "application/json" },
            cache: "no-store",
          }
        );
        const text = await res.text();
        if (!text) {
          console.log("[useFCM] No response text");
          return;
        }
        const json = JSON.parse(text);
        const list = Array.isArray(json) ? json : json.Data || json.data || [];
        if (!Array.isArray(list)) {
          console.log("[useFCM] Response is not an array:", list);
          return;
        }
        console.log(`[useFCM] Fetched ${list.length} notifications`);
        const existingIds = new Set(existing.map((n) => n.id));
        for (const n of list) {
          const id = String(
            n.ID ?? n.Id ?? `${n.UserId}-${n.ReferenceId ?? n.CreatedDate}`
          );
          if (existingIds.has(id)) {
            console.log(`[useFCM] Skipping duplicate notification: ${id}`);
            continue;
          }
          const title = n.Title ?? n.NotificationTitle ?? "Notification";
          const body = n.Message ?? n.NotificationMessage ?? "";
          const receivedAt = n.CreatedDate ?? new Date().toISOString();
          const data: Record<string, string> = {
            type: n.NotificationType ?? n.Type ?? "",
            warehouseItemId: n.WarehouseItemId
              ? String(n.WarehouseItemId)
              : undefined,
            amount: n.Amount != null ? String(n.Amount) : undefined,
            paymentLink: n.PaymentLink ?? undefined,
            orderCode: n.OrderCode ?? undefined,
          };
          console.log(
            `[useFCM] Adding notification: ${id}, type: ${data.type}, title: ${title}`
          );
          dispatch(
            addNotification({
              id,
              title,
              body,
              data,
              receivedAt,
              read: !!n.IsRead,
            })
          );
        }
      } catch (error) {
        console.error("[useFCM] Error fetching notifications:", error);
      }
    };

    const setupFCM = async () => {
      try {
        const token = await requestFCMToken();

        if (token && isMounted) {
          setFcmToken(token);
          console.log("FCM Token received:", token);
          await updateFCMTokenOnServer(token, resolvedUserId);
        }
      } catch (error) {
        console.error("Error setting up FCM:", error);
      }
    };

    setupFCM();
    fetchInitialNotifications();

    return () => {
      isMounted = false;
    };
  }, [dispatch, resolvedUserId, existing]);

  // Update FCM token on server
  const updateFCMTokenOnServer = async (token: string, userId: number) => {
    try {
      await axios.post(
        `${process.env.NEXT_PUBLIC_BASE_URL}/api/User/update-fcm-token`,
        {
          userId,
          FCMToken: token,
        }
      );
      console.log("FCM token updated on server");
    } catch (error) {
      console.error("Error updating FCM token on server:", error);
    }
  };

  const clearNotification = () => {
    setNotification(null);
  };

  return {
    notification,
    fcmToken,
    clearNotification,
  };
};
