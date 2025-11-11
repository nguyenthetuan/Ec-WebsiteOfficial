"use client";

import { useEffect, useState } from 'react';
import { requestFCMToken, onMessageListener } from '@/lib/firebase';
import { useSelector } from 'react-redux';
import axios from 'axios';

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
  const user = useSelector((state: any) => state.auth?.user);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (!user?.ID) return;

    let isMounted = true;

    const setupFCM = async () => {
      try {
        const token = await requestFCMToken();

        if (token && isMounted) {
          setFcmToken(token);
          console.log('FCM Token received:', token);
          await updateFCMTokenOnServer(token, user.ID);
        }
      } catch (error) {
        console.error('Error setting up FCM:', error);
      }
    };

    setupFCM();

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

        if (Notification.permission === 'granted') {
          new Notification(notificationData.title, {
            body: notificationData.body,
            icon: '/images/logo/logo.svg',
            data: notificationData.data
          });
        }
      })
      .catch((err) => console.log('Failed to receive foreground message:', err));

    return () => {
      isMounted = false;
      unsubscribePromise.catch(() => {});
    };
  }, [user?.ID]);

  // Update FCM token on server
  const updateFCMTokenOnServer = async (token: string, userId: number) => {
    try {
      await axios.post(`${process.env.NEXT_PUBLIC_BASE_URL}/api/User/update-fcm-token`, {
        userId,
        fcmToken: token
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

