"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { auth } from "../../firebase";
import { logout } from "../../auth";

export default function Dashboard() {
  const [user, setUser] = useState(null);
  const router = useRouter();

  useEffect(() => {
    const unsub = auth.onAuthStateChanged((currentUser) => {
      if (!currentUser) router.push("/");
      else setUser(currentUser);
    });

    return () => unsub();
  }, [router]);

  if (!user) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        Loading...
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100">
      <h1 className="text-2xl font-bold">Welcome, {user.email}</h1>
      <p>User ID: {user.uid}</p>

      <button
        className="bg-red-400 p-3 rounded w-40 mt-4"
        onClick={async () => {
          await logout();
          router.push("/");
        }}
      >
        Logout
      </button>
    </div>
  );
}
