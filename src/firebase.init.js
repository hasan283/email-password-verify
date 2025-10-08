// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
    apiKey: "AIzaSyDhUHd77uAVWb1XOAnnVZGmiWAig_H-MGY",
    authDomain: "email-password-auth-e864b.firebaseapp.com",
    projectId: "email-password-auth-e864b",
    storageBucket: "email-password-auth-e864b.firebasestorage.app",
    messagingSenderId: "447074954683",
    appId: "1:447074954683:web:ed44fd47884d7f4c01e89e"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
// Initialize Firebase Authentication and get a reference to the service
export const auth = getAuth(app);