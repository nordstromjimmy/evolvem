"use client";

import { Hero } from "./components/Hero";
import { Features } from "./components/Features";
import { EmailCapture } from "./components/Emailcapture";
import { Footer } from "./components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-950">
      <div className="relative">
        {/* Subtle glow effects with logo colors */}
        <div className="fixed top-0 left-1/4 w-96 h-96 bg-brand-orange/10 rounded-full blur-[128px]" />
        <div className="fixed bottom-0 right-1/4 w-96 h-96 bg-brand-light-blue/10 rounded-full blur-[128px]" />

        <div className="relative z-10">
          <Hero />
          <Features />
          <EmailCapture />
          <Footer />
        </div>
      </div>
    </main>
  );
}
