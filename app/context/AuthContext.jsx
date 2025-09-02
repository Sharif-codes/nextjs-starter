"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { auth } from "@/app/lib/firebase";
import {
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  createUserWithEmailAndPassword,
} from "firebase/auth";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

const createUser= (email,password)=>{
  setLoading(true)
  return createUserWithEmailAndPassword(auth, email,password)
}

const signIn =(email,password)=>{
  setLoading(true)
  return signInWithEmailAndPassword(auth,email,password)
}
const signInWithGoogle = () => {
    setLoading(true)
    return signInWithPopup(auth, googleProvider)
  }

  const resetPassword = email => {
    setLoading(true)
    return sendPasswordResetEmail(auth, email)
  }

const logOut = async () => {
    setLoading(true)
    // await clearCookie()
    return signOut(auth)
  }

const updateUserProfile = (name, photo) => {
    return updateProfile(auth.currentUser, {
      displayName: name,
      photoURL: photo,
    })
  }

  // Firebase auth listener
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  // const login = (email, password) => signInWithEmailAndPassword(auth, email, password);
  // const logout = () => signOut(auth);
const authInfo = {
    user,
    loading,
    setLoading,
    createUser,
    signIn,
    signInWithGoogle,
    resetPassword,
    logOut,
    updateUserProfile,
  }

  console.log("user", user)
  return (
    <AuthContext.Provider value={authInfo}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
