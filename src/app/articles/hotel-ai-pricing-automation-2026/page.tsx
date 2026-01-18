"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useRef } from "react";

export default function HotelAIPricingArticle() {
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
      {/* Article Header */}
      <section className="pt-12 pb-8 md:pt-16 md:pb-12">
        <div className="mx-auto max-w-3xl px-6">
          <Link
            href="/articles"
            className="inline-flex items-center gap-2 text-sm text-neutral-500 hover:text-[#059669] transition-colors mb-8"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 16l-4-4m0 0l4-4m-4 4h18" />
            </svg>
            Back to Articles
          </Link>

          <div className="flex items-center gap-3 mb-6">
            <span className="inline-flex items-center rounded-full bg-[#3ecf8e]/10 px-4 py-1.5 text-xs font-semibold text-[#059669]">
              Hotel Technology
            </span>
            <span className="text-sm text-neutral-400">11 min read</span>
          </div>

          <h1 className="font-[family-name:var(--font-serif)] text-3xl sm:text-4xl md:text-5xl font-semibold text-neutral-900 leading-[1.15] tracking-tight">
            The AI Revenue Revolution
          </h1>

          <p className="mt-6 text-lg md:text-xl text-neutral-600 leading-relaxed">
            How Automated Pricing Intelligence Is Transforming Hotel Revenue Management in 2026
          </p>

          <div className="mt-6 flex items-center gap-4 text-sm text-neutral-400">
            <span>Hospitality Advisor</span>
            <span>·</span>
            <time>January 17, 2026</time>
          </div>
        </div>
      </section>

      {/* Featured Image */}
      <section className="pb-12 md:pb-16">
        <div className="mx-auto max-w-4xl px-6">
          <div className="rounded-2xl overflow-hidden shadow-xl shadow-neutral-200/50">
            <Image
              src="https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1600&q=80"
              alt="Modern hotel lobby with technology"
              width={1200}
              height={675}
              className="w-full h-auto"
              priority
            />
          </div>
        </div>
      </section>

      {/* Stats Bar */}
      <section className="bg-neutral-100 py-12 md:py-16 border-y border-neutral-200">
        <div className="mx-auto max-w-6xl px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
            {[
              { value: "52%", label: "Independent hotels using AI pricing" },
              { value: "35%", label: "Revenue increase potential" },
              { value: "50%", label: "Workload reduction with AI" },
              { value: "20%", label: "Forecasting accuracy improvement" },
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
      <section className="py-16 md:py-20">
        <div className="mx-auto max-w-3xl px-6">
          <p className="animate-on-scroll text-xl md:text-2xl text-neutral-600 leading-relaxed font-[family-name:var(--font-serif)]">
            Hotels are entering a new era of revenue management—one defined not by dashboards and manual overrides, but by adaptive systems that learn in real time. If 2025 was the year of BI dashboards, 2026 is the year pricing moves from reporting to prediction.
          </p>
          <div className="section-divider mt-12 animate-on-scroll delay-100" />
        </div>
      </section>

      {/* The Shift */}
      <section className="pb-12 md:pb-16">
        <div className="mx-auto max-w-6xl px-6">
          <div className="animate-on-scroll">
            <p className="text-xs font-medium tracking-wider text-[#059669] uppercase">The Transformation</p>
            <h2 className="mt-2 font-[family-name:var(--font-serif)] text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight">
              From Reactive to Predictive
            </h2>
          </div>

          <div className="mt-12 grid md:grid-cols-2 gap-12 md:gap-16 items-center">
            <div className="animate-on-scroll delay-100">
              <p className="text-neutral-600 leading-relaxed mb-6">
                According to Revinate, <strong className="text-neutral-900">52% of independent properties</strong> now use some form of AI or decision automation for pricing. This isn&apos;t a trend—it&apos;s the new baseline.
              </p>
              <p className="text-neutral-600 leading-relaxed mb-6">
                Gartner estimates that AI-driven automation can reduce routine revenue management workloads by <strong className="text-neutral-900">up to 50%</strong>. That&apos;s 20-30 hours a month that can be reinvested into strategic, growth-focused work instead of manual rate adjustments.
              </p>
              <p className="text-neutral-600 leading-relaxed">
                A McKinsey report found that companies leveraging AI in revenue decisions saw <strong className="text-neutral-900">5–15% revenue improvement</strong> within months. Hotels implementing AI-driven forecasting have reported accuracy improvements of roughly 20% compared to legacy models.
              </p>
            </div>

            <div className="image-reveal rounded-2xl overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=800&q=80"
                alt="Hotel revenue management dashboard"
                width={600}
                height={450}
                className="w-full h-auto"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Diamo Feature */}
      <section className="py-16 md:py-20 bg-neutral-50">
        <div className="mx-auto max-w-6xl px-6">
          <div className="grid md:grid-cols-2 gap-12 md:gap-16 items-center">
            <div className="order-2 md:order-1">
              <div className="animate-on-scroll bg-white rounded-2xl p-8 shadow-sm">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#3ecf8e] to-[#059669] flex items-center justify-center text-white font-bold text-xl">
                    D
                  </div>
                  <div>
                    <h3 className="font-[family-name:var(--font-serif)] text-xl font-semibold">Diamo.ai</h3>
                    <p className="text-sm text-neutral-500">AI Revenue Platform for Independent Hotels</p>
                  </div>
                </div>

                <p className="text-neutral-600 leading-relaxed mb-6">
                  <a href="https://www.diamo.ai" className="text-[#059669] hover:underline font-medium">Diamo</a> combines automated room pricing, digital marketing, booking engine, and expert revenue support in one platform—empowering smaller properties to compete without enterprise-level costs.
                </p>

                <div className="space-y-3 mb-6">
                  {[
                    "AI copilot analyzes competitor rates in real time",
                    "Updates prices hourly based on market conditions",
                    "Leverages historical PMS data for smarter decisions",
                    "Live in one week, results visible in 6 weeks",
                  ].map((feature, i) => (
                    <div key={i} className="flex items-start gap-2">
                      <svg className="w-4 h-4 text-[#3ecf8e] mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span className="text-sm text-neutral-600">{feature}</span>
                    </div>
                  ))}
                </div>

                <div className="p-4 bg-[#3ecf8e]/10 rounded-xl">
                  <p className="text-sm text-neutral-700">
                    <strong className="text-[#059669]">Results:</strong> Hotels using Diamo can increase revenue by up to 35% while reducing third-party commission costs through increased direct bookings.
                  </p>
                </div>
              </div>
            </div>

            <div className="order-1 md:order-2">
              <p className="animate-on-scroll text-xs font-medium tracking-wider text-[#059669] uppercase">Platform Spotlight</p>
              <h2 className="animate-on-scroll mt-2 font-[family-name:var(--font-serif)] text-3xl sm:text-4xl font-semibold tracking-tight">
                The Digital Revenue Manager
              </h2>
              <p className="animate-on-scroll delay-100 mt-6 text-neutral-600 leading-relaxed">
                Diamo was designed as a &quot;digital revenue manager&quot; for hotels that cannot afford to hire one. Spun out of hotel management company Life House, the platform raised $4 million in seed funding led by Thayer Ventures to expand globally.
              </p>
              <p className="animate-on-scroll delay-200 mt-4 text-neutral-600 leading-relaxed">
                Their <strong className="text-neutral-900">Andi AI Copilot</strong> automates revenue strategy configuration by analyzing competitor rates, leveraging historical property data, and continuously monitoring performance to maximize revenue outcomes—updating prices every hour.
              </p>
              <p className="animate-on-scroll delay-300 mt-4 text-neutral-600 leading-relaxed">
                The platform focuses on properties under 150 rooms—particularly owner-operated hotels and small teams—addressing the technology and resource constraints that make it difficult to compete with larger brands and OTAs.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Invisible Hospitality */}
      <section className="py-16 md:py-20">
        <div className="mx-auto max-w-6xl px-6">
          <div className="max-w-3xl">
            <p className="animate-on-scroll text-xs font-medium tracking-wider text-[#059669] uppercase">Industry Movement</p>
            <h2 className="animate-on-scroll mt-2 font-[family-name:var(--font-serif)] text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight">
              The Rise of &quot;Invisible Hospitality&quot;
            </h2>
            <p className="animate-on-scroll delay-100 mt-6 text-lg text-neutral-600 leading-relaxed">
              Revival Hotels trademarked &quot;Invisible Hospitality™&quot; to describe their tech-enabled approach—delivering high-touch guest experiences with minimal staff through automated check-ins, messaging, access, and support.
            </p>
          </div>

          <div className="mt-16 grid md:grid-cols-3 gap-8">
            {[
              {
                stat: "50%",
                label: "Operating Cost Reduction",
                desc: "Revival Hotels reduced variable operating costs by over 50% through streamlined, tech-enabled operations.",
              },
              {
                stat: "65%",
                label: "Guest Preference",
                desc: "Research projects that 65% of hotel guests will prefer hotels with smart room features by 2026.",
              },
              {
                stat: "25%",
                label: "Efficiency Increase",
                desc: "Gartner predicts organizations blending human expertise with AI will see 25% efficiency gains.",
              },
            ].map((item, i) => (
              <div
                key={i}
                className={`animate-on-scroll delay-${(i + 1) * 100} text-center p-8 rounded-2xl border border-neutral-200 hover-lift`}
              >
                <p className="text-5xl md:text-6xl font-[family-name:var(--font-serif)] font-semibold text-[#059669]">{item.stat}</p>
                <p className="mt-4 font-semibold text-neutral-900">{item.label}</p>
                <p className="mt-2 text-sm text-neutral-600 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>

          <div className="mt-16 animate-on-scroll">
            <div className="bg-neutral-50 border border-neutral-200 rounded-2xl p-8 md:p-12">
              <p className="text-lg text-neutral-700 leading-relaxed max-w-3xl">
                &quot;We use advanced technology so our staff can serve you as if technology doesn&apos;t exist.&quot; This is the positioning for 2026&apos;s most sophisticated properties—hiding complexity to deliver seamless experiences.
              </p>
              <p className="mt-4 text-sm text-neutral-500">— 2026 Hospitality Trend Prediction</p>
            </div>
          </div>
        </div>
      </section>

      {/* Pull Quote */}
      <section className="py-16 md:py-20 bg-neutral-50">
        <div className="mx-auto max-w-4xl px-6">
          <blockquote className="animate-on-scroll">
            <p className="font-[family-name:var(--font-serif)] text-2xl md:text-3xl lg:text-4xl text-neutral-900 leading-relaxed">
              &quot;The single process our AI will disrupt most is how hotels make commercial decisions… not just visualizing decisions but actually making them.&quot;
            </p>
            <footer className="mt-8 flex items-center gap-4">
              <div className="w-12 h-0.5 bg-[#3ecf8e]" />
              <cite className="text-neutral-500 not-italic">
                Adam Harris, Cloudbeds CEO
              </cite>
            </footer>
          </blockquote>
        </div>
      </section>

      {/* How AI Pricing Works */}
      <section className="py-16 md:py-20">
        <div className="mx-auto max-w-6xl px-6">
          <div className="text-center max-w-2xl mx-auto">
            <p className="animate-on-scroll text-xs font-medium tracking-wider text-[#059669] uppercase">The Technology</p>
            <h2 className="animate-on-scroll mt-2 font-[family-name:var(--font-serif)] text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight">
              How AI Pricing Actually Works
            </h2>
            <p className="animate-on-scroll delay-100 mt-6 text-lg text-neutral-600">
              Modern AI revenue management systems go far beyond simple rule-based pricing. Here&apos;s what the technology actually does.
            </p>
          </div>

          <div className="mt-16 grid md:grid-cols-2 gap-8">
            {[
              {
                title: "Real-Time Competitor Analysis",
                desc: "AI systems continuously monitor competitor rates across all channels, adjusting your pricing based on market positioning—not just once daily, but hourly.",
                icon: (
                  <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                  </svg>
                ),
              },
              {
                title: "Demand Forecasting",
                desc: "Machine learning models incorporate far more variables than legacy systems, detecting anomalies and predicting demand patterns before they distort projections.",
                icon: (
                  <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                  </svg>
                ),
              },
              {
                title: "Automated A/B Testing",
                desc: "AI-enabled platforms run automated tests on cancellation policies, length-of-stay restrictions, rate fences, and direct-channel incentives.",
                icon: (
                  <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
                  </svg>
                ),
              },
              {
                title: "Displacement Analysis",
                desc: "Hotels are seeing 19% increases in group revenue through more accurate displacement decisions—AI helps determine when to accept group business vs. holding for transient.",
                icon: (
                  <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 6l3 1m0 0l-3 9a5.002 5.002 0 006.001 0M6 7l3 9M6 7l6-2m6 2l3-1m-3 1l-3 9a5.002 5.002 0 006.001 0M18 7l3 9m-3-9l-6-2m0-2v2m0 16V5m0 16H9m3 0h3" />
                  </svg>
                ),
              },
              {
                title: "Historical Pattern Recognition",
                desc: "Systems leverage your property&apos;s PMS data to understand booking patterns, seasonality, and guest behavior unique to your hotel.",
                icon: (
                  <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                ),
              },
              {
                title: "Collaborative Learning",
                desc: "The next generation of AI learns from real operator decisions and adapts over time—pricing systems that get smarter the more you use them.",
                icon: (
                  <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                ),
              },
            ].map((item, i) => (
              <div
                key={i}
                className={`animate-on-scroll delay-${(i % 2 + 1) * 100} border border-neutral-200 rounded-2xl p-6 hover-lift`}
              >
                <div className="w-12 h-12 rounded-xl bg-[#3ecf8e]/10 flex items-center justify-center text-[#059669]">
                  {item.icon}
                </div>
                <h3 className="mt-4 font-[family-name:var(--font-serif)] text-xl font-semibold">{item.title}</h3>
                <p className="mt-3 text-neutral-600 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Human + AI */}
      <section className="py-16 md:py-20 bg-neutral-50">
        <div className="mx-auto max-w-6xl px-6">
          <div className="grid md:grid-cols-2 gap-12 md:gap-16 items-center">
            <div>
              <p className="animate-on-scroll text-xs font-medium tracking-wider text-[#059669] uppercase">The Balance</p>
              <h2 className="animate-on-scroll mt-2 font-[family-name:var(--font-serif)] text-3xl sm:text-4xl font-semibold tracking-tight text-neutral-900">
                Human + AI: The Winning Combination
              </h2>
              <p className="animate-on-scroll delay-100 mt-6 text-neutral-600 leading-relaxed">
                The future of AI hotel pricing is not about removing human judgment—it&apos;s about making that judgment easier to execute consistently. A study in the International Journal of Hospitality Management found that human revenue managers <strong className="text-neutral-900">outperformed AI systems by 12%</strong> in scenarios involving complex market dynamics and unexpected events.
              </p>
              <p className="animate-on-scroll delay-200 mt-4 text-neutral-600 leading-relaxed">
                Gartner predicts that in 2025, organizations blending human expertise with AI will see a <strong className="text-neutral-900">25% increase in operational efficiency</strong> and customer satisfaction compared to those relying solely on either humans or AI.
              </p>

              <div className="animate-on-scroll delay-300 mt-8 p-6 bg-white border border-neutral-200 rounded-xl">
                <p className="text-sm text-neutral-600">
                  <strong className="text-[#059669]">The key insight:</strong> AI handles the routine decisions at scale. Humans focus on strategy, exceptions, and the nuanced situations where experience matters most.
                </p>
              </div>
            </div>

            <div className="image-reveal rounded-2xl overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80"
                alt="Revenue management analytics"
                width={600}
                height={450}
                className="w-full h-auto"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Platform Comparison */}
      <section className="py-16 md:py-20">
        <div className="mx-auto max-w-6xl px-6">
          <div className="max-w-3xl">
            <p className="animate-on-scroll text-xs font-medium tracking-wider text-[#059669] uppercase">Market Landscape</p>
            <h2 className="animate-on-scroll mt-2 font-[family-name:var(--font-serif)] text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight">
              AI Revenue Platforms to Watch
            </h2>
            <p className="animate-on-scroll delay-100 mt-6 text-lg text-neutral-600 leading-relaxed">
              The AI revenue management space is expanding rapidly. Here are the key players serving different segments of the market.
            </p>
          </div>

          <div className="mt-16 grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                name: "Diamo",
                focus: "Independent Hotels <150 rooms",
                highlight: "All-in-one: pricing + marketing + booking engine",
                url: "diamo.ai",
              },
              {
                name: "Atomize",
                focus: "Mid-market properties",
                highlight: "Real-time pricing optimization",
                url: "atomize.com",
              },
              {
                name: "Cloudbeds",
                focus: "Independent hotels globally",
                highlight: "Integrated PMS + revenue management",
                url: "cloudbeds.com",
              },
              {
                name: "Duetto",
                focus: "Enterprise hotels & casinos",
                highlight: "Open pricing architecture",
                url: "duettocloud.com",
              },
              {
                name: "IDeaS",
                focus: "Large hotel groups",
                highlight: "Advanced analytics & forecasting",
                url: "ideas.com",
              },
              {
                name: "Ampliphi",
                focus: "Mid-market hotels",
                highlight: "AI-powered rate strategy",
                url: "ampliphi.ai",
              },
            ].map((platform, i) => (
              <div
                key={i}
                className={`animate-on-scroll delay-${(i % 3 + 1) * 100} bg-neutral-50 rounded-2xl p-6 hover-lift`}
              >
                <h3 className="font-[family-name:var(--font-serif)] text-lg font-semibold">{platform.name}</h3>
                <p className="mt-2 text-sm text-[#059669] font-medium">{platform.focus}</p>
                <p className="mt-3 text-sm text-neutral-600">{platform.highlight}</p>
                <p className="mt-4 text-xs text-neutral-400">{platform.url}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Action Items */}
      <section className="py-16 md:py-20 border-t border-neutral-100">
        <div className="mx-auto max-w-3xl px-6">
          <h2 className="animate-on-scroll font-[family-name:var(--font-serif)] text-3xl sm:text-4xl font-semibold tracking-tight">
            Getting Started with AI Pricing
          </h2>

          <div className="animate-on-scroll delay-100 mt-10 space-y-6">
            {[
              { title: "Audit your current process", desc: "Document how much time you spend on manual rate adjustments. That's your potential savings baseline—typically 20-30 hours monthly." },
              { title: "Evaluate your property size", desc: "Under 150 rooms? Look at platforms like Diamo designed for independents. Larger properties may need enterprise solutions." },
              { title: "Start with pricing, expand from there", desc: "Most platforms can be live within a week. Add marketing automation and booking engine optimization as you see results." },
              { title: "Keep humans in the loop", desc: "Use AI for routine decisions at scale. Reserve your expertise for strategy, exceptions, and complex market dynamics." },
              { title: "Measure results over a full season", desc: "Expect noticeable improvements within 6 weeks, but maximum benefits typically become clear over 3-4 months." },
            ].map((item, i) => (
              <div key={i} className="flex gap-4">
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-[#3ecf8e]/10 flex items-center justify-center">
                  <span className="text-sm font-semibold text-[#059669]">{i + 1}</span>
                </div>
                <div>
                  <p className="font-semibold text-neutral-900">{item.title}</p>
                  <p className="mt-1 text-neutral-600">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="animate-on-scroll delay-200 mt-16 p-8 bg-[#059669]/10 border border-[#059669]/20 rounded-2xl text-center">
            <p className="font-[family-name:var(--font-serif)] text-2xl md:text-3xl text-neutral-900">
              2026 is the year pricing moves<br />from reporting to prediction.
            </p>
          </div>
        </div>
      </section>

      {/* Sources */}
      <section className="py-12 border-t border-neutral-100 bg-neutral-50">
        <div className="mx-auto max-w-3xl px-6">
          <p className="text-xs font-medium tracking-wider text-neutral-400 uppercase mb-4">Sources</p>
          <div className="text-sm text-neutral-500 space-y-2">
            <p>• <a href="https://www.diamo.ai" className="text-[#059669] hover:underline">Diamo.ai - AI Revenue Platform</a></p>
            <p>• <a href="https://hoteltechnologynews.com/2025/11/how-ai-will-rewrite-hotel-revenue-management-systems-in-2026/" className="text-[#059669] hover:underline">Hotel Technology News - How AI Will Rewrite Revenue Management</a></p>
            <p>• <a href="https://www.hospitalitynet.org/opinion/4130285.html" className="text-[#059669] hover:underline">Hospitality Net - 2026 Pricing Trends</a></p>
            <p>• <a href="https://www.akia.com/case-studies/revival-hotels-is-pioneering-invisible-hospitality-with-akias-guest-journey-platform" className="text-[#059669] hover:underline">Akia - Revival Hotels Invisible Hospitality Case Study</a></p>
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
            Ready to automate your revenue strategy?
          </h2>
          <p className="mt-4 text-neutral-600">
            Explore more hospitality technology and revenue strategies in our article library.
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
