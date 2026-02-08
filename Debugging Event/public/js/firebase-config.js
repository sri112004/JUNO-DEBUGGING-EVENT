// Firebase Configuration
const firebaseConfig = {
    apiKey: "AIzaSyCMCCU3KwJVR4H2zJImMN9wOEuijo3tXuY",
    authDomain: "debug-575bd.firebaseapp.com",
    databaseURL: "https://debug-575bd-default-rtdb.firebaseio.com",
    projectId: "debug-575bd",
    storageBucket: "debug-575bd.firebasestorage.app",
    messagingSenderId: "600376426418",
    appId: "1:600376426418:web:434d23d9358327ac322eab"
};

// Initialize Firebase
import { initializeApp } from 'https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js';
import { getDatabase } from 'https://www.gstatic.com/firebasejs/10.7.1/firebase-database.js';
import { getAuth, connectAuthEmulator } from 'https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js';

const app = initializeApp(firebaseConfig);
const database = getDatabase(app);
const auth = getAuth(app);

// Wait for auth to be ready
auth.onAuthStateChanged(() => {
    console.log('Firebase Auth initialized');
});

export { app, database, auth };
