"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { EntryGateData } from "@/types";

interface EntryGateProps {
  data: EntryGateData;
  onEnter: () => void;
}

export default function EntryGate({ data, onEnter }: EntryGateProps) {
  const [visible, setVisible] = useState(true);
  const particlesRef = useRef<HTMLDivElement>(null);

  const handleEnter = () => {
    setVisible(false);
    setTimeout(onEnter, 800);
  };

  useEffect(() => {
    if (!particlesRef.current) return;
    const container = particlesRef.current;
    for (let i = 0; i < data.particleCount; i++) {
      const p = document.createElement("div");
      p.className = "particle";
      p.style.cssText = `
        left: ${Math.random() * 100}%;
        top: ${Math.random() * 100}%;
        width: ${2 + Math.random() * 3}px;
        height: ${2 + Math.random() * 3}px;
        --dur: ${2 + Math.random() * 4}s;
        --delay: ${Math.random() * 4}s;
      `;
      container.appendChild(p);
    }
    return () => {
      while (container.firstChild) container.removeChild(container.firstChild);
    };
  }, [data.particleCount]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="entry-gate"
          className="entry-gate"
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 9999,
            cursor: "pointer",
            background: "#0a0506",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            overflow: "hidden",
          }}
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
          onClick={handleEnter}
        >
          {/* Background */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={data.backgroundImage}
            alt="Wedding background"
            style={{
              objectFit: "cover",
              position: "absolute",
              inset: 0,
              width: "100%",
              height: "100%",
              zIndex: 0,
              opacity: 0.3,
            }}
          />

          {/* Overlay */}
          <div
            style={{
              position: "absolute",
              inset: 0,
              zIndex: 1,
              background: "radial-gradient(at 50% 60%, transparent 30%, rgba(10,5,6,0.7) 100%)",
            }}
          />

          {/* Particles */}
          <div
            ref={particlesRef}
            style={{ position: "absolute", inset: 0, zIndex: 2, overflow: "hidden", pointerEvents: "none" }}
          />

          {/* Content */}
          <motion.div
            style={{
              position: "relative",
              zIndex: 10,
              textAlign: "center",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: "1.5rem",
            }}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.8, ease: "easeOut" }}
          >
            {/* Icon */}
            <div
              style={{
                width: 80,
                height: 80,
                borderRadius: "50%",
                background: "rgba(212,175,55,0.15)",
                border: "1px solid rgba(212,175,55,0.4)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "2rem",
                animation: "float 4s ease-in-out infinite",
              }}
            >
              🌷
            </div>

            {/* Names */}
            <div>
              <div
                style={{
                  fontFamily: "var(--font-display)",
                  color: "var(--gold-light)",
                  fontSize: "clamp(3rem,10vw,5rem)",
                  lineHeight: 1.2,
                  letterSpacing: "0.02em",
                  textShadow: "0 2px 20px rgba(212,175,55,0.5), 0 0 60px rgba(212,175,55,0.15)",
                }}
              >
                {data.groomName}
              </div>
              <div
                style={{
                  fontFamily: "Tangerine, cursive",
                  color: "var(--sage-light)",
                  fontSize: "clamp(2rem,6vw,3rem)",
                  fontWeight: 700,
                  opacity: 0.9,
                }}
              >
                &amp;
              </div>
              <div
                style={{
                  fontFamily: "var(--font-display)",
                  color: "var(--gold-light)",
                  fontSize: "clamp(3rem,10vw,5rem)",
                  lineHeight: 1.2,
                  letterSpacing: "0.02em",
                  textShadow: "0 2px 20px rgba(212,175,55,0.5), 0 0 60px rgba(212,175,55,0.15)",
                }}
              >
                {data.brideName}
              </div>
            </div>

            {/* Date */}
            <div
              style={{
                fontFamily: "var(--font-sans)",
                letterSpacing: "0.35em",
                textTransform: "uppercase",
                color: "rgba(255,255,255,0.7)",
                fontSize: "0.85rem",
              }}
            >
              {data.weddingDate}
            </div>
          </motion.div>

          {/* Hint text */}
          <motion.div
            style={{
              position: "absolute",
              bottom: "12%",
              left: "50%",
              transform: "translate(-50%)",
              fontFamily: "var(--font-script)",
              color: "rgba(244,227,196,0.85)",
              fontSize: "clamp(1.5rem,5vw,2.2rem)",
              whiteSpace: "nowrap",
              animation: "hint-breathe 3.6s ease-in-out infinite",
              textShadow: "0 2px 14px rgba(0,0,0,0.45)",
            }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2, duration: 0.8 }}
          >
            {data.hintText}
          </motion.div>

          <style jsx global>{`
            .particle {
              background: var(--gold-light);
              opacity: 0;
              width: 3px;
              height: 3px;
              animation: twinkle var(--dur, 3s) var(--delay, 0s) infinite ease-in-out;
              border-radius: 50%;
              position: absolute;
            }
            @keyframes twinkle {
              0%, 100% { opacity: 0; transform: scale(0.5); }
              50% { opacity: 0.8; transform: scale(1.2); }
            }
            @keyframes float {
              0%, 100% { transform: translateY(0); }
              50% { transform: translateY(-8px); }
            }
            @keyframes hint-breathe {
              0%, 100% { opacity: 0.55; transform: translate(-50%) translateY(0); }
              50% { opacity: 0.95; transform: translate(-50%) translateY(-3px); }
            }
          `}</style>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
