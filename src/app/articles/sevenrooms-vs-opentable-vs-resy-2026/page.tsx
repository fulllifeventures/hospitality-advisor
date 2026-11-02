"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useRef } from "react";

export default function ReservationPlatformsArticle() {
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
            src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1600&q=80"
            alt="Fine dining restaurant interior"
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
              <span className="text-sm text-white/70">12 min read</span>
            </div>

            <h1
              className="font-[family-name:var(--font-serif)] text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-semibold text-white leading-[1.1] max-w-4xl"
              style={{ animation: "fade-in-up 0.8s ease forwards", animationDelay: "0.2s", opacity: 0 }}
            >
              SevenRooms vs OpenTable vs Resy
            </h1>

            <p
              className="mt-4 text-xl md:text-2xl text-white/80 max-w-2xl font-[family-name:var(--font-serif)]"
              style={{ animation: "fade-in-up 0.8s ease forwards", animationDelay: "0.3s", opacity: 0 }}
            >
              Choosing the Right Reservation Platform for Your Restaurant in 2026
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
              { value: "60M+", label: "Monthly diners on OpenTable" },
              { value: "$0", label: "Per-cover fees with Resy" },
              { value: "35%", label: "Higher guest spend with SevenRooms" },
              { value: "6K+", label: "Restaurants on Resy" },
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
            The reservation platform you choose shapes how guests discover your restaurant, how you manage relationships, and ultimately, your bottom line. <strong className="text-neutral-900">OpenTable</strong>, <strong className="text-neutral-900">Resy</strong>, and <strong className="text-neutral-900">SevenRooms</strong> dominate the market—but they serve different needs and come with very different cost structures.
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
              Three Approaches to Reservations
            </h2>
          </div>

          <div className="mt-12 space-y-8">
            {/* OpenTable */}
            <div className="animate-on-scroll bg-white border border-neutral-200 rounded-2xl p-8">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-14 h-14 rounded-xl bg-red-500 flex items-center justify-center">
                  <svg className="w-7 h-7 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-[family-name:var(--font-serif)] text-2xl font-semibold text-neutral-900">OpenTable</h3>
                  <p className="text-sm text-neutral-500">The Network Giant</p>
                </div>
              </div>

              <p className="text-neutral-600 mb-6">
                The largest reservation network in North America with 60+ million monthly diners. OpenTable brings discovery and foot traffic but charges per-cover fees that add up fast.
              </p>

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <p className="text-sm font-medium text-neutral-900 mb-3">Pricing</p>
                  <ul className="space-y-2 text-sm text-neutral-600">
                    <li className="flex items-start gap-2">
                      <span className="text-red-500 mt-0.5">•</span>
                      <span><strong>Basic:</strong> $39/mo + $1.50/network cover</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-red-500 mt-0.5">•</span>
                      <span><strong>Core:</strong> $249/mo + $1/network cover</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-red-500 mt-0.5">•</span>
                      <span><strong>Pro:</strong> $449/mo + $1/network cover</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-red-500 mt-0.5">•</span>
                      <span>Direct website covers: $0.25 each</span>
                    </li>
                  </ul>
                </div>
                <div>
                  <p className="text-sm font-medium text-neutral-900 mb-3">Best For</p>
                  <p className="text-sm text-neutral-600">
                    New restaurants needing discovery, tourist-heavy locations, casual dining concepts that benefit from high volume.
                  </p>
                </div>
              </div>
            </div>

            {/* Resy */}
            <div className="animate-on-scroll delay-100 bg-white border border-neutral-200 rounded-2xl p-8">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-14 h-14 rounded-xl bg-sky-500 flex items-center justify-center">
                  <svg className="w-7 h-7 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-[family-name:var(--font-serif)] text-2xl font-semibold text-neutral-900">Resy</h3>
                  <p className="text-sm text-neutral-500">The Flat-Rate Disruptor</p>
                </div>
              </div>

              <p className="text-neutral-600 mb-6">
                American Express-owned platform with a curated network of 6,000+ restaurants. No per-cover fees means predictable costs, but smaller network than OpenTable.
              </p>

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <p className="text-sm font-medium text-neutral-900 mb-3">Pricing</p>
                  <ul className="space-y-2 text-sm text-neutral-600">
                    <li className="flex items-start gap-2">
                      <span className="text-sky-500 mt-0.5">•</span>
                      <span><strong>Platform 360:</strong> $249/mo (most restaurants)</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-sky-500 mt-0.5">•</span>
                      <span><strong>Platform 360+:</strong> $399/mo (advanced features)</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-sky-500 mt-0.5">•</span>
                      <span><strong>Enterprise:</strong> Custom pricing</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-sky-500 mt-0.5">•</span>
                      <span>No per-cover fees ever</span>
                    </li>
                  </ul>
                </div>
                <div>
                  <p className="text-sm font-medium text-neutral-900 mb-3">Best For</p>
                  <p className="text-sm text-neutral-600">
                    High-volume restaurants wanting predictable costs, upscale concepts already driving their own traffic, restaurants prioritizing simplicity.
                  </p>
                </div>
              </div>
            </div>

            {/* SevenRooms */}
            <div className="animate-on-scroll delay-200 bg-white border border-neutral-200 rounded-2xl p-8">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-14 h-14 rounded-xl bg-violet-500 flex items-center justify-center">
                  <svg className="w-7 h-7 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-[family-name:var(--font-serif)] text-2xl font-semibold text-neutral-900">SevenRooms</h3>
                  <p className="text-sm text-neutral-500">The CRM Powerhouse</p>
                </div>
              </div>

              <p className="text-neutral-600 mb-6">
                Guest management and CRM platform that happens to handle reservations. No consumer app—focuses entirely on helping restaurants own their guest relationships and data.
              </p>

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <p className="text-sm font-medium text-neutral-900 mb-3">Pricing</p>
                  <ul className="space-y-2 text-sm text-neutral-600">
                    <li className="flex items-start gap-2">
                      <span className="text-violet-500 mt-0.5">•</span>
                      <span><strong>Essential:</strong> ~$500/mo (~$6,000/year)</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-violet-500 mt-0.5">•</span>
                      <span><strong>Standard/Premium:</strong> Custom pricing</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-violet-500 mt-0.5">•</span>
                      <span>Marketing automation add-ons available</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-violet-500 mt-0.5">•</span>
                      <span>No per-cover fees</span>
                    </li>
                  </ul>
                </div>
                <div>
                  <p className="text-sm font-medium text-neutral-900 mb-3">Best For</p>
                  <p className="text-sm text-neutral-600">
                    Upscale restaurants wanting to own guest data, groups focused on marketing automation, concepts building long-term guest relationships.
                  </p>
                </div>
              </div>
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
              <div className="grid grid-cols-[1fr,100px,100px,100px] md:grid-cols-[1fr,140px,140px,140px] border-b border-neutral-200">
                <div className="p-4 bg-neutral-50"></div>
                <div className="p-4 bg-red-50 border-l border-neutral-200 text-center">
                  <div className="w-8 h-8 rounded-lg bg-red-500 flex items-center justify-center mx-auto mb-1">
                    <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <p className="font-semibold text-red-900 text-sm">OpenTable</p>
                </div>
                <div className="p-4 bg-sky-50 border-l border-neutral-200 text-center">
                  <div className="w-8 h-8 rounded-lg bg-sky-500 flex items-center justify-center mx-auto mb-1">
                    <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <p className="font-semibold text-sky-900 text-sm">Resy</p>
                </div>
                <div className="p-4 bg-violet-50 border-l border-neutral-200 text-center">
                  <div className="w-8 h-8 rounded-lg bg-violet-500 flex items-center justify-center mx-auto mb-1">
                    <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  </div>
                  <p className="font-semibold text-violet-900 text-sm">SevenRooms</p>
                </div>
              </div>

              {/* Reservation & Discovery Section */}
              <div className="grid grid-cols-[1fr,100px,100px,100px] md:grid-cols-[1fr,140px,140px,140px] bg-neutral-100 border-b border-neutral-200">
                <div className="p-3 px-4 text-xs font-semibold text-neutral-500 uppercase tracking-wider">Reservations & Discovery</div>
                <div className="p-3 border-l border-neutral-200"></div>
                <div className="p-3 border-l border-neutral-200"></div>
                <div className="p-3 border-l border-neutral-200"></div>
              </div>
              {[
                { feature: "Consumer Discovery App", opentable: "full", resy: "full", sevenrooms: "none" },
                { feature: "Network Size (Diners)", opentable: "full", resy: "partial", sevenrooms: "none" },
                { feature: "Table Management", opentable: "full", resy: "full", sevenrooms: "full" },
                { feature: "Waitlist Management", opentable: "full", resy: "full", sevenrooms: "full" },
                { feature: "Widget for Website", opentable: "full", resy: "full", sevenrooms: "full" },
                { feature: "Google Reserve Integration", opentable: "full", resy: "full", sevenrooms: "full" },
              ].map((row, i) => (
                <div key={i} className={`grid grid-cols-[1fr,100px,100px,100px] md:grid-cols-[1fr,140px,140px,140px] ${i % 2 === 0 ? 'bg-white' : 'bg-neutral-50/50'} border-b border-neutral-100`}>
                  <div className="p-3 px-4 text-sm text-neutral-700">{row.feature}</div>
                  <div className="p-3 border-l border-neutral-100 flex items-center justify-center">
                    {row.opentable === "full" ? (
                      <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-red-100">
                        <svg className="w-3.5 h-3.5 text-red-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                        </svg>
                      </span>
                    ) : row.opentable === "partial" ? (
                      <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-red-50">
                        <span className="w-2 h-2 rounded-full bg-red-400"></span>
                      </span>
                    ) : (
                      <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-neutral-100">
                        <span className="w-1.5 h-0.5 rounded-full bg-neutral-300"></span>
                      </span>
                    )}
                  </div>
                  <div className="p-3 border-l border-neutral-100 flex items-center justify-center">
                    {row.resy === "full" ? (
                      <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-sky-100">
                        <svg className="w-3.5 h-3.5 text-sky-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                        </svg>
                      </span>
                    ) : row.resy === "partial" ? (
                      <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-sky-50">
                        <span className="w-2 h-2 rounded-full bg-sky-400"></span>
                      </span>
                    ) : (
                      <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-neutral-100">
                        <span className="w-1.5 h-0.5 rounded-full bg-neutral-300"></span>
                      </span>
                    )}
                  </div>
                  <div className="p-3 border-l border-neutral-100 flex items-center justify-center">
                    {row.sevenrooms === "full" ? (
                      <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-violet-100">
                        <svg className="w-3.5 h-3.5 text-violet-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                        </svg>
                      </span>
                    ) : row.sevenrooms === "partial" ? (
                      <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-violet-50">
                        <span className="w-2 h-2 rounded-full bg-violet-400"></span>
                      </span>
                    ) : (
                      <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-neutral-100">
                        <span className="w-1.5 h-0.5 rounded-full bg-neutral-300"></span>
                      </span>
                    )}
                  </div>
                </div>
              ))}

              {/* Guest Management Section */}
              <div className="grid grid-cols-[1fr,100px,100px,100px] md:grid-cols-[1fr,140px,140px,140px] bg-neutral-100 border-b border-neutral-200">
                <div className="p-3 px-4 text-xs font-semibold text-neutral-500 uppercase tracking-wider">Guest Management & CRM</div>
                <div className="p-3 border-l border-neutral-200"></div>
                <div className="p-3 border-l border-neutral-200"></div>
                <div className="p-3 border-l border-neutral-200"></div>
              </div>
              {[
                { feature: "Guest Profiles & History", opentable: "partial", resy: "partial", sevenrooms: "full" },
                { feature: "Guest Tagging & Segmentation", opentable: "partial", resy: "partial", sevenrooms: "full" },
                { feature: "Marketing Automation", opentable: "partial", resy: "none", sevenrooms: "full" },
                { feature: "Email Campaigns", opentable: "partial", resy: "none", sevenrooms: "full" },
                { feature: "SMS Marketing", opentable: "none", resy: "none", sevenrooms: "full" },
                { feature: "Data Ownership", opentable: "partial", resy: "partial", sevenrooms: "full" },
              ].map((row, i) => (
                <div key={i} className={`grid grid-cols-[1fr,100px,100px,100px] md:grid-cols-[1fr,140px,140px,140px] ${i % 2 === 0 ? 'bg-white' : 'bg-neutral-50/50'} border-b border-neutral-100`}>
                  <div className="p-3 px-4 text-sm text-neutral-700">{row.feature}</div>
                  <div className="p-3 border-l border-neutral-100 flex items-center justify-center">
                    {row.opentable === "full" ? (
                      <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-red-100">
                        <svg className="w-3.5 h-3.5 text-red-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                        </svg>
                      </span>
                    ) : row.opentable === "partial" ? (
                      <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-red-50">
                        <span className="w-2 h-2 rounded-full bg-red-400"></span>
                      </span>
                    ) : (
                      <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-neutral-100">
                        <span className="w-1.5 h-0.5 rounded-full bg-neutral-300"></span>
                      </span>
                    )}
                  </div>
                  <div className="p-3 border-l border-neutral-100 flex items-center justify-center">
                    {row.resy === "full" ? (
                      <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-sky-100">
                        <svg className="w-3.5 h-3.5 text-sky-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                        </svg>
                      </span>
                    ) : row.resy === "partial" ? (
                      <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-sky-50">
                        <span className="w-2 h-2 rounded-full bg-sky-400"></span>
                      </span>
                    ) : (
                      <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-neutral-100">
                        <span className="w-1.5 h-0.5 rounded-full bg-neutral-300"></span>
                      </span>
                    )}
                  </div>
                  <div className="p-3 border-l border-neutral-100 flex items-center justify-center">
                    {row.sevenrooms === "full" ? (
                      <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-violet-100">
                        <svg className="w-3.5 h-3.5 text-violet-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                        </svg>
                      </span>
                    ) : row.sevenrooms === "partial" ? (
                      <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-violet-50">
                        <span className="w-2 h-2 rounded-full bg-violet-400"></span>
                      </span>
                    ) : (
                      <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-neutral-100">
                        <span className="w-1.5 h-0.5 rounded-full bg-neutral-300"></span>
                      </span>
                    )}
                  </div>
                </div>
              ))}

              {/* Pricing Section */}
              <div className="grid grid-cols-[1fr,100px,100px,100px] md:grid-cols-[1fr,140px,140px,140px] bg-neutral-100 border-b border-neutral-200">
                <div className="p-3 px-4 text-xs font-semibold text-neutral-500 uppercase tracking-wider">Pricing & Costs</div>
                <div className="p-3 border-l border-neutral-200"></div>
                <div className="p-3 border-l border-neutral-200"></div>
                <div className="p-3 border-l border-neutral-200"></div>
              </div>
              {[
                { feature: "No Per-Cover Fees", opentable: "none", resy: "full", sevenrooms: "full" },
                { feature: "Predictable Monthly Cost", opentable: "none", resy: "full", sevenrooms: "full" },
                { feature: "Entry-Level Option (<$100/mo)", opentable: "full", resy: "none", sevenrooms: "none" },
                { feature: "Free Trial Available", opentable: "full", resy: "partial", sevenrooms: "partial" },
              ].map((row, i) => (
                <div key={i} className={`grid grid-cols-[1fr,100px,100px,100px] md:grid-cols-[1fr,140px,140px,140px] ${i % 2 === 0 ? 'bg-white' : 'bg-neutral-50/50'} ${i === 3 ? '' : 'border-b border-neutral-100'}`}>
                  <div className="p-3 px-4 text-sm text-neutral-700">{row.feature}</div>
                  <div className="p-3 border-l border-neutral-100 flex items-center justify-center">
                    {row.opentable === "full" ? (
                      <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-red-100">
                        <svg className="w-3.5 h-3.5 text-red-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                        </svg>
                      </span>
                    ) : row.opentable === "partial" ? (
                      <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-red-50">
                        <span className="w-2 h-2 rounded-full bg-red-400"></span>
                      </span>
                    ) : (
                      <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-neutral-100">
                        <span className="w-1.5 h-0.5 rounded-full bg-neutral-300"></span>
                      </span>
                    )}
                  </div>
                  <div className="p-3 border-l border-neutral-100 flex items-center justify-center">
                    {row.resy === "full" ? (
                      <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-sky-100">
                        <svg className="w-3.5 h-3.5 text-sky-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                        </svg>
                      </span>
                    ) : row.resy === "partial" ? (
                      <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-sky-50">
                        <span className="w-2 h-2 rounded-full bg-sky-400"></span>
                      </span>
                    ) : (
                      <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-neutral-100">
                        <span className="w-1.5 h-0.5 rounded-full bg-neutral-300"></span>
                      </span>
                    )}
                  </div>
                  <div className="p-3 border-l border-neutral-100 flex items-center justify-center">
                    {row.sevenrooms === "full" ? (
                      <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-violet-100">
                        <svg className="w-3.5 h-3.5 text-violet-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                        </svg>
                      </span>
                    ) : row.sevenrooms === "partial" ? (
                      <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-violet-50">
                        <span className="w-2 h-2 rounded-full bg-violet-400"></span>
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

      {/* Cost Analysis */}
      <section className="py-16 md:py-20">
        <div className="mx-auto max-w-3xl px-6">
          <p className="animate-on-scroll text-xs font-medium tracking-wider text-[#059669] uppercase">Cost Analysis</p>
          <h2 className="animate-on-scroll mt-2 font-[family-name:var(--font-serif)] text-3xl sm:text-4xl font-semibold tracking-tight">
            The Real Cost of Per-Cover Fees
          </h2>

          <div className="animate-on-scroll delay-100 mt-8 space-y-6 text-neutral-600 leading-relaxed">
            <p>
              The biggest differentiator between these platforms is pricing structure. OpenTable&apos;s per-cover model can add up quickly for busy restaurants.
            </p>

            <div className="bg-neutral-50 border border-neutral-200 rounded-2xl p-6">
              <p className="font-semibold text-neutral-900 mb-4">Example: 500 covers/month via the OpenTable network</p>
              <ul className="space-y-2 text-sm">
                <li className="flex justify-between">
                  <span>OpenTable Basic ($39/mo + $1.50/cover):</span>
                  <span className="font-semibold text-neutral-900">$789/month</span>
                </li>
                <li className="flex justify-between">
                  <span>OpenTable Core ($249/mo + $1/cover):</span>
                  <span className="font-semibold text-neutral-900">$749/month</span>
                </li>
                <li className="flex justify-between">
                  <span>Resy Platform 360 (flat rate):</span>
                  <span className="font-semibold text-neutral-900">$249/month</span>
                </li>
                <li className="flex justify-between">
                  <span>SevenRooms Essential (flat rate):</span>
                  <span className="font-semibold text-neutral-900">~$500/month</span>
                </li>
              </ul>
            </div>

            <p>
              At 1,000+ covers per month, the gap widens further. High-volume restaurants can save thousands annually by switching to flat-rate platforms—if they can drive their own traffic.
            </p>
          </div>
        </div>
      </section>

      {/* When to Use Each */}
      <section className="py-16 md:py-20 bg-neutral-50">
        <div className="mx-auto max-w-6xl px-6">
          <div className="text-center max-w-2xl mx-auto">
            <p className="animate-on-scroll text-xs font-medium tracking-wider text-[#059669] uppercase">Decision Framework</p>
            <h2 className="animate-on-scroll mt-2 font-[family-name:var(--font-serif)] text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight">
              Which Platform Fits Your Restaurant?
            </h2>
          </div>

          <div className="mt-12 grid md:grid-cols-3 gap-8">
            {[
              {
                title: "Choose OpenTable If...",
                color: "red",
                items: [
                  "You need discovery and new guests",
                  "You're in a tourist-heavy location",
                  "You're just starting out",
                  "You want the largest diner network",
                  "Per-cover fees fit your margins",
                ],
              },
              {
                title: "Choose Resy If...",
                color: "sky",
                items: [
                  "You want predictable monthly costs",
                  "You already drive your own traffic",
                  "You prefer simplicity over features",
                  "You're high-volume and cost-conscious",
                  "You want Amex Global Dining perks",
                ],
              },
              {
                title: "Choose SevenRooms If...",
                color: "violet",
                items: [
                  "Guest relationships are your priority",
                  "You want full data ownership",
                  "Marketing automation is important",
                  "You're building a restaurant group",
                  "You don't need a discovery network",
                ],
              },
            ].map((card, i) => (
              <div
                key={i}
                className={`animate-on-scroll delay-${(i + 1) * 100} bg-white border border-neutral-200 rounded-2xl p-6`}
              >
                <h3 className={`font-[family-name:var(--font-serif)] text-xl font-semibold mb-4 ${
                  card.color === 'red' ? 'text-red-600' :
                  card.color === 'sky' ? 'text-sky-600' : 'text-violet-600'
                }`}>
                  {card.title}
                </h3>
                <ul className="space-y-3">
                  {card.items.map((item, j) => (
                    <li key={j} className="flex items-start gap-2 text-sm text-neutral-600">
                      <svg className={`w-4 h-4 mt-0.5 flex-shrink-0 ${
                        card.color === 'red' ? 'text-red-500' :
                        card.color === 'sky' ? 'text-sky-500' : 'text-violet-500'
                      }`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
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
              <strong className="text-neutral-900">OpenTable</strong> remains the king of discovery. If you&apos;re a new restaurant or in a tourist market, the network effect can be worth the per-cover fees. Just watch those costs as volume grows.
            </p>
            <p>
              <strong className="text-neutral-900">Resy</strong> offers the best value for established restaurants that drive their own traffic. The flat-rate model means costs stay predictable, even as reservations increase.
            </p>
            <p>
              <strong className="text-neutral-900">SevenRooms</strong> is the choice for operators who view reservations as just one piece of the guest relationship puzzle. The CRM and marketing tools justify the higher price for restaurants focused on lifetime guest value.
            </p>
            <p>
              Many restaurant groups use a combination—OpenTable or Resy for individual locations that need discovery, and SevenRooms as the CRM backbone for guest data across the portfolio.
            </p>
          </div>

          <div className="animate-on-scroll delay-200 mt-12 p-8 bg-[#059669]/10 border border-[#059669]/20 rounded-2xl text-center">
            <p className="font-[family-name:var(--font-serif)] text-2xl md:text-3xl text-neutral-900">
              The best reservation platform is the one that matches your business model—not just your budget.
            </p>
          </div>
        </div>
      </section>

      {/* Sources */}
      <section className="py-12 border-t border-neutral-100 bg-neutral-50">
        <div className="mx-auto max-w-3xl px-6">
          <p className="text-xs font-medium tracking-wider text-neutral-400 uppercase mb-4">Sources</p>
          <div className="text-sm text-neutral-500 space-y-2">
            <p>• <a href="https://restaurant.opentable.com/" className="text-[#059669] hover:underline">OpenTable for Restaurants</a></p>
            <p>• <a href="https://resy.com/os" className="text-[#059669] hover:underline">Resy OS for Restaurants</a></p>
            <p>• <a href="https://sevenrooms.com/" className="text-[#059669] hover:underline">SevenRooms Platform</a></p>
            <p>• Restaurant industry pricing research, January 2026</p>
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
