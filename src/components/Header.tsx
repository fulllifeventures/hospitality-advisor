"use client";

import Link from "next/link";
import { useState, useEffect } from "react";

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        scrolled
          ? "bg-white/95 backdrop-blur-md border-b border-[#e5e5e5] shadow-sm"
          : "bg-white border-b border-[#e5e5e5]"
      }`}
    >
      <div className="mx-auto max-w-[72rem] px-6">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="relative w-9 h-9 rounded-lg bg-[#0a0a0a] flex items-center justify-center overflow-hidden">
              <span className="font-[family-name:var(--font-serif)] text-white font-bold text-lg">
                H
              </span>
              <div className="absolute bottom-0 left-0 w-full h-1 bg-[#3ecf8e]" />
            </div>
            <div className="flex flex-col">
              <span className="font-[family-name:var(--font-serif)] text-base font-semibold tracking-[-0.02em] leading-tight">
                Hospitality
              </span>
              <span className="text-[10px] font-medium tracking-[0.1em] text-[#737373] uppercase">
                Advisor
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-1">
            {[
              { href: "/", label: "Home" },
              { href: "/articles", label: "Articles" },
              { href: "/about", label: "About" },
            ].map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="relative px-4 py-2 text-sm text-[#525252] hover:text-[#0a0a0a] transition-colors rounded-full hover:bg-[#f5f5f5]"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            {/* Desktop CTA */}
            <Link
              href="/articles"
              className="hidden md:inline-flex items-center justify-center gap-2 rounded-full bg-[#0a0a0a] px-5 py-2.5 text-sm font-medium text-white hover:bg-[#262626] transition-colors"
            >
              <span>Read Articles</span>
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 -mr-2 text-[#525252] hover:text-[#0a0a0a] transition-colors rounded-lg hover:bg-[#f5f5f5]"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? (
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-[#e5e5e5] bg-white">
          <nav className="mx-auto max-w-[72rem] px-6 py-4 flex flex-col gap-1">
            {[
              { href: "/", label: "Home" },
              { href: "/articles", label: "Articles" },
              { href: "/about", label: "About" },
            ].map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="py-3 px-4 text-base text-[#525252] hover:text-[#0a0a0a] hover:bg-[#f5f5f5] rounded-lg transition-colors"
              >
                {link.label}
              </Link>
            ))}
            <div className="mt-4 pt-4 border-t border-[#e5e5e5]">
              <Link
                href="/articles"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-center gap-2 rounded-full bg-[#0a0a0a] px-6 py-3 text-sm font-medium text-white hover:bg-[#262626] transition-colors"
              >
                <span>Read Articles</span>
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
