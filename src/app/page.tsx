"use client";

import { useState } from "react";

export default function Home() {
  const [on, setOn] = useState(false);

  return (
    <div style={{ textAlign: "center", padding: "40px" }}>
      <h1>🔁 Toggle Button</h1>

      <h2>{on ? "ON 🟢" : "OFF 🔴"}</h2>

      <button
        onClick={() => setOn(!on)}
        style={{ padding: "10px" }}
      >
        Toggle
      </button>
    </div>
  );
}