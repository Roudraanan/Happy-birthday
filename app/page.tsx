"use client";

import { useState } from "react";

export default function Home() {
  const [accepted, setAccepted] = useState(false);
  const [pos, setPos] = useState<{ x: number; y: number } | null>(null);

  const moveNo = () => {
    const btnW = 110;
    const btnH = 50;

    const maxX = Math.max(10, window.innerWidth - btnW - 10);
    const maxY = Math.max(10, window.innerHeight - btnH - 10);

    const x = 10 + Math.random() * (maxX - 10);
    const y = 10 + Math.random() * (maxY - 10);

    setPos({ x, y });
  };

  if (accepted) {
    return (
      <main className="screen birthday">
        <h1 className="title">🎉 Happy Birthday to you! 🎂</h1>
        <p className="subtitle">Wishing you a day full of joy and surprises.</p>
      </main>
    );
  }

  return (
    <main className="screen">
      <h1 className="title">Do you want your surprise? 🎁</h1>

      <div className="buttons">
        <button className="btn yes" onClick={() => setAccepted(true)}>
          Yes
        </button>

        <button
          className="btn no"
          style={
            pos
              ? {
                  position: "fixed",
                  left: pos.x,
                  top: pos.y,
                }
              : undefined
          }
          onMouseEnter={moveNo}
          onTouchStart={(e) => {
            e.preventDefault();
            moveNo();
          }}
          onClick={moveNo}
        >
          No
        </button>
      </div>
    </main>
  );
}
