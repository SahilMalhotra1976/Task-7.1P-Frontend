import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyCYcd1Upe9CwlnnkTrASkILPLfTgg4yh7U",
  authDomain: "my-react-app-3bc7a.firebaseapp.com",
  projectId: "my-react-app-3bc7a",
  storageBucket: "my-react-app-3bc7a.firebasestorage.app",
  messagingSenderId: "421346950813",
  appId: "1:421346950813:web:7869bc4ff46dc1da425e74",
  measurementId: "G-57EY37X9TR"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

export { app, auth, };
