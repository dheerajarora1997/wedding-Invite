"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { useCountdown } from "@/hooks/useCountdown";
import { padTwo } from "@/lib/utils";
import { CountdownData } from "@/types";

interface CountdownProps {
  data: CountdownData;
}

export default function Countdown({ data }: CountdownProps) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const { days, hours, minutes, seconds } = useCountdown(data.targetDate);

  const units = [
    { value: padTwo(days), label: data.labels.days },
    { value: padTwo(hours), label: data.labels.hours },
    { value: padTwo(minutes), label: data.labels.minutes },
    { value: padTwo(seconds), label: data.labels.seconds },
  ];

  return (
    <section
      id="countdown-section"
      ref={ref}
      style={{
        background: "var(--cream)",
        padding: "3rem 1.5rem 5rem",
      }}
    >
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.7 }}
        style={{
          background: "var(--white)",
          border: "1px solid var(--border)",
          maxWidth: 460,
          boxShadow: "var(--shadow)",
          textAlign: "center",
          borderRadius: "2.2rem",
          margin: "0 auto",
          padding: "3rem 2rem",
        }}
      >
        {/* Quote */}
        <p
          style={{
            color: "var(--text-mid)",
            marginBottom: "0.5rem",
            fontSize: "1.15rem",
            fontStyle: "italic",
            lineHeight: 1.65,
            fontFamily: "var(--font-body)",
          }}
        >
          {data.quote}
        </p>

        {/* Script text */}
        <span
          style={{
            fontFamily: "var(--font-display)",
            color: "var(--sage-dark)",
            marginBottom: "0.25rem",
            fontSize: "2.2rem",
            lineHeight: 1.2,
            display: "block",
          }}
        >
          {data.scriptText}
        </span>

        {/* Date */}
        <span
          style={{
            fontFamily: "var(--font-sans)",
            letterSpacing: "0.25em",
            textTransform: "uppercase",
            color: "var(--sage-deep)",
            marginTop: "1.25rem",
            marginBottom: "2.5rem",
            fontSize: "0.85rem",
            display: "block",
          }}
        >
          {data.displayDate}
        </span>

        {/* Countdown grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(4, 1fr)",
            gap: "0.6rem",
          }}
        >
          {units.map((unit) => (
            <motion.div
              key={unit.label}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.5 }}
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: "0.4rem",
              }}
            >
              <span
                style={{
                  fontFamily: "var(--font-body)",
                  color: "var(--text-dark)",
                  fontSize: "clamp(2.6rem,9vw,3.4rem)",
                  fontWeight: 300,
                  lineHeight: 1,
                  position: "relative",
                }}
              >
                {unit.value}
                <span
                  style={{
                    content: "",
                    position: "absolute",
                    bottom: 0,
                    left: 0,
                    right: 0,
                    height: 1,
                    background: "linear-gradient(to right, transparent, var(--sage-light), transparent)",
                  }}
                />
              </span>
              <span
                style={{
                  fontFamily: "var(--font-sans)",
                  letterSpacing: "0.25em",
                  textTransform: "uppercase",
                  color: "var(--sage-deep)",
                  fontSize: "0.75rem",
                }}
              >
                {unit.label}
              </span>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
