"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useRef } from "react";

export default function DaylightShiftArticle() {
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
      {/* Hero Section - Full Bleed */}
      <section className="relative h-[90vh] min-h-[600px] overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="/images/articles/day-party-crowd-skyline.jpg"
            alt="Rooftop day party with Manhattan skyline"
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
                Industry Trends
              </span>
              <span className="text-sm text-white/70">12 min read</span>
            </div>

            <h1
              className="font-[family-name:var(--font-serif)] text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-semibold text-white leading-[1.1] max-w-4xl"
              style={{ animation: "fade-in-up 0.8s ease forwards", animationDelay: "0.2s", opacity: 0 }}
            >
              The Daylight Shift
            </h1>

            <p
              className="mt-4 text-xl md:text-2xl text-white/80 max-w-2xl font-[family-name:var(--font-serif)]"
              style={{ animation: "fade-in-up 0.8s ease forwards", animationDelay: "0.3s", opacity: 0 }}
            >
              How Day Parties, Breweries, and Live Music Venues Are Rewriting Hospitality Revenue in 2026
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
      <section className="bg-neutral-900 py-12 md:py-16">
        <div className="mx-auto max-w-6xl px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
            {[
              { value: "478%", label: "Coffee clubbing events YOY growth" },
              { value: "1,800%", label: "Growth in Houston market" },
              { value: "38%", label: "Snooze A.M. Eatery sales growth" },
              { value: "30%", label: "Revenue lift from outdoor seating" },
            ].map((stat, i) => (
              <div key={i} className="text-center">
                <p
                  className="stat-number font-[family-name:var(--font-serif)] text-3xl md:text-4xl lg:text-5xl font-semibold text-[#3ecf8e]"
                  style={{ transitionDelay: `${i * 0.1}s` }}
                >
                  {stat.value}
                </p>
                <p className="mt-2 text-xs md:text-sm text-neutral-400 leading-tight">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Intro Section */}
      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-3xl px-6">
          <p className="animate-on-scroll text-xl md:text-2xl text-neutral-600 leading-relaxed font-[family-name:var(--font-serif)]">
            The party is moving to daylight hours—and the numbers prove it. Traditional nightclubs are closing at alarming rates while daytime-focused concepts thrive. The hospitality operators capturing this moment are building revenue streams that traditional nightlife never offered.
          </p>

          <div className="section-divider mt-12 animate-on-scroll delay-100" />
        </div>
      </section>

      {/* Day Party Revolution */}
      <section className="pb-20 md:pb-28">
        <div className="mx-auto max-w-6xl px-6">
          <div className="animate-on-scroll">
            <p className="text-xs font-medium tracking-wider text-[#059669] uppercase">The Movement</p>
            <h2 className="mt-2 font-[family-name:var(--font-serif)] text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight">
              The Day Party Revolution
            </h2>
          </div>

          <div className="mt-12 grid md:grid-cols-2 gap-12 md:gap-16 items-center">
            <div className="animate-on-scroll delay-100">
              <p className="text-neutral-600 leading-relaxed mb-6">
                Every Sunday from May through September, <strong className="text-neutral-900">Azure Day Party</strong> transforms the Arlo Williamsburg rooftop in Brooklyn into what it calls the #1 rooftop experience in New York. Rising above Williamsburg with unobstructed Manhattan skyline views, Azure has become more than a party—it&apos;s a pillar in the New York scene.
              </p>
              <p className="text-neutral-600 leading-relaxed mb-6">
                House music lovers from around the globe gather for a curated lineup of world-class DJs spinning everything from afro and tech house to the tracks dominating the industry. The format works rain or shine; if weather forces a cancellation during the event, the party simply continues indoors.
              </p>
              <p className="text-neutral-600 leading-relaxed">
                Across Williamsburg, <strong className="text-neutral-900">Superior Ingredients</strong> operates at the iconic 74 Wythe Avenue. Their 5,000-square-foot multilevel rooftop hosts &quot;Sunny Side Up,&quot; a golden-hour series every Friday featuring feel-good house, disco, and soulful grooves against sweeping skyline views.
              </p>
            </div>

            <div className="image-reveal rounded-2xl overflow-hidden">
              <Image
                src="/images/articles/day-party-dj-rooftop.jpg"
                alt="DJ performing at rooftop day party"
                width={600}
                height={450}
                className="w-full h-auto"
              />
            </div>
          </div>

          {/* Chicago Scene */}
          <div className="mt-20 animate-on-scroll">
            <div className="bg-neutral-50 rounded-3xl p-8 md:p-12">
              <p className="text-xs font-medium tracking-wider text-[#059669] uppercase mb-4">Chicago Scene</p>
              <p className="text-neutral-600 leading-relaxed mb-6">
                Chicago&apos;s scene is equally vibrant. Auris&apos; beloved <strong className="text-neutral-900">&quot;DAY ONE&quot;</strong> party returns each New Year&apos;s Day at Prysm for 21 hours of house and techno featuring acts like Adam Beyer, pioneering Chicago house producer Derrick Carter, and Berlin techno breakout Kevin de Vries.
              </p>
              <p className="text-neutral-600 leading-relaxed">
                <strong className="text-neutral-900">The Chosen Few Picnic</strong> remains the nation&apos;s longest-running house music celebration, bringing fans to lakefront Jackson Park for a day of food, dancing, and the city&apos;s top DJs. SmartBar arranges parties every Sunday to extend the weekend, hosting internationally renowned names like Blessed Madonna and Mark Farina.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Pull Quote */}
      <section className="py-16 md:py-20 bg-neutral-900">
        <div className="mx-auto max-w-4xl px-6">
          <blockquote className="animate-on-scroll">
            <p className="font-[family-name:var(--font-serif)] text-2xl md:text-3xl lg:text-4xl text-white leading-relaxed">
              &quot;More presence, more intention, more joy. Gen Z is redefining what it means to go out, and they&apos;re turning to experiences that nourish the body and soul as much as they entertain.&quot;
            </p>
            <footer className="mt-8 flex items-center gap-4">
              <div className="w-12 h-0.5 bg-[#3ecf8e]" />
              <cite className="text-neutral-400 not-italic">
                Roseli Ilano, Eventbrite Head of Community
              </cite>
            </footer>
          </blockquote>
        </div>
      </section>

      {/* Why Daytime Works */}
      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-6">
          <div className="max-w-3xl">
            <p className="animate-on-scroll text-xs font-medium tracking-wider text-[#059669] uppercase">The Shift</p>
            <h2 className="animate-on-scroll mt-2 font-[family-name:var(--font-serif)] text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight">
              Why Daytime Works
            </h2>
            <p className="animate-on-scroll delay-100 mt-6 text-lg text-neutral-600 leading-relaxed">
              The shift isn&apos;t just cultural—it&apos;s generational. Gen Z is fundamentally redefining what &quot;a night out&quot; means, and their preferences are creating seismic shifts in how we gather.
            </p>
          </div>

          <div className="mt-16 grid md:grid-cols-3 gap-8">
            {[
              {
                title: "Soft Clubbing",
                desc: "Social dance events with DJ-driven vibes in non-traditional venues like cafes, fitness spaces, and galleries—emphasizing wellness and connection over heavy drinking.",
              },
              {
                title: "Morning Shows",
                desc: "Industry insiders see daytime shows as the next hot trend. Coffee shops hosting morning sets and late afternoon shows ending by 10pm are gaining traction.",
              },
              {
                title: "Global Format",
                desc: "Las Vegas pool clubs, Miami brunch parties, Ibiza day raves, Dubai day brunches—the format varies by market but the appeal is universal.",
              },
            ].map((item, i) => (
              <div
                key={i}
                className={`animate-on-scroll delay-${(i + 1) * 100} hover-lift rounded-2xl border border-neutral-200 p-8`}
              >
                <h3 className="font-[family-name:var(--font-serif)] text-xl font-semibold">{item.title}</h3>
                <p className="mt-4 text-neutral-600 leading-relaxed text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Revenue Streams */}
      <section className="py-20 md:py-28 bg-neutral-50">
        <div className="mx-auto max-w-6xl px-6">
          <div className="text-center max-w-2xl mx-auto">
            <p className="animate-on-scroll text-xs font-medium tracking-wider text-[#059669] uppercase">For Operators</p>
            <h2 className="animate-on-scroll mt-2 font-[family-name:var(--font-serif)] text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight">
              New Revenue Streams
            </h2>
            <p className="animate-on-scroll delay-100 mt-6 text-lg text-neutral-600">
              The day party model unlocks revenue opportunities that traditional nightlife can&apos;t match.
            </p>
          </div>

          <div className="mt-16 grid md:grid-cols-2 gap-6">
            {[
              {
                title: "Extended Operating Hours",
                stat: "$6B",
                statLabel: "Annual market for day-use services",
                desc: "A venue hosting Friday night events can now capture Sunday afternoon crowds—often entirely different customer bases.",
              },
              {
                title: "Higher F&B Margins",
                stat: "40%",
                statLabel: "Pint sales increase with food programs",
                desc: "Daytime guests aren't just drinking—they're eating. Saturday brunch is now restaurants' busiest daypart.",
              },
              {
                title: "Premium Day-Use Pricing",
                stat: "60-70%",
                statLabel: "Of nighttime rates with lower costs",
                desc: "Day-use revenue with lower staffing and security costs. Daytime guests stay 4-6 hours and spend on additional services.",
              },
              {
                title: "Weather Flexibility",
                stat: "$500K",
                statLabel: "Sales increase from $200K outdoor investment",
                desc: "Azure's rain-or-shine model shows how operators can protect revenue. Covered outdoor spaces are essential.",
              },
            ].map((item, i) => (
              <div
                key={i}
                className={`animate-on-scroll delay-${(i % 2) * 100} bg-white rounded-2xl p-8 md:p-10 hover-lift`}
              >
                <div className="flex items-start justify-between mb-6">
                  <h3 className="font-[family-name:var(--font-serif)] text-xl font-semibold">{item.title}</h3>
                  <div className="text-right">
                    <p className="text-2xl md:text-3xl font-semibold text-[#059669]">{item.stat}</p>
                    <p className="text-xs text-neutral-500 mt-1">{item.statLabel}</p>
                  </div>
                </div>
                <p className="text-neutral-600 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Breweries Section */}
      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-6">
          <div className="grid md:grid-cols-2 gap-12 md:gap-20 items-center">
            <div>
              <p className="animate-on-scroll text-xs font-medium tracking-wider text-[#059669] uppercase">Community Hubs</p>
              <h2 className="animate-on-scroll mt-2 font-[family-name:var(--font-serif)] text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight">
                Breweries as Destinations
              </h2>
              <p className="animate-on-scroll delay-100 mt-6 text-neutral-600 leading-relaxed">
                The craft beer segment faces headwinds—closures are outpacing openings—but the breweries thriving share a common strategy: they&apos;ve become destinations rather than tasting rooms.
              </p>
              <p className="animate-on-scroll delay-200 mt-4 text-neutral-600 leading-relaxed">
                Successful taprooms are transforming into community hubs featuring trivia nights, live music, and curated food programs. <strong className="text-neutral-900">The Brooklyn Brewery nearly doubled its weeknight revenue</strong> by introducing trivia games. The Tap Yard in Wisconsin reported a <strong className="text-neutral-900">30% revenue increase</strong> after adding entertainment options.
              </p>

              <div className="animate-on-scroll delay-300 mt-8 p-6 bg-neutral-50 rounded-xl">
                <p className="text-sm font-medium text-neutral-900 mb-2">Product Mix Evolution</p>
                <p className="text-sm text-neutral-600">
                  Non-alcoholic beer has seen <span className="text-[#059669] font-semibold">33.7% on-premise growth</span> year-over-year, with NA IPAs up over 170%. The lager renaissance is here after years of hazy IPA dominance.
                </p>
              </div>
            </div>

            <div className="animate-on-scroll">
              <div className="space-y-4">
                {[
                  { label: "Food program impact on pint sales", value: "+40%" },
                  { label: "Brooklyn Brewery weeknight revenue", value: "2x" },
                  { label: "The Tap Yard revenue after games", value: "+30%" },
                  { label: "NA beer on-premise growth YOY", value: "+33.7%" },
                ].map((stat, i) => (
                  <div
                    key={i}
                    className="flex items-center justify-between p-4 bg-neutral-50 rounded-xl"
                    style={{ transitionDelay: `${i * 0.1}s` }}
                  >
                    <span className="text-sm text-neutral-600">{stat.label}</span>
                    <span className="text-lg font-semibold text-[#059669]">{stat.value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Games Section */}
      <section className="py-20 md:py-28 bg-neutral-900 text-white">
        <div className="mx-auto max-w-6xl px-6">
          <div className="text-center max-w-2xl mx-auto">
            <p className="animate-on-scroll text-xs font-medium tracking-wider text-[#3ecf8e] uppercase">Revenue Multiplier</p>
            <h2 className="animate-on-scroll mt-2 font-[family-name:var(--font-serif)] text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight">
              The Games Advantage
            </h2>
            <p className="animate-on-scroll delay-100 mt-6 text-lg text-neutral-400">
              Adding games isn&apos;t novelty—it&apos;s proven revenue multiplication. A 20-minute dart game equals one to two more drinks.
            </p>
          </div>

          <div className="mt-16 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { stat: "82%", label: "Americans visited an eatertainment venue" },
              { stat: "2x", label: "Brooklyn Brewery weeknight revenue with trivia" },
              { stat: "30%", label: "Revenue increase at The Tap Yard" },
              { stat: "20min", label: "Dart game = 1-2 more drinks" },
            ].map((item, i) => (
              <div
                key={i}
                className={`animate-on-scroll delay-${(i + 1) * 100} text-center p-6 rounded-2xl border border-neutral-800`}
              >
                <p className="stat-number font-[family-name:var(--font-serif)] text-4xl md:text-5xl font-semibold text-[#3ecf8e]">
                  {item.stat}
                </p>
                <p className="mt-3 text-sm text-neutral-400">{item.label}</p>
              </div>
            ))}
          </div>

          <div className="mt-16 animate-on-scroll">
            <p className="text-neutral-300 leading-relaxed max-w-3xl mx-auto text-center">
              Competitive socializing formats—shuffleboard, interactive darts, axe-throwing, boutique bowling—are booming because they meet fundamental needs: group interaction, gamified fun, and Instagram-ready moments driving word-of-mouth growth.
            </p>
          </div>
        </div>
      </section>

      {/* Outdoor Seating */}
      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-6">
          <div className="max-w-3xl">
            <p className="animate-on-scroll text-xs font-medium tracking-wider text-[#059669] uppercase">Strategic Asset</p>
            <h2 className="animate-on-scroll mt-2 font-[family-name:var(--font-serif)] text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight">
              Outdoor Space as Core Strategy
            </h2>
          </div>

          <div className="mt-12 grid md:grid-cols-3 gap-8">
            <div className="animate-on-scroll md:col-span-2">
              <p className="text-neutral-600 leading-relaxed mb-6">
                Outdoor seating has shifted from amenity to strategic necessity. Heading into 2026, covered outdoor dining isn&apos;t an add-on—it&apos;s core business strategy.
              </p>
              <p className="text-neutral-600 leading-relaxed mb-6">
                The revenue impact is substantial. A simple deck or patio can increase revenue by up to <strong className="text-neutral-900">30%</strong>. Research found up to <strong className="text-neutral-900">250% return</strong> on outdoor seating investments. During peak hours, additional patio seating accommodates more customers, reduces wait times, and boosts sales through higher table turns.
              </p>
              <p className="text-neutral-600 leading-relaxed">
                Consumer demand is clear: <strong className="text-neutral-900">seven in ten customers</strong> prefer having an outdoor dining option, and 77% are more likely to dine in outdoor spaces with proper ventilation and social spacing.
              </p>
            </div>

            <div className="animate-on-scroll delay-100 bg-[#059669] text-white rounded-2xl p-8 flex flex-col justify-center">
              <p className="text-5xl md:text-6xl font-[family-name:var(--font-serif)] font-semibold">70%</p>
              <p className="mt-2 text-white/80">of customers prefer outdoor dining options</p>
            </div>
          </div>
        </div>
      </section>

      {/* Conclusion */}
      <section className="py-20 md:py-28 border-t border-neutral-100">
        <div className="mx-auto max-w-3xl px-6">
          <h2 className="animate-on-scroll font-[family-name:var(--font-serif)] text-3xl sm:text-4xl font-semibold tracking-tight">
            Putting It Together
          </h2>

          <div className="animate-on-scroll delay-100 mt-10 space-y-6">
            {[
              { title: "Capture daytime demand", desc: "Through dedicated day parties, brunch programming, or golden-hour events—serve customers who won't be there at midnight." },
              { title: "Build community through recurring programming", desc: "Trivia nights, live music schedules, and Sunday afternoon series transform casual visitors into regulars." },
              { title: "Maximize outdoor space", desc: "Invest in making patios year-round usable. Weather flexibility protects against uncertainty." },
              { title: "Add games strategically", desc: "Start with low-cost options that extend dwell time, then measure impact before scaling up." },
              { title: "Design for experience, not transaction", desc: "Every element should answer: what makes this worth leaving home for?" },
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

          <div className="animate-on-scroll delay-200 mt-16 p-8 bg-neutral-900 rounded-2xl text-center">
            <p className="font-[family-name:var(--font-serif)] text-2xl md:text-3xl text-white">
              The sun is up. The opportunity is now.
            </p>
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
      <section className="py-20 md:py-28 bg-neutral-50">
        <div className="mx-auto max-w-3xl px-6 text-center">
          <h2 className="font-[family-name:var(--font-serif)] text-2xl sm:text-3xl font-semibold tracking-tight">
            Want more hospitality finance insights?
          </h2>
          <p className="mt-4 text-neutral-600">
            Explore our library of expert articles on revenue optimization, budgeting, and financial strategy.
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
