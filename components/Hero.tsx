"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import Image from "next/image";
import { ChevronDown } from "lucide-react";
import { HeroData } from "@/types";

interface HeroProps {
  data: HeroData;
}

export default function Hero({ data }: HeroProps) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });

  const scrollToNext = () => {
    const next = document.getElementById("countdown-section");
    if (next) next.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="hero-section"
      ref={ref}
      style={{
        background: "var(--cream-2)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        minHeight: "100dvh",
        padding: "3rem 1rem 6rem",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Background radial gradient */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(ellipse 120% 80% at 50% 0%, rgba(226,180,177,0.18) 0%, transparent 65%)",
        }}
      />

      {/* Background image subtle */}
      <div style={{ position: "absolute", inset: 0, opacity: 0.04, overflow: "hidden" }}>
        <Image
          src={data.backgroundImage}
          alt=""
          fill
          style={{ objectFit: "cover" }}
          priority
        />
      </div>

      {/* Corner decorations */}
      <div
        style={{
          position: "absolute",
          inset: "1.25rem",
          zIndex: 2,
          pointerEvents: "none",
        }}
      >
        {/* Top-left */}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: 54,
            height: 54,
            borderTop: "2px solid var(--gold)",
            borderLeft: "2px solid var(--gold)",
            opacity: 0.7,
          }}
        />
        {/* Top-right */}
        <div
          style={{
            position: "absolute",
            top: 0,
            right: 0,
            width: 54,
            height: 54,
            borderTop: "2px solid var(--gold)",
            borderRight: "2px solid var(--gold)",
            opacity: 0.7,
          }}
        />
        {/* Bottom-left */}
        <div
          style={{
            position: "absolute",
            bottom: 0,
            left: 0,
            width: 54,
            height: 54,
            borderBottom: "2px solid var(--gold)",
            borderLeft: "2px solid var(--gold)",
            opacity: 0.7,
          }}
        />
        {/* Bottom-right */}
        <div
          style={{
            position: "absolute",
            bottom: 0,
            right: 0,
            width: 54,
            height: 54,
            borderBottom: "2px solid var(--gold)",
            borderRight: "2px solid var(--gold)",
            opacity: 0.7,
          }}
        />
      </div>

      {/* Hero Card */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8, ease: "easeOut" }}
        style={{
          position: "relative",
          zIndex: 3,
          width: "100%",
          maxWidth: 620,
          background: "rgba(253,251,247,0.93)",
          backdropFilter: "blur(18px)",
          border: "1px solid rgba(212,175,55,0.32)",
          borderRadius: "2.2rem",
          padding: "clamp(1.5rem,3vw,2rem) clamp(1.75rem,5vw,2.5rem)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "1.25rem",
          textAlign: "center",
          boxShadow: "var(--shadow), 0 0 0 4px rgba(226,180,177,0.15) inset",
        }}
      >
        {/* Floating icon */}
        <motion.div
          animate={{ y: [0, -8, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          style={{ fontSize: "3rem" }}
        >
          🌸
        </motion.div>

        {/* God quote */}
        <p
          style={{
            fontFamily: "var(--font-body)",
            color: "var(--sage-deep)",
            letterSpacing: "0.04em",
            maxWidth: "90%",
            fontSize: "1.05rem",
            fontStyle: "italic",
            lineHeight: 1.5,
          }}
        >
          {data.godQuote}
        </p>

        {/* Intro text */}
        <p
          style={{
            fontFamily: "var(--font-body)",
            color: "var(--sage-dark)",
            letterSpacing: "0.02em",
            maxWidth: "95%",
            fontSize: "1.1rem",
            fontStyle: "italic",
            lineHeight: 1.6,
          }}
        >
          {data.introText}
        </p>

        {/* Couple names */}
        <div style={{ width: "100%" }}>
          <motion.span
            initial={{ opacity: 0, x: -20 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.3, duration: 0.7 }}
            className="shimmer"
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(2.5rem,12vw,5rem)",
              lineHeight: 1.35,
              letterSpacing: "0.02em",
              display: "block",
            }}
          >
            {data.groomName}
          </motion.span>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "1rem",
              margin: "0.25rem 0",
            }}
          >
            <div style={{ width: 44, height: 1, background: "var(--border)" }} />
            <span
              style={{
                color: "var(--gold)",
                fontFamily: "Tangerine, cursive",
                fontSize: "2.6rem",
                fontWeight: 700,
                lineHeight: 1,
              }}
            >
              &amp;
            </span>
            <div style={{ width: 44, height: 1, background: "var(--border)" }} />
          </div>

          <motion.span
            initial={{ opacity: 0, x: 20 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.4, duration: 0.7 }}
            className="shimmer"
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(2.5rem,12vw,5rem)",
              lineHeight: 1.35,
              letterSpacing: "0.02em",
              display: "block",
            }}
          >
            {data.brideName}
          </motion.span>
        </div>

        {/* Parents */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.6, duration: 0.7 }}
          style={{ display: "flex", flexDirection: "column", gap: "0.4rem" }}
        >
          <p
            style={{
              fontFamily: "var(--font-body)",
              color: "var(--text-mid)",
              fontSize: "1rem",
              fontStyle: "italic",
              lineHeight: 1.5,
            }}
          >
            {data.groomParents}
          </p>
          <p
            style={{
              fontFamily: "var(--font-body)",
              color: "var(--text-mid)",
              fontSize: "1rem",
              fontStyle: "italic",
              lineHeight: 1.5,
            }}
          >
            {data.brideParents}
          </p>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.button
        onClick={scrollToNext}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 0.8 }}
        style={{
          position: "absolute",
          bottom: "2.5rem",
          left: "50%",
          transform: "translateX(-50%)",
          zIndex: 10,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "6px",
          background: "none",
          border: "none",
          cursor: "pointer",
        }}
        aria-label="Scroll down"
      >
        <span
          style={{
            fontFamily: "var(--font-sans)",
            letterSpacing: "0.25em",
            textTransform: "uppercase",
            color: "var(--sage-dark)",
            fontSize: "0.7rem",
          }}
        >
          {data.scrollText}
        </span>
        <motion.div
          animate={{ y: [0, -8, 0, -4, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        >
          <ChevronDown size={20} color="var(--sage-dark)" />
        </motion.div>
      </motion.button>
    </section>
  );
}
