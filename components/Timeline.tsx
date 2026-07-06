"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import Image from "next/image";
import { TimelineData } from "@/types";

interface TimelineProps {
  data: TimelineData;
}

export default function Timeline({ data }: TimelineProps) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      id="timeline"
      style={{
        background: "var(--cream-2)",
        padding: "5rem 1.5rem",
        overflow: "hidden",
      }}
    >
      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 30 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.7 }}
        style={{ textAlign: "center", marginBottom: "4rem" }}
      >
        <span className="sec-label">{data.sectionLabel}</span>
        <h2 className="sec-heading">{data.heading}</h2>
      </motion.div>

      <div style={{ maxWidth: 700, margin: "0 auto", position: "relative" }}>
        {/* Center line */}
        <div
          style={{
            position: "absolute",
            left: "50%",
            top: 0,
            bottom: 0,
            width: 1,
            background: "linear-gradient(to bottom, transparent, var(--sage-border), transparent)",
            transform: "translateX(-50%)",
          }}
        />

        {data.items.map((item, i) => (
          <TimelineItem key={item.id} item={item} index={i} isLeft={i % 2 === 0} />
        ))}
      </div>
    </section>
  );
}

interface TimelineItemProps {
  item: TimelineData["items"][0];
  index: number;
  isLeft: boolean;
}

function TimelineItem({ item, index, isLeft }: TimelineItemProps) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: isLeft ? -40 : 40 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.7, delay: index * 0.1 }}
      style={{
        display: "flex",
        justifyContent: isLeft ? "flex-start" : "flex-end",
        marginBottom: "3rem",
        position: "relative",
        paddingLeft: isLeft ? 0 : "1px",
        paddingRight: isLeft ? "1px" : 0,
      }}
    >
      {/* Dot */}
      <div
        style={{
          position: "absolute",
          left: "50%",
          top: "1.5rem",
          transform: "translate(-50%, -50%)",
          width: 14,
          height: 14,
          borderRadius: "50%",
          background: "var(--sage-dark)",
          border: "3px solid var(--cream-2)",
          boxShadow: "0 0 0 2px var(--sage-border)",
          zIndex: 2,
        }}
      />

      {/* Content */}
      <div
        style={{
          background: "var(--white)",
          border: "1px solid var(--border)",
          borderRadius: "1.25rem",
          padding: "1.5rem",
          maxWidth: "calc(50% - 2rem)",
          width: "100%",
          margin: isLeft ? "0 1.5rem 0 0" : "0 0 0 1.5rem",
          boxShadow: "var(--shadow-sm)",
        }}
      >
        {/* Year badge */}
        <span
          style={{
            fontFamily: "var(--font-sans)",
            fontSize: "0.75rem",
            letterSpacing: "0.2em",
            color: "var(--gold)",
            textTransform: "uppercase",
            display: "block",
            marginBottom: "0.5rem",
          }}
        >
          {item.year}
        </span>

        {/* Title */}
        <h3
          style={{
            fontFamily: "var(--font-display)",
            color: "var(--sage-deep)",
            fontSize: "1.8rem",
            lineHeight: 1.2,
            marginBottom: "0.75rem",
          }}
        >
          {item.title}
        </h3>

        {/* Description */}
        <p
          style={{
            fontFamily: "var(--font-body)",
            color: "var(--text-mid)",
            fontSize: "1rem",
            fontStyle: "italic",
            lineHeight: 1.6,
          }}
        >
          {item.description}
        </p>

        {/* Optional image */}
        {item.image && (
          <div
            style={{
              position: "relative",
              width: "100%",
              aspectRatio: "4/3",
              borderRadius: "0.75rem",
              overflow: "hidden",
              marginTop: "1rem",
            }}
          >
            <Image
              src={item.image}
              alt={item.title}
              fill
              style={{ objectFit: "cover" }}
              sizes="(max-width: 768px) 40vw, 280px"
            />
          </div>
        )}
      </div>

      {/* Mobile: stack vertically */}
      <style jsx global>{`
        @media (max-width: 600px) {
          #timeline .timeline-item {
            padding-left: 0 !important;
            padding-right: 0 !important;
            justify-content: center !important;
          }
        }
      `}</style>
    </motion.div>
  );
}
