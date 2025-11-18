import { initializeApp } from "firebase/app";
import {
  getAuth,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut
} from "firebase/auth";

import {
  getFirestore,
  doc,
  setDoc
} from "firebase/firestore";

import { toast } from "react-toastify";

const firebaseConfig = {
  apiKey: "AIzaSyDYZ_2rJM4jKjPkqRtB2zIqPyYpVy6CTFA",
  authDomain: "netflix-clone-65416.firebaseapp.com",
  projectId: "netflix-clone-65416",
  storageBucket: "netflix-clone-65416.appspot.com",
  messagingSenderId: "1051661597241",
  appId: "1:1051661597241:web:30fd71c0a34babf5156be8"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

// ================== SIGNUP ==================
const signup = async (name, email, password) => {
  try {
    toast.info("Creating your account...");

    const res = await createUserWithEmailAndPassword(auth, email, password);
    const user = res.user;

    if (!user) throw new Error("Signup failed");

    await setDoc(doc(db, "users", user.uid), {
      uid: user.uid,
      name,
      email,
      authProvider: "local",
      createdAt: new Date().toISOString(),
    });

    toast.dismiss();
    toast.success("Signup successful!");

    return user;

  } catch (error) {
    toast.dismiss();
    toast.error(error.message || "Signup failed");
    throw error;
  }
};

// ================== LOGIN ==================
const login = async (email, password) => {
  try {
    toast.info("Verifying credentials...");

    const res = await signInWithEmailAndPassword(auth, email, password);

    toast.dismiss();
    toast.success("Login successful!");

    return res.user;

  } catch (error) {
    toast.dismiss();

    // common Firebase errors
    if (error.code === "auth/wrong-password") {
      toast.error("Incorrect password!");
    } else if (error.code === "auth/user-not-found") {
      toast.error("User doesn't exist!");
    } else if (error.code === "auth/invalid-credential") {
      toast.error("Invalid email or password!");
    } else {
      toast.error(error.message);
    }

    throw error;
  }
};

// ================== LOGOUT ==================
const logout = async () => {
  try {
    await signOut(auth);
    toast.success("Logged out successfully");
  } catch (error) {
    toast.error("Logout failed");
  }
};

export { auth, db, signup, login, logout };