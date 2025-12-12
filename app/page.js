"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { login, createAccount, resetEmail } from "../auth";
import { auth } from "../firebase";

export default function AuthPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  async function handleLogin() {
    const user = await login(email, password);
    if (user) router.push("/dashboard");
  }

  async function handleSignup() {
    const user = await createAccount(email, password);
    if (user) router.push("/createprofile");
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-600 to-blue-400 flex items-center justify-center px-4">
      <div className="bg-white/90 backdrop-blur-lg shadow-2xl rounded-2xl p-10 w-full max-w-md animate-fadeIn">
        
        <h1 className="text-3xl font-bold text-center text-blue-700 mb-6">
          Welcome 👋
        </h1>

        <p className="text-gray-600 text-center mb-6">
          Login or create a new account
        </p>

        <div className="flex flex-col gap-4 mb-6">
          <input
            type="email"
            placeholder="Enter your email"
            className="p-3 w-full rounded-lg border focus:ring-2 focus:ring-blue-400 outline-none transition"
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            type="password"
            placeholder="Enter password"
            className="p-3 w-full rounded-lg border focus:ring-2 focus:ring-blue-400 outline-none transition"
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>

        <button
          onClick={handleLogin}
          className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition font-semibold shadow-md"
        >
          Login
        </button>

        <button
          onClick={handleSignup}
          className="w-full mt-3 py-3 bg-green-500 hover:bg-green-600 text-white rounded-lg transition font-semibold shadow-md"
        >
          Sign Up
        </button>

        <button
          onClick={() => resetEmail(email)}
          className="w-full mt-4 text-blue-700 text-sm underline hover:text-blue-900 transition"
        >
          Forgot Password?
        </button>
      </div>
    </div>
  );
}
