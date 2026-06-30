"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { authClient } from "@/lib/auth-client";
import { toast } from "react-hot-toast";
import { useRouter } from "next/navigation";

const AuthContext = createContext({
  user: null,
  loading: true,
  loginWithGoogle: async () => {},
  logout: async () => {},
});

export const AuthProvider = ({ children }) => {
  const { data: session, isPending: loading } = authClient.useSession();
  const router = useRouter();

  const loginWithGoogle = async () => {
    try {
      await authClient.signIn.social({
        provider: "google",
        callbackURL: "/",
      });
      toast.success("Successfully logged in!");
    } catch (error) {
      console.error(error);
      toast.error(error.message || "Login failed");
    }
  };
  const logout = async () => {
    await authClient.signOut();
    toast.success("Logged out");
    router.push("/");
  };
  return (
    <AuthContext.Provider
      value={{
        user: session?.user || null,
        loading,
        loginWithGoogle,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
export const useAuth = () => useContext(AuthContext);
