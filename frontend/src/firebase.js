import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyAGmV4Att9hMcx62upIEQQnII1IVWy3nwM",
  authDomain: "ai-content-generator-4c868.firebaseapp.com",
  projectId: "ai-content-generator-4c868",
  storageBucket: "ai-content-generator-4c868.firebasestorage.app",
  messagingSenderId: "212241450569",
  appId: "1:212241450569:web:38d59431dbbbb365882198"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export default app;