"use client";

import { useState, useEffect } from "react";
import { Zap, Calendar, Target, ArrowDown } from "lucide-react";
import Image from "next/image";

export function Hero() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8 py-12 overflow-hidden">
      <div className="max-w-6xl mx-auto text-center relative z-10">
        {/* Logo */}
        <div
          className={`inline-block mb-6 ${mounted ? "animate-scale-in" : "opacity-0"}`}
        >
          <div className="relative">
            <h1
              className="font-orbitron text-6xl sm:text-7xl md:text-8xl lg:text-9xl font-bold bg-clip-text text-transparent"
              style={{
                backgroundImage:
                  "linear-gradient(to right, #ff6f11, #fd526a, #2facec)",
              }}
            >
              evolvem
            </h1>

            <div
              className="absolute -inset-4 blur-2xl -z-10"
              style={{
                backgroundImage:
                  "linear-gradient(to right, rgba(255, 111, 17, 0.1), rgba(253, 82, 106, 0.1), rgba(47, 172, 236, 0.1))",
              }}
            />
          </div>
        </div>

        {/* Tagline and Logo*/}
        {
          <Image
            src="/logo2.png"
            alt="Evolvem Logo"
            width={200}
            height={200}
            className="mx-auto animate-float"
            priority
          />
        }
        <p
          className={`font-orbitron text-xl sm:text-2xl md:text-2xl font-bold mb-4 tracking-wider ${mounted ? "animate-slide-up-delay-1" : "opacity-0"}`}
          style={{ color: "#7bb9ff" }}
        >
          LEVEL UP YOUR LIFE
        </p>

        {/* Description */}
        <p
          className={`text-lg sm:text-xl md:text-2xl text-slate-400 max-w-3xl mx-auto mb-12 leading-relaxed ${mounted ? "animate-slide-up-delay-2" : "opacity-0"}`}
        >
          Transform your daily tasks into an{" "}
          <span className="font-semibold" style={{ color: "#fd526a" }}>
            epic quest
          </span>
          . Earn XP, level up, and unlock your full potential through the power
          of{" "}
          <span className="font-semibold" style={{ color: "#feb62b" }}>
            gamification
          </span>
          .
        </p>

        {/* CTA Buttons */}
        <div
          className={`flex flex-col sm:flex-row gap-4 justify-center items-center mb-16 ${mounted ? "animate-slide-up-delay-3" : "opacity-0"}`}
        >
          <a
            href="#early-access"
            className="group relative px-8 py-4 rounded-lg font-orbitron font-bold text-lg overflow-hidden transition-all duration-300 hover:scale-105"
            style={{
              backgroundImage: "linear-gradient(to right, #ff6f11, #fd526a)",
            }}
          >
            <span className="relative z-10">GET EARLY ACCESS</span>
            <div
              className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              style={{
                backgroundImage: "linear-gradient(to right, #feb62b, #d9314d)",
              }}
            />
          </a>

          <a
            href="#features"
            className="px-8 py-4 border-2 border-slate-700 rounded-lg font-orbitron font-bold text-lg text-slate-300 hover:bg-slate-800/50 hover:border-slate-600 transition-all duration-300 hover:scale-105"
          >
            LEARN MORE
          </a>
        </div>

        {/* Animated Stats/Features Preview */}
        <div
          className={`grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-4xl mx-auto ${mounted ? "animate-fade-in-delay-2" : "opacity-0"}`}
        >
          <StatCard
            icon={Zap}
            label="XP System"
            description="Earn points for every task"
            // color="#feb62b"
            color="#7bb9ff"
            delay="0s"
          />
          <StatCard
            icon={Calendar}
            label="Smart Scheduling"
            description="Time-block your success"
            // color="#2facec"
            color="#7bb9ff"
            delay="0.2s"
          />
          <StatCard
            icon={Target}
            label="Goal Tracking"
            description="Stick to your goals"
            // color="#fd526a"
            color="#7bb9ff"
            delay="0.4s"
          />
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="hidden sm:block absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce z-50">
        <ArrowDown className="w-6 h-6 text-slate-500" />
      </div>
    </section>
  );
}

function StatCard({
  icon: Icon,
  label,
  description,
  color,
  delay,
}: {
  icon: React.ElementType;
  label: string;
  description: string;
  color: string;
  delay: string;
}) {
  return (
    <div
      className="relative group animate-float"
      style={{ animationDelay: delay }}
    >
      <div className="relative p-6 bg-slate-900/30 backdrop-blur-sm border border-slate-800 rounded-xl hover:border-slate-700 transition-all duration-300">
        <div className="mb-3" style={{ color }}>
          <Icon className="w-10 h-10 mx-auto" strokeWidth={1.5} />
        </div>
        <h3 className="font-orbitron text-lg font-bold mb-2 text-slate-200">
          {label}
        </h3>
        <p className="text-slate-500 text-sm">{description}</p>
      </div>
    </div>
  );
}
