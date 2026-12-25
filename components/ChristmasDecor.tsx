"use client";

import { useEffect, useState } from "react";

const ENABLED = true;
const END_DATE = new Date("2027-01-05T23:59:59");

type Flake = { left: number; size: number; dur: number; delay: number };

export default function ChristmasDecor() {
  const [flakes, setFlakes] = useState<Flake[]>([]);
  const [show, setShow] = useState(false);
  const [closed, setClosed] = useState(false);

  useEffect(() => {
    if (!ENABLED || new Date() > END_DATE) return;
    setShow(true);
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;
    const count = window.innerWidth < 640 ? 18 : 35;
    setFlakes(
      Array.from({ length: count }, () => ({
        left: Math.random() * 100,
        size: 10 + Math.random() * 14,
        dur: 8 + Math.random() * 8,
        delay: Math.random() * 8,
      }))
    );
  }, []);

  if (!show) return null;

  return (
    <>
      <style>{`
        @keyframes xmas-fall {
          from { transform: translateY(-5vh) rotate(0deg); }
          to { transform: translateY(105vh) rotate(360deg); }
        }
      `}</style>

      {!closed && (
        <div
          style={{
            background: "linear-gradient(90deg,#b30000,#0b6e2e)",
            color: "#fff",
            textAlign: "center",
            padding: "8px 40px 8px 12px",
            fontWeight: 600,
            fontSize: "14px",
            position: "relative",
            zIndex: 60,
          }}
        >
          🎄 Merry Christmas from Excel Pro GH! Book your January project now 🎁
          <button
            onClick={() => setClosed(true)}
            aria-label="Close banner"
            style={{
              position: "absolute",
              right: 12,
              top: 6,
              background: "none",
              border: "none",
              color: "#fff",
              fontSize: 18,
              cursor: "pointer",
            }}
          >
            ×
          </button>
        </div>
      )}

      <div
        aria-hidden="true"
        style={{
          position: "fixed",
          inset: 0,
          pointerEvents: "none",
          zIndex: 50,
          overflow: "hidden",
        }}
      >
        {flakes.map((f, i) => (
          <span
            key={i}
            style={{
              position: "absolute",
              top: 0,
              left: `${f.left}vw`,
              fontSize: f.size,
              color: "#fff",
              textShadow: "0 0 4px rgba(0,0,0,.35)",
              animation: `xmas-fall ${f.dur}s linear ${f.delay}s infinite`,
            }}
          >
            ❄
          </span>
        ))}
      </div>
    </>
  );
}
