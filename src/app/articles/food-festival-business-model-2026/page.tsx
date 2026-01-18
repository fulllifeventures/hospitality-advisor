"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useRef } from "react";

export default function FoodFestivalArticle() {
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
            src="https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=1600&q=80"
            alt="Food festival with crowds and food stalls"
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
                Events Strategy
              </span>
              <span className="text-sm text-white/70">13 min read</span>
            </div>

            <h1
              className="font-[family-name:var(--font-serif)] text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-semibold text-white leading-[1.1] max-w-4xl"
              style={{ animation: "fade-in-up 0.8s ease forwards", animationDelay: "0.2s", opacity: 0 }}
            >
              Food Festivals Are Big Business
            </h1>

            <p
              className="mt-4 text-xl md:text-2xl text-white/80 max-w-2xl font-[family-name:var(--font-serif)]"
              style={{ animation: "fade-in-up 0.8s ease forwards", animationDelay: "0.3s", opacity: 0 }}
            >
              Taco Fests, Seafood Festivals, and the Revenue Model That&apos;s Creating Multi-Million Dollar Events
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
              { value: "$18.6M", label: "Charleston Wine+Food economic impact" },
              { value: "$189.5B", label: "Global sponsorship spending by 2030" },
              { value: "$5M", label: "Sweet Martha's single-fair revenue" },
              { value: "500%", label: "Vendor income increase with training" },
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
            Everyone&apos;s looking for fun activities and events to go to. Food festivals have become popular events for municipalities to generate much-needed revenue—and savvy hospitality operators are building multi-million dollar businesses around taco fests, seafood festivals, wine events, and culinary celebrations.
          </p>
          <div className="section-divider mt-12 animate-on-scroll delay-100" />
        </div>
      </section>

      {/* The Opportunity */}
      <section className="pb-20 md:pb-28">
        <div className="mx-auto max-w-6xl px-6">
          <div className="animate-on-scroll">
            <p className="text-xs font-medium tracking-wider text-[#059669] uppercase">The Opportunity</p>
            <h2 className="mt-2 font-[family-name:var(--font-serif)] text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight">
              Economic Engines for Communities
            </h2>
          </div>

          <div className="mt-12 grid md:grid-cols-2 gap-12 md:gap-16 items-center">
            <div className="animate-on-scroll delay-100">
              <p className="text-neutral-600 leading-relaxed mb-6">
                Food festivals are economic engines for their host communities—they draw thousands of visitors, create jobs, and inject significant spending into local businesses. The <strong className="text-neutral-900">Charleston Wine + Food Festival</strong> contributed an estimated <strong className="text-neutral-900">$18.6 million</strong> to the Charleston area economy in a single year.
              </p>
              <p className="text-neutral-600 leading-relaxed mb-6">
                The <strong className="text-neutral-900">New York City Wine and Food Festival</strong> has generated more than $14.8 million for charitable causes, with 100% of net proceeds supporting its mission. A Welsh government evaluation showed festival visitors spent £3.82 million locally, with an additional £3.7 million from visitors outside the region.
              </p>
              <p className="text-neutral-600 leading-relaxed">
                At the vendor level, success stories are equally impressive. <strong className="text-neutral-900">Sweet Martha&apos;s Cookie Jar</strong> grossed nearly $5 million in sales during a single Minnesota State Fair season. Another vendor jumped from $928,000 to $1.5 million in revenue over two years by refining their offering.
              </p>
            </div>

            <div className="image-reveal rounded-2xl overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=800&q=80"
                alt="Delicious festival food"
                width={600}
                height={450}
                className="w-full h-auto"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Festival Types */}
      <section className="py-20 md:py-28 bg-neutral-50">
        <div className="mx-auto max-w-6xl px-6">
          <div className="text-center max-w-2xl mx-auto">
            <p className="animate-on-scroll text-xs font-medium tracking-wider text-[#059669] uppercase">Festival Concepts</p>
            <h2 className="animate-on-scroll mt-2 font-[family-name:var(--font-serif)] text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight">
              Find Your Niche
            </h2>
            <p className="animate-on-scroll delay-100 mt-6 text-lg text-neutral-600">
              The most successful food festivals focus on a clear theme that resonates with their target audience and showcases local culinary talent.
            </p>
          </div>

          <div className="mt-16 grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                type: "Taco Festivals",
                desc: "High-energy events celebrating street food culture. Often feature competitions, live music, and lucha libre entertainment.",
                appeal: "Millennials & Gen Z, families",
                image: "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=400&q=80",
              },
              {
                type: "Seafood Festivals",
                desc: "Coastal community staples showcasing regional catches. Oyster roasts, crab boils, and shrimp festivals drive tourism.",
                appeal: "Foodies, tourists, locals",
                image: "https://images.unsplash.com/photo-1559339352-11d035aa65de?w=400&q=80",
              },
              {
                type: "Wine & Food Festivals",
                desc: "Premium experiences pairing local wines with chef-driven cuisine. Higher ticket prices, upscale demographics.",
                appeal: "Affluent adults 30-55",
                image: "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?w=400&q=80",
              },
              {
                type: "BBQ & Smoke Fests",
                desc: "Competition-style events with pitmaster showcases. Strong merchandise and branded sauce sales opportunities.",
                appeal: "Families, BBQ enthusiasts",
                image: "https://images.unsplash.com/photo-1529193591184-b1d58069ecdd?w=400&q=80",
              },
              {
                type: "Cultural Food Fests",
                desc: "Celebrating specific cuisines—Greek, Italian, Asian, Caribbean. Deep community ties and authentic experiences.",
                appeal: "Cultural communities, adventurous eaters",
                image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=400&q=80",
              },
              {
                type: "Street Food Markets",
                desc: "Night market formats with diverse vendors. Lower barrier to entry, high foot traffic, repeatable programming.",
                appeal: "Urban dwellers, date nights",
                image: "https://images.unsplash.com/photo-1555992336-fb0d29498b13?w=400&q=80",
              },
            ].map((item, i) => (
              <div
                key={i}
                className={`animate-on-scroll delay-${(i % 3 + 1) * 100} bg-white rounded-2xl overflow-hidden hover-lift`}
              >
                <Image
                  src={item.image}
                  alt={item.type}
                  width={400}
                  height={200}
                  className="w-full h-40 object-cover"
                />
                <div className="p-6">
                  <h3 className="font-[family-name:var(--font-serif)] text-xl font-semibold">{item.type}</h3>
                  <p className="mt-3 text-sm text-neutral-600 leading-relaxed">{item.desc}</p>
                  <p className="mt-3 text-xs text-[#059669]"><strong>Target:</strong> {item.appeal}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Revenue Model */}
      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-6">
          <div className="max-w-3xl">
            <p className="animate-on-scroll text-xs font-medium tracking-wider text-[#059669] uppercase">The Business Model</p>
            <h2 className="animate-on-scroll mt-2 font-[family-name:var(--font-serif)] text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight">
              Multiple Revenue Streams
            </h2>
            <p className="animate-on-scroll delay-100 mt-6 text-lg text-neutral-600 leading-relaxed">
              A healthy festival budget blends four main revenue streams: ticket sales, sponsorships, vendor fees, and ancillary sales. The key is balancing them without compromising the attendee experience.
            </p>
          </div>

          <div className="mt-16 grid md:grid-cols-2 gap-8">
            {[
              {
                stream: "Ticket Sales",
                percentage: "40-50%",
                desc: "General admission, VIP packages, early bird pricing, and day-of sales form your revenue foundation.",
                tactics: ["Tiered pricing", "Early bird discounts", "VIP experiences", "Group packages"],
              },
              {
                stream: "Sponsorships",
                percentage: "25-35%",
                desc: "Corporate sponsors are high-margin and directly offset fixed costs. Global sponsorship spending is projected to reach $189.5B by 2030.",
                tactics: ["Title sponsors", "Category exclusivity", "Branded activations", "Media partnerships"],
              },
              {
                stream: "Vendor Fees",
                percentage: "15-25%",
                desc: "Booth fees, percentage of sales, or hybrid models. Balance fees with vendor success to build long-term relationships.",
                tactics: ["Flat booth fees", "Revenue share", "Premium locations", "Multi-year deals"],
              },
              {
                stream: "Ancillary Sales",
                percentage: "10-15%",
                desc: "Merchandise, on-site upgrades, premium experiences, and parking add incremental revenue.",
                tactics: ["Branded merch", "Premium seating", "Meet-the-chef", "Parking fees"],
              },
            ].map((item, i) => (
              <div
                key={i}
                className={`animate-on-scroll delay-${(i + 1) * 100} border border-neutral-200 rounded-2xl p-8 hover-lift`}
              >
                <div className="flex items-start justify-between mb-4">
                  <h3 className="font-[family-name:var(--font-serif)] text-xl font-semibold">{item.stream}</h3>
                  <span className="text-2xl font-semibold text-[#059669]">{item.percentage}</span>
                </div>
                <p className="text-neutral-600 leading-relaxed mb-4">{item.desc}</p>
                <div className="flex flex-wrap gap-2">
                  {item.tactics.map((tactic, j) => (
                    <span key={j} className="px-3 py-1 bg-neutral-100 text-xs rounded-full text-neutral-600">
                      {tactic}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Ticket Pricing Strategies */}
      <section className="py-20 md:py-28 bg-neutral-900 text-white">
        <div className="mx-auto max-w-6xl px-6">
          <div className="text-center max-w-2xl mx-auto">
            <p className="animate-on-scroll text-xs font-medium tracking-wider text-[#3ecf8e] uppercase">Pricing Strategy</p>
            <h2 className="animate-on-scroll mt-2 font-[family-name:var(--font-serif)] text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight">
              Tokens vs. All-You-Can-Eat
            </h2>
            <p className="animate-on-scroll delay-100 mt-6 text-lg text-neutral-400">
              The two dominant pricing models each have distinct advantages. Choose based on your festival&apos;s scale, audience, and operational capacity.
            </p>
          </div>

          <div className="mt-16 grid md:grid-cols-2 gap-8">
            {/* Tokens */}
            <div className="animate-on-scroll bg-neutral-800 rounded-2xl p-8">
              <div className="flex items-center gap-3 mb-6">
                <span className="w-12 h-12 rounded-full bg-[#3ecf8e] flex items-center justify-center text-xl">🎫</span>
                <div>
                  <h3 className="font-[family-name:var(--font-serif)] text-xl font-semibold">Token System</h3>
                  <p className="text-sm text-neutral-400">Pay-per-taste model</p>
                </div>
              </div>

              <div className="space-y-4 mb-6">
                <div className="flex items-start gap-3">
                  <span className="text-[#3ecf8e]">✓</span>
                  <p className="text-sm text-neutral-300">Physical tokens make transactions quick—faster than cash or cards</p>
                </div>
                <div className="flex items-start gap-3">
                  <span className="text-[#3ecf8e]">✓</span>
                  <p className="text-sm text-neutral-300">Pre-ordered token packages result in &quot;breakage&quot;—extra revenue from unused tokens</p>
                </div>
                <div className="flex items-start gap-3">
                  <span className="text-[#3ecf8e]">✓</span>
                  <p className="text-sm text-neutral-300">Standardizes pricing across vendors (e.g., 1 token = $1 or 1 small bite)</p>
                </div>
                <div className="flex items-start gap-3">
                  <span className="text-[#3ecf8e]">✓</span>
                  <p className="text-sm text-neutral-300">Naturally throttles consumption to prevent supply issues</p>
                </div>
              </div>

              <div className="p-4 bg-neutral-700 rounded-xl">
                <p className="text-sm text-neutral-300"><strong>Example:</strong> Taste of Chicago uses 14 tickets for $10, exchanged for food items</p>
              </div>
            </div>

            {/* All-You-Can-Eat */}
            <div className="animate-on-scroll delay-100 bg-neutral-800 rounded-2xl p-8">
              <div className="flex items-center gap-3 mb-6">
                <span className="w-12 h-12 rounded-full bg-[#3ecf8e] flex items-center justify-center text-xl">🍽️</span>
                <div>
                  <h3 className="font-[family-name:var(--font-serif)] text-xl font-semibold">All-You-Can-Eat</h3>
                  <p className="text-sm text-neutral-400">Premium unlimited model</p>
                </div>
              </div>

              <div className="space-y-4 mb-6">
                <div className="flex items-start gap-3">
                  <span className="text-[#3ecf8e]">✓</span>
                  <p className="text-sm text-neutral-300">Higher perceived value drives premium ticket prices</p>
                </div>
                <div className="flex items-start gap-3">
                  <span className="text-[#3ecf8e]">✓</span>
                  <p className="text-sm text-neutral-300">Simpler guest experience—no token management</p>
                </div>
                <div className="flex items-start gap-3">
                  <span className="text-yellow-400">⚠</span>
                  <p className="text-sm text-neutral-300">Must strictly limit attendance to match supply capacity</p>
                </div>
                <div className="flex items-start gap-3">
                  <span className="text-yellow-400">⚠</span>
                  <p className="text-sm text-neutral-300">Check local laws—unlimited alcohol may require extra provisions</p>
                </div>
              </div>

              <div className="p-4 bg-neutral-700 rounded-xl">
                <p className="text-sm text-neutral-300"><strong>Warning:</strong> One festival oversold unlimited tickets, ran out of beer, and faced legal issues around required food/water provisions</p>
              </div>
            </div>
          </div>

          <div className="mt-12 animate-on-scroll">
            <div className="bg-neutral-800 rounded-2xl p-8 text-center">
              <h3 className="font-[family-name:var(--font-serif)] text-xl font-semibold mb-4">The Hybrid Approach</h3>
              <p className="text-neutral-300 max-w-2xl mx-auto">
                <strong className="text-white">Taste of Williamsburg</strong> bundles admission with included tastings plus purchasable tokens: &quot;$25 for 4 food tastes and 2 drink tastes.&quot; Guests feel they&apos;re getting a deal with sampling included, while additional purchases drive incremental revenue.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Sponsorship Deep Dive */}
      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-6">
          <div className="grid md:grid-cols-2 gap-12 md:gap-20 items-center">
            <div>
              <p className="animate-on-scroll text-xs font-medium tracking-wider text-[#059669] uppercase">Sponsorship Strategy</p>
              <h2 className="animate-on-scroll mt-2 font-[family-name:var(--font-serif)] text-3xl sm:text-4xl font-semibold tracking-tight">
                Marketing Partners & Sponsors
              </h2>
              <p className="animate-on-scroll delay-100 mt-6 text-neutral-600 leading-relaxed">
                Global sponsorship spending hit $97.4 billion in 2022 and is projected to soar to <strong className="text-neutral-900">$189.5 billion by 2030</strong>. Live Nation reported a record $1.2 billion in sponsorship revenue in 2024 alone.
              </p>
              <p className="animate-on-scroll delay-200 mt-4 text-neutral-600 leading-relaxed">
                A 2025 survey noted that 53% of organizations&apos; event budgets are now spent on sponsoring existing events versus hosting their own—highlighting the rising value sponsors see in established festivals.
              </p>

              <div className="animate-on-scroll delay-300 mt-8 space-y-4">
                {[
                  { tier: "Title Sponsor", value: "$50K-$250K+", benefits: "Naming rights, logo everywhere, exclusive category" },
                  { tier: "Presenting Sponsor", value: "$25K-$75K", benefits: "Stage naming, premium placement, VIP access" },
                  { tier: "Supporting Sponsor", value: "$10K-$25K", benefits: "Booth space, logo on materials, social mentions" },
                  { tier: "Community Partner", value: "Trade/In-Kind", benefits: "Product samples, services, cross-promotion" },
                ].map((item, i) => (
                  <div key={i} className="flex items-center justify-between p-4 bg-neutral-50 rounded-xl">
                    <div>
                      <span className="text-sm font-medium text-neutral-900">{item.tier}</span>
                      <p className="text-xs text-neutral-500">{item.benefits}</p>
                    </div>
                    <span className="text-sm font-semibold text-[#059669]">{item.value}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="image-reveal rounded-2xl overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&q=80"
                alt="Festival sponsor activation"
                width={600}
                height={450}
                className="w-full h-auto"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Pull Quote */}
      <section className="py-16 md:py-20 bg-neutral-50">
        <div className="mx-auto max-w-4xl px-6">
          <blockquote className="animate-on-scroll">
            <p className="font-[family-name:var(--font-serif)] text-2xl md:text-3xl lg:text-4xl text-neutral-900 leading-relaxed">
              &quot;Sponsors often bring established audiences, brand credibility, and marketing channels that shine fresh light on your culinary celebration. A well-aligned sponsor can breathe life into your event.&quot;
            </p>
            <footer className="mt-8 flex items-center gap-4">
              <div className="w-12 h-0.5 bg-[#3ecf8e]" />
              <cite className="text-neutral-500 not-italic">
                Ticket Fairy Promoter Guide
              </cite>
            </footer>
          </blockquote>
        </div>
      </section>

      {/* Local Restaurant Partnerships */}
      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-6">
          <div className="max-w-3xl">
            <p className="animate-on-scroll text-xs font-medium tracking-wider text-[#059669] uppercase">Vendor Strategy</p>
            <h2 className="animate-on-scroll mt-2 font-[family-name:var(--font-serif)] text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight">
              Local Restaurant Partnerships
            </h2>
            <p className="animate-on-scroll delay-100 mt-6 text-lg text-neutral-600 leading-relaxed">
              Engage with local restaurants, food trucks, coffee shops, and breweries to expand your selections. These partnerships create mutually beneficial opportunities that strengthen your brand and provide tangible business benefits.
            </p>
          </div>

          <div className="mt-16">
            <div className="animate-on-scroll rounded-2xl overflow-hidden mb-12">
              <Image
                src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1200&q=80"
                alt="Restaurant chef preparing food"
                width={1200}
                height={500}
                className="w-full h-64 md:h-80 object-cover"
              />
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {[
                {
                  title: "Why Restaurants Participate",
                  points: [
                    "Exposure to thousands of potential new customers",
                    "Menu testing in low-risk environment",
                    "Brand building and PR opportunities",
                    "Networking with other food professionals",
                  ],
                },
                {
                  title: "Best Practices for Organizers",
                  points: [
                    "Start outreach 6-9 months before event",
                    "Provide clear booth specs and logistics",
                    "Offer marketing support and social amplification",
                    "Share post-event data and feedback",
                  ],
                },
                {
                  title: "Growing Your Vendors",
                  points: [
                    "Training on portion control and pricing",
                    "Feedback sessions after each event",
                    "Co-marketing opportunities year-round",
                    "Preferred placement for top performers",
                  ],
                },
              ].map((item, i) => (
                <div
                  key={i}
                  className={`animate-on-scroll delay-${(i + 1) * 100} bg-neutral-50 rounded-2xl p-6`}
                >
                  <h3 className="font-[family-name:var(--font-serif)] text-lg font-semibold mb-4">{item.title}</h3>
                  <ul className="space-y-3">
                    {item.points.map((point, j) => (
                      <li key={j} className="flex items-start gap-2 text-sm text-neutral-600">
                        <span className="text-[#3ecf8e] mt-1">•</span>
                        {point}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Vendor Success */}
      <section className="py-20 md:py-28 bg-neutral-50">
        <div className="mx-auto max-w-6xl px-6">
          <div className="grid md:grid-cols-2 gap-12 md:gap-16 items-center">
            <div className="image-reveal rounded-2xl overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1565123409695-7b5ef63a2efb?w=800&q=80"
                alt="Food vendor serving customers"
                width={600}
                height={450}
                className="w-full h-auto"
              />
            </div>

            <div>
              <p className="animate-on-scroll text-xs font-medium tracking-wider text-[#059669] uppercase">Success Stories</p>
              <h2 className="animate-on-scroll mt-2 font-[family-name:var(--font-serif)] text-3xl sm:text-4xl font-semibold tracking-tight">
                What Vendors Can Achieve
              </h2>
              <p className="animate-on-scroll delay-100 mt-6 text-neutral-600 leading-relaxed">
                Research confirms that business opportunities are inherent in food festivals, and food producers&apos; values can successfully coexist with business goals.
              </p>

              <div className="animate-on-scroll delay-200 mt-8 space-y-4">
                {[
                  { vendor: "Sweet Martha's Cookie Jar", metric: "$5M in one fair season", event: "Minnesota State Fair" },
                  { vendor: "The Perfect Pickle", metric: "$928K → $1.5M in 2 years", event: "Through menu refinement" },
                  { vendor: "India Street Food Vendors", metric: "500% income increase", event: "After training programs" },
                ].map((item, i) => (
                  <div key={i} className="p-4 bg-white rounded-xl">
                    <div className="flex items-center justify-between">
                      <span className="font-medium text-neutral-900">{item.vendor}</span>
                      <span className="text-lg font-semibold text-[#059669]">{item.metric}</span>
                    </div>
                    <p className="text-xs text-neutral-500 mt-1">{item.event}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Action Items */}
      <section className="py-20 md:py-28 border-t border-neutral-100">
        <div className="mx-auto max-w-3xl px-6">
          <h2 className="animate-on-scroll font-[family-name:var(--font-serif)] text-3xl sm:text-4xl font-semibold tracking-tight">
            Launching Your Food Festival
          </h2>

          <div className="animate-on-scroll delay-100 mt-10 space-y-6">
            {[
              { title: "Find your niche", desc: "Taco fest, seafood celebration, or wine event—pick a theme that resonates with your community and has passionate fans." },
              { title: "Build sponsorship tiers", desc: "Create packages from title sponsor to community partner. Emphasize your captive foodie audience and community reach." },
              { title: "Choose your pricing model", desc: "Tokens for larger events that need consumption control. All-you-can-eat for premium, capacity-limited experiences." },
              { title: "Partner with local restaurants", desc: "Start outreach 6-9 months early. Provide marketing support and share post-event data to build long-term relationships." },
              { title: "Plan for year-round engagement", desc: "Successful festivals monetize their brand with off-season events and content to smooth cash flow and build anticipation." },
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
              Food brings people together.<br />Festivals turn that into a business.
            </p>
          </div>
        </div>
      </section>

      {/* Sources */}
      <section className="py-12 border-t border-neutral-100 bg-neutral-50">
        <div className="mx-auto max-w-3xl px-6">
          <p className="text-xs font-medium tracking-wider text-neutral-400 uppercase mb-4">Sources</p>
          <div className="text-sm text-neutral-500 space-y-2">
            <p>• <a href="https://www.ticketfairy.com/blog/2025/08/24/tokens-vs-cashless-credits-choosing-the-right-tasting-currency-for-food-festivals/" className="text-[#059669] hover:underline">Ticket Fairy - Tokens vs Cashless Credits</a></p>
            <p>• <a href="https://www.ticketfairy.com/blog/beyond-ticket-sales-venue-sponsorship-strategies-for-2026-revenue-growth" className="text-[#059669] hover:underline">Ticket Fairy - Sponsorship Strategies for 2026</a></p>
            <p>• <a href="https://www.thundertix.com/festival-ticketing-software/how-food-festivals-boost-local-economies/" className="text-[#059669] hover:underline">Thundertix - How Food Festivals Boost Local Economies</a></p>
            <p>• <a href="https://www.purplepass.com/blog/stirring-up-sponsors-the-secret-recipe-for-food-festival-partnerships/" className="text-[#059669] hover:underline">Purplepass - Secret Recipe for Food Festival Partnerships</a></p>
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
            Planning a food festival?
          </h2>
          <p className="mt-4 text-neutral-600">
            Explore more hospitality revenue strategies in our article library.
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
