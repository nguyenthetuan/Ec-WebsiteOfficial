import { initializeApp, getApps } from "firebase/app";
import {
  getMessaging,
  getToken,
  onMessage,
  Messaging,
  MessagePayload,
} from "firebase/messaging";

const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY ?? "",
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN ?? "",
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID ?? "",
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET ?? "",
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID ?? "",
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID ?? "",
  measurementId: process.env.NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID ?? "",
};
console.log(firebaseConfig);


const getFirebaseApp = () => {
  const apps = getApps();
  return apps.length === 0 ? initializeApp(firebaseConfig) : apps[0];
};

const supportsMessagingApis = () => {
  if (typeof window === "undefined") return false;
  return (
    "serviceWorker" in navigator &&
    typeof Notification !== "undefined" &&
    typeof window.addEventListener === "function"
  );
};

const app = getFirebaseApp();

let messaging: Messaging | null = null;

if (supportsMessagingApis()) {
  try {
    messaging = getMessaging(app);
  } catch (error) {
    console.error("Firebase Messaging initialization error:", error);
    messaging = null;
  }
} else {
  console.warn("Firebase Messaging: Browser does not support required APIs");
}

export { app, messaging };

export const requestFCMToken = async (): Promise<string | null> => {
  if (!messaging) {
    console.warn("Firebase messaging not available");
    return null;
  }

  if (typeof window === "undefined" || !("serviceWorker" in navigator)) {
    console.warn("Service worker not supported in this environment");
    return null;
  }

  try {
    const permission = await Notification.requestPermission();
    if (permission !== "granted") {
      console.warn("Notification permission denied");
      return null;
    }

    let registration: ServiceWorkerRegistration | undefined =
      await navigator.serviceWorker.getRegistration("/firebase-messaging-sw.js");

    if (!registration) {
      registration = await navigator.serviceWorker.register(
        "/firebase-messaging-sw.js",
        { scope: "/" }
      );
    }

    await navigator.serviceWorker.ready;

    const vapidKey = process.env.NEXT_PUBLIC_FIREBASE_VAPID_KEY;
    if (!vapidKey) {
      console.warn("Missing NEXT_PUBLIC_FIREBASE_VAPID_KEY");
      return null;
    }

    const token = await getToken(messaging, {
      vapidKey,
      serviceWorkerRegistration: registration,
    });

    console.log("FCM Token:", token);
    return token;
  } catch (error) {
    console.error("Error getting FCM token:", error);
    return null;
  }
};

export const registerForegroundListener = (
  callback: (payload: MessagePayload) => void
) => {
  if (!messaging) {
    console.warn("Firebase messaging not available");
    return () => {};
  }

  try {
    const unsubscribe = onMessage(messaging, (payload) => {
      console.log("Message received in foreground:", payload);
      callback(payload);
    });

    return () => {
      try {
        unsubscribe();
      } catch (error) {
        console.error("Error removing message listener:", error);
      }
    };
  } catch (error) {
    console.error("Error setting up message listener:", error);
    return () => {};
  }
};
