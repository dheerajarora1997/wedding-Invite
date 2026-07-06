"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import Image from "next/image";
import { MapPin } from "lucide-react";
import { EventsData } from "@/types";

interface EventsProps {
  data: EventsData;
}

export default function Events({ data }: EventsProps) {
  const headerRef = useRef(null);
  const headerInView = useInView(headerRef, { once: true, margin: "-100px" });

  return (
    <section
      id="events"
      style={{
        background: "var(--cream)",
        padding: "5rem 1.5rem",
      }}
    >
      <motion.div
        ref={headerRef}
        initial={{ opacity: 0, y: 30 }}
        animate={headerInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.7 }}
        style={{ textAlign: "center", marginBottom: "3rem" }}
      >
        <span className="sec-label">{data.sectionLabel}</span>
        <h2 className="sec-heading">{data.heading}</h2>
      </motion.div>

      {/* Events grid */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
          gap: "3rem",
          maxWidth: 1100,
          margin: "0 auto",
          justifyItems: "center",
        }}
      >
        {data.events.map((event, i) => (
          <EventCard key={event.id} event={event} index={i} />
        ))}
      </div>
    </section>
  );
}

interface EventCardProps {
  event: EventsData["events"][0];
  index: number;
}

function EventCard({ event, index }: EventCardProps) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay: index * 0.15 }}
      style={{ width: "100%", maxWidth: 380, marginBottom: "4rem" }}
    >
      {/* Invitation frame */}
      <div
        style={{
          aspectRatio: "9/16",
          border: "1px solid var(--border)",
          maxHeight: "min(92vh, 720px)",
          boxShadow: "var(--shadow-sm)",
          borderRadius: "1rem",
          position: "relative",
          overflow: "hidden",
          margin: "0 auto 1rem",
        }}
      >
        {/* Background image */}
        <Image
          src={event.backgroundImage}
          alt={event.name}
          fill
          style={{ objectFit: "cover", objectPosition: "center bottom" }}
          sizes="380px"
        />

        {/* Overlay content */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "center",
            padding: "18% 1rem 15%",
            textAlign: "center",
            pointerEvents: "none",
            background: "rgba(0,0,0,0.2)",
          }}
        >
          {/* Event name */}
          <h3
            style={{
              fontFamily: "var(--font-display)",
              letterSpacing: "0.01em",
              color: event.darkText ? "#f5ecd4" : "var(--sage-deep)",
              textShadow: event.darkText
                ? "0 2px 18px rgba(0,0,0,0.45), 0 0 36px rgba(212,175,55,0.28)"
                : "0 1px 8px rgba(255,255,255,0.6)",
              flexShrink: 0,
              fontSize: "clamp(2rem,7vw,2.8rem)",
              lineHeight: 1.1,
            }}
          >
            {event.name}
          </h3>

          {/* Date */}
          <div
            style={{
              fontFamily: "var(--font-body)",
              letterSpacing: "0.04em",
              color: event.darkText ? "rgba(255,255,255,0.95)" : "var(--text-dark)",
              textShadow: event.darkText ? "0 1px 12px rgba(0,0,0,0.35)" : undefined,
              marginTop: "clamp(0.5rem,3vw,0.75rem)",
              fontSize: "clamp(1rem,3.5vw,1.14rem)",
              fontWeight: 600,
            }}
          >
            {event.date}
          </div>

          {/* Time */}
          <div
            style={{
              fontFamily: "var(--font-body)",
              letterSpacing: "0.06em",
              color: event.darkText ? "rgba(255,255,255,0.95)" : "var(--text-dark)",
              textShadow: event.darkText ? "0 1px 12px rgba(0,0,0,0.35)" : undefined,
              marginTop: "clamp(0.25rem,2vw,0.5rem)",
              fontSize: "clamp(0.95rem,3.2vw,1.1rem)",
              fontWeight: 600,
            }}
          >
            {event.time}
          </div>
        </div>
      </div>

      {/* Event details card */}
      <div
        style={{
          background: "#fff",
          border: "1px solid rgba(200,160,110,0.15)",
          borderRadius: "1rem",
          padding: "3rem 2rem",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          boxShadow: "0 4px 24px rgba(0,0,0,0.04)",
        }}
      >
        {/* Tagline */}
        <p
          style={{
            fontFamily: "var(--font-body)",
            color: "var(--text-dark)",
            marginBottom: "1.5rem",
            fontSize: "1.1rem",
            fontStyle: "italic",
            lineHeight: 1.6,
            textAlign: "center",
          }}
        >
          {event.tagline}
        </p>

        {/* Dress code */}
        {event.dressCode && (
          <div
            style={{
              borderBottom: "1px dashed rgba(200,160,110,0.3)",
              marginBottom: "1.5rem",
              paddingBottom: "1.5rem",
            }}
          >
            <span
              style={{
                fontFamily: "var(--font-sans)",
                textTransform: "uppercase",
                letterSpacing: "0.3em",
                color: "var(--gold)",
                marginBottom: "0.75rem",
                fontSize: "0.75rem",
                display: "block",
                textAlign: "center",
              }}
            >
              {event.dressCode.label}
            </span>
            <div
              style={{
                display: "flex",
                justifyContent: "center",
                gap: "0.6rem",
                marginBottom: "0.6rem",
              }}
            >
              {event.dressCode.colors.map((dc) => (
                <div
                  key={dc.name}
                  title={dc.name}
                  style={{
                    width: 14,
                    height: 14,
                    borderRadius: "50%",
                    background: dc.color,
                    boxShadow: "0 1px 3px rgba(0,0,0,0.15)",
                  }}
                />
              ))}
            </div>
            <span
              style={{
                fontFamily: "var(--font-body)",
                color: "var(--text-mid)",
                fontSize: "0.95rem",
                fontStyle: "italic",
                display: "block",
                textAlign: "center",
              }}
            >
              {event.dressCode.note}
            </span>
          </div>
        )}

        {/* Venue */}
        <span
          style={{
            fontFamily: "var(--font-body)",
            color: "var(--text-dark)",
            marginBottom: "1.5rem",
            fontSize: "1rem",
            display: "block",
            textAlign: "center",
          }}
        >
          {event.venue}
          <br />
          <span style={{ color: "var(--text-mid)", fontStyle: "italic", fontSize: "0.9rem" }}>
            {event.venueAddress}
          </span>
        </span>

        {/* Directions button */}
        <a
          href={event.mapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          style={{
            background: "var(--sage-deep)",
            color: "#fff",
            fontFamily: "var(--font-sans)",
            letterSpacing: "0.15em",
            textTransform: "uppercase",
            borderRadius: "2rem",
            padding: "0.8rem 1.8rem",
            fontSize: "0.85rem",
            textDecoration: "none",
            display: "inline-flex",
            alignItems: "center",
            gap: "0.5rem",
            justifyContent: "center",
            transition: "all 0.3s",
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
  );
}
