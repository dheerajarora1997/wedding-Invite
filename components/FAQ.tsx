"use client";

import { useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { FaqData } from "@/types";

interface FaqProps {
  data: FaqData;
}

export default function FAQ({ data }: FaqProps) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const [openId, setOpenId] = useState<string | null>(null);

  return (
    <section
      id="faq"
      style={{
        background: "var(--cream-2)",
        padding: "5rem 1.5rem",
      }}
    >
      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 30 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.7 }}
        style={{ textAlign: "center", marginBottom: "3rem" }}
      >
        <span className="sec-label">{data.sectionLabel}</span>
        <h2 className="sec-heading">{data.heading}</h2>
      </motion.div>

      <div style={{ maxWidth: 640, margin: "0 auto", display: "flex", flexDirection: "column", gap: "0.75rem" }}>
        {data.items.map((item, i) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, x: -20 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.5, delay: i * 0.08 }}
            style={{
              background: "var(--white)",
              border: openId === item.id ? "1px solid var(--sage-border)" : "1px solid var(--border)",
              borderRadius: "1rem",
              overflow: "hidden",
              transition: "border-color 0.3s",
              boxShadow: openId === item.id ? "var(--shadow-sm)" : "none",
            }}
          >
            <button
              onClick={() => setOpenId(openId === item.id ? null : item.id)}
              style={{
                width: "100%",
                padding: "1.25rem 1.5rem",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: "1rem",
                textAlign: "left",
                background: "none",
                border: "none",
                cursor: "pointer",
              }}
              aria-expanded={openId === item.id}
            >
              <span
                style={{
                  fontFamily: "var(--font-body)",
                  fontSize: "1.1rem",
                  color: "var(--text-dark)",
                  fontWeight: 600,
                  lineHeight: 1.4,
                }}
              >
                {item.question}
              </span>
              <motion.div
                animate={{ rotate: openId === item.id ? 180 : 0 }}
                transition={{ duration: 0.3 }}
                style={{ flexShrink: 0 }}
              >
                <ChevronDown size={20} color="var(--sage-dark)" />
              </motion.div>
            </button>

            <AnimatePresence initial={false}>
              {openId === item.id && (
                <motion.div
                  key="answer"
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3, ease: "easeInOut" }}
                  style={{ overflow: "hidden" }}
                >
                  <div
                    style={{
                      padding: "0 1.5rem 1.5rem",
                      fontFamily: "var(--font-body)",
                      color: "var(--text-mid)",
                      fontSize: "1rem",
                      lineHeight: 1.7,
                      fontStyle: "italic",
                      borderTop: "1px solid var(--border)",
                      paddingTop: "1rem",
                    }}
                  >
                    {item.answer}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
