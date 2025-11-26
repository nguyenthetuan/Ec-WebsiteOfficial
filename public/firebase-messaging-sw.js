// Firebase Cloud Messaging Service Worker
importScripts('https://www.gstatic.com/firebasejs/10.7.1/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/10.7.1/firebase-messaging-compat.js');

// Get Firebase config from environment variables
// Service workers don't support import.meta, so we use self.__FIREBASE_CONFIG__ 
// which should be set by the main app, or fallback to hardcoded values
const firebaseConfig = self.__FIREBASE_CONFIG__ || {
  apiKey: "AIzaSyAuPrDRZBsRv7rj7ZCcf1ymPvgYnbJGzoo",
  authDomain: "thanhsintecha-e808d.firebaseapp.com",
  projectId: "thanhsintecha-e808d",
  storageBucket: "thanhsintecha-e808d.firebasestorage.app",
  messagingSenderId: "859362015357",
  appId: "1:859362015357:web:9f1b208bd024750b895914",
};

// Initialize Firebase in the service worker
firebase.initializeApp(firebaseConfig);

const messaging = firebase.messaging();

// Handle background messages
messaging.onBackgroundMessage((payload) => {
  console.log('[firebase-messaging-sw.js] Received background message ', payload);
  
  const notificationTitle = payload.notification?.title || 'New Notification';
  const notificationOptions = {
    body: payload.notification?.body || 'You have a new message',
    icon: '/images/logo/logo.svg',
    badge: '/images/logo/logo.svg',
    data: payload.data
  };

  self.registration.showNotification(notificationTitle, notificationOptions);

  // Broadcast payload to all open clients so UI can update in real time
  self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then((clients) => {
    for (const client of clients) {
      client.postMessage({
        type: 'FCM_BACKGROUND_MESSAGE',
        payload,
      });
    }
  });
});

// Handle notification click
self.addEventListener('notificationclick', (event) => {
  console.log('[Service Worker] Notification click received.');
  
  event.notification.close();
  
  // Get the data from notification
  const data = event.notification.data;
  
  // Open appropriate page based on notification type
  let urlToOpen = '/';
  
  if (data && data.type === 'warehouse_bill') {
    urlToOpen = `/warehouse/${data.warehouseItemId}`;
  } else if (data && data.type === 'payment_success') {
    urlToOpen = `/orders/${data.orderCode}`;
  } else if (data && data.paymentLink) {
    urlToOpen = data.paymentLink;
  }
  
  event.waitUntil(
    clients.matchAll({ type: 'window', includeUncontrolled: true }).then((clientList) => {
      // Check if there is already a window/tab open
      for (let i = 0; i < clientList.length; i++) {
        const client = clientList[i];
        if (client.url === urlToOpen && 'focus' in client) {
          return client.focus();
        }
      }
      // If not, open a new window/tab
      if (clients.openWindow) {
        return clients.openWindow(urlToOpen);
      }
    })
  );
});

