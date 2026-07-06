"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Camera, MessageCircle, Heart } from "lucide-react";
import { FooterData } from "@/types";

interface FooterProps {
  data: FooterData;
}

const ICON_MAP: Record<string, React.ElementType> = {
  Instagram: Camera,
  MessageCircle,
};

export default function Footer({ data }: FooterProps) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <footer
      id="footer-section"
      ref={ref}
      style={{
        background: "var(--sage-deep)",
        textAlign: "center",
        borderTop: "1px solid var(--gold-light)",
        padding: "6rem 1.5rem 2.5rem",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Background pattern */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          opacity: 0.04,
          background: "radial-gradient(circle at 50% 0%, var(--gold) 0%, transparent 60%)",
          pointerEvents: "none",
        }}
      />

      <div style={{ position: "relative", zIndex: 1 }}>
        {/* Heart */}
        <motion.div
          initial={{ opacity: 0, scale: 0 }}
          animate={inView ? { opacity: 1, scale: 1 } : {}}
          transition={{ type: "spring", stiffness: 200 }}
          style={{ marginBottom: "2rem" }}
        >
          <Heart size={32} fill="var(--gold-light)" color="var(--gold-light)" />
        </motion.div>

        {/* Message */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.1 }}
          style={{
            fontFamily: "var(--font-body)",
            color: "var(--cream-2)",
            maxWidth: 580,
            margin: "0 auto 2.5rem",
            fontSize: "1.15rem",
            fontStyle: "italic",
            lineHeight: 1.75,
          }}
        >
          {data.message}
        </motion.p>

        {/* Regards */}
        <motion.span
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.3 }}
          style={{
            fontFamily: "var(--font-sans)",
            letterSpacing: "0.25em",
            textTransform: "uppercase",
            color: "var(--gold-light)",
            marginBottom: "1rem",
            fontSize: "0.75rem",
            display: "block",
          }}
        >
          {data.regards}
        </motion.span>

        {/* Couple names */}
        <motion.span
          initial={{ opacity: 0, scale: 0.8 }}
          animate={inView ? { opacity: 1, scale: 1 } : {}}
          transition={{ delay: 0.4, duration: 0.7 }}
          style={{
            fontFamily: "var(--font-display)",
            color: "var(--gold-light)",
            margin: "1.5rem 0",
            fontSize: "clamp(3.5rem,10vw,5rem)",
            lineHeight: 1.1,
            display: "block",
          }}
        >
          {data.coupleNames}
        </motion.span>

        {/* Divider */}
        <div
          style={{
            width: 60,
            height: 1,
            background: "rgba(232,206,115,0.3)",
            margin: "2rem auto",
          }}
        />

        {/* Social Links */}
        {data.socialLinks.length > 0 && (
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              gap: "1.5rem",
              marginBottom: "2rem",
            }}
          >
            {data.socialLinks.map((link) => {
              const Icon = ICON_MAP[link.icon] || Heart;
              return (
                <motion.a
                  key={link.platform}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.2, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  style={{
                    width: 44,
                    height: 44,
                    borderRadius: "50%",
                    border: "1px solid rgba(232,206,115,0.3)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "var(--gold-light)",
                    transition: "all 0.2s",
                  }}
                  aria-label={link.platform}
                >
                  <Icon size={18} />
                </motion.a>
              );
            })}
          </div>
        )}

        {/* Credit */}
        <p
          style={{
            color: "var(--cream-2)",
            opacity: 0.65,
            borderTop: "1px solid rgba(255,255,255,0.1)",
            marginTop: "3.5rem",
            paddingTop: "1.5rem",
            fontSize: "13px",
            fontFamily: "var(--font-sans)",
          }}
        >
          {data.credit}{" "}
          <a
            href={data.creditLink}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              color: "var(--gold-light)",
              textDecoration: "underline",
              textDecorationColor: "rgba(232,206,115,0.4)",
            }}
          >
            {data.creditLinkText}
          </a>
        </p>
      </div>
    </footer>
  );
}
