// Importamos Firebase desde CDN
importScripts('https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/10.12.2/firebase-messaging-compat.js');

// Configuración de Firebase (igual que app.js)
firebase.initializeApp({
  apiKey: "AIzaSyBFx9_LEpxIJVX7zXo5QSqh8G5osWdP7HM",
  authDomain: "pwa-10b-i20213tn012.firebaseapp.com",
  projectId: "pwa-10b-i20213tn012",
  storageBucket: "pwa-10b-i20213tn012.firebasestorage.app",
  messagingSenderId: "1081687951465",
  appId: "1:1081687951465:web:325e5b7568531b79037af8"
});

const messaging = firebase.messaging();

// Escucha mensajes en segundo plano
messaging.onBackgroundMessage((payload) => {
  console.log('[SW] Mensaje en segundo plano:', payload);

  const notificationTitle = payload.notification?.title || "Notificación";
  const notificationOptions = {
    body: payload.notification?.body || "",
    icon: '/PWA-notificacionespush/icons/icon-192.png'
  };

  self.registration.showNotification(notificationTitle, notificationOptions);
});

// Maneja clic en notificación
self.addEventListener('notificationclick', event => {
  event.notification.close();
  event.waitUntil(clients.openWindow('/'));
});
