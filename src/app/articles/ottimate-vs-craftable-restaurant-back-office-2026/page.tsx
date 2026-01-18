"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useRef } from "react";

export default function OttimateVsCraftableArticle() {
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
            src="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=1600&q=80"
            alt="Restaurant back office technology"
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
              Ottimate vs Craftable
            </h1>

            <p
              className="mt-4 text-xl md:text-2xl text-white/80 max-w-2xl font-[family-name:var(--font-serif)]"
              style={{ animation: "fade-in-up 0.8s ease forwards", animationDelay: "0.3s", opacity: 0 }}
            >
              Choosing the Right Restaurant Back-Office Platform for Your Operation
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
              { value: "90%", label: "Manual AP work eliminated with Ottimate" },
              { value: "5%", label: "Lower COGS with Craftable" },
              { value: "50%", label: "Inventory time reduction" },
              { value: "1000+", label: "POS integrations available" },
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
            Restaurant back-office operations have been transformed by two platforms leading the charge: <strong className="text-neutral-900">Ottimate</strong> for accounts payable automation and <strong className="text-neutral-900">Craftable</strong> (formerly Foodager) for inventory and food cost management. Understanding their strengths helps you build the right tech stack for your operation.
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
              Different Problems, Different Solutions
            </h2>
          </div>

          <div className="mt-12 grid md:grid-cols-2 gap-8">
            {/* Ottimate */}
            <div className="animate-on-scroll bg-white border border-neutral-200 rounded-2xl p-8">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-14 h-14 rounded-xl bg-blue-500 flex items-center justify-center">
                  <svg className="w-7 h-7 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-[family-name:var(--font-serif)] text-2xl font-semibold text-neutral-900">Ottimate</h3>
                  <p className="text-sm text-neutral-500">Formerly Plate IQ</p>
                </div>
              </div>

              <p className="text-neutral-600 mb-6">
                AI-powered accounts payable automation that handles invoice capture, processing, coding, and payment—eliminating up to 90% of manual AP work.
              </p>

              <p className="text-sm font-medium text-neutral-900 mb-3">Core Focus</p>
              <div className="flex flex-wrap gap-2 mb-6">
                {["Invoice Processing", "AP Automation", "GL Coding", "Vendor Payments", "Spend Analytics"].map((tag, i) => (
                  <span key={i} className="px-3 py-1 bg-blue-50 text-blue-700 text-xs rounded-full">
                    {tag}
                  </span>
                ))}
              </div>

              <p className="text-sm font-medium text-neutral-900 mb-3">Best For</p>
              <p className="text-sm text-neutral-600">
                Multi-location restaurant groups drowning in invoices, needing faster processing and better spend visibility.
              </p>
            </div>

            {/* Craftable */}
            <div className="animate-on-scroll delay-100 bg-white border border-neutral-200 rounded-2xl p-8">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-14 h-14 rounded-xl bg-orange-500 flex items-center justify-center">
                  <svg className="w-7 h-7 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-[family-name:var(--font-serif)] text-2xl font-semibold text-neutral-900">Craftable</h3>
                  <p className="text-sm text-neutral-500">Formerly Bevager/Foodager</p>
                </div>
              </div>

              <p className="text-neutral-600 mb-6">
                Comprehensive inventory and food cost management platform with recipe costing, menu engineering, and procurement tools—cutting COGS by up to 5%.
              </p>

              <p className="text-sm font-medium text-neutral-900 mb-3">Core Focus</p>
              <div className="flex flex-wrap gap-2 mb-6">
                {["Inventory Management", "Recipe Costing", "Menu Engineering", "Procurement", "Beverage Control"].map((tag, i) => (
                  <span key={i} className="px-3 py-1 bg-orange-50 text-orange-700 text-xs rounded-full">
                    {tag}
                  </span>
                ))}
              </div>

              <p className="text-sm font-medium text-neutral-900 mb-3">Best For</p>
              <p className="text-sm text-neutral-600">
                Restaurants and bars needing precise food/beverage costing, inventory control, and margin protection.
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
              <div className="grid grid-cols-[1fr,140px,140px] md:grid-cols-[1fr,180px,180px] border-b border-neutral-200">
                <div className="p-5 bg-neutral-50"></div>
                <div className="p-5 bg-blue-50 border-l border-neutral-200 text-center">
                  <div className="w-10 h-10 rounded-xl bg-blue-500 flex items-center justify-center mx-auto mb-2">
                    <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                  </div>
                  <p className="font-semibold text-blue-900">Ottimate</p>
                  <p className="text-xs text-blue-600">AP Automation</p>
                </div>
                <div className="p-5 bg-orange-50 border-l border-neutral-200 text-center">
                  <div className="w-10 h-10 rounded-xl bg-orange-500 flex items-center justify-center mx-auto mb-2">
                    <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <p className="font-semibold text-orange-900">Craftable</p>
                  <p className="text-xs text-orange-600">Inventory & Costing</p>
                </div>
              </div>

              {/* Invoice & AP Section */}
              <div className="grid grid-cols-[1fr,140px,140px] md:grid-cols-[1fr,180px,180px] bg-neutral-100 border-b border-neutral-200">
                <div className="p-3 px-5 text-xs font-semibold text-neutral-500 uppercase tracking-wider">Invoice & AP Management</div>
                <div className="p-3 border-l border-neutral-200"></div>
                <div className="p-3 border-l border-neutral-200"></div>
              </div>
              {[
                { feature: "Invoice Capture (Any Format)", ottimate: "full", craftable: "partial" },
                { feature: "AI-Powered Data Extraction", ottimate: "full", craftable: "partial" },
                { feature: "Automatic GL Coding", ottimate: "full", craftable: "none" },
                { feature: "Multi-Level Approval Workflows", ottimate: "full", craftable: "partial" },
                { feature: "Vendor Payment (ACH/Check/Card)", ottimate: "full", craftable: "none" },
                { feature: "Spend Analytics & Reporting", ottimate: "full", craftable: "partial" },
              ].map((row, i) => (
                <div key={i} className={`grid grid-cols-[1fr,140px,140px] md:grid-cols-[1fr,180px,180px] ${i % 2 === 0 ? 'bg-white' : 'bg-neutral-50/50'} border-b border-neutral-100`}>
                  <div className="p-4 px-5 text-sm text-neutral-700">{row.feature}</div>
                  <div className="p-4 border-l border-neutral-100 flex items-center justify-center">
                    {row.ottimate === "full" ? (
                      <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-blue-100">
                        <svg className="w-4 h-4 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                        </svg>
                      </span>
                    ) : row.ottimate === "partial" ? (
                      <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-blue-50">
                        <span className="w-2 h-2 rounded-full bg-blue-400"></span>
                      </span>
                    ) : (
                      <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-neutral-100">
                        <span className="w-1.5 h-0.5 rounded-full bg-neutral-300"></span>
                      </span>
                    )}
                  </div>
                  <div className="p-4 border-l border-neutral-100 flex items-center justify-center">
                    {row.craftable === "full" ? (
                      <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-orange-100">
                        <svg className="w-4 h-4 text-orange-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                        </svg>
                      </span>
                    ) : row.craftable === "partial" ? (
                      <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-orange-50">
                        <span className="w-2 h-2 rounded-full bg-orange-400"></span>
                      </span>
                    ) : (
                      <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-neutral-100">
                        <span className="w-1.5 h-0.5 rounded-full bg-neutral-300"></span>
                      </span>
                    )}
                  </div>
                </div>
              ))}

              {/* Inventory Section */}
              <div className="grid grid-cols-[1fr,140px,140px] md:grid-cols-[1fr,180px,180px] bg-neutral-100 border-b border-neutral-200">
                <div className="p-3 px-5 text-xs font-semibold text-neutral-500 uppercase tracking-wider">Inventory & Cost Control</div>
                <div className="p-3 border-l border-neutral-200"></div>
                <div className="p-3 border-l border-neutral-200"></div>
              </div>
              {[
                { feature: "Real-Time Inventory Tracking", ottimate: "none", craftable: "full" },
                { feature: "Mobile Inventory Counts", ottimate: "none", craftable: "full" },
                { feature: "Recipe Costing (with Sub-Recipes)", ottimate: "none", craftable: "full" },
                { feature: "Menu Engineering Analysis", ottimate: "none", craftable: "full" },
                { feature: "Actual vs. Theoretical Variance", ottimate: "none", craftable: "full" },
                { feature: "Beverage Program Management", ottimate: "none", craftable: "full" },
              ].map((row, i) => (
                <div key={i} className={`grid grid-cols-[1fr,140px,140px] md:grid-cols-[1fr,180px,180px] ${i % 2 === 0 ? 'bg-white' : 'bg-neutral-50/50'} border-b border-neutral-100`}>
                  <div className="p-4 px-5 text-sm text-neutral-700">{row.feature}</div>
                  <div className="p-4 border-l border-neutral-100 flex items-center justify-center">
                    {row.ottimate === "full" ? (
                      <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-blue-100">
                        <svg className="w-4 h-4 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                        </svg>
                      </span>
                    ) : row.ottimate === "partial" ? (
                      <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-blue-50">
                        <span className="w-2 h-2 rounded-full bg-blue-400"></span>
                      </span>
                    ) : (
                      <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-neutral-100">
                        <span className="w-1.5 h-0.5 rounded-full bg-neutral-300"></span>
                      </span>
                    )}
                  </div>
                  <div className="p-4 border-l border-neutral-100 flex items-center justify-center">
                    {row.craftable === "full" ? (
                      <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-orange-100">
                        <svg className="w-4 h-4 text-orange-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                        </svg>
                      </span>
                    ) : row.craftable === "partial" ? (
                      <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-orange-50">
                        <span className="w-2 h-2 rounded-full bg-orange-400"></span>
                      </span>
                    ) : (
                      <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-neutral-100">
                        <span className="w-1.5 h-0.5 rounded-full bg-neutral-300"></span>
                      </span>
                    )}
                  </div>
                </div>
              ))}

              {/* Integration Section */}
              <div className="grid grid-cols-[1fr,140px,140px] md:grid-cols-[1fr,180px,180px] bg-neutral-100 border-b border-neutral-200">
                <div className="p-3 px-5 text-xs font-semibold text-neutral-500 uppercase tracking-wider">Integrations & Platform</div>
                <div className="p-3 border-l border-neutral-200"></div>
                <div className="p-3 border-l border-neutral-200"></div>
              </div>
              {[
                { feature: "POS System Integration", ottimate: "partial", craftable: "full" },
                { feature: "Accounting/ERP Integration", ottimate: "full", craftable: "partial" },
                { feature: "Multi-Location Dashboard", ottimate: "full", craftable: "full" },
                { feature: "Mobile App", ottimate: "full", craftable: "full" },
                { feature: "API Access", ottimate: "full", craftable: "full" },
              ].map((row, i) => (
                <div key={i} className={`grid grid-cols-[1fr,140px,140px] md:grid-cols-[1fr,180px,180px] ${i % 2 === 0 ? 'bg-white' : 'bg-neutral-50/50'} ${i === 4 ? '' : 'border-b border-neutral-100'}`}>
                  <div className="p-4 px-5 text-sm text-neutral-700">{row.feature}</div>
                  <div className="p-4 border-l border-neutral-100 flex items-center justify-center">
                    {row.ottimate === "full" ? (
                      <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-blue-100">
                        <svg className="w-4 h-4 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                        </svg>
                      </span>
                    ) : row.ottimate === "partial" ? (
                      <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-blue-50">
                        <span className="w-2 h-2 rounded-full bg-blue-400"></span>
                      </span>
                    ) : (
                      <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-neutral-100">
                        <span className="w-1.5 h-0.5 rounded-full bg-neutral-300"></span>
                      </span>
                    )}
                  </div>
                  <div className="p-4 border-l border-neutral-100 flex items-center justify-center">
                    {row.craftable === "full" ? (
                      <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-orange-100">
                        <svg className="w-4 h-4 text-orange-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                        </svg>
                      </span>
                    ) : row.craftable === "partial" ? (
                      <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-orange-50">
                        <span className="w-2 h-2 rounded-full bg-orange-400"></span>
                      </span>
                    ) : (
                      <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-neutral-100">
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

      {/* Ottimate Deep Dive */}
      <section className="py-16 md:py-20">
        <div className="mx-auto max-w-6xl px-6">
          <div className="grid md:grid-cols-2 gap-12 md:gap-16 items-center">
            <div>
              <p className="animate-on-scroll text-xs font-medium tracking-wider text-blue-600 uppercase">Deep Dive</p>
              <h2 className="animate-on-scroll mt-2 font-[family-name:var(--font-serif)] text-3xl sm:text-4xl font-semibold tracking-tight">
                Ottimate: AP Automation Excellence
              </h2>
              <p className="animate-on-scroll delay-100 mt-6 text-neutral-600 leading-relaxed">
                Ottimate (formerly Plate IQ) has built its reputation on one thing: making invoice processing effortless. Their AI captures invoices from any format—paper, images, email, or EDI feeds—and extracts line-item data in seconds.
              </p>
              <p className="animate-on-scroll delay-200 mt-4 text-neutral-600 leading-relaxed">
                The platform automatically codes each line item to the correct GL account, routes invoices through multi-level approval workflows, and enables payment through VendorPay. The result: <strong className="text-neutral-900">invoice processing drops from 24 hours to under 5 minutes</strong>.
              </p>

              <div className="animate-on-scroll delay-300 mt-8 space-y-4">
                {[
                  { title: "Instant Capture", desc: "Upload invoices in any format—AI handles extraction" },
                  { title: "Smart Coding", desc: "Automatic GL coding with 99%+ accuracy" },
                  { title: "Approval Workflows", desc: "Multi-level routing for department and corporate review" },
                  { title: "VendorPay", desc: "Pay vendors via ACH, check, or card from one platform" },
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <svg className="w-5 h-5 text-blue-500 mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <div>
                      <p className="font-medium text-neutral-900">{item.title}</p>
                      <p className="text-sm text-neutral-600">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="image-reveal rounded-2xl overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=800&q=80"
                alt="Invoice processing automation"
                width={600}
                height={450}
                className="w-full h-auto"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Craftable Deep Dive */}
      <section className="py-16 md:py-20 bg-neutral-50">
        <div className="mx-auto max-w-6xl px-6">
          <div className="grid md:grid-cols-2 gap-12 md:gap-16 items-center">
            <div className="image-reveal rounded-2xl overflow-hidden md:order-1 order-2">
              <Image
                src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&q=80"
                alt="Restaurant kitchen and inventory"
                width={600}
                height={450}
                className="w-full h-auto"
              />
            </div>

            <div className="md:order-2 order-1">
              <p className="animate-on-scroll text-xs font-medium tracking-wider text-orange-600 uppercase">Deep Dive</p>
              <h2 className="animate-on-scroll mt-2 font-[family-name:var(--font-serif)] text-3xl sm:text-4xl font-semibold tracking-tight">
                Craftable: Inventory & Cost Control
              </h2>
              <p className="animate-on-scroll delay-100 mt-6 text-neutral-600 leading-relaxed">
                Craftable (the unified platform combining Bevager and Foodager) gives operators granular control over food and beverage costs. From recipe costing to menu engineering to inventory counts, it&apos;s designed to protect margins in a cost-sensitive industry.
              </p>
              <p className="animate-on-scroll delay-200 mt-4 text-neutral-600 leading-relaxed">
                The platform integrates with 1,000+ POS systems to track actual vs. theoretical usage, flagging variance in real-time. F&B managers report cutting inventory time by <strong className="text-neutral-900">50% using mobile counting</strong>.
              </p>

              <div className="animate-on-scroll delay-300 mt-8 space-y-4">
                {[
                  { title: "Recipe Costing", desc: "Real-time cost calculations including sub-recipes" },
                  { title: "Menu Engineering", desc: "Identify stars, puzzles, and dogs in your menu mix" },
                  { title: "Mobile Inventory", desc: "Count inventory in 30-45 minutes with your phone" },
                  { title: "Variance Tracking", desc: "Compare actual vs. theoretical to catch waste and theft" },
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <svg className="w-5 h-5 text-orange-500 mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <div>
                      <p className="font-medium text-neutral-900">{item.title}</p>
                      <p className="text-sm text-neutral-600">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* When to Use Each */}
      <section className="py-16 md:py-20">
        <div className="mx-auto max-w-6xl px-6">
          <div className="text-center max-w-2xl mx-auto">
            <p className="animate-on-scroll text-xs font-medium tracking-wider text-[#059669] uppercase">Decision Framework</p>
            <h2 className="animate-on-scroll mt-2 font-[family-name:var(--font-serif)] text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight">
              Which Platform Do You Need?
            </h2>
            <p className="animate-on-scroll delay-100 mt-6 text-lg text-neutral-600">
              The answer often isn&apos;t either/or—many operations benefit from both. Here&apos;s how to decide.
            </p>
          </div>

          <div className="mt-12 grid md:grid-cols-3 gap-8">
            {[
              {
                title: "Choose Ottimate If...",
                color: "blue",
                items: [
                  "You're drowning in paper invoices",
                  "AP processing takes hours daily",
                  "You need better spend visibility",
                  "Multi-location approval workflows are a mess",
                  "You want to pay vendors electronically",
                ],
              },
              {
                title: "Choose Craftable If...",
                color: "orange",
                items: [
                  "Food costs are eating your margins",
                  "You need accurate recipe costing",
                  "Inventory counts take too long",
                  "Beverage shrinkage is a problem",
                  "You want POS-integrated variance tracking",
                ],
              },
              {
                title: "Use Both If...",
                color: "green",
                items: [
                  "You're a multi-unit operator",
                  "You want end-to-end back-office automation",
                  "Both AP and inventory are pain points",
                  "You need complete financial visibility",
                  "You're scaling and need robust systems",
                ],
              },
            ].map((card, i) => (
              <div
                key={i}
                className={`animate-on-scroll delay-${(i + 1) * 100} bg-white border border-neutral-200 rounded-2xl p-6`}
              >
                <h3 className={`font-[family-name:var(--font-serif)] text-xl font-semibold mb-4 ${
                  card.color === 'blue' ? 'text-blue-600' :
                  card.color === 'orange' ? 'text-orange-600' : 'text-[#059669]'
                }`}>
                  {card.title}
                </h3>
                <ul className="space-y-3">
                  {card.items.map((item, j) => (
                    <li key={j} className="flex items-start gap-2 text-sm text-neutral-600">
                      <svg className={`w-4 h-4 mt-0.5 flex-shrink-0 ${
                        card.color === 'blue' ? 'text-blue-500' :
                        card.color === 'orange' ? 'text-orange-500' : 'text-[#059669]'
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

      {/* Integration Note */}
      <section className="py-12 md:py-16 bg-neutral-50">
        <div className="mx-auto max-w-4xl px-6">
          <div className="animate-on-scroll bg-[#059669]/5 border border-[#059669]/20 rounded-2xl p-8 text-center">
            <h3 className="font-[family-name:var(--font-serif)] text-xl font-semibold mb-4 text-neutral-900">
              Good News: They Integrate
            </h3>
            <p className="text-neutral-600 max-w-2xl mx-auto">
              Craftable and Ottimate can work together. Craftable includes AP automation features that complement Ottimate, and many operators use both platforms to cover the full spectrum of back-office needs. Check with both vendors about their integration partnerships.
            </p>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-16 md:py-20">
        <div className="mx-auto max-w-6xl px-6">
          <div className="max-w-3xl">
            <p className="animate-on-scroll text-xs font-medium tracking-wider text-[#059669] uppercase">Investment</p>
            <h2 className="animate-on-scroll mt-2 font-[family-name:var(--font-serif)] text-3xl sm:text-4xl font-semibold tracking-tight">
              Pricing Considerations
            </h2>
          </div>

          <div className="mt-12 grid md:grid-cols-2 gap-8">
            <div className="animate-on-scroll bg-white border border-neutral-200 rounded-2xl p-6">
              <h3 className="font-semibold text-neutral-900 mb-4">Ottimate Pricing</h3>
              <p className="text-sm text-neutral-600 mb-4">
                Ottimate offers tiered pricing based on invoice volume and features needed. Contact their sales team for a custom quote based on your operation size.
              </p>
              <div className="text-sm text-neutral-500">
                <p>Typical factors affecting price:</p>
                <ul className="mt-2 space-y-1">
                  <li>• Number of locations</li>
                  <li>• Monthly invoice volume</li>
                  <li>• VendorPay usage</li>
                  <li>• ERP integrations needed</li>
                </ul>
              </div>
            </div>

            <div className="animate-on-scroll delay-100 bg-white border border-neutral-200 rounded-2xl p-6">
              <h3 className="font-semibold text-neutral-900 mb-4">Craftable Pricing</h3>
              <p className="text-sm text-neutral-600 mb-4">
                Craftable provides personalized pricing based on modules needed and operation size. They offer Bevager, Foodager, and combined packages.
              </p>
              <div className="text-sm text-neutral-500">
                <p>Typical factors affecting price:</p>
                <ul className="mt-2 space-y-1">
                  <li>• Modules selected (food, beverage, or both)</li>
                  <li>• Number of locations</li>
                  <li>• POS integration requirements</li>
                  <li>• Implementation and training needs</li>
                </ul>
              </div>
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
              <strong className="text-neutral-900">Ottimate</strong> excels at accounts payable automation—turning invoice chaos into a streamlined, accurate operation. If your biggest pain point is processing invoices and managing vendor payments, start here.
            </p>
            <p>
              <strong className="text-neutral-900">Craftable</strong> dominates inventory and food cost management—giving you the tools to protect margins through precise costing and variance tracking. If your food costs are out of control or inventory counts take forever, this is your solution.
            </p>
            <p>
              For multi-location operators with both challenges, consider implementing both platforms. The investment in proper back-office systems typically pays for itself within months through reduced labor, better cost control, and improved visibility into your operation&apos;s financial health.
            </p>
          </div>

          <div className="animate-on-scroll delay-200 mt-12 p-8 bg-[#059669]/10 border border-[#059669]/20 rounded-2xl text-center">
            <p className="font-[family-name:var(--font-serif)] text-2xl md:text-3xl text-neutral-900">
              The best back-office is the one you don&apos;t have to think about.
            </p>
          </div>
        </div>
      </section>

      {/* Sources */}
      <section className="py-12 border-t border-neutral-100 bg-neutral-50">
        <div className="mx-auto max-w-3xl px-6">
          <p className="text-xs font-medium tracking-wider text-neutral-400 uppercase mb-4">Sources</p>
          <div className="text-sm text-neutral-500 space-y-2">
            <p>• <a href="https://ottimate.com/industry/restaurants/" className="text-[#059669] hover:underline">Ottimate - AP Automation for Restaurants</a></p>
            <p>• <a href="https://craftable.com/" className="text-[#059669] hover:underline">Craftable - Food Cost Management Software</a></p>
            <p>• <a href="https://www.softwareadvice.com/retail/craftable-profile/" className="text-[#059669] hover:underline">Software Advice - Craftable Reviews</a></p>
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
