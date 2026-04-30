import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyCMBhdbuz1ESCodDBkZ6ZKF-imAPkssQZY",
  authDomain: "grade-viewer-web.firebaseapp.com",
  projectId: "grade-viewer-web",
};

const app = initializeApp(firebaseConfig);
// const analytics = getAnalytics(app);
export const db = getFirestore(app);

// // Import the functions you need from the SDKs you need
// import { initializeApp } from "firebase/app";
// import { getAnalytics } from "firebase/analytics";
// // TODO: Add SDKs for Firebase products that you want to use
// // https://firebase.google.com/docs/web/setup#available-libraries

// // Your web app's Firebase configuration
// // For Firebase JS SDK v7.20.0 and later, measurementId is optional
// const firebaseConfig = {
//   apiKey: "AIzaSyCMBhdbuz1ESCodDBkZ6ZKF-imAPkssQZY",
//   authDomain: "grade-viewer-web.firebaseapp.com",
//   projectId: "grade-viewer-web",
//   storageBucket: "grade-viewer-web.firebasestorage.app",
//   messagingSenderId: "404511573076",
//   appId: "1:404511573076:web:ca21645c7af3eccb26d9c1",
//   measurementId: "G-30CEN9XRWZ",
// };

// // Initialize Firebase
// const app = initializeApp(firebaseConfig);

// const analytics = getAnalytics(app);
// export const db = getFirestore(app);
