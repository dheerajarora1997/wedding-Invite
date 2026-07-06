"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, useInView } from "framer-motion";
import Image from "next/image";
import { StoryData } from "@/types";

interface StoryProps {
  data: StoryData;
}

export default function Story({ data }: StoryProps) {
  const headerRef = useRef(null);
  const headerInView = useInView(headerRef, { once: true });

  return (
    <section
      id="story"
      style={{
        background: "var(--cream)",
        position: "relative",
      }}
    >
      {/* Header */}
      <motion.div
        ref={headerRef}
        initial={{ opacity: 0, y: 30 }}
        animate={headerInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.7 }}
        style={{
          textAlign: "center",
          padding: "5rem 1.5rem 2rem",
        }}
      >
        <span className="sec-label">{data.sectionLabel}</span>
        <h2 className="sec-heading">{data.heading}</h2>
        <p
          style={{
            fontFamily: "var(--font-body)",
            color: "var(--text-mid)",
            fontSize: "1.1rem",
            fontStyle: "italic",
            lineHeight: 1.7,
            maxWidth: 520,
            margin: "0.5rem auto 0",
          }}
        >
          {data.description}
        </p>
      </motion.div>

      {/* Scroll-driven polaroid stack */}
      <div
        style={{
          paddingBottom: "50vh",
          position: "relative",
        }}
      >
        {data.cards.map((card, i) => (
          <StoryCard key={card.id} card={card} index={i} total={data.cards.length} />
        ))}
      </div>
    </section>
  );
}

interface StoryCardProps {
  card: { id: string; image: string; caption: string; rotation?: number };
  index: number;
  total: number;
}

function StoryCard({ card, index, total }: StoryCardProps) {
  const cardRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ["start end", "end start"],
  });

  const opacity = useTransform(
    scrollYProgress,
    [0, 0.2, 0.8, 1],
    [0, 1, 1, 0.6]
  );

  const scale = useTransform(
    scrollYProgress,
    [0, 0.2, 0.8, 1],
    [0.85, 1, 1, 0.95]
  );

  const rotate = card.rotation || 0;

  return (
    <div
      ref={cardRef}
      style={{
        position: "sticky",
        top: `${15 + index * 5}vh`,
        height: "70vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "flex-start",
        paddingTop: "2rem",
        zIndex: index + 1,
      }}
    >
      <motion.div
        style={{
          opacity,
          scale,
          rotate: `${rotate}deg`,
          background: "#fff",
          borderRadius: 4,
          width: "85vw",
          maxWidth: 400,
          padding: "15px 15px 60px",
          boxShadow: "0 15px 35px rgba(0,0,0,0.1), 0 5px 15px rgba(0,0,0,0.06)",
          position: "relative",
        }}
      >
        <div
          style={{
            position: "relative",
            width: "100%",
            aspectRatio: "4/5",
            overflow: "hidden",
            borderRadius: 2,
          }}
        >
          <Image
            src={card.image}
            alt={card.caption}
            fill
            style={{ objectFit: "cover" }}
            sizes="(max-width: 768px) 85vw, 400px"
          />
        </div>
        <div
          style={{
            fontFamily: "var(--font-display)",
            color: "var(--sage-deep)",
            textAlign: "center",
            fontSize: "1.8rem",
            position: "absolute",
            bottom: 12,
            left: 0,
            right: 0,
          }}
        >
          {card.caption}
        </div>
      </motion.div>
    </div>
  );
}
