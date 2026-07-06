"use client";

import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { Send, CheckCircle, Loader2 } from "lucide-react";
import { RsvpData } from "@/types";

interface RsvpProps {
  data: RsvpData;
}

interface FormState {
  name: string;
  phone: string;
  attending: string;
  message: string;
}

export default function RSVP({ data }: RsvpProps) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  const [form, setForm] = useState<FormState>({
    name: "",
    phone: "",
    attending: data.fields.attendingOptions[0],
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // Simulate API call
    await new Promise((r) => setTimeout(r, 1500));
    setLoading(false);
    setSubmitted(true);
  };

  const inputStyle = {
    width: "100%",
    background: "transparent",
    border: "none",
    borderBottom: "1px solid var(--sage-border)",
    padding: "0.6rem 0",
    fontFamily: "var(--font-body)",
    fontSize: "1rem",
    color: "var(--text-dark)",
    outline: "none",
    transition: "border-color 0.2s",
    fontStyle: "italic" as const,
  };

  const labelStyle = {
    fontFamily: "var(--font-sans)",
    fontSize: "0.75rem",
    letterSpacing: "0.25em",
    textTransform: "uppercase" as const,
    color: "var(--sage-deep)",
    display: "block",
    marginBottom: "0.5rem",
  };

  return (
    <section
      id="rsvp"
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
        <p
          style={{
            fontFamily: "var(--font-body)",
            color: "var(--text-mid)",
            fontSize: "1.05rem",
            fontStyle: "italic",
            lineHeight: 1.7,
            maxWidth: 520,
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
          maxWidth: 500,
          margin: "0 auto",
          borderRadius: "2rem",
          padding: "3rem 2rem",
          boxShadow: "var(--shadow)",
        }}
      >
        {submitted ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            style={{
              textAlign: "center",
              padding: "2rem 0",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: "1rem",
            }}
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", stiffness: 200, delay: 0.1 }}
            >
              <CheckCircle size={60} color="var(--sage-deep)" />
            </motion.div>
            <p
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "2rem",
                color: "var(--sage-dark)",
                lineHeight: 1.3,
              }}
            >
              {data.successMessage}
            </p>
          </motion.div>
        ) : (
          <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "2rem" }}>
            {/* Name */}
            <div>
              <label style={labelStyle}>{data.fields.nameLabel}</label>
              <input
                type="text"
                required
                placeholder={data.fields.namePlaceholder}
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                style={inputStyle}
              />
            </div>

            {/* Phone */}
            <div>
              <label style={labelStyle}>{data.fields.phoneLabel}</label>
              <input
                type="tel"
                placeholder="+91 98765 43210"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                style={inputStyle}
              />
            </div>

            {/* Attending */}
            <div>
              <label style={labelStyle}>{data.fields.attendingLabel}</label>
              <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem", marginTop: "0.5rem" }}>
                {data.fields.attendingOptions.map((opt) => (
                  <label
                    key={opt}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "0.75rem",
                      cursor: "pointer",
                      fontFamily: "var(--font-body)",
                      color: form.attending === opt ? "var(--sage-deep)" : "var(--text-mid)",
                      fontSize: "1rem",
                      fontStyle: "italic",
                      transition: "color 0.2s",
                    }}
                  >
                    <div
                      style={{
                        width: 18,
                        height: 18,
                        borderRadius: "50%",
                        border: `2px solid ${form.attending === opt ? "var(--sage-deep)" : "var(--sage-border)"}`,
                        background: form.attending === opt ? "var(--sage-deep)" : "transparent",
                        flexShrink: 0,
                        transition: "all 0.2s",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                      onClick={() => setForm({ ...form, attending: opt })}
                    >
                      {form.attending === opt && (
                        <div style={{ width: 6, height: 6, borderRadius: "50%", background: "#fff" }} />
                      )}
                    </div>
                    {opt}
                  </label>
                ))}
              </div>
            </div>

            {/* Message */}
            <div>
              <label style={labelStyle}>{data.fields.messageLabel}</label>
              <textarea
                placeholder={data.fields.messagePlaceholder}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                rows={3}
                style={{
                  ...inputStyle,
                  resize: "none",
                  borderBottom: "none",
                  border: "1px solid var(--sage-border)",
                  borderRadius: "0.75rem",
                  padding: "0.75rem",
                }}
              />
            </div>

            {/* Submit */}
            <motion.button
              type="submit"
              disabled={loading}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              style={{
                background: "var(--sage-deep)",
                color: "#fff",
                fontFamily: "var(--font-sans)",
                letterSpacing: "0.2em",
                textTransform: "uppercase",
                border: "none",
                borderRadius: "9999px",
                padding: "1rem 2rem",
                fontSize: "0.85rem",
                cursor: loading ? "not-allowed" : "pointer",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: "0.5rem",
                opacity: loading ? 0.7 : 1,
                transition: "all 0.2s",
              }}
            >
              {loading ? (
                <Loader2 size={18} style={{ animation: "spin 1s linear infinite" }} />
              ) : (
                <Send size={16} />
              )}
              {loading ? "Sending..." : data.fields.submitText}
            </motion.button>
          </form>
        )}
      </motion.div>

      <style jsx global>{`
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>
    </section>
  );
}
