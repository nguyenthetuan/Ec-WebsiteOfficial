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

  try {
    const permission = await Notification.requestPermission();
    
    if (permission === 'granted') {
      const token = await getToken(messaging, {
        vapidKey: 'BET18T0Lt_zKa7yqGlvBS1jFQg0ZlMToofazehluyYAAu0oDDDcdTtiXHeQlwnWhmXUSqfCPXGb6gGuyx6mTNvc'
      });
      
      console.log('FCM Token:', token);
      return token;
    } else {
      console.log('Notification permission denied');
      return null;
    }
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

