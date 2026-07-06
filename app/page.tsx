"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import data from "@/data/data.json";
import type { InvifestData } from "@/types";

// Static imports for above-the-fold components
import EntryGate from "@/components/EntryGate";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Countdown from "@/components/Countdown";

// Dynamic imports for below-the-fold (performance)
const Story = dynamic(() => import("@/components/Story"), { ssr: false });
const Timeline = dynamic(() => import("@/components/Timeline"));
const Events = dynamic(() => import("@/components/Events"));
const Venue = dynamic(() => import("@/components/Venue"));
const RSVP = dynamic(() => import("@/components/RSVP"));
const FAQ = dynamic(() => import("@/components/FAQ"));
const Footer = dynamic(() => import("@/components/Footer"));
const MusicPlayer = dynamic(() => import("@/components/MusicPlayer"), { ssr: false });
const WhatsAppCTA = dynamic(() => import("@/components/WhatsAppCTA"), { ssr: false });

const typedData = data as InvifestData;

export default function Home() {
  const [entered, setEntered] = useState(false);

  return (
    <>
      {/* Entry Gate splash */}
      <EntryGate data={typedData.entryGate} onEnter={() => setEntered(true)} />

      {/* Main content — fades in after entry */}
      <div
        id="main-content"
        style={{
          opacity: entered ? 1 : 0,
          visibility: entered ? "visible" : "hidden",
          transition: "opacity 0.8s ease",
        }}
      >
        {/* Fixed floating elements */}
        <MusicPlayer data={typedData.music} />
        <WhatsAppCTA data={typedData.whatsapp} />

        {/* Navigation */}
        <Navbar data={typedData.navbar} />

        {/* Page sections */}
        <main>
          <Hero data={typedData.hero} />
          <Countdown data={typedData.countdown} />
          <Story data={typedData.story} />
          <Timeline data={typedData.timeline} />
          <Events data={typedData.events} />
          <Venue data={typedData.venue} />
          {/* <RSVP data={typedData.rsvp} /> */}
          <FAQ data={typedData.faq} />
        </main>

        <Footer data={typedData.footer} />
      </div>
    </>
  );
}
