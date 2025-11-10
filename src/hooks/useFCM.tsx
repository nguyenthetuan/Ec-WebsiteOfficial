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
    // Only run on client side
    if (typeof window === 'undefined') return;

    const setupFCM = async () => {
      try {
        // Request FCM token
        const token = await requestFCMToken();
        
        if (token) {
          setFcmToken(token);
          console.log('FCM Token received:', token);
          
          // Send token to backend if user is logged in
          if (user?.ID) {
            await updateFCMTokenOnServer(token, user.ID);
          }
        }
      } catch (error) {
        console.error('Error setting up FCM:', error);
      }
    };

    setupFCM();

    // Listen for foreground messages
    const unsubscribe = onMessageListener()
      .then((payload: any) => {
        console.log('Foreground notification received:', payload);
        
        const notificationData: FCMNotification = {
          title: payload.notification?.title || 'New Notification',
          body: payload.notification?.body || '',
          data: payload.data
        };
        
        setNotification(notificationData);

        // Show browser notification if permission granted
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
      // Cleanup if needed
    };
  }, [user]);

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

