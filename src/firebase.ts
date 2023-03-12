import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

console.log(
  "firebase api key",

);

// const firebaseConfig = {

//   authDomain: process.env.PLASMO_PUBLIC_FIREBASE_AUTH_DOMAIN,
//   projectId: process.env.PLASMO_PUBLIC_FIREBASE_PROJECT_ID,
//   storageBucket: process.env.PLASMO_PUBLIC_FIREBASE_STORAGE_BUCKET,
//   messagingSenderId: process.env.PLASMO_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
//   appId: process.env.PLASMO_PUBLIC_FIREBASE_APP_ID,
//   measurementId: process.env.PLASMO_PUBLIC_FIREBASE_MEASUREMENT_ID
// };

const firebaseConfig = {
  apiKey: "AIzaSyDPABdE58R0bhQKqoCI7j3kQW7I4LjwqyU",
  authDomain: "fiveyears-39601.firebaseapp.com",
  projectId: "fiveyears-39601",
  storageBucket: "fiveyears-39601.appspot.com",
  messagingSenderId: "892064889623",
  appId: "1:892064889623:web:e5a18eff4dc4643e64d552",
  measurementId: "G-GPJK3X51ME"
};

export const firebaseApp = initializeApp(firebaseConfig);
export const firebaseAuth = getAuth(firebaseApp);
