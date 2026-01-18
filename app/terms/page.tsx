"use client";

import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function TermsOfService() {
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
              TERMS OF SERVICE
            </h1>
            <p className="text-slate-400">Last updated: January 18, 2026</p>
          </div>

          {/* Content */}
          <div className="space-y-8 text-slate-300">
            {/* Introduction */}
            <section>
              <p className="leading-relaxed">
                Welcome to Evolvem! By accessing or using our productivity
                application, you agree to be bound by these Terms of Service.
                Please read them carefully.
              </p>
            </section>

            {/* Acceptance of Terms */}
            <section>
              <h2
                className="font-orbitron text-2xl font-bold mb-4"
                style={{ color: "#feb62b" }}
              >
                1. Acceptance of Terms
              </h2>
              <p className="text-slate-400 leading-relaxed">
                By creating an account or using Evolvem, you agree to these
                Terms of Service and our Privacy Policy. If you do not agree,
                please do not use our services. These terms apply to all users,
                including visitors, registered users, and premium subscribers.
              </p>
            </section>

            {/* Description of Service */}
            <section>
              <h2
                className="font-orbitron text-2xl font-bold mb-4"
                style={{ color: "#fd526a" }}
              >
                2. Description of Service
              </h2>
              <p className="text-slate-400 leading-relaxed mb-4">
                Evolvem is a gamified productivity application that helps users
                manage tasks, track goals, and improve personal productivity
                through XP-based progression systems. Our service includes:
              </p>
              <ul className="list-disc list-inside space-y-2 text-slate-400">
                <li>Task management and scheduling</li>
                <li>Goal tracking and progress monitoring</li>
                <li>Gamification features (XP, levels, achievements)</li>
                <li>Calendar integration and time blocking</li>
                <li>Analytics and insights</li>
              </ul>
            </section>

            {/* User Accounts */}
            <section>
              <h2
                className="font-orbitron text-2xl font-bold mb-4"
                style={{ color: "#2facec" }}
              >
                3. User Accounts
              </h2>
              <div className="space-y-4 text-slate-400">
                <p className="leading-relaxed">
                  You must create an account to use Evolvem. You are responsible
                  for:
                </p>
                <ul className="list-disc list-inside space-y-2">
                  <li>
                    Maintaining the confidentiality of your account credentials
                  </li>
                  <li>All activities that occur under your account</li>
                  <li>Notifying us immediately of any unauthorized access</li>
                  <li>Providing accurate and up-to-date information</li>
                </ul>
                <p className="leading-relaxed">
                  You must be at least 13 years old to use Evolvem. Users under
                  18 should have parental consent.
                </p>
              </div>
            </section>

            {/* Acceptable Use */}
            <section>
              <h2
                className="font-orbitron text-2xl font-bold mb-4"
                style={{ color: "#77a2fd" }}
              >
                4. Acceptable Use
              </h2>
              <p className="text-slate-400 leading-relaxed mb-4">
                You agree NOT to:
              </p>
              <ul className="list-disc list-inside space-y-2 text-slate-400">
                <li>Violate any laws or regulations</li>
                <li>Infringe on others' intellectual property rights</li>
                <li>Transmit malware, viruses, or harmful code</li>
                <li>
                  Attempt to hack, reverse engineer, or compromise the service
                </li>
                <li>
                  Use the service for spam or unauthorized commercial purposes
                </li>
                <li>Harass, abuse, or harm other users</li>
                <li>
                  Create multiple accounts to manipulate features or gain unfair
                  advantages
                </li>
              </ul>
            </section>

            {/* Subscription and Payment */}
            <section>
              <h2
                className="font-orbitron text-2xl font-bold mb-4"
                style={{ color: "#feb62b" }}
              >
                5. Subscription and Payment
              </h2>
              <div className="space-y-4 text-slate-400">
                <p className="leading-relaxed">
                  Evolvem offers both free and premium subscription tiers.
                  Premium features require payment.
                </p>
                <ul className="list-disc list-inside space-y-2">
                  <li>Subscriptions automatically renew unless cancelled</li>
                  <li>You can cancel anytime before the next billing cycle</li>
                  <li>Refunds are provided according to our refund policy</li>
                  <li>Prices may change with 30 days notice</li>
                  <li>Failed payments may result in service suspension</li>
                </ul>
              </div>
            </section>

            {/* Intellectual Property */}
            <section>
              <h2
                className="font-orbitron text-2xl font-bold mb-4"
                style={{ color: "#fd526a" }}
              >
                6. Intellectual Property
              </h2>
              <p className="text-slate-400 leading-relaxed">
                Evolvem and its content (including logos, design, code, and
                features) are owned by us and protected by copyright and
                trademark laws. You retain ownership of your data (tasks, goals,
                notes), but grant us a license to use it to provide our
                services. You may not copy, modify, or distribute our app
                without permission.
              </p>
            </section>

            {/* Data and Privacy */}
            <section>
              <h2
                className="font-orbitron text-2xl font-bold mb-4"
                style={{ color: "#2facec" }}
              >
                7. Data and Privacy
              </h2>
              <p className="text-slate-400 leading-relaxed">
                Your use of Evolvem is also governed by our Privacy Policy. We
                collect and process your data as described in that policy. You
                can export or delete your data at any time through your account
                settings.
              </p>
            </section>

            {/* Disclaimers and Limitations */}
            <section>
              <h2
                className="font-orbitron text-2xl font-bold mb-4"
                style={{ color: "#77a2fd" }}
              >
                8. Disclaimers and Limitations
              </h2>
              <div className="space-y-4 text-slate-400">
                <p className="leading-relaxed font-semibold text-slate-300">
                  THE SERVICE IS PROVIDED "AS IS" WITHOUT WARRANTIES OF ANY
                  KIND.
                </p>
                <ul className="list-disc list-inside space-y-2">
                  <li>
                    We do not guarantee uninterrupted or error-free service
                  </li>
                  <li>
                    We are not responsible for data loss (though we implement
                    backups)
                  </li>
                  <li>
                    We are not liable for indirect, incidental, or consequential
                    damages
                  </li>
                  <li>
                    Our total liability is limited to the amount you paid in the
                    last 12 months
                  </li>
                </ul>
              </div>
            </section>

            {/* Termination */}
            <section>
              <h2
                className="font-orbitron text-2xl font-bold mb-4"
                style={{ color: "#feb62b" }}
              >
                9. Termination
              </h2>
              <p className="text-slate-400 leading-relaxed">
                You may delete your account at any time. We may suspend or
                terminate your account if you violate these terms. Upon
                termination, your right to use the service ends immediately. We
                will retain your data for 30 days before permanent deletion to
                allow account recovery.
              </p>
            </section>

            {/* Changes to Terms */}
            <section>
              <h2
                className="font-orbitron text-2xl font-bold mb-4"
                style={{ color: "#fd526a" }}
              >
                10. Changes to Terms
              </h2>
              <p className="text-slate-400 leading-relaxed">
                We may modify these terms at any time. We will notify you of
                significant changes via email or in-app notification. Continued
                use after changes constitutes acceptance. If you don't agree
                with changes, you may delete your account.
              </p>
            </section>

            {/* Contact */}
            <section className="pt-8 border-t border-slate-800">
              <h2
                className="font-orbitron text-2xl font-bold mb-4"
                style={{ color: "#77a2fd" }}
              >
                Contact Us
              </h2>
              <p className="text-slate-400 leading-relaxed">
                If you have any questions about these Terms of Service, please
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
