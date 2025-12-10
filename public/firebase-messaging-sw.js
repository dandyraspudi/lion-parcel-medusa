/* eslint-disable */

importScripts(
  "https://www.gstatic.com/firebasejs/9.18.0/firebase-app-compat.js"
);
importScripts(
  "https://www.gstatic.com/firebasejs/9.18.0/firebase-messaging-compat.js"
);
importScripts('swenv.js');

self.addEventListener("notificationclick", function(event) {
  const redirectUrl = event.notification.data.FCM_MSG.data.click_action;
  event.notification.close();
  console.log(event);
  event.waitUntil(
    clients
      .matchAll({
        type: "window"
      })
      .then(function(clientList) {
        console.log(clientList);
        for (let i = 0; i < clientList.length; i++) {
          const client = clientList[i];
          if (client.url === "/" && "focus" in client) {
            return client.focus();
          }
        }
        if (clients.openWindow) {
          return clients.openWindow(redirectUrl);
        }
      })
  );
});

firebase.initializeApp({
  apiKey: process.env.FB_API_KEY,
  authDomain: process.env.FB_AUTHDOMAIN,
  projectId: process.env.FB_PROJECTID,
  storageBucket: process.env.FB_STORAGEBUCKET,
  messagingSenderId: process.env.FB_MESSAGINGSENDERID,
  appId: process.env.FB_APPID,
  measurementId: process.env.FB_MEASUREMENTID
});

let messaging = null;
if (firebase.messaging.isSupported()) {
  messaging = firebase.messaging();
}
if (messaging) {
  messaging.onBackgroundMessage(payload => {
    console.log(
      "[firebase-messaging-sw.js] Received background message ",
      payload
    );
  });
}
