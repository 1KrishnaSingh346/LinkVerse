"use client";

import { useSession, signIn, signOut } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useState } from "react";

export const useAuth = () => {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [authLoading, setAuthLoading] = useState(false);

  const isLoading = status === "loading" || authLoading;
  const isAuthenticated = status === "authenticated";

  const loginWithGoogle = async () => {
    await signIn("google", {
      callbackUrl: "/dashboard", 
    });
  };


  const loginWithCredentials = async (email: string, password: string) => {
    setAuthLoading(true);

    const res = await signIn("credentials", {
      email,
      password,
      redirect: false,
    });

    setAuthLoading(false);

    return res;
  };

  const register = async (userData: {
    name: string;
    email: string;
    username: string;
    password: string;
  }) => {
    setAuthLoading(true);

    try {
      const res = await fetch("/api/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(userData),
      });
      const data = await res.json();
      if (res.ok) {
        return { success: true, message: data.message };
      } else {
        return { success: false, error: data.error };
      }
    } catch (err) {
      return { success: false, error: "Registration failed. Try again." };
    } finally {
      setAuthLoading(false);
    }
  };

  const logout = async () => {
    await signOut({ callbackUrl: "/" });
  };

  return {
    session,
    user: session?.user,
    isAuthenticated,
    isLoading,
    loginWithGoogle,
    loginWithCredentials,
    register,
    logout,
  };
};