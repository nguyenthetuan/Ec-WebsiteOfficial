import { initializeApp, getApps } from 'firebase/app';
import { getMessaging, getToken, onMessage, Messaging } from 'firebase/messaging';

const firebaseConfig = {
  apiKey: "AIzaSyAuPrDRZBsRv7rj7ZCcf1ymPvgYnbJGzoo",
  authDomain: "thanhsintecha-e808d.firebaseapp.com",
  projectId: "thanhsintecha-e808d",
  storageBucket: "thanhsintecha-e808d.firebasestorage.app",
  messagingSenderId: "859362015357",
  appId: "1:859362015357:web:9f1b208bd024750b895914",
  measurementId: "G-VBQJCE7RYJ"
};

// Initialize Firebase
const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApps()[0];

let messaging: Messaging | null = null;

// Only initialize messaging on client side with proper checks
if (typeof window !== 'undefined') {
  try {
    // Check if browser supports required APIs
    if (
      'serviceWorker' in navigator &&
      'Notification' in window &&
      typeof window.addEventListener === 'function'
    ) {
      messaging = getMessaging(app);
    } else {
      console.warn('Firebase Messaging: Browser does not support required APIs');
    }
  } catch (error) {
    console.error('Firebase Messaging initialization error:', error);
    messaging = null;
  }
}

export { app, messaging };

// Function to get FCM token
export const requestFCMToken = async (): Promise<string | null> => {
  if (!messaging) {
    console.warn('Firebase messaging not available');
    return null;
  }

  if (typeof window === 'undefined' || !('serviceWorker' in navigator)) {
    console.warn('Service worker not supported in this environment');
    return null;
  }

  try {
    const permission = await Notification.requestPermission();
    if (permission !== 'granted') {
      console.warn('Notification permission denied');
      return null;
    }

    let registration: ServiceWorkerRegistration | undefined =
      await navigator.serviceWorker.getRegistration('/firebase-messaging-sw.js');

    if (!registration) {
      try {
        registration = await navigator.serviceWorker.register(
          '/firebase-messaging-sw.js',
          { scope: '/' }
        );
      } catch (swError) {
        console.error('Failed to register service worker:', swError);
        return null;
      }
    }

    try {
      await navigator.serviceWorker.ready;
    } catch (readyError) {
      console.error('Service worker not ready:', readyError);
      return null;
    }

    const token = await getToken(messaging, {
      vapidKey: 'BET18T0Lt_zKa7yqGlvBS1jFQg0ZlMToofazehluyYAAu0oDDDcdTtiXHeQlwnWhmXUSqfCPXGb6gGuyx6mTNvc',
      serviceWorkerRegistration: registration,
    });

    console.log('FCM Token:', token);
    return token;
  } catch (error) {
    console.error('Error getting FCM token:', error);
    return null;
  }
};

// Function to listen for foreground messages
export const onMessageListener = (callback: (payload: any) => void) => {
  if (!messaging) {
    console.warn('Firebase messaging not available');
    return;
  }
  
  try {
    onMessage(messaging, (payload) => {
      console.log('Message received in foreground:', payload);
      callback(payload);
    });
  } catch (error) {
    console.error('Error setting up message listener:', error);
  }
};

