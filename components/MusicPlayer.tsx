"use client";

import { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";
import { Volume2, VolumeX } from "lucide-react";
import { MusicPlayerData } from "@/types";

interface MusicPlayerProps {
  data: MusicPlayerData;
}

export default function MusicPlayer({ data }: MusicPlayerProps) {
  const [playing, setPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    if (!audioRef.current) return;
    audioRef.current.volume = data.volume;
  }, [data.volume]);

  const toggle = () => {
    if (!audioRef.current) return;
    if (playing) {
      audioRef.current.pause();
      setPlaying(false);
    } else {
      audioRef.current.play().then(() => setPlaying(true)).catch(() => {});
    }
  };

  if (!data.enabled) return null;

  return (
    <>
      <audio ref={audioRef} src={data.audioUrl} loop preload="none" />
      <motion.button
        id="audio-btn"
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 2, type: "spring", stiffness: 200 }}
        whileHover={{ scale: 1.14 }}
        whileTap={{ scale: 0.95 }}
        onClick={toggle}
        aria-label={playing ? "Pause music" : "Play music"}
        style={{
          position: "fixed",
          bottom: 28,
          right: 28,
          zIndex: 9500,
          width: 52,
          height: 52,
          borderRadius: "50%",
          background: "var(--white)",
          border: "1px solid var(--border)",
          boxShadow: "var(--shadow-sm)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          cursor: "pointer",
        }}
      >
        {playing ? (
          <Volume2 size={20} color="var(--sage-dark)" />
        ) : (
          <VolumeX size={20} color="var(--sage-dark)" />
        )}

        {/* Sound wave animation when playing */}
        {playing && (
          <motion.div
            style={{
              position: "absolute",
              inset: -4,
              borderRadius: "50%",
              border: "2px solid var(--sage-light)",
            }}
            animate={{ scale: [1, 1.3, 1], opacity: [0.7, 0, 0.7] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
        )}
      </motion.button>
    </>
  );
}
