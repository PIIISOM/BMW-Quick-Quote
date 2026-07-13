import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

// ⚠️ Firebase project ใหม่แยกจาก BMW-Quotation เดิม — ต้องสร้าง Firebase project ใหม่
// แล้วตั้งค่า env vars เหล่านี้ใน Vercel (Project Settings → Environment Variables)
// ห้าม hardcode ค่าจริงในไฟล์นี้เด็ดขาด
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
};

export const firebaseApp = initializeApp(firebaseConfig);
export const db = getFirestore(firebaseApp);

// โครงสร้างข้อมูลตาม Spec ข้อ 5 (Firestore collections):
//   cycles/{cycleId}/carDB
//   cycles/{cycleId}/rates
//   cycles/{cycleId}/gfv
//   cycles/{cycleId}/availability
// จะสร้าง helper อ่าน/เขียนจริงในขั้นที่ 3 (โครงสร้างข้อมูล)
