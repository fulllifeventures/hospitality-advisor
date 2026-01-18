"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useRef } from "react";

export default function CleoPayArticle() {
  const observerRef = useRef<IntersectionObserver | null>(null);

  useEffect(() => {
    observerRef.current = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -50px 0px" }
    );

    const elements = document.querySelectorAll(".animate-on-scroll, .image-reveal, .stat-number");
    elements.forEach((el) => observerRef.current?.observe(el));

    return () => observerRef.current?.disconnect();
  }, []);

  return (
    <>
      {/* Hero Section */}
      <section className="relative h-[85vh] min-h-[600px] overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=1600&q=80"
            alt="Financial documents and payments"
            fill
            className="object-cover"
            priority
          />
          <div className="hero-gradient absolute inset-0" />
        </div>

        <div className="relative h-full flex flex-col justify-end pb-16 md:pb-24">
          <div className="mx-auto max-w-6xl px-6 w-full">
            <Link
              href="/articles"
              className="inline-flex items-center gap-2 text-sm text-white/70 hover:text-white transition-colors mb-8"
              style={{ animation: "fade-in 0.6s ease forwards" }}
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 16l-4-4m0 0l4-4m-4 4h18" />
              </svg>
              Back to Articles
            </Link>

            <div
              className="flex items-center gap-3 mb-6"
              style={{ animation: "fade-in-up 0.6s ease forwards", animationDelay: "0.1s", opacity: 0 }}
            >
              <span className="inline-flex items-center rounded-full bg-[#3ecf8e] px-4 py-1.5 text-xs font-semibold text-white">
                Restaurant Technology
              </span>
              <span className="text-sm text-white/70">8 min read</span>
            </div>

            <h1
              className="font-[family-name:var(--font-serif)] text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-semibold text-white leading-[1.1] max-w-4xl"
              style={{ animation: "fade-in-up 0.8s ease forwards", animationDelay: "0.2s", opacity: 0 }}
            >
              Cleo Pay
            </h1>

            <p
              className="mt-4 text-xl md:text-2xl text-white/80 max-w-2xl font-[family-name:var(--font-serif)]"
              style={{ animation: "fade-in-up 0.8s ease forwards", animationDelay: "0.3s", opacity: 0 }}
            >
              The All-in-One Platform for 1099 Contractor Payments and Compliance
            </p>

            <div
              className="mt-8 flex items-center gap-4 text-sm text-white/60"
              style={{ animation: "fade-in-up 0.8s ease forwards", animationDelay: "0.4s", opacity: 0 }}
            >
              <span>Hospitality Advisor</span>
              <span>·</span>
              <time>January 17, 2026</time>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Bar */}
      <section className="bg-neutral-100 py-12 md:py-16 border-y border-neutral-200">
        <div className="mx-auto max-w-6xl px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
            {[
              { value: "15+", label: "Hours saved weekly on payment ops" },
              { value: "2-3", label: "Days for ACH payment processing" },
              { value: "100%", label: "W-9 and 1099 compliance" },
              { value: "1", label: "Platform for everything" },
            ].map((stat, i) => (
              <div key={i} className="text-center">
                <p
                  className="stat-number font-[family-name:var(--font-serif)] text-3xl md:text-4xl lg:text-5xl font-semibold text-[#059669]"
                  style={{ transitionDelay: `${i * 0.1}s` }}
                >
                  {stat.value}
                </p>
                <p className="mt-2 text-xs md:text-sm text-neutral-600 leading-tight">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Intro Section */}
      <section className="py-12 md:py-16">
        <div className="mx-auto max-w-3xl px-6">
          <p className="animate-on-scroll text-xl md:text-2xl text-neutral-600 leading-relaxed font-[family-name:var(--font-serif)]">
            If you&apos;re running a restaurant, venue, or event company, you know the pain: chasing vendors for W-9s, manually processing payments, scrambling at year-end to file 1099s. <strong className="text-neutral-900">Cleo Pay</strong> eliminates all of it—syncing your vendors and contractors into one platform where onboarding, payments, and compliance happen automatically.
          </p>
          <div className="section-divider mt-8 animate-on-scroll delay-100" />
        </div>
      </section>

      {/* The Problem */}
      <section className="pb-12 md:pb-16">
        <div className="mx-auto max-w-6xl px-6">
          <div className="animate-on-scroll">
            <p className="text-xs font-medium tracking-wider text-[#059669] uppercase">The Problem</p>
            <h2 className="mt-2 font-[family-name:var(--font-serif)] text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight">
              1099 Contractor Management is a Nightmare
            </h2>
          </div>

          <div className="mt-12 grid md:grid-cols-2 gap-8">
            <div className="animate-on-scroll">
              <p className="text-neutral-600 leading-relaxed mb-6">
                Hospitality businesses work with dozens—sometimes hundreds—of contractors: DJs, photographers, entertainers, freelance staff, delivery drivers, maintenance workers. Each one needs:
              </p>
              <ul className="space-y-3">
                {[
                  "W-9 collected and stored securely",
                  "Banking information verified",
                  "Payments processed accurately",
                  "1099 forms filed at year-end",
                  "Compliance documentation maintained",
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3 text-neutral-600">
                    <svg className="w-5 h-5 text-red-500 mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                    </svg>
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="animate-on-scroll delay-100 bg-red-50 border border-red-100 rounded-2xl p-6">
              <h3 className="font-semibold text-red-900 mb-4">The Traditional Process</h3>
              <div className="space-y-4 text-sm text-red-800">
                <div className="flex items-start gap-3">
                  <span className="w-6 h-6 rounded-full bg-red-200 flex items-center justify-center text-xs font-bold text-red-700 flex-shrink-0">1</span>
                  <p>Email contractors asking for W-9s (chase them 3-4 times)</p>
                </div>
                <div className="flex items-start gap-3">
                  <span className="w-6 h-6 rounded-full bg-red-200 flex items-center justify-center text-xs font-bold text-red-700 flex-shrink-0">2</span>
                  <p>Receive W-9s in various formats (PDF, photo, fax...)</p>
                </div>
                <div className="flex items-start gap-3">
                  <span className="w-6 h-6 rounded-full bg-red-200 flex items-center justify-center text-xs font-bold text-red-700 flex-shrink-0">3</span>
                  <p>Manually enter banking info and hope it&apos;s correct</p>
                </div>
                <div className="flex items-start gap-3">
                  <span className="w-6 h-6 rounded-full bg-red-200 flex items-center justify-center text-xs font-bold text-red-700 flex-shrink-0">4</span>
                  <p>Process payments through multiple systems</p>
                </div>
                <div className="flex items-start gap-3">
                  <span className="w-6 h-6 rounded-full bg-red-200 flex items-center justify-center text-xs font-bold text-red-700 flex-shrink-0">5</span>
                  <p>Scramble in January to compile 1099 data</p>
                </div>
                <div className="flex items-start gap-3">
                  <span className="w-6 h-6 rounded-full bg-red-200 flex items-center justify-center text-xs font-bold text-red-700 flex-shrink-0">6</span>
                  <p>Hope you didn&apos;t miss anyone (IRS penalties if you did)</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* The Solution */}
      <section className="py-16 md:py-20 bg-neutral-50">
        <div className="mx-auto max-w-6xl px-6">
          <div className="text-center max-w-2xl mx-auto">
            <p className="animate-on-scroll text-xs font-medium tracking-wider text-[#059669] uppercase">The Solution</p>
            <h2 className="animate-on-scroll mt-2 font-[family-name:var(--font-serif)] text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight">
              Cleo Pay: One Platform, Zero Headaches
            </h2>
            <p className="animate-on-scroll delay-100 mt-6 text-lg text-neutral-600">
              Cleo Pay was built specifically for hospitality operators who work with contractors. Here&apos;s how it transforms your workflow.
            </p>
          </div>

          <div className="mt-16 grid md:grid-cols-3 gap-8">
            {[
              {
                step: "1",
                title: "One-Link Onboarding",
                description: "Send contractors a single link. They enter their info, sign the W-9 digitally, and add banking details—all in one flow. No back-and-forth emails.",
                icon: (
                  <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" />
                  </svg>
                ),
              },
              {
                step: "2",
                title: "Secure ACH Payments",
                description: "Pay contractors directly via ACH from your connected bank account. Payments process in 2-3 business days with full tracking and confirmation.",
                icon: (
                  <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
                  </svg>
                ),
              },
              {
                step: "3",
                title: "Automatic 1099 Filing",
                description: "Cleo tracks every payment automatically. At year-end, generate and e-file 1099s with one click. Compliance handled—no scrambling, no penalties.",
                icon: (
                  <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                ),
              },
            ].map((item, i) => (
              <div
                key={i}
                className={`animate-on-scroll delay-${(i + 1) * 100} bg-white border border-neutral-200 rounded-2xl p-8 text-center`}
              >
                <div className="w-14 h-14 rounded-2xl bg-[#059669] flex items-center justify-center mx-auto text-white mb-6">
                  {item.icon}
                </div>
                <div className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-[#3ecf8e]/10 text-[#059669] font-bold text-sm mb-4">
                  {item.step}
                </div>
                <h3 className="font-[family-name:var(--font-serif)] text-xl font-semibold text-neutral-900 mb-3">
                  {item.title}
                </h3>
                <p className="text-neutral-600 text-sm leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Key Features */}
      <section className="py-16 md:py-20">
        <div className="mx-auto max-w-6xl px-6">
          <div className="grid md:grid-cols-2 gap-12 md:gap-16 items-center">
            <div>
              <p className="animate-on-scroll text-xs font-medium tracking-wider text-[#059669] uppercase">Key Features</p>
              <h2 className="animate-on-scroll mt-2 font-[family-name:var(--font-serif)] text-3xl sm:text-4xl font-semibold tracking-tight">
                Everything You Need for Contractor Management
              </h2>

              <div className="animate-on-scroll delay-100 mt-8 space-y-6">
                {[
                  {
                    title: "Digital W-9 Collection",
                    desc: "Contractors sign W-9s digitally. Forms are generated, validated, and stored securely—no PDFs floating around in email.",
                  },
                  {
                    title: "Verified Banking",
                    desc: "Bank accounts verified via Plaid or manual entry with micro-deposit confirmation. No more payment failures from bad account numbers.",
                  },
                  {
                    title: "Multi-Level Approvals",
                    desc: "Set up approval workflows with role-based permissions. Department managers approve, then finance releases payment.",
                  },
                  {
                    title: "QuickBooks & Xero Sync",
                    desc: "Seamless integration with your accounting software. Payments sync automatically—no double data entry.",
                  },
                  {
                    title: "Real-Time Tracking",
                    desc: "See payment status, pending approvals, and upcoming 1099 obligations in one dashboard.",
                  },
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-4">
                    <div className="w-8 h-8 rounded-lg bg-[#3ecf8e]/10 flex items-center justify-center flex-shrink-0">
                      <svg className="w-4 h-4 text-[#059669]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <div>
                      <p className="font-medium text-neutral-900">{item.title}</p>
                      <p className="text-sm text-neutral-600 mt-1">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="image-reveal rounded-2xl overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80"
                alt="Financial dashboard and analytics"
                width={600}
                height={450}
                className="w-full h-auto"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Vendor & Contractor Sync */}
      <section className="py-16 md:py-20 bg-neutral-50">
        <div className="mx-auto max-w-6xl px-6">
          <div className="grid md:grid-cols-2 gap-12 md:gap-16 items-center">
            <div className="image-reveal rounded-2xl overflow-hidden md:order-1 order-2">
              <Image
                src="https://images.unsplash.com/photo-1521791136064-7986c2920216?w=800&q=80"
                alt="Team collaboration"
                width={600}
                height={450}
                className="w-full h-auto"
              />
            </div>

            <div className="md:order-2 order-1">
              <p className="animate-on-scroll text-xs font-medium tracking-wider text-[#059669] uppercase">Unified Platform</p>
              <h2 className="animate-on-scroll mt-2 font-[family-name:var(--font-serif)] text-3xl sm:text-4xl font-semibold tracking-tight">
                Sync Vendors AND Contractors
              </h2>
              <p className="animate-on-scroll delay-100 mt-6 text-neutral-600 leading-relaxed">
                Cleo Pay isn&apos;t just for 1099 contractors—it handles your regular vendors too. One platform for all your accounts payable needs:
              </p>

              <div className="animate-on-scroll delay-200 mt-8 grid grid-cols-2 gap-4">
                {[
                  { label: "1099 Contractors", examples: "DJs, photographers, freelancers" },
                  { label: "Regular Vendors", examples: "Suppliers, service providers" },
                  { label: "Event Staff", examples: "Temporary workers, gig staff" },
                  { label: "Maintenance", examples: "Repairs, cleaning services" },
                ].map((item, i) => (
                  <div key={i} className="bg-white border border-neutral-200 rounded-xl p-4">
                    <p className="font-medium text-neutral-900 text-sm">{item.label}</p>
                    <p className="text-xs text-neutral-500 mt-1">{item.examples}</p>
                  </div>
                ))}
              </div>

              <div className="animate-on-scroll delay-300 mt-8 p-4 bg-[#059669]/10 border border-[#059669]/20 rounded-xl">
                <p className="text-sm text-neutral-700">
                  <strong className="text-[#059669]">The benefit:</strong> Whether it&apos;s a one-time contractor or a recurring vendor, they all onboard the same way, get paid the same way, and compliance is tracked automatically.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Security */}
      <section className="py-16 md:py-20">
        <div className="mx-auto max-w-6xl px-6">
          <div className="text-center max-w-2xl mx-auto">
            <p className="animate-on-scroll text-xs font-medium tracking-wider text-[#059669] uppercase">Security</p>
            <h2 className="animate-on-scroll mt-2 font-[family-name:var(--font-serif)] text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight">
              Enterprise-Grade Protection
            </h2>
            <p className="animate-on-scroll delay-100 mt-6 text-lg text-neutral-600">
              When you&apos;re handling W-9s, banking info, and payments, security isn&apos;t optional. Cleo Pay is built for it.
            </p>
          </div>

          <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                title: "SOC2-Ready",
                desc: "Enterprise-grade infrastructure and security protocols",
                icon: (
                  <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                )
              },
              {
                title: "Data Encryption",
                desc: "All sensitive data encrypted at rest and in transit",
                icon: (
                  <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                  </svg>
                )
              },
              {
                title: "Role-Based Access",
                desc: "Control who sees what with granular permissions",
                icon: (
                  <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                  </svg>
                )
              },
              {
                title: "Audit Trail",
                desc: "Complete history of every action for compliance",
                icon: (
                  <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
                  </svg>
                )
              },
            ].map((item, i) => (
              <div
                key={i}
                className={`animate-on-scroll delay-${(i + 1) * 100} text-center p-6 bg-white border border-neutral-200 rounded-2xl`}
              >
                <div className="w-12 h-12 rounded-xl bg-[#3ecf8e]/10 flex items-center justify-center mx-auto text-[#059669]">
                  {item.icon}
                </div>
                <h3 className="mt-4 font-semibold text-neutral-900">{item.title}</h3>
                <p className="mt-2 text-sm text-neutral-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Hospitality */}
      <section className="py-16 md:py-20 bg-neutral-50">
        <div className="mx-auto max-w-4xl px-6">
          <div className="text-center">
            <p className="animate-on-scroll text-xs font-medium tracking-wider text-[#059669] uppercase">Built for Hospitality</p>
            <h2 className="animate-on-scroll mt-2 font-[family-name:var(--font-serif)] text-3xl sm:text-4xl font-semibold tracking-tight">
              Why Cleo Pay Wins for Restaurants, Venues & Events
            </h2>
          </div>

          <div className="mt-12 animate-on-scroll space-y-6">
            {[
              {
                title: "High Contractor Volume",
                desc: "Event companies and venues work with dozens of contractors per event. Cleo handles scale without adding complexity.",
              },
              {
                title: "Seasonal Fluctuations",
                desc: "Busy seasons mean onboarding contractors fast. One-link onboarding means they're payment-ready in minutes, not days.",
              },
              {
                title: "Multi-Location Operations",
                desc: "Restaurant groups with multiple locations can manage all contractor payments from one dashboard with location-level reporting.",
              },
              {
                title: "Year-End Sanity",
                desc: "No more January panic. Every W-9 is collected, every payment tracked, every 1099 ready to file automatically.",
              },
            ].map((item, i) => (
              <div key={i} className="bg-white border border-neutral-200 rounded-xl p-6 flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-[#3ecf8e]/10 flex items-center justify-center flex-shrink-0">
                  <svg className="w-5 h-5 text-[#059669]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-semibold text-neutral-900">{item.title}</h3>
                  <p className="text-neutral-600 mt-1">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Getting Started */}
      <section className="py-16 md:py-20">
        <div className="mx-auto max-w-6xl px-6">
          <div className="max-w-3xl">
            <p className="animate-on-scroll text-xs font-medium tracking-wider text-[#059669] uppercase">Getting Started</p>
            <h2 className="animate-on-scroll mt-2 font-[family-name:var(--font-serif)] text-3xl sm:text-4xl font-semibold tracking-tight">
              Up and Running in Days, Not Months
            </h2>
            <p className="animate-on-scroll delay-100 mt-6 text-neutral-600 leading-relaxed">
              Most payment platforms take months to implement. Cleo Pay is different—you can start sending contractor payments in just a few days.
            </p>
          </div>

          <div className="mt-12 grid md:grid-cols-4 gap-6">
            {[
              { step: "1", title: "Connect Bank", desc: "Securely link your business bank account via Plaid" },
              { step: "2", title: "Invite Team", desc: "Add your accounting team with role-based permissions" },
              { step: "3", title: "Onboard Contractors", desc: "Send one-link invites to your vendors and contractors" },
              { step: "4", title: "Start Paying", desc: "Process secure ACH payments with full compliance" },
            ].map((item, i) => (
              <div key={i} className={`animate-on-scroll delay-${(i + 1) * 100} text-center`}>
                <div className="w-12 h-12 rounded-full bg-[#059669] text-white font-bold text-xl flex items-center justify-center mx-auto">
                  {item.step}
                </div>
                <h3 className="mt-4 font-semibold text-neutral-900">{item.title}</h3>
                <p className="mt-2 text-sm text-neutral-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom Line */}
      <section className="py-16 md:py-20 border-t border-neutral-100">
        <div className="mx-auto max-w-3xl px-6">
          <h2 className="animate-on-scroll font-[family-name:var(--font-serif)] text-3xl sm:text-4xl font-semibold tracking-tight">
            The Bottom Line
          </h2>

          <div className="animate-on-scroll delay-100 mt-8 space-y-6 text-neutral-600 leading-relaxed">
            <p>
              Managing 1099 contractors shouldn&apos;t require spreadsheets, email chains, and year-end panic. <strong className="text-neutral-900">Cleo Pay</strong> consolidates everything—W-9 collection, secure payments, 1099 compliance—into one platform built specifically for hospitality.
            </p>
            <p>
              For restaurants, venues, and event companies working with contractors at scale, it&apos;s the difference between chaos and control. One link to onboard. One platform to pay. One click to file.
            </p>
            <p>
              Stop worrying about compliance. Start focusing on running your business.
            </p>
          </div>

          <div className="animate-on-scroll delay-200 mt-12 p-8 bg-[#059669]/10 border border-[#059669]/20 rounded-2xl text-center">
            <p className="font-[family-name:var(--font-serif)] text-2xl md:text-3xl text-neutral-900">
              One platform. Every contractor.<br />Complete compliance.
            </p>
          </div>

          <div className="animate-on-scroll delay-300 mt-8 text-center">
            <a
              href="https://cleo-pay.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-full bg-[#059669] px-8 py-4 text-sm font-medium text-white hover:bg-[#047857] transition-colors"
            >
              Learn More at Cleo-Pay.com
              <svg className="w-4 h-4 ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
              </svg>
            </a>
          </div>
        </div>
      </section>

      {/* Sources */}
      <section className="py-12 border-t border-neutral-100 bg-neutral-50">
        <div className="mx-auto max-w-3xl px-6">
          <p className="text-xs font-medium tracking-wider text-neutral-400 uppercase mb-4">Sources</p>
          <div className="text-sm text-neutral-500 space-y-2">
            <p>• <a href="https://cleo-pay.com" className="text-[#059669] hover:underline">Cleo Pay - The Automated Payments Platform for Hospitality</a></p>
            <p>• <a href="https://cleo-pay.com/how-it-works" className="text-[#059669] hover:underline">How It Works - Vendor Payment Automation</a></p>
          </div>
        </div>
      </section>

      {/* Share & Back */}
      <section className="border-t border-neutral-100 py-8">
        <div className="mx-auto max-w-3xl px-6">
          <div className="flex items-center justify-between">
            <Link
              href="/articles"
              className="inline-flex items-center gap-2 text-sm font-medium text-[#059669] hover:text-[#3ecf8e] transition-colors"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 16l-4-4m0 0l4-4m-4 4h18" />
              </svg>
              All Articles
            </Link>
            <div className="flex items-center gap-1">
              <span className="text-sm text-neutral-400 mr-2">Share</span>
              <button className="w-10 h-10 rounded-full border border-neutral-200 flex items-center justify-center text-neutral-400 hover:border-[#3ecf8e] hover:text-[#3ecf8e] transition-colors">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z" />
                </svg>
              </button>
              <button className="w-10 h-10 rounded-full border border-neutral-200 flex items-center justify-center text-neutral-400 hover:border-[#3ecf8e] hover:text-[#3ecf8e] transition-colors">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 md:py-20 bg-neutral-50">
        <div className="mx-auto max-w-3xl px-6 text-center">
          <h2 className="font-[family-name:var(--font-serif)] text-2xl sm:text-3xl font-semibold tracking-tight">
            Looking for more hospitality tech insights?
          </h2>
          <p className="mt-4 text-neutral-600">
            Explore our guides on restaurant technology, operations, and financial management.
          </p>
          <Link
            href="/articles"
            className="mt-8 inline-flex items-center justify-center rounded-full bg-neutral-900 px-8 py-4 text-sm font-medium text-white hover:bg-neutral-800 transition-colors"
          >
            Browse All Articles
          </Link>
        </div>
      </section>
    </>
  );
}
