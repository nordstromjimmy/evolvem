"use client";

import React, { useState } from "react";
import { Twitter, Mail, Instagram } from "lucide-react";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative py-12 px-4 sm:px-6 lg:px-8 border-t border-slate-800">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* Brand */}
          <div>
            <h3
              className="font-orbitron text-2xl font-bold mb-3 bg-clip-text text-transparent"
              style={{
                backgroundImage: "linear-gradient(to right, #ff6f11, #fd526a)",
              }}
            >
              EVOLVEM
            </h3>
            <p className="text-slate-400 text-sm leading-relaxed">
              Transform your productivity into an epic adventure. Level up your
              life, one task at a time.
            </p>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-orbitron text-sm font-bold mb-3 text-slate-300">
              QUICK LINKS
            </h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a
                  href="#features"
                  className="text-slate-400 transition-colors duration-300"
                  onMouseEnter={(e) =>
                    (e.currentTarget.style.color = "#feb62b")
                  }
                  onMouseLeave={(e) => (e.currentTarget.style.color = "")}
                >
                  Features
                </a>
              </li>
              <li>
                <a
                  href="#early-access"
                  className="text-slate-400 transition-colors duration-300"
                  onMouseEnter={(e) =>
                    (e.currentTarget.style.color = "#feb62b")
                  }
                  onMouseLeave={(e) => (e.currentTarget.style.color = "")}
                >
                  Early Access
                </a>
              </li>
              <li>
                <a
                  href="#footer"
                  className="text-slate-400 transition-colors duration-300"
                  onMouseEnter={(e) =>
                    (e.currentTarget.style.color = "#feb62b")
                  }
                  onMouseLeave={(e) => (e.currentTarget.style.color = "")}
                >
                  About Us
                </a>
              </li>
              <li>
                <a
                  href="#footer"
                  className="text-slate-400 transition-colors duration-300"
                  onMouseEnter={(e) =>
                    (e.currentTarget.style.color = "#feb62b")
                  }
                  onMouseLeave={(e) => (e.currentTarget.style.color = "")}
                >
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Social */}
          <div>
            <h4 className="font-orbitron text-sm font-bold mb-3 text-slate-300">
              CONNECT
            </h4>
            <div className="flex gap-4">
              <SocialLink
                href="https://x.com/evolvemapp"
                icon={Twitter}
                label="Twitter"
              />
              <SocialLink
                href="https://www.instagram.com/evolvem.app/"
                icon={Instagram}
                label="Instagram"
              />
              <SocialLink
                href="mailto:info@evolvem.app"
                icon={Mail}
                label="Email"
              />
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-slate-800 flex flex-col sm:flex-row justify-between items-center gap-4 text-sm text-slate-500">
          <p>© {currentYear} Evolvem. All rights reserved.</p>
          <div className="flex gap-6">
            <a
              href="/privacy"
              className="transition-colors duration-300"
              onMouseEnter={(e) => (e.currentTarget.style.color = "#feb62b")}
              onMouseLeave={(e) => (e.currentTarget.style.color = "")}
            >
              Privacy Policy
            </a>
            <a
              href="/terms"
              className="transition-colors duration-300"
              onMouseEnter={(e) => (e.currentTarget.style.color = "#feb62b")}
              onMouseLeave={(e) => (e.currentTarget.style.color = "")}
            >
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

function SocialLink({
  href,
  icon: Icon,
  label,
}: {
  href: string;
  icon: React.ElementType;
  label: string;
}) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <a
      href={href}
      aria-label={label}
      className="w-10 h-10 flex items-center justify-center bg-slate-800/50 border rounded-lg transition-all duration-300 hover:scale-110"
      style={{
        borderColor: isHovered ? "#feb62b" : "rgb(51, 65, 85)",
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <Icon
        className="w-5 h-5 transition-colors duration-300"
        strokeWidth={2}
        style={{
          color: isHovered ? "#feb62b" : "rgb(148, 163, 184)",
        }}
      />
    </a>
  );
}
