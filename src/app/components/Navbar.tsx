
"use client";

import { useEffect, useState } from "react";
import { useTheme } from "./ThemeProvider";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Pricing", href: "#pricing" },
  { label: "Our Work", href: "#work" },
  { label: "Process", href: "#process" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [currentDate, setCurrentDate] = useState("");
  const [currentTime, setCurrentTime] = useState("");
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    const updateDateTime = () => {
      const now = new Date();

      setCurrentDate(
        new Intl.DateTimeFormat(undefined, {
          weekday: "short",
          day: "2-digit",
          month: "short",
          year: "numeric",
        }).format(now)
      );

      setCurrentTime(
        new Intl.DateTimeFormat(undefined, {
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          hour12: true,
        }).format(now)
      );
    };

    updateDateTime();
    const interval = window.setInterval(updateDateTime, 1000);

    return () => window.clearInterval(interval);
  }, []);

  return (
    <header className="sticky top-0 z-50 border-b border-white/[0.07] bg-[#08070D]/90 backdrop-blur-xl">
      <nav
        className="mx-auto flex max-w-7xl items-center justify-between px-5 py-2 lg:px-10"
        aria-label="Main navigation"
      >
        {/* YASOVA BRAND LOGO */}
        <a
          href="#home"
          className="flex items-center"
          onClick={() => setMenuOpen(false)}
          aria-label="YASOVA home"
        >
          <img
            src="/images/yasova-logo.png"
            alt="YASOVA Digital Studio"
            className="h-16 w-16 object-contain transition-transform duration-300 hover:scale-105"
          />
        </a>

        {/* DESKTOP NAVIGATION */}
        <div className="hidden items-center gap-7 text-sm text-zinc-400 md:flex lg:gap-9">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="transition-colors duration-200 hover:text-violet-200"
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* LIVE DATE AND TIME */}
        <div className="hidden flex-col items-end gap-1 lg:flex">
          <span className="text-[11px] font-medium tracking-wide text-zinc-300">
            {currentDate || "Loading date..."}
          </span>
          <span className="font-mono text-xs tracking-wider text-violet-300">
            {currentTime || "--:--:--"}
          </span>
        </div>

        {/* THEME TOGGLE - DESKTOP */}
        <button
          type="button"
          onClick={toggleTheme}
          aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
          title={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
          className="hidden h-10 w-10 items-center justify-center rounded-full border border-violet-300/30 bg-violet-400/10 text-violet-200 transition hover:bg-violet-400/20 md:inline-flex"
        >
          {theme === "dark" ? (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="4" />
              <path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42" />
            </svg>
          ) : (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <path d="M20.9 13A9 9 0 0 1 11 3.1 9 9 0 1 0 20.9 13Z" />
            </svg>
          )}
        </button>

        {/* DESKTOP CONTACT BUTTON */}
        <a
          href="#contact"
          className="hidden rounded-full border border-violet-300/40 bg-violet-400/10 px-5 py-2.5 text-xs font-semibold text-violet-100 transition hover:border-violet-300 hover:bg-violet-400/20 md:inline-flex"
        >
          Let's Talk <span className="ml-2">↗</span>
        </a>

        {/* MOBILE MENU BUTTON */}
        <button
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 text-zinc-200 transition hover:border-violet-300/40 hover:text-violet-200 md:hidden"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
        >
          {menuOpen ? (
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
              <path d="M18 6 6 18M6 6l12 12" />
            </svg>
          ) : (
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
              <path d="M4 7h16M4 12h16M4 17h16" />
            </svg>
          )}
        </button>
      </nav>

      {/* MOBILE NAVIGATION */}
      {menuOpen && (
        <div
          id="mobile-navigation"
          className="border-t border-white/[0.07] bg-[#0D0B14] px-6 py-5 md:hidden"
        >
          <div className="flex flex-col gap-5">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="text-sm text-zinc-300 transition hover:text-violet-200"
              >
                {link.label}
              </a>
            ))}

            {/* MOBILE DATE AND TIME */}
            <div className="border-t border-white/10 pt-4">
              <p className="text-xs text-zinc-400">
                {currentDate || "Loading date..."}
              </p>
              <p className="mt-1 font-mono text-sm text-violet-300">
                {currentTime || "--:--:--"}
              </p>
            </div>

            {/* MOBILE THEME TOGGLE */}
            <button
              type="button"
              onClick={toggleTheme}
              className="flex w-fit items-center gap-3 rounded-full border border-violet-300/30 bg-violet-400/10 px-5 py-3 text-sm font-medium text-violet-200 transition hover:bg-violet-400/20"
            >
              <span>{theme === "dark" ? "☀" : "☾"}</span>
              Switch to {theme === "dark" ? "Light" : "Dark"} Mode
            </button>

            <a
              href="#contact"
              onClick={() => setMenuOpen(false)}
              className="mt-2 inline-flex w-fit rounded-full bg-gradient-to-r from-violet-500 to-indigo-500 px-6 py-3 text-sm font-semibold text-white"
            >
              Let's Talk ↗
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
