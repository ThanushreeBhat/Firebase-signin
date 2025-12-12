"use client";

import { useState } from "react";
import { useTodoStore } from "../../store";
import { useRouter } from "next/navigation";
import { auth } from "../../firebase";

export default function TodosPage() {
  const todos = useTodoStore((s) => s.todos);
  const addTodo = useTodoStore((s) => s.addTodo);
  const updateTodo = useTodoStore((s) => s.updateTodo);
  const deleteTodo = useTodoStore((s) => s.deleteTodo);
  const clear = useTodoStore((s) => s.clear);

  const [text, setText] = useState("");
  const router = useRouter();
  if (!auth.currentUser) {
  }

  const handleAdd = () => {
    if (!text.trim()) return;
    addTodo(text.trim());
    setText("");
  };

  return (
    <div style={{ minHeight: "100vh", padding: 32, background: "#f1f5f9" }}>
      <div style={{ maxWidth: 720, margin: "0 auto", background: "#fff", padding: 20, borderRadius: 12 }}>
        <h2>Todo Manager</h2>
        <p style={{ color: "#475569" }}>Todos are stored in a global Zustand store</p>

        <div style={{ display: "flex", gap: 8, marginTop: 12 }}>
          <input value={text} onChange={(e) => setText(e.target.value)} placeholder="New todo" style={{ flex: 1, padding: 8, borderRadius: 6, border: "1px solid #e6e9ee" }} />
          <button onClick={handleAdd} style={{ padding: "8px 12px", background: "#0ea5e9", color: "#fff", border: "none", borderRadius: 6 }}>
            Add
          </button>
        </div>

        <ul style={{ marginTop: 16, listStyle: "none", padding: 0 }}>
          {todos.length === 0 && <li style={{ color: "#94a3b8" }}>No todos yet</li>}
          {todos.map((t) => (
            <li key={t.id} style={{ display: "flex", alignItems: "center", gap: 8, padding: 8, borderBottom: "1px solid #f1f5f9" }}>
              <input
                value={t.text}
                onChange={(e) => updateTodo(t.id, e.target.value)}
                style={{ flex: 1, padding: 6, borderRadius: 6, border: "1px solid #f1f5f9" }}
              />
              <button onClick={() => deleteTodo(t.id)} style={{ padding: "6px 8px", background: "#ef4444", color: "#fff", border: "none", borderRadius: 6 }}>
                Delete
              </button>
            </li>
          ))}
        </ul>

        <div style={{ marginTop: 12, display: "flex", gap: 8 }}>
          <button onClick={() => router.push("/dashboard")} style={{ padding: 8, borderRadius: 6, background: "#64748b", color: "#fff", border: "none" }}>
            Back
          </button>
          <button onClick={() => clear()} style={{ padding: 8, borderRadius: 6, background: "#94a3b8", color: "#fff", border: "none" }}>
            Clear
          </button>
        </div>
      </div>
    </div>
  );
}
