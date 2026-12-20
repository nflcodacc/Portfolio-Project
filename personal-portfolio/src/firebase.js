// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBaFc8vxPjXfmXLcR-JzaUaOOT0YIbOLc0",
  authDomain: "naufals-portfolio.firebaseapp.com",
  projectId: "naufals-portfolio",
  storageBucket: "naufals-portfolio.firebasestorage.app",
  messagingSenderId: "1019430914949",
  appId: "1:1019430914949:web:941d920be5bd4f054612ec",
  measurementId: "G-Y6ERNTN25S"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);