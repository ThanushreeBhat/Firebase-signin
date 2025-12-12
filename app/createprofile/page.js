"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { auth, db } from "../../firebase";
import { setDoc, updateDoc, doc } from "firebase/firestore";

export default function ProfilePage() {
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [phone, setPhone] = useState("");

  const router = useRouter();

  async function createProfile() {
    try {
      const user = auth.currentUser;
      if (!user) return alert("You must be logged in");

      await setDoc(doc(db, "profiles", user.uid), {
        name,
        age,
        phone,
        createdAt: new Date(),
      });

      alert("Profile created!");
      router.push("/dashboard");
    } catch (err) {
      alert(err.message);
    }
  }

  async function updateProfile() {
    try {
      const user = auth.currentUser;
      if (!user) return alert("You must be logged in");

      await updateDoc(doc(db, "profiles", user.uid), {
        name,
        age,
        phone,
        updatedAt: new Date(),
      });

      alert("Profile updated!");
    } catch (err) {
      alert(err.message);
    }
  }

  return (
    <div className="flex flex-col p-10 gap-4 max-w-sm mx-auto">
      <h1 className="text-2xl font-bold mb-4">Create Profile</h1>

      <input
        placeholder="Name"
        className="border p-2 rounded"
        onChange={(e) => setName(e.target.value)}
      />

      <input
        type="number"
        placeholder="Age"
        className="border p-2 rounded"
        onChange={(e) => setAge(Number(e.target.value))}
      />

      <input
        placeholder="Phone"
        className="border p-2 rounded"
        onChange={(e) => setPhone(e.target.value)}
      />

      <button className="bg-green-400 p-3 rounded" onClick={createProfile}>
        Create Profile
      </button>

      <button className="bg-blue-400 p-3 rounded" onClick={updateProfile}>
        Update Profile
      </button>
    </div>
  );
}
