"use client";

import { useEffect, useState } from "react";

const ENABLED = true;
const END_DATE = new Date("2027-01-05T23:59:59");

type Balloon = { left: number; size: number; dur: number; delay: number; emoji: string };

export default function ChristmasScenery() {
  const [show, setShow] = useState(false);
  const [still, setStill] = useState(false);
  const [balloons, setBalloons] = useState<Balloon[]>([]);

  useEffect(() => {
    if (!ENABLED || new Date() > END_DATE) return;
    setShow(true);
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setStill(reduce);
    const count = window.innerWidth < 640 ? 4 : 8;
    const emojis = ["🎈", "🎈", "🎈", "🎁"];
    setBalloons(
      Array.from({ length: count }, (_, i) => ({
        left: 5 + (i * 90) / count + Math.random() * 6,
        size: 28 + Math.random() * 18,
        dur: 14 + Math.random() * 10,
        delay: Math.random() * 12,
        emoji: emojis[i % emojis.length],
      }))
    );
  }, []);

  if (!show) return null;

  const layer: React.CSSProperties = {
    position: "fixed",
    pointerEvents: "none",
    zIndex: 40,
  };

  return (
    <div aria-hidden="true">
      <style>{`
        @keyframes xmas-rise {
          from { transform: translateY(0) translateX(0); opacity: 0; }
          10% { opacity: 1; }
          50% { transform: translateY(-55vh) translateX(18px); }
          to { transform: translateY(-115vh) translateX(-12px); opacity: 1; }
        }
        @keyframes xmas-swing {
          0%, 100% { transform: rotate(-14deg); }
          50% { transform: rotate(14deg); }
        }
        @keyframes xmas-twinkle {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.08); }
        }
      `}</style>

      <div style={{ ...layer, left: 6, bottom: 0, fontSize: 56, lineHeight: 1 }}>
        <span style={{ animation: still ? "none" : "xmas-twinkle 3s ease-in-out infinite", display: "inline-block" }}>🎄</span>
        <span style={{ fontSize: 28 }}>🎁</span>
      </div>
      <div style={{ ...layer, right: 6, bottom: 0, fontSize: 56, lineHeight: 1 }}>
        <span style={{ fontSize: 28 }}>🎁</span>
        <span style={{ animation: still ? "none" : "xmas-twinkle 3s ease-in-out 1s infinite", display: "inline-block" }}>🎄</span>
      </div>

      {[8, 50, 92].map((pos, i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            top: 36,
            left: `${pos}%`,
            transform: "translateX(-50%)",
            pointerEvents: "none",
            zIndex: 40,
            transformOrigin: "top center",
            animation: still ? "none" : `xmas-swing ${2.4 + i * 0.4}s ease-in-out infinite`,
          }}
        >
          <div style={{ width: 2, height: 22, background: "#b30000", margin: "0 auto" }} />
          <div style={{ fontSize: 30, lineHeight: 1 }}>🔔</div>
        </div>
      ))}

      {!still &&
        balloons.map((b, i) => (
          <span
            key={i}
            style={{
              position: "fixed",
              bottom: -60,
              left: `${b.left}vw`,
              fontSize: b.size,
              pointerEvents: "none",
              zIndex: 40,
              opacity: 0,
              animation: `xmas-rise ${b.dur}s linear ${b.delay}s infinite`,
            }}
          >
            {b.emoji}
          </span>
        ))}
    </div>
  );
}
