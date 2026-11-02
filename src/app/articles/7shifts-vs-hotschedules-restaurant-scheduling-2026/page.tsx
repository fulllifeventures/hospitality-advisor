"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useRef } from "react";

export default function SchedulingSoftwareArticle() {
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
            src="https://images.unsplash.com/photo-1556745757-8d76bdb6984b?w=1600&q=80"
            alt="Restaurant kitchen staff during service"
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
              <span className="text-sm text-white/70">10 min read</span>
            </div>

            <h1
              className="font-[family-name:var(--font-serif)] text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-semibold text-white leading-[1.1] max-w-4xl"
              style={{ animation: "fade-in-up 0.8s ease forwards", animationDelay: "0.2s", opacity: 0 }}
            >
              7shifts vs HotSchedules
            </h1>

            <p
              className="mt-4 text-xl md:text-2xl text-white/80 max-w-2xl font-[family-name:var(--font-serif)]"
              style={{ animation: "fade-in-up 0.8s ease forwards", animationDelay: "0.3s", opacity: 0 }}
            >
              The Best Restaurant Scheduling Software for Your Team in 2026
            </p>

            <div
              className="mt-8 flex items-center gap-4 text-sm text-white/60"
              style={{ animation: "fade-in-up 0.8s ease forwards", animationDelay: "0.4s", opacity: 0 }}
            >
              <span>Hospitality Advisor</span>
              <span>·</span>
              <time>January 18, 2026</time>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Bar */}
      <section className="bg-neutral-100 py-12 md:py-16 border-y border-neutral-200">
        <div className="mx-auto max-w-6xl px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
            {[
              { value: "3%", label: "Labor cost reduction with 7shifts" },
              { value: "50K+", label: "Restaurants using 7shifts" },
              { value: "80%", label: "Schedule time saved" },
              { value: "25%", label: "Fewer no-shows with auto-reminders" },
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
            Labor is your biggest controllable cost. The right scheduling software doesn&apos;t just save time building schedules—it reduces overtime, cuts no-shows, and keeps your team happy. <strong className="text-neutral-900">7shifts</strong> and <strong className="text-neutral-900">HotSchedules</strong> (now Fourth) are the two leaders. Here&apos;s how they compare.
          </p>
          <div className="section-divider mt-8 animate-on-scroll delay-100" />
        </div>
      </section>

      {/* Platform Overview */}
      <section className="pb-12 md:pb-16">
        <div className="mx-auto max-w-6xl px-6">
          <div className="animate-on-scroll">
            <p className="text-xs font-medium tracking-wider text-[#059669] uppercase">The Platforms</p>
            <h2 className="mt-2 font-[family-name:var(--font-serif)] text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight">
              Two Approaches to Workforce Management
            </h2>
          </div>

          <div className="mt-12 grid md:grid-cols-2 gap-8">
            {/* 7shifts */}
            <div className="animate-on-scroll bg-white border border-neutral-200 rounded-2xl p-8">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-14 h-14 rounded-xl bg-teal-500 flex items-center justify-center">
                  <svg className="w-7 h-7 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-[family-name:var(--font-serif)] text-2xl font-semibold text-neutral-900">7shifts</h3>
                  <p className="text-sm text-neutral-500">Modern & Mobile-First</p>
                </div>
              </div>

              <p className="text-neutral-600 mb-6">
                Purpose-built for restaurants with an intuitive mobile app. Known for ease of use, transparent pricing, and strong team communication features. Over 50,000 restaurants trust 7shifts.
              </p>

              <p className="text-sm font-medium text-neutral-900 mb-3">Pricing</p>
              <ul className="space-y-2 text-sm text-neutral-600 mb-6">
                <li className="flex items-start gap-2">
                  <span className="text-teal-500 mt-0.5">•</span>
                  <span><strong>Comp:</strong> Free (single location, up to 30 employees)</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-teal-500 mt-0.5">•</span>
                  <span><strong>Entrée:</strong> $29.99/mo per location</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-teal-500 mt-0.5">•</span>
                  <span><strong>The Works:</strong> $69.99/mo per location</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-teal-500 mt-0.5">•</span>
                  <span><strong>Gourmet:</strong> $99.99/mo per location</span>
                </li>
              </ul>

              <p className="text-sm font-medium text-neutral-900 mb-3">Best For</p>
              <p className="text-sm text-neutral-600">
                Independent restaurants, small groups, and operators who prioritize ease of use and mobile experience.
              </p>
            </div>

            {/* HotSchedules */}
            <div className="animate-on-scroll delay-100 bg-white border border-neutral-200 rounded-2xl p-8">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-14 h-14 rounded-xl bg-amber-500 flex items-center justify-center">
                  <svg className="w-7 h-7 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-[family-name:var(--font-serif)] text-2xl font-semibold text-neutral-900">HotSchedules</h3>
                  <p className="text-sm text-neutral-500">Enterprise Workforce Suite (Fourth)</p>
                </div>
              </div>

              <p className="text-neutral-600 mb-6">
                Part of Fourth&apos;s enterprise workforce management suite. Comprehensive features for large operations including labor forecasting, compliance management, and multi-location oversight.
              </p>

              <p className="text-sm font-medium text-neutral-900 mb-3">Pricing</p>
              <ul className="space-y-2 text-sm text-neutral-600 mb-6">
                <li className="flex items-start gap-2">
                  <span className="text-amber-500 mt-0.5">•</span>
                  <span><strong>Custom pricing</strong> based on locations and features</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-amber-500 mt-0.5">•</span>
                  <span>Typically $2-$4 per employee per month</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-amber-500 mt-0.5">•</span>
                  <span>Implementation fees may apply</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-amber-500 mt-0.5">•</span>
                  <span>Annual contracts common</span>
                </li>
              </ul>

              <p className="text-sm font-medium text-neutral-900 mb-3">Best For</p>
              <p className="text-sm text-neutral-600">
                Multi-unit restaurant groups, franchises, and enterprise operators needing advanced labor analytics.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Feature Comparison */}
      <section className="py-16 md:py-20 bg-neutral-50">
        <div className="mx-auto max-w-6xl px-6">
          <div className="text-center max-w-2xl mx-auto">
            <p className="animate-on-scroll text-xs font-medium tracking-wider text-[#059669] uppercase">Feature Comparison</p>
            <h2 className="animate-on-scroll mt-2 font-[family-name:var(--font-serif)] text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight">
              Head-to-Head Capabilities
            </h2>
          </div>

          <div className="mt-12 animate-on-scroll">
            <div className="bg-white rounded-2xl border border-neutral-200 overflow-hidden shadow-sm">
              {/* Header */}
              <div className="grid grid-cols-[1fr,120px,120px] md:grid-cols-[1fr,160px,160px] border-b border-neutral-200">
                <div className="p-4 bg-neutral-50"></div>
                <div className="p-4 bg-teal-50 border-l border-neutral-200 text-center">
                  <div className="w-10 h-10 rounded-xl bg-teal-500 flex items-center justify-center mx-auto mb-2">
                    <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <p className="font-semibold text-teal-900">7shifts</p>
                </div>
                <div className="p-4 bg-amber-50 border-l border-neutral-200 text-center">
                  <div className="w-10 h-10 rounded-xl bg-amber-500 flex items-center justify-center mx-auto mb-2">
                    <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                    </svg>
                  </div>
                  <p className="font-semibold text-amber-900">HotSchedules</p>
                </div>
              </div>

              {/* Scheduling Section */}
              <div className="grid grid-cols-[1fr,120px,120px] md:grid-cols-[1fr,160px,160px] bg-neutral-100 border-b border-neutral-200">
                <div className="p-3 px-4 text-xs font-semibold text-neutral-500 uppercase tracking-wider">Scheduling Features</div>
                <div className="p-3 border-l border-neutral-200"></div>
                <div className="p-3 border-l border-neutral-200"></div>
              </div>
              {[
                { feature: "Drag-and-Drop Scheduling", shifts: "full", hot: "full" },
                { feature: "Auto-Scheduling / AI Assist", shifts: "full", hot: "full" },
                { feature: "Template Schedules", shifts: "full", hot: "full" },
                { feature: "Shift Swapping", shifts: "full", hot: "full" },
                { feature: "Availability Management", shifts: "full", hot: "full" },
                { feature: "Open Shift Marketplace", shifts: "full", hot: "full" },
              ].map((row, i) => (
                <div key={i} className={`grid grid-cols-[1fr,120px,120px] md:grid-cols-[1fr,160px,160px] ${i % 2 === 0 ? 'bg-white' : 'bg-neutral-50/50'} border-b border-neutral-100`}>
                  <div className="p-3 px-4 text-sm text-neutral-700">{row.feature}</div>
                  <div className="p-3 border-l border-neutral-100 flex items-center justify-center">
                    {row.shifts === "full" ? (
                      <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-teal-100">
                        <svg className="w-3.5 h-3.5 text-teal-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                        </svg>
                      </span>
                    ) : row.shifts === "partial" ? (
                      <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-teal-50">
                        <span className="w-2 h-2 rounded-full bg-teal-400"></span>
                      </span>
                    ) : (
                      <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-neutral-100">
                        <span className="w-1.5 h-0.5 rounded-full bg-neutral-300"></span>
                      </span>
                    )}
                  </div>
                  <div className="p-3 border-l border-neutral-100 flex items-center justify-center">
                    {row.hot === "full" ? (
                      <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-amber-100">
                        <svg className="w-3.5 h-3.5 text-amber-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                        </svg>
                      </span>
                    ) : row.hot === "partial" ? (
                      <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-amber-50">
                        <span className="w-2 h-2 rounded-full bg-amber-400"></span>
                      </span>
                    ) : (
                      <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-neutral-100">
                        <span className="w-1.5 h-0.5 rounded-full bg-neutral-300"></span>
                      </span>
                    )}
                  </div>
                </div>
              ))}

              {/* Labor Management Section */}
              <div className="grid grid-cols-[1fr,120px,120px] md:grid-cols-[1fr,160px,160px] bg-neutral-100 border-b border-neutral-200">
                <div className="p-3 px-4 text-xs font-semibold text-neutral-500 uppercase tracking-wider">Labor Management</div>
                <div className="p-3 border-l border-neutral-200"></div>
                <div className="p-3 border-l border-neutral-200"></div>
              </div>
              {[
                { feature: "Labor Cost Forecasting", shifts: "full", hot: "full" },
                { feature: "Sales-Based Scheduling", shifts: "full", hot: "full" },
                { feature: "Overtime Alerts", shifts: "full", hot: "full" },
                { feature: "Break Compliance Tracking", shifts: "partial", hot: "full" },
                { feature: "Predictive Labor Demand", shifts: "partial", hot: "full" },
                { feature: "Multi-Location Comparison", shifts: "full", hot: "full" },
              ].map((row, i) => (
                <div key={i} className={`grid grid-cols-[1fr,120px,120px] md:grid-cols-[1fr,160px,160px] ${i % 2 === 0 ? 'bg-white' : 'bg-neutral-50/50'} border-b border-neutral-100`}>
                  <div className="p-3 px-4 text-sm text-neutral-700">{row.feature}</div>
                  <div className="p-3 border-l border-neutral-100 flex items-center justify-center">
                    {row.shifts === "full" ? (
                      <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-teal-100">
                        <svg className="w-3.5 h-3.5 text-teal-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                        </svg>
                      </span>
                    ) : row.shifts === "partial" ? (
                      <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-teal-50">
                        <span className="w-2 h-2 rounded-full bg-teal-400"></span>
                      </span>
                    ) : (
                      <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-neutral-100">
                        <span className="w-1.5 h-0.5 rounded-full bg-neutral-300"></span>
                      </span>
                    )}
                  </div>
                  <div className="p-3 border-l border-neutral-100 flex items-center justify-center">
                    {row.hot === "full" ? (
                      <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-amber-100">
                        <svg className="w-3.5 h-3.5 text-amber-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                        </svg>
                      </span>
                    ) : row.hot === "partial" ? (
                      <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-amber-50">
                        <span className="w-2 h-2 rounded-full bg-amber-400"></span>
                      </span>
                    ) : (
                      <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-neutral-100">
                        <span className="w-1.5 h-0.5 rounded-full bg-neutral-300"></span>
                      </span>
                    )}
                  </div>
                </div>
              ))}

              {/* Communication Section */}
              <div className="grid grid-cols-[1fr,120px,120px] md:grid-cols-[1fr,160px,160px] bg-neutral-100 border-b border-neutral-200">
                <div className="p-3 px-4 text-xs font-semibold text-neutral-500 uppercase tracking-wider">Team Communication</div>
                <div className="p-3 border-l border-neutral-200"></div>
                <div className="p-3 border-l border-neutral-200"></div>
              </div>
              {[
                { feature: "In-App Messaging", shifts: "full", hot: "full" },
                { feature: "Team Announcements", shifts: "full", hot: "full" },
                { feature: "Shift Reminders (Push/SMS)", shifts: "full", hot: "full" },
                { feature: "Manager Log / Shift Notes", shifts: "full", hot: "full" },
              ].map((row, i) => (
                <div key={i} className={`grid grid-cols-[1fr,120px,120px] md:grid-cols-[1fr,160px,160px] ${i % 2 === 0 ? 'bg-white' : 'bg-neutral-50/50'} border-b border-neutral-100`}>
                  <div className="p-3 px-4 text-sm text-neutral-700">{row.feature}</div>
                  <div className="p-3 border-l border-neutral-100 flex items-center justify-center">
                    {row.shifts === "full" ? (
                      <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-teal-100">
                        <svg className="w-3.5 h-3.5 text-teal-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                        </svg>
                      </span>
                    ) : row.shifts === "partial" ? (
                      <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-teal-50">
                        <span className="w-2 h-2 rounded-full bg-teal-400"></span>
                      </span>
                    ) : (
                      <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-neutral-100">
                        <span className="w-1.5 h-0.5 rounded-full bg-neutral-300"></span>
                      </span>
                    )}
                  </div>
                  <div className="p-3 border-l border-neutral-100 flex items-center justify-center">
                    {row.hot === "full" ? (
                      <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-amber-100">
                        <svg className="w-3.5 h-3.5 text-amber-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                        </svg>
                      </span>
                    ) : row.hot === "partial" ? (
                      <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-amber-50">
                        <span className="w-2 h-2 rounded-full bg-amber-400"></span>
                      </span>
                    ) : (
                      <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-neutral-100">
                        <span className="w-1.5 h-0.5 rounded-full bg-neutral-300"></span>
                      </span>
                    )}
                  </div>
                </div>
              ))}

              {/* Platform Section */}
              <div className="grid grid-cols-[1fr,120px,120px] md:grid-cols-[1fr,160px,160px] bg-neutral-100 border-b border-neutral-200">
                <div className="p-3 px-4 text-xs font-semibold text-neutral-500 uppercase tracking-wider">Platform & Integrations</div>
                <div className="p-3 border-l border-neutral-200"></div>
                <div className="p-3 border-l border-neutral-200"></div>
              </div>
              {[
                { feature: "Mobile App (iOS & Android)", shifts: "full", hot: "full" },
                { feature: "POS Integrations", shifts: "full", hot: "full" },
                { feature: "Payroll Integrations", shifts: "full", hot: "full" },
                { feature: "Free Tier Available", shifts: "full", hot: "none" },
                { feature: "Transparent Pricing", shifts: "full", hot: "none" },
                { feature: "Time Clock / Punch In", shifts: "full", hot: "full" },
              ].map((row, i) => (
                <div key={i} className={`grid grid-cols-[1fr,120px,120px] md:grid-cols-[1fr,160px,160px] ${i % 2 === 0 ? 'bg-white' : 'bg-neutral-50/50'} ${i === 5 ? '' : 'border-b border-neutral-100'}`}>
                  <div className="p-3 px-4 text-sm text-neutral-700">{row.feature}</div>
                  <div className="p-3 border-l border-neutral-100 flex items-center justify-center">
                    {row.shifts === "full" ? (
                      <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-teal-100">
                        <svg className="w-3.5 h-3.5 text-teal-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                        </svg>
                      </span>
                    ) : row.shifts === "partial" ? (
                      <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-teal-50">
                        <span className="w-2 h-2 rounded-full bg-teal-400"></span>
                      </span>
                    ) : (
                      <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-neutral-100">
                        <span className="w-1.5 h-0.5 rounded-full bg-neutral-300"></span>
                      </span>
                    )}
                  </div>
                  <div className="p-3 border-l border-neutral-100 flex items-center justify-center">
                    {row.hot === "full" ? (
                      <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-amber-100">
                        <svg className="w-3.5 h-3.5 text-amber-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                        </svg>
                      </span>
                    ) : row.hot === "partial" ? (
                      <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-amber-50">
                        <span className="w-2 h-2 rounded-full bg-amber-400"></span>
                      </span>
                    ) : (
                      <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-neutral-100">
                        <span className="w-1.5 h-0.5 rounded-full bg-neutral-300"></span>
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Legend */}
            <div className="mt-6 flex items-center justify-center gap-6 text-sm text-neutral-500">
              <div className="flex items-center gap-2">
                <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-neutral-100">
                  <svg className="w-3.5 h-3.5 text-neutral-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                </span>
                <span>Full Support</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-neutral-100">
                  <span className="w-2 h-2 rounded-full bg-neutral-400"></span>
                </span>
                <span>Partial/Basic</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-neutral-100">
                  <span className="w-1.5 h-0.5 rounded-full bg-neutral-300"></span>
                </span>
                <span>Not Available</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Key Differences */}
      <section className="py-16 md:py-20">
        <div className="mx-auto max-w-3xl px-6">
          <p className="animate-on-scroll text-xs font-medium tracking-wider text-[#059669] uppercase">Key Differences</p>
          <h2 className="animate-on-scroll mt-2 font-[family-name:var(--font-serif)] text-3xl sm:text-4xl font-semibold tracking-tight">
            What Sets Them Apart
          </h2>

          <div className="animate-on-scroll delay-100 mt-8 space-y-8">
            <div className="bg-white border border-neutral-200 rounded-2xl p-6">
              <h3 className="font-semibold text-neutral-900 mb-3">Pricing Transparency</h3>
              <p className="text-neutral-600 text-sm leading-relaxed">
                <strong className="text-teal-600">7shifts</strong> publishes pricing on their website. You know exactly what you&apos;ll pay before talking to sales. <strong className="text-amber-600">HotSchedules</strong> requires a quote, and pricing varies based on features and contract terms.
              </p>
            </div>

            <div className="bg-white border border-neutral-200 rounded-2xl p-6">
              <h3 className="font-semibold text-neutral-900 mb-3">Target Market</h3>
              <p className="text-neutral-600 text-sm leading-relaxed">
                <strong className="text-teal-600">7shifts</strong> is built for restaurants of all sizes, with a free tier for single locations. <strong className="text-amber-600">HotSchedules/Fourth</strong> targets larger enterprise operations with complex labor needs and compliance requirements.
              </p>
            </div>

            <div className="bg-white border border-neutral-200 rounded-2xl p-6">
              <h3 className="font-semibold text-neutral-900 mb-3">Ease of Use</h3>
              <p className="text-neutral-600 text-sm leading-relaxed">
                <strong className="text-teal-600">7shifts</strong> consistently wins on user experience. The mobile app is intuitive, and managers can build schedules quickly. <strong className="text-amber-600">HotSchedules</strong> has more features but a steeper learning curve.
              </p>
            </div>

            <div className="bg-white border border-neutral-200 rounded-2xl p-6">
              <h3 className="font-semibold text-neutral-900 mb-3">Enterprise Features</h3>
              <p className="text-neutral-600 text-sm leading-relaxed">
                <strong className="text-amber-600">HotSchedules/Fourth</strong> offers deeper labor analytics, advanced forecasting, and compliance tools for multi-state operations. <strong className="text-teal-600">7shifts</strong> covers the essentials well but may lack depth for complex enterprise needs.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* When to Use Each */}
      <section className="py-16 md:py-20 bg-neutral-50">
        <div className="mx-auto max-w-6xl px-6">
          <div className="text-center max-w-2xl mx-auto">
            <p className="animate-on-scroll text-xs font-medium tracking-wider text-[#059669] uppercase">Decision Framework</p>
            <h2 className="animate-on-scroll mt-2 font-[family-name:var(--font-serif)] text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight">
              Which Platform Fits Your Operation?
            </h2>
          </div>

          <div className="mt-12 grid md:grid-cols-2 gap-8">
            <div className="animate-on-scroll bg-white border border-neutral-200 rounded-2xl p-6">
              <h3 className="font-[family-name:var(--font-serif)] text-xl font-semibold mb-4 text-teal-600">
                Choose 7shifts If...
              </h3>
              <ul className="space-y-3">
                {[
                  "You want simple, transparent pricing",
                  "You're a single location or small group",
                  "Mobile experience is a priority",
                  "You need to get started quickly",
                  "Budget is a concern (free tier available)",
                  "Your team values ease of use",
                ].map((item, j) => (
                  <li key={j} className="flex items-start gap-2 text-sm text-neutral-600">
                    <svg className="w-4 h-4 mt-0.5 flex-shrink-0 text-teal-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="animate-on-scroll delay-100 bg-white border border-neutral-200 rounded-2xl p-6">
              <h3 className="font-[family-name:var(--font-serif)] text-xl font-semibold mb-4 text-amber-600">
                Choose HotSchedules If...
              </h3>
              <ul className="space-y-3">
                {[
                  "You're a large multi-unit operator",
                  "You need advanced labor forecasting",
                  "Compliance tracking is critical",
                  "You want an enterprise workforce suite",
                  "You have dedicated IT for implementation",
                  "You need complex reporting across locations",
                ].map((item, j) => (
                  <li key={j} className="flex items-start gap-2 text-sm text-neutral-600">
                    <svg className="w-4 h-4 mt-0.5 flex-shrink-0 text-amber-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* The Bottom Line */}
      <section className="py-16 md:py-20 border-t border-neutral-100">
        <div className="mx-auto max-w-3xl px-6">
          <h2 className="animate-on-scroll font-[family-name:var(--font-serif)] text-3xl sm:text-4xl font-semibold tracking-tight">
            The Bottom Line
          </h2>

          <div className="animate-on-scroll delay-100 mt-8 space-y-6 text-neutral-600 leading-relaxed">
            <p>
              <strong className="text-neutral-900">7shifts</strong> is the clear choice for most independent restaurants and small groups. The combination of transparent pricing, intuitive mobile experience, and a free tier makes it easy to get started and scale as you grow.
            </p>
            <p>
              <strong className="text-neutral-900">HotSchedules (Fourth)</strong> makes sense for large restaurant groups and enterprises that need advanced labor analytics, compliance tools, and are willing to invest in implementation. If you&apos;re managing 20+ locations with complex scheduling needs, the enterprise features may justify the cost.
            </p>
            <p>
              Both platforms will save you time building schedules, reduce labor costs, and improve team communication. The question is whether you need enterprise-grade features or prefer simplicity and value.
            </p>
          </div>

          <div className="animate-on-scroll delay-200 mt-12 p-8 bg-[#059669]/10 border border-[#059669]/20 rounded-2xl text-center">
            <p className="font-[family-name:var(--font-serif)] text-2xl md:text-3xl text-neutral-900">
              Good scheduling isn&apos;t about the software—it&apos;s about giving your team the tools to work together.
            </p>
          </div>
        </div>
      </section>

      {/* Sources */}
      <section className="py-12 border-t border-neutral-100 bg-neutral-50">
        <div className="mx-auto max-w-3xl px-6">
          <p className="text-xs font-medium tracking-wider text-neutral-400 uppercase mb-4">Sources</p>
          <div className="text-sm text-neutral-500 space-y-2">
            <p>• <a href="https://7shifts.com/" className="text-[#059669] hover:underline">7shifts - Restaurant Scheduling Software</a></p>
            <p>• <a href="https://www.fourth.com/hotschedules" className="text-[#059669] hover:underline">Fourth - HotSchedules</a></p>
            <p>• Restaurant industry research and user reviews, January 2026</p>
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
            Exploring restaurant technology?
          </h2>
          <p className="mt-4 text-neutral-600">
            Discover more guides on hospitality tech and operations in our article library.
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
