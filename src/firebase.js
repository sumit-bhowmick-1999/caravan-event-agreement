import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getAnalytics } from "firebase/analytics";

const firebaseConfig = {
  apiKey: "AIzaSyDjgJ-G6Y_JW5zqKhDwNTTTSwMGzh02k-g",
  authDomain: "caravan-event-27971.firebaseapp.com",
  projectId: "caravan-event-27971",
  storageBucket: "caravan-event-27971.firebasestorage.app",
  messagingSenderId: "108416214124",
  appId: "1:108416214124:web:9cb3fd9b116e529f2da449",
  measurementId: "G-FYF7GFGVBC"
};

const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

const auth = getAuth(app);
const provider = new GoogleAuthProvider();
const db = getFirestore(app);

export { auth, provider, db };


