"use client";

import { useState, useEffect, useRef } from "react";
import { Gamepad2, Calendar, Target, Trophy } from "lucide-react";

const features = [
  {
    title: "XP & Leveling System",
    description:
      "Every task completed earns you experience points. Watch your level grow as you build better habits and crush your goals. The more you accomplish, the more powerful you become.",
    icon: Gamepad2,
    gradient: "linear-gradient(to right, #ff6f11, #feb62b)",
    accentColor: "#feb62b",
    stats: [
      { label: "XP per Task", value: "10-100" },
      { label: "Levels", value: "100+" },
    ],
  },
  {
    title: "Calendar Scheduling",
    description:
      "Time-block your day like a pro. Drag and drop tasks into your calendar, set durations, and build a schedule that works for you. Visual planning meets gamified execution.",
    icon: Calendar,
    gradient: "linear-gradient(to right, #2facec, #77a2fd)",
    accentColor: "#2facec",
    stats: [
      { label: "Time Blocks", value: "Custom" },
      { label: "Sync", value: "Real-time" },
    ],
  },
  {
    title: "Goal Tracking",
    description:
      "Set ambitious goals and track your progress in real-time. Break down big dreams into achievable milestones. Celebrate every victory, no matter how small.",
    icon: Target,
    gradient: "linear-gradient(to right, #d9314d, #fd526a)",
    accentColor: "#fd526a",
    stats: [
      { label: "Active Goals", value: "Unlimited" },
      { label: "Progress", value: "Live" },
    ],
  },
  {
    title: "Gamification Engine",
    description:
      "Unlock achievements, earn badges, and compete on leaderboards. Streaks, combos, and rewards make productivity addictive. Your life is the game, and you're winning.",
    icon: Trophy,
    gradient: "linear-gradient(to right, #451453, #0f2561)",
    accentColor: "#77a2fd",
    stats: [
      { label: "Achievements", value: "50+" },
      { label: "Rewards", value: "Daily" },
    ],
  },
];

export function Features() {
  const [inView, setInView] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
        }
      },
      { threshold: 0.1 },
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="features"
      ref={sectionRef}
      className="relative py-24 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div
          className={`text-center mb-20 ${inView ? "animate-slide-up" : "opacity-0"}`}
        >
          <h2
            className="font-orbitron text-4xl sm:text-5xl md:text-6xl font-bold mb-6 bg-clip-text text-transparent"
            style={{
              backgroundImage:
                "linear-gradient(to right, #ff6f11, #fd526a, #2facec)",
            }}
          >
            POWER-UPS FOR YOUR LIFE
          </h2>
          <p className="text-xl text-slate-400 max-w-3xl mx-auto">
            Four core systems designed to transform your productivity into an
            epic adventure
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {features.map((feature, index) => (
            <FeatureCard
              key={feature.title}
              feature={feature}
              index={index}
              inView={inView}
            />
          ))}
        </div>

        {/* Bottom CTA */}
        <div
          className={`text-center mt-20 ${inView ? "animate-fade-in-delay-2" : "opacity-0"}`}
        >
          <div className="inline-block p-8 bg-slate-900/30 backdrop-blur-sm border border-slate-800 rounded-2xl">
            <p className="text-2xl font-orbitron text-slate-200 mb-4">
              Ready to start your journey?
            </p>
            <p className="text-slate-500 mb-6">
              Join the waitlist and be among the first to level up
            </p>
            <a
              href="#early-access"
              className="inline-block px-8 py-4 rounded-lg font-orbitron font-bold text-lg hover:scale-105 transition-transform duration-300"
              style={{
                backgroundImage: "linear-gradient(to right, #ff6f11, #fd526a)",
              }}
            >
              CLAIM YOUR SPOT
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

function FeatureCard({
  feature,
  index,
  inView,
}: {
  feature: (typeof features)[0];
  index: number;
  inView: boolean;
}) {
  const [isHovered, setIsHovered] = useState(false);
  const Icon = feature.icon;

  return (
    <div
      className={`relative group ${inView ? "animate-slide-up" : "opacity-0"}`}
      style={{ animationDelay: `${index * 0.15}s` }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Card */}
      <div className="relative h-full p-8 bg-slate-900/30 backdrop-blur-sm border border-slate-800 rounded-2xl hover:border-slate-700 transition-all duration-300">
        {/* Icon */}
        <div className="flex items-start justify-between mb-6">
          <div className={`${isHovered ? "animate-float" : ""}`}>
            <Icon
              className="w-14 h-14"
              strokeWidth={1.5}
              style={{ color: feature.accentColor }}
            />
          </div>
          <div className="flex gap-2">
            {feature.stats.map((stat, i) => (
              <div
                key={i}
                className="text-center px-3 py-2 bg-slate-800/50 rounded-lg border border-slate-800"
              >
                <div
                  className="text-sm font-bold"
                  style={{ color: feature.accentColor }}
                >
                  {stat.value}
                </div>
                <div className="text-xs text-slate-600 font-orbitron">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Content */}
        <h3 className="font-orbitron text-2xl font-bold mb-4 text-slate-200">
          {feature.title}
        </h3>
        <p className="text-slate-400 leading-relaxed">{feature.description}</p>

        {/* Decorative corner accent */}
        <div
          className={`absolute bottom-0 right-0 w-24 h-24 rounded-tl-full transition-opacity duration-300 ${isHovered ? "opacity-10" : "opacity-5"}`}
          style={{ backgroundImage: feature.gradient }}
        />
      </div>
    </div>
  );
}
