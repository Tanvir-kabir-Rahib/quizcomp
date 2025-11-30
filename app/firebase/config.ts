// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore} from 'firebase/firestore';
import { getAnalytics } from "firebase/analytics";

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBBOSXYd_OC14fjmPNxP_gjm2NwMHRJj_s",
  authDomain: "quizer-rs24.firebaseapp.com",
  projectId: "quizer-rs24",
  storageBucket: "quizer-rs24.firebasestorage.app",
  messagingSenderId: "377258143590",
  appId: "1:377258143590:web:77da974921da25f114a2a7",
  measurementId: "G-TN4WRPHGEN"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);
export {app, auth, db};