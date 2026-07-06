"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import Image from "next/image";
import { MapPin } from "lucide-react";
import { VenueData } from "@/types";

interface VenueProps {
  data: VenueData;
}

export default function Venue({ data }: VenueProps) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      id="venue"
      style={{
        background: "var(--cream)",
        padding: "5rem 1rem",
        textAlign: "center",
      }}
    >
      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 30 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.7 }}
      >
        <span className="sec-label">{data.sectionLabel}</span>
        <h2 className="sec-heading">{data.heading}</h2>
        <p
          style={{
            fontFamily: "var(--font-body)",
            color: "var(--text-mid)",
            fontSize: "1.05rem",
            fontStyle: "italic",
            lineHeight: 1.7,
            maxWidth: 500,
            margin: "0.5rem auto 0",
          }}
        >
          {data.description}
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.7, delay: 0.2 }}
        style={{
          background: "var(--white)",
          border: "1px solid var(--border)",
          maxWidth: 400,
          boxShadow: "var(--shadow-sm)",
          borderRadius: "2rem",
          margin: "3rem auto 0",
          padding: "1rem",
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* Inner frame */}
        <div
          style={{
            border: "1px solid rgba(200,160,150,0.3)",
            borderRadius: "1.5rem",
            padding: "1.5rem",
            position: "relative",
          }}
        >
          {/* Corner decorations */}
          <div style={{ position: "absolute", top: "1rem", left: "1rem", width: 20, height: 20, borderTop: "1px solid rgba(200,160,150,0.6)", borderLeft: "1px solid rgba(200,160,150,0.6)" }} />
          <div style={{ position: "absolute", top: "1rem", right: "1rem", width: 20, height: 20, borderTop: "1px solid rgba(200,160,150,0.6)", borderRight: "1px solid rgba(200,160,150,0.6)" }} />
          <div style={{ position: "absolute", bottom: "1rem", left: "1rem", width: 20, height: 20, borderBottom: "1px solid rgba(200,160,150,0.6)", borderLeft: "1px solid rgba(200,160,150,0.6)" }} />
          <div style={{ position: "absolute", bottom: "1rem", right: "1rem", width: 20, height: 20, borderBottom: "1px solid rgba(200,160,150,0.6)", borderRight: "1px solid rgba(200,160,150,0.6)" }} />

          {/* Venue image */}
          <div
            style={{
              position: "relative",
              width: "100%",
              aspectRatio: "16/10",
              borderRadius: "1rem",
              overflow: "hidden",
              marginBottom: "2rem",
            }}
          >
            <Image
              src={data.image}
              alt={data.venueName}
              fill
              style={{ objectFit: "cover" }}
              sizes="(max-width: 768px) 90vw, 400px"
            />
          </div>

          {/* Venue name */}
          <h3
            style={{
              fontFamily: "var(--font-body)",
              color: "var(--sage-deep)",
              marginBottom: "1rem",
              fontSize: "1.6rem",
              fontWeight: 600,
              lineHeight: 1.3,
            }}
          >
            {data.venueName}
          </h3>

          {/* Address */}
          <p
            style={{
              fontFamily: "var(--font-body)",
              color: "var(--text-mid)",
              marginBottom: "2rem",
              fontSize: "1rem",
              fontStyle: "italic",
              lineHeight: 1.6,
            }}
          >
            {data.venueAddress}
          </p>

          {/* Button */}
          <a
            href={data.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              background: "var(--sage-deep)",
              color: "#fff",
              fontFamily: "var(--font-sans)",
              letterSpacing: "0.2em",
              textTransform: "uppercase",
              cursor: "pointer",
              border: "none",
              borderRadius: "2rem",
              padding: "1rem 2rem",
              fontSize: "0.8rem",
              fontWeight: 600,
              transition: "background 0.3s",
              display: "inline-flex",
              alignItems: "center",
              gap: "0.5rem",
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLElement).style.background = "var(--sage-dark)";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLElement).style.background = "var(--sage-deep)";
            }}
          >
            <MapPin size={16} />
            Get Directions
          </a>
        </div>
      </motion.div>
    </section>
  );
}
