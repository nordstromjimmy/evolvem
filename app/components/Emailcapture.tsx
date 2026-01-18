"use client";

import { useState, useRef, useEffect } from "react";
import { Zap, Gift, MessageCircle } from "lucide-react";

export function EmailCapture() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<
    "idle" | "loading" | "success" | "error"
  >("idle");
  const [message, setMessage] = useState("");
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

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Basic email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!email) {
      setStatus("error");
      setMessage("Please enter your email address");
      return;
    }

    if (!emailRegex.test(email)) {
      setStatus("error");
      setMessage("Please enter a valid email address");
      return;
    }

    // Set loading state
    setStatus("loading");
    setMessage("");

    try {
      const response = await fetch("/api/waitlist", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email }),
      });

      const data = await response.json();

      if (!response.ok) {
        setStatus("error");
        setMessage(data.error || "Something went wrong. Please try again.");
        return;
      }

      // Success!
      setStatus("success");
      setMessage(
        "Welcome to the Evolvem family! You will now receive updates about this app",
      );
      setEmail("");

      // Reset status after 5 seconds
      setTimeout(() => {
        setStatus("idle");
        setMessage("");
      }, 5000);
    } catch (error) {
      console.error("Error submitting to waitlist:", error);
      setStatus("error");
      setMessage("Network error. Please check your connection and try again.");
    }
  };

  return (
    <section
      id="early-access"
      ref={sectionRef}
      className="relative py-24 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-4xl mx-auto">
        <div
          className={`relative bg-slate-900/30 backdrop-blur-sm border border-slate-800 rounded-3xl p-8 sm:p-12 overflow-hidden ${inView ? "animate-scale-in" : "opacity-0"}`}
        >
          <div className="relative z-10 text-center">
            {/* Header */}
            <div className="mb-8">
              <h2
                className="font-orbitron text-4xl sm:text-5xl md:text-6xl font-bold mb-4 bg-clip-text text-transparent"
                style={{
                  backgroundImage:
                    "linear-gradient(to right, #ff6f11, #fd526a, #2facec)",
                }}
              >
                GET EARLY ACCESS
              </h2>
              <p className="text-xl text-slate-400 max-w-2xl mx-auto">
                Be among the first to transform your productivity. Join our
                exclusive early access program and start leveling up before
                everyone else.
              </p>
            </div>

            {/* Benefits */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-10">
              <Benefit text="Early Access" />
              <Benefit text="Exclusive Rewards" />
              <Benefit text="Priority Support" />
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="max-w-xl mx-auto">
              <div className="flex flex-col sm:flex-row gap-4">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="your.email@example.com"
                  className="flex-1 px-6 py-4 bg-slate-800/50 border border-slate-700 rounded-lg focus:outline-none focus:border-slate-600 focus:ring-2 focus:ring-slate-600/20 transition-all duration-300 text-white placeholder-slate-500"
                  disabled={status === "success" || status === "loading"}
                />
                <button
                  type="submit"
                  className="px-8 py-4 rounded-lg font-orbitron font-bold text-lg hover:scale-105 transition-transform duration-300 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 whitespace-nowrap"
                  disabled={status === "success" || status === "loading"}
                  style={{
                    backgroundImage:
                      "linear-gradient(to right, #ff6f11, #fd526a)",
                  }}
                >
                  {status === "loading" ? "JOINING..." : "JOIN WAITLIST"}
                </button>
              </div>

              {/* Status message */}
              {message && (
                <div
                  className={`mt-6 p-4 rounded-lg ${
                    status === "success"
                      ? "bg-green-500/10 border border-green-500/30 text-green-400"
                      : "bg-red-500/10 border border-red-500/30 text-red-400"
                  } animate-slide-up`}
                >
                  {message}
                </div>
              )}
            </form>

            {/* Privacy note */}
            <p className="mt-6 text-sm text-slate-600">
              We respect your privacy. No spam, just updates on Evolvem's
              journey.
            </p>

            {/* Social proof */}
            <div className="mt-10 pt-10 border-t border-slate-800">
              <div className="flex flex-col sm:flex-row items-center justify-center gap-8">
                <div className="text-center">
                  <div
                    className="text-3xl font-bold font-orbitron bg-clip-text text-transparent"
                    style={{
                      backgroundImage:
                        "linear-gradient(to right, #feb62b, #fd526a)",
                    }}
                  >
                    100+
                  </div>
                  <div className="text-sm text-slate-500">Levels to Unlock</div>
                </div>
                <div className="hidden sm:block w-px h-12 bg-slate-800" />
                <div className="text-center">
                  <div
                    className="text-3xl font-bold font-orbitron bg-clip-text text-transparent"
                    style={{
                      backgroundImage:
                        "linear-gradient(to right, #fd526a, #2facec)",
                    }}
                  >
                    100%
                  </div>
                  <div className="text-sm text-slate-500">Yours to Control</div>
                </div>
                <div className="hidden sm:block w-px h-12 bg-slate-800" />
                <div className="text-center">
                  <div
                    className="text-3xl font-bold font-orbitron bg-clip-text text-transparent"
                    style={{
                      backgroundImage:
                        "linear-gradient(to right, #2facec, #77a2fd)",
                    }}
                  >
                    Q2 2026
                  </div>
                  <div className="text-sm text-slate-500">Launch Date</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Benefit({ text }: { text: string }) {
  return (
    <div className="flex items-center justify-center gap-2 p-3 bg-slate-800/30 rounded-lg border border-slate-800">
      <span className="font-orbitron text-sm text-slate-300">{text}</span>
    </div>
  );
}
