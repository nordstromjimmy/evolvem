"use client";

import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function PrivacyPolicy() {
  return (
    <main className="min-h-screen bg-slate-950">
      <div className="relative">
        {/* Subtle glow effects */}
        <div
          className="fixed top-0 left-1/4 w-96 h-96 rounded-full blur-[128px]"
          style={{ backgroundColor: "rgba(255, 111, 17, 0.1)" }}
        />
        <div
          className="fixed bottom-0 right-1/4 w-96 h-96 rounded-full blur-[128px]"
          style={{ backgroundColor: "rgba(47, 172, 236, 0.1)" }}
        />

        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          {/* Back Button */}
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-slate-400 hover:text-slate-300 transition-colors duration-300 mb-8"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Home
          </Link>

          {/* Header */}
          <div className="mb-12">
            <h1
              className="font-orbitron text-4xl sm:text-5xl font-bold mb-4 bg-clip-text text-transparent"
              style={{
                backgroundImage:
                  "linear-gradient(to right, #ff6f11, #fd526a, #2facec)",
              }}
            >
              PRIVACY POLICY
            </h1>
            <p className="text-slate-400">Last updated: January 18, 2026</p>
          </div>

          {/* Content */}
          <div className="space-y-8 text-slate-300">
            {/* Introduction */}
            <section>
              <p className="leading-relaxed">
                At Evolvem, we take your privacy seriously. This Privacy Policy
                explains how we collect, use, and protect your personal
                information when you use our productivity application and
                services.
              </p>
            </section>

            {/* Information We Collect */}
            <section>
              <h2
                className="font-orbitron text-2xl font-bold mb-4"
                style={{ color: "#feb62b" }}
              >
                1. Information We Collect
              </h2>
              <div className="space-y-4 text-slate-400">
                <div>
                  <h3 className="font-semibold text-slate-300 mb-2">
                    Account Information
                  </h3>
                  <p>
                    When you sign up, we collect your email address, name, and
                    password (encrypted).
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-slate-300 mb-2">
                    Usage Data
                  </h3>
                  <p>
                    We collect information about your tasks, goals, XP earned,
                    and app usage to provide and improve our services.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-slate-300 mb-2">
                    Device Information
                  </h3>
                  <p>
                    We may collect device type, operating system, and app
                    version for technical support and analytics.
                  </p>
                </div>
              </div>
            </section>

            {/* How We Use Your Information */}
            <section>
              <h2
                className="font-orbitron text-2xl font-bold mb-4"
                style={{ color: "#fd526a" }}
              >
                2. How We Use Your Information
              </h2>
              <ul className="list-disc list-inside space-y-2 text-slate-400">
                <li>To provide and maintain our services</li>
                <li>To personalize your experience and track your progress</li>
                <li>
                  To send you updates, notifications, and important information
                </li>
                <li>To improve our app and develop new features</li>
                <li>To prevent fraud and ensure security</li>
              </ul>
            </section>

            {/* Data Storage and Security */}
            <section>
              <h2
                className="font-orbitron text-2xl font-bold mb-4"
                style={{ color: "#2facec" }}
              >
                3. Data Storage and Security
              </h2>
              <p className="text-slate-400 leading-relaxed">
                Your data is stored securely using industry-standard encryption.
                We use Supabase for data storage, which employs SSL/TLS
                encryption for data in transit and at rest. We implement
                authentication, authorization, and row-level security to protect
                your information.
              </p>
            </section>

            {/* Data Sharing */}
            <section>
              <h2
                className="font-orbitron text-2xl font-bold mb-4"
                style={{ color: "#77a2fd" }}
              >
                4. Data Sharing
              </h2>
              <p className="text-slate-400 leading-relaxed mb-4">
                We do not sell your personal information. We may share your data
                only in the following circumstances:
              </p>
              <ul className="list-disc list-inside space-y-2 text-slate-400">
                <li>With your explicit consent</li>
                <li>
                  With service providers who help us operate our app (e.g.,
                  hosting, analytics)
                </li>
                <li>To comply with legal obligations or protect our rights</li>
                <li>In connection with a business transfer or acquisition</li>
              </ul>
            </section>

            {/* Your Rights */}
            <section>
              <h2
                className="font-orbitron text-2xl font-bold mb-4"
                style={{ color: "#feb62b" }}
              >
                5. Your Rights
              </h2>
              <p className="text-slate-400 leading-relaxed mb-4">
                You have the right to:
              </p>
              <ul className="list-disc list-inside space-y-2 text-slate-400">
                <li>Access your personal data</li>
                <li>Correct inaccurate data</li>
                <li>Request deletion of your data</li>
                <li>Export your data</li>
                <li>Opt-out of marketing communications</li>
              </ul>
              <p className="text-slate-400 leading-relaxed mt-4">
                To exercise these rights, contact us at privacy@evolvem.app
              </p>
            </section>

            {/* Cookies and Tracking */}
            <section>
              <h2
                className="font-orbitron text-2xl font-bold mb-4"
                style={{ color: "#fd526a" }}
              >
                6. Cookies and Tracking
              </h2>
              <p className="text-slate-400 leading-relaxed">
                We use essential cookies to maintain your session and
                preferences. We may use analytics tools to understand how users
                interact with our app. You can control cookie preferences in
                your browser settings.
              </p>
            </section>

            {/* Changes to This Policy */}
            <section>
              <h2
                className="font-orbitron text-2xl font-bold mb-4"
                style={{ color: "#77a2fd" }}
              >
                7. Changes to This Policy
              </h2>
              <p className="text-slate-400 leading-relaxed">
                We may update this Privacy Policy from time to time. We will
                notify you of any significant changes by email or through the
                app. Your continued use of Evolvem after changes constitutes
                acceptance of the updated policy.
              </p>
            </section>

            {/* Contact */}
            <section className="pt-8 border-t border-slate-800">
              <h2
                className="font-orbitron text-2xl font-bold mb-4"
                style={{ color: "#feb62b" }}
              >
                Contact Us
              </h2>
              <p className="text-slate-400 leading-relaxed">
                If you have any questions about this Privacy Policy, please
                contact us:
              </p>
              <div className="mt-4 space-y-2 text-slate-400">
                <p>Email: info@evolvem.app</p>
                <p>Website: evolvem.app</p>
              </div>
            </section>
          </div>

          {/* Back to Top */}
          <div className="mt-12 text-center">
            <a
              href="#"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg font-orbitron font-bold transition-all duration-300 hover:scale-105"
              style={{
                backgroundImage: "linear-gradient(to right, #ff6f11, #fd526a)",
              }}
            >
              Back to Top
            </a>
          </div>
        </div>
      </div>
    </main>
  );
}
