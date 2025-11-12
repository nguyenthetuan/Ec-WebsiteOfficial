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

// Only initialize messaging on client side
if (typeof window !== 'undefined') {
  messaging = getMessaging(app);
}

export { app, messaging };

// Function to get FCM token
export const requestFCMToken = async (): Promise<string | null> => {
  if (!messaging) {
    console.error('Firebase messaging not initialized');
    return null;
  }

  if (typeof window === 'undefined' || !('serviceWorker' in navigator)) {
    console.error('Service worker not supported in this environment');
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
export const onMessageListener = () =>
  new Promise((resolve) => {
    if (!messaging) {
      console.error('Firebase messaging not initialized');
      return;
    }
    
    onMessage(messaging, (payload) => {
      console.log('Message received in foreground:', payload);
      resolve(payload);
    });
  });

