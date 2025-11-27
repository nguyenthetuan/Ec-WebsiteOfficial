"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import {
  requestFCMToken,
  registerForegroundListener,
} from "@/lib/firebase";
import { useDispatch, useSelector } from "react-redux";
import type { RootState, AppDispatch } from "@/lib/store";
import { addNotification } from "@/lib/store/fcmSlice";
import { store } from "@/lib/store";
import axios from "axios";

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

type NotificationCallback = (notification: FCMNotification) => void;

const notificationCallbacks = new Set<NotificationCallback>();
let foregroundListenerInitialized = false;

const buildNotificationData = (payload: any): FCMNotification => ({
  title:
    payload?.notification?.title ||
    payload?.data?.title ||
    "New Notification",
  body: payload?.notification?.body || payload?.data?.body || "",
  data: payload?.data,
});

const dispatchNotification = (notificationData: FCMNotification) => {
  const notificationId = `${Date.now()}-${Math.random()
    .toString(36)
    .slice(2, 8)}`;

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

  notificationCallbacks.forEach((callback) => {
    try {
      callback(notificationData);
    } catch (error) {
      console.error("Error in notification callback:", error);
    }
  });

  if (
    typeof Notification !== "undefined" &&
    Notification.permission === "granted"
  ) {
    new Notification(notificationData.title, {
      body: notificationData.body,
      icon: "/images/logo/logo.svg",
      data: notificationData.data,
    });
  }
};

const ensureForegroundListener = () => {
  if (foregroundListenerInitialized) return;
  foregroundListenerInitialized = true;
  console.log("[useFCM] Initializing foreground listener");
  registerForegroundListener((payload) => {
    const notificationData = buildNotificationData(payload);
    dispatchNotification(notificationData);
  });
};

export const useFCM = () => {
  const [notification, setNotification] = useState<FCMNotification | null>(null);
  const [fcmToken, setFcmToken] = useState<string | null>(null);
  const dispatch = useDispatch<AppDispatch>();
  const userId = useSelector((state: RootState) => state.auth?.userId);

  const resolvedUserId = useMemo(() => {
    if (typeof window === "undefined") {
      return Number(userId ?? NaN);
    }
    return Number(userId ?? localStorage.getItem("userId") ?? NaN);
  }, [userId]);

  const updateFCMTokenOnServer = useCallback(
    async (token: string, resolvedId: number) => {
      try {
        await axios.post(
          `${process.env.NEXT_PUBLIC_BASE_URL}/api/User/update-fcm-token`,
          {
            userId: resolvedId,
            FCMToken: token,
          }
        );
        console.log("FCM token updated on server");
      } catch (error) {
        console.error("Error updating FCM token on server:", error);
      }
    },
    []
  );

  // const fetchInitialNotifications = useCallback(async () => {
  //   if (!resolvedUserId || Number.isNaN(resolvedUserId)) return;

  //   try {
  //     const base = process.env.NEXT_PUBLIC_BASE_URL || "";
  //     const res = await fetch(
  //       `${base}/api/Notification/by-user?userId=${resolvedUserId}`,
  //       {
  //         headers: { "Content-Type": "application/json" },
  //         cache: "no-store",
  //       }
  //     );
  //     const text = await res.text();
  //     if (!text) return;

  //     const json = JSON.parse(text);
  //     const list = Array.isArray(json) ? json : json.Data || json.data || [];
  //     if (!Array.isArray(list)) return;

  //     const existingIds = new Set(
  //       store.getState().fcm.notifications.map((n) => n.id)
  //     );

  //     list.forEach((n: any) => {
  //       const id = String(
  //         n.ID ?? n.Id ?? `${n.UserId}-${n.ReferenceId ?? n.CreatedDate}`
  //       );
  //       if (existingIds.has(id)) return;

  //       dispatch(
  //         addNotification({
  //           id,
  //           title: n.Title ?? n.NotificationTitle ?? "Notification",
  //           body: n.Message ?? n.NotificationMessage ?? "",
  //           data: {
  //             type: n.NotificationType ?? n.Type ?? "",
  //             warehouseItemId: n.WarehouseItemId
  //               ? String(n.WarehouseItemId)
  //               : undefined,
  //             amount: n.Amount != null ? String(n.Amount) : undefined,
  //             paymentLink: n.PaymentLink ?? undefined,
  //             orderCode: n.OrderCode ?? undefined,
  //           },
  //           receivedAt: n.CreatedDate ?? new Date().toISOString(),
  //           read: !!n.IsRead,
  //         })
  //       );
  //     });
  //   } catch (error) {
  //     console.error("[useFCM] Error fetching notifications:", error);
  //   }
  // }, [dispatch, resolvedUserId]);

  const setupFCM = useCallback(async () => {
    if (!resolvedUserId || Number.isNaN(resolvedUserId)) return;
    try {
      const token = await requestFCMToken();
      if (token) {
        setFcmToken(token);
        await updateFCMTokenOnServer(token, resolvedUserId);
      }
    } catch (error) {
      console.error("Error setting up FCM:", error);
    }
  }, [resolvedUserId, updateFCMTokenOnServer]);

  useEffect(() => {
    if (typeof window === "undefined") return;
    ensureForegroundListener();

    const handleServiceWorkerMessage = (event: MessageEvent) => {
      if (event.data?.type !== "FCM_BACKGROUND_MESSAGE") return;
      if (!event.data.payload) return;
      const notificationData = buildNotificationData(event.data.payload);
      dispatchNotification(notificationData);
    };

    const handleNotification = (notificationData: FCMNotification) => {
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
      notificationCallbacks.delete(handleNotification);
      if ("serviceWorker" in navigator) {
        navigator.serviceWorker.removeEventListener(
          "message",
          handleServiceWorkerMessage
        );
      }
    };
  }, []);

  // useEffect(() => {
  //   if (typeof window === "undefined") return;
  //   if (!resolvedUserId || Number.isNaN(resolvedUserId)) return;

  //   // fetchInitialNotifications();
  //   setupFCM();
  // }, [fetchInitialNotifications, resolvedUserId, setupFCM]);

  const clearNotification = () => {
    setNotification(null);
  };

  return {
    notification,
    fcmToken,
    clearNotification,
  };
};
