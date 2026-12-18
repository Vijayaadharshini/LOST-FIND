// ===== STEP 2: PASTE YOUR FIREBASE SETTINGS HERE =====
// Firebase console > Project settings (gear icon) > Your apps > Web app > SDK setup and configuration > Config
// Replace the six "PASTE_HERE" values with your own. Keep the word "export".
// (These settings are not secret. Your security rules protect the data.)

export const firebaseConfig = {
  apiKey: "AIzaSyDQ7j6dNrvh7ICWvMoMdBtfXWcFIADUr2U",
  authDomain: "lost-found-vd.firebaseapp.com",
  projectId: "lost-found-vd",
  storageBucket: "lost-found-vd.firebasestorage.app",
  messagingSenderId: "633016255579",
  appId: "1:633016255579:web:708932b3b7314bf653ab7e",
  measurementId: "G-ZBQH4ZZMKL"
};


// ===== STEP 6 (EXTRA): SWITCH ON AI PHOTO MATCHING =====
// Change false to true AFTER you add GEMINI_API_KEY in Vercel and redeploy.
export const AI_MATCHING = false;
