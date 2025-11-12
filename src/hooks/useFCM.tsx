"use client";

import { useEffect, useState } from 'react';
import { requestFCMToken, onMessageListener } from '@/lib/firebase';
import { useDispatch, useSelector } from 'react-redux';
import type { RootState, AppDispatch } from '@/lib/store';
import { addNotification } from '@/lib/store/fcmSlice';
import axios from 'axios';
import { log } from 'console';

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

export const useFCM = () => {
  const [notification, setNotification] = useState<FCMNotification | null>(null);
  const [fcmToken, setFcmToken] = useState<string | null>(null);
  const userId = useSelector((state: RootState) => state.auth?.userId);
  const dispatch = useDispatch<AppDispatch>();
  const existing = useSelector((state: RootState) => state.fcm.notifications);
  const resolvedUserId =
    typeof window !== 'undefined'
      ? Number(userId ?? localStorage.getItem('userId') ?? NaN)
      : Number(userId ?? NaN);

  // Always listen for SW postMessage and foreground FCM messages
  useEffect(() => {
    if (typeof window === 'undefined') return;

    let isMounted = true;
    const handleServiceWorkerMessage = (event: MessageEvent) => {
      if (!isMounted) return;
      if (event.data?.type !== 'FCM_BACKGROUND_MESSAGE') return;

      const payload = event.data.payload;
      if (!payload) return;

      const notificationData: FCMNotification = {
        title: payload.notification?.title || 'New Notification',
        body: payload.notification?.body || '',
        data: payload.data,
      };
        console.log("notificationData", notificationData);
      setNotification(notificationData);
      dispatch(
        addNotification({
          id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
          title: notificationData.title,
          body: notificationData.body,
          data: notificationData.data,
          receivedAt: new Date().toISOString(),
          read: false,
        })
      );
    };

    const unsubscribePromise = onMessageListener()
      .then((payload: any) => {
        if (!isMounted) return;

        console.log('Foreground notification received:', payload);

        const notificationData: FCMNotification = {
          title: payload.notification?.title || 'New Notification',
          body: payload.notification?.body || '',
          data: payload.data
        };

        setNotification(notificationData);
        dispatch(
          addNotification({
            id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
            title: notificationData.title,
            body: notificationData.body,
            data: notificationData.data,
            receivedAt: new Date().toISOString(),
            read: false,
          })
        );

        if (Notification.permission === 'granted') {
          new Notification(notificationData.title, {
            body: notificationData.body,
            icon: '/images/logo/logo.svg',
            data: notificationData.data
          });
        }
      })
      .catch((err) => console.log('Failed to receive foreground message:', err));

    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.addEventListener(
        'message',
        handleServiceWorkerMessage
      );
    }

    return () => {
      isMounted = false;
      unsubscribePromise.catch(() => {});
      if ('serviceWorker' in navigator) {
        navigator.serviceWorker.removeEventListener(
          'message',
          handleServiceWorkerMessage
        );
      }
    };
  }, [dispatch]);

  // Register token and fetch initial notifications for this user
  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (!resolvedUserId || Number.isNaN(resolvedUserId)) return;

    let isMounted = true;

    const fetchInitialNotifications = async () => {
      try {
        const base = process.env.NEXT_PUBLIC_BASE_URL || '';
        const res = await fetch(`${base}/api/Notification/by-user?userId=${resolvedUserId}`, {
          headers: { 'Content-Type': 'application/json' },
          cache: 'no-store',
        });
        const text = await res.text();
        if (!text) return;
        const json = JSON.parse(text);
        const list = Array.isArray(json) ? json : (json.Data || json.data || []);
        if (!Array.isArray(list)) return;
        const existingIds = new Set(existing.map(n => n.id));
        for (const n of list) {
          const id = String(n.ID ?? n.Id ?? `${n.UserId}-${n.ReferenceId ?? n.CreatedDate}`);
          if (existingIds.has(id)) continue;
          const title = n.Title ?? n.NotificationTitle ?? 'Notification';
          const body = n.Message ?? n.NotificationMessage ?? '';
          const receivedAt = n.CreatedDate ?? new Date().toISOString();
          const data: Record<string, string> = {
            type: n.NotificationType ?? n.Type ?? '',
            warehouseItemId: n.WarehouseItemId ? String(n.WarehouseItemId) : undefined,
            amount: n.Amount != null ? String(n.Amount) : undefined,
            paymentLink: n.PaymentLink ?? undefined,
            orderCode: n.OrderCode ?? undefined,
          };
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
      } catch {
        // ignore
      }
    };

    const setupFCM = async () => {
      try {
        const token = await requestFCMToken();

        if (token && isMounted) {
          setFcmToken(token);
          console.log('FCM Token received:', token);
          await updateFCMTokenOnServer(token, resolvedUserId);
        }
      } catch (error) {
        console.error('Error setting up FCM:', error);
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
      await axios.post(`${process.env.NEXT_PUBLIC_BASE_URL}/api/User/update-fcm-token`, {
        userId,
        FCMToken: token
      });
      console.log('FCM token updated on server');
    } catch (error) {
      console.error('Error updating FCM token on server:', error);
    }
  };

  const clearNotification = () => {
    setNotification(null);
  };

  return {
    notification,
    fcmToken,
    clearNotification
  };
};

