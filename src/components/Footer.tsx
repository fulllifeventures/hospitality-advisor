import Link from "next/link";

export default function Footer() {
  return (
    <footer
      className="relative bg-white"
      style={{
        boxShadow: "0 -4px 20px rgba(0,0,0,0.03)",
      }}
    >
      {/* Subtle diagonal pattern background */}
      <div
        className="absolute inset-0 opacity-[0.015] pointer-events-none"
        style={{
          backgroundImage: `repeating-linear-gradient(
            -45deg,
            #0a0a0a,
            #0a0a0a 1px,
            transparent 1px,
            transparent 8px
          )`,
        }}
      />

      <div className="relative mx-auto max-w-[72rem] px-6 py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12 lg:gap-8">
          {/* Company Column */}
          <div className="md:col-span-4 lg:col-span-3">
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
            <p className="mt-5 text-sm text-[#737373] leading-relaxed max-w-xs">
              Expert guidance for hospitality professionals navigating
              financial management and operational success.
            </p>

            {/* Social Icons */}
            <div className="mt-6 flex items-center gap-4">
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#a3a3a3] hover:text-[#3ecf8e] transition-colors duration-200"
                aria-label="LinkedIn"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                </svg>
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#a3a3a3] hover:text-[#3ecf8e] transition-colors duration-200"
                aria-label="X (Twitter)"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                </svg>
              </a>
            </div>
          </div>

          {/* Navigate Column */}
          <div className="md:col-span-2">
            <h3 className="text-xs font-medium uppercase tracking-[0.1em] text-[#a3a3a3]">
              Navigate
            </h3>
            <ul className="mt-5 space-y-3">
              <li>
                <Link
                  href="/"
                  className="text-sm text-[#525252] hover:text-[#059669] transition-colors duration-200"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/articles"
                  className="text-sm text-[#525252] hover:text-[#059669] transition-colors duration-200"
                >
                  Articles
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className="text-sm text-[#525252] hover:text-[#059669] transition-colors duration-200"
                >
                  About
                </Link>
              </li>
            </ul>
          </div>

          {/* Topics Column */}
          <div className="md:col-span-2">
            <h3 className="text-xs font-medium uppercase tracking-[0.1em] text-[#a3a3a3]">
              Topics
            </h3>
            <ul className="mt-5 space-y-3">
              <li>
                <Link
                  href="/articles"
                  className="text-sm text-[#525252] hover:text-[#059669] transition-colors duration-200"
                >
                  Revenue Management
                </Link>
              </li>
              <li>
                <Link
                  href="/articles"
                  className="text-sm text-[#525252] hover:text-[#059669] transition-colors duration-200"
                >
                  Financial Strategy
                </Link>
              </li>
              <li>
                <Link
                  href="/articles"
                  className="text-sm text-[#525252] hover:text-[#059669] transition-colors duration-200"
                >
                  Budgeting
                </Link>
              </li>
              <li>
                <Link
                  href="/articles"
                  className="text-sm text-[#525252] hover:text-[#059669] transition-colors duration-200"
                >
                  Operations
                </Link>
              </li>
            </ul>
          </div>

          {/* Resources Column */}
          <div className="md:col-span-2">
            <h3 className="text-xs font-medium uppercase tracking-[0.1em] text-[#a3a3a3]">
              Resources
            </h3>
            <ul className="mt-5 space-y-3">
              <li>
                <Link
                  href="/articles"
                  className="text-sm text-[#525252] hover:text-[#059669] transition-colors duration-200"
                >
                  Templates
                </Link>
              </li>
              <li>
                <Link
                  href="/articles"
                  className="text-sm text-[#525252] hover:text-[#059669] transition-colors duration-200"
                >
                  Guides
                </Link>
              </li>
              <li>
                <Link
                  href="/articles"
                  className="text-sm text-[#525252] hover:text-[#059669] transition-colors duration-200"
                >
                  Newsletter
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Column */}
          <div className="md:col-span-2 lg:col-span-3">
            <h3 className="text-xs font-medium uppercase tracking-[0.1em] text-[#a3a3a3]">
              Contact
            </h3>
            <ul className="mt-5 space-y-3">
              <li>
                <a
                  href="mailto:hello@hospitalityadvisor.com"
                  className="text-sm text-[#525252] hover:text-[#059669] transition-colors duration-200"
                >
                  hello@hospitalityadvisor.com
                </a>
              </li>
              <li>
                <span className="text-sm text-[#737373]">
                  San Francisco, CA
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Newsletter CTA */}
        <div className="mt-14 p-6 rounded-2xl bg-[#fafafa] border border-[#e5e5e5]">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            <div>
              <h3 className="font-[family-name:var(--font-serif)] text-lg font-semibold tracking-[-0.02em]">
                Stay Updated
              </h3>
              <p className="mt-1 text-sm text-[#737373]">
                Get the latest hospitality insights delivered to your inbox.
              </p>
            </div>
            <div className="flex gap-3">
              <input
                type="email"
                placeholder="Enter your email"
                className="w-full md:w-64 px-4 py-2.5 rounded-full text-sm bg-white border border-[#e5e5e5] focus:outline-none focus:border-[#3ecf8e] focus:ring-1 focus:ring-[#3ecf8e] transition-colors placeholder:text-[#a3a3a3]"
              />
              <button className="inline-flex items-center justify-center px-5 py-2.5 rounded-full bg-[#0a0a0a] text-sm font-medium text-white hover:bg-[#262626] transition-colors whitespace-nowrap">
                Subscribe
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-14 pt-8 border-t border-[#e5e5e5]">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
            <p className="text-xs text-[#a3a3a3]">
              &copy; {new Date().getFullYear()} Hospitality Advisor. All rights reserved.
            </p>
            <div className="flex items-center gap-6">
              <Link
                href="/privacy"
                className="text-xs text-[#a3a3a3] hover:text-[#525252] transition-colors duration-200"
              >
                Privacy Policy
              </Link>
              <Link
                href="/terms"
                className="text-xs text-[#a3a3a3] hover:text-[#525252] transition-colors duration-200"
              >
                Terms of Service
              </Link>
            </div>
            <p className="text-xs text-[#a3a3a3]">
              Financial clarity for hospitality
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
