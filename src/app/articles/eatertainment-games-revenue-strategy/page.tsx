"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useRef } from "react";

export default function EatertainmentArticle() {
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
            src="https://images.unsplash.com/photo-1545224144-b38cd309ef69?w=1600&q=80"
            alt="People playing games at entertainment venue"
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
                Revenue Strategy
              </span>
              <span className="text-sm text-white/70">11 min read</span>
            </div>

            <h1
              className="font-[family-name:var(--font-serif)] text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-semibold text-white leading-[1.1] max-w-4xl"
              style={{ animation: "fade-in-up 0.8s ease forwards", animationDelay: "0.2s", opacity: 0 }}
            >
              The Eatertainment Playbook
            </h1>

            <p
              className="mt-4 text-xl md:text-2xl text-white/80 max-w-2xl font-[family-name:var(--font-serif)]"
              style={{ animation: "fade-in-up 0.8s ease forwards", animationDelay: "0.3s", opacity: 0 }}
            >
              Why Games Are Hospitality&apos;s Highest-Margin Revenue Stream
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
              { value: "$6.1B", label: "US eatertainment market 2026" },
              { value: "80%", label: "Profit margin on amusement" },
              { value: "22%", label: "Revenue lift with experiences" },
              { value: "82%", label: "Americans visited eatertainment" },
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
            The eatertainment boom isn&apos;t slowing down. A third of Americans prefer venues that combine food, drinks, entertainment, and activities. And here&apos;s the number operators need to know: amusement generates <strong className="text-neutral-900">80% profit margins</strong>. That&apos;s not a typo.
          </p>
          <div className="section-divider mt-12 animate-on-scroll delay-100" />
        </div>
      </section>

      {/* Why Games Work */}
      <section className="pb-20 md:pb-28">
        <div className="mx-auto max-w-6xl px-6">
          <div className="animate-on-scroll">
            <p className="text-xs font-medium tracking-wider text-[#059669] uppercase">The Economics</p>
            <h2 className="mt-2 font-[family-name:var(--font-serif)] text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight">
              Why Games Win
            </h2>
          </div>

          <div className="mt-12 grid md:grid-cols-2 gap-12 md:gap-16 items-center">
            <div className="animate-on-scroll delay-100">
              <p className="text-neutral-600 leading-relaxed mb-6">
                The eatertainment boom is partly the result of post-Covid wage and inflationary pressures. As one industry expert noted, <strong className="text-neutral-900">&quot;Eatertainment labor costs are lower and the amusement side is 80% profit.&quot;</strong>
              </p>
              <p className="text-neutral-600 leading-relaxed mb-6">
                Games keep guests engaged longer, and longer stays mean higher spend. A 20-minute dart game equals one to two more drinks. Toast&apos;s 2024 Restaurant Trends Report showed that restaurants offering interactive or unique experiences saw a <strong className="text-neutral-900">22% revenue increase</strong> compared to traditional counterparts.
              </p>
              <p className="text-neutral-600 leading-relaxed">
                The market validates this: Dave &amp; Buster&apos;s saw a <strong className="text-neutral-900">19% sales bump</strong> in 2024. Punch Bowl Social reported a <strong className="text-neutral-900">17% revenue increase</strong>. Bowlero&apos;s traffic was up nearly 20% compared to 2019. Topgolf was up more than 22%.
              </p>
            </div>

            <div className="image-reveal rounded-2xl overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1511882150382-421056c89033?w=800&q=80"
                alt="Arcade games at entertainment venue"
                width={600}
                height={450}
                className="w-full h-auto"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Competitive Socializing */}
      <section className="py-20 md:py-28 bg-neutral-50">
        <div className="mx-auto max-w-6xl px-6">
          <div className="text-center max-w-2xl mx-auto">
            <p className="animate-on-scroll text-xs font-medium tracking-wider text-[#059669] uppercase">The Movement</p>
            <h2 className="animate-on-scroll mt-2 font-[family-name:var(--font-serif)] text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight">
              Competitive Socializing
            </h2>
            <p className="animate-on-scroll delay-100 mt-6 text-lg text-neutral-600">
              A blending of hospitality atmosphere married to re-imagined competitive entertainment—from shuffleboard to darts to boutique bowling.
            </p>
          </div>

          <div className="mt-16">
            <div className="animate-on-scroll rounded-2xl overflow-hidden mb-12">
              <Image
                src="https://images.unsplash.com/photo-1596394516093-501ba68a0ba6?w=1200&q=80"
                alt="People playing shuffleboard at bar"
                width={1200}
                height={500}
                className="w-full h-64 md:h-80 object-cover"
              />
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                {
                  name: "Flight Club",
                  activity: "Darts",
                  stat: "568M+ darts thrown",
                  desc: "Transformed traditional darts with digital scoring, social play, and premium hospitality.",
                },
                {
                  name: "Electric Shuffle",
                  activity: "Shuffleboard",
                  stat: "Gen Z favorite",
                  desc: "Shuffleboard reimagined with tech overlays and Instagram-friendly aesthetics.",
                },
                {
                  name: "Puttshack",
                  activity: "Mini Golf",
                  stat: "Tech-enhanced",
                  desc: "Mini golf with ball-tracking technology, automatic scoring, and elevated F&B.",
                },
                {
                  name: "Topgolf",
                  activity: "Golf",
                  stat: "+22% traffic",
                  desc: "Golf driving range meets entertainment venue with climate-controlled bays.",
                },
                {
                  name: "Bowlero",
                  activity: "Bowling",
                  stat: "+20% vs 2019",
                  desc: "Premium bowling experience with upscale food, drinks, and atmosphere.",
                },
                {
                  name: "Swingers",
                  activity: "Crazy Golf",
                  stat: "1920s aesthetic",
                  desc: "Immersive crazy golf with cocktail service and vintage British theme.",
                },
              ].map((item, i) => (
                <div
                  key={i}
                  className={`animate-on-scroll delay-${(i % 3 + 1) * 100} bg-white rounded-2xl p-6 hover-lift`}
                >
                  <div className="flex items-center justify-between mb-4">
                    <p className="text-xs font-semibold text-[#059669] uppercase tracking-wider">{item.activity}</p>
                    <p className="text-xs text-neutral-400">{item.stat}</p>
                  </div>
                  <h3 className="font-[family-name:var(--font-serif)] text-xl font-semibold">{item.name}</h3>
                  <p className="mt-3 text-sm text-neutral-600 leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Pull Quote */}
      <section className="py-16 md:py-20 bg-neutral-900">
        <div className="mx-auto max-w-4xl px-6">
          <blockquote className="animate-on-scroll">
            <p className="font-[family-name:var(--font-serif)] text-2xl md:text-3xl lg:text-4xl text-white leading-relaxed">
              &quot;Any type of experiential gaming concept can take off so long as it has an Instagrammable feature to it.&quot;
            </p>
            <footer className="mt-8 flex items-center gap-4">
              <div className="w-12 h-0.5 bg-[#3ecf8e]" />
              <cite className="text-neutral-400 not-italic">
                Colliers Retail Services
              </cite>
            </footer>
          </blockquote>
        </div>
      </section>

      {/* Low Investment Options */}
      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-6">
          <div className="max-w-3xl">
            <p className="animate-on-scroll text-xs font-medium tracking-wider text-[#059669] uppercase">Getting Started</p>
            <h2 className="animate-on-scroll mt-2 font-[family-name:var(--font-serif)] text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight">
              Games at Every Budget
            </h2>
            <p className="animate-on-scroll delay-100 mt-6 text-lg text-neutral-600 leading-relaxed">
              You don&apos;t need a $5 million buildout to add games. Options range from a dartboard on a blank wall to full competitive socializing installations.
            </p>
          </div>

          <div className="mt-16 grid lg:grid-cols-3 gap-8">
            {/* Low Investment */}
            <div className="animate-on-scroll">
              <div className="p-6 bg-neutral-50 rounded-2xl h-full">
                <div className="flex items-center gap-3 mb-6">
                  <span className="w-10 h-10 rounded-full bg-[#3ecf8e]/10 flex items-center justify-center">
                    <span className="text-lg font-semibold text-[#059669]">$</span>
                  </span>
                  <div>
                    <p className="font-semibold">Low Investment</p>
                    <p className="text-sm text-neutral-500">Under $5,000</p>
                  </div>
                </div>

                <div className="space-y-4">
                  {[
                    { game: "Dartboard", cost: "$50-200", note: "Just need a blank wall" },
                    { game: "Cornhole", cost: "$100-300", note: "Indoor or patio" },
                    { game: "Giant Jenga", cost: "$50-150", note: "Social photo moments" },
                    { game: "Board Games", cost: "$200-500", note: "Curated collection" },
                    { game: "Trivia Setup", cost: "$500-2K", note: "AV + partnerships" },
                  ].map((item, i) => (
                    <div key={i} className="flex items-center justify-between p-3 bg-white rounded-lg">
                      <span className="text-sm font-medium">{item.game}</span>
                      <span className="text-xs text-neutral-500">{item.cost}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Medium Investment */}
            <div className="animate-on-scroll delay-100">
              <div className="p-6 bg-neutral-50 rounded-2xl h-full">
                <div className="flex items-center gap-3 mb-6">
                  <span className="w-10 h-10 rounded-full bg-[#3ecf8e]/10 flex items-center justify-center">
                    <span className="text-lg font-semibold text-[#059669]">$$</span>
                  </span>
                  <div>
                    <p className="font-semibold">Medium Investment</p>
                    <p className="text-sm text-neutral-500">$5,000-50,000</p>
                  </div>
                </div>

                <div className="space-y-4">
                  {[
                    { game: "Shuffleboard Tables", cost: "$3-8K each", note: "Social centerpiece" },
                    { game: "Pool Tables", cost: "$2-10K each", note: "Classic draw" },
                    { game: "Bocce Court", cost: "$5-15K", note: "Outdoor attraction" },
                    { game: "Arcade Machines", cost: "$3-8K each", note: "Retro + revenue" },
                    { game: "Interactive Darts", cost: "$10-25K", note: "Digital scoring" },
                  ].map((item, i) => (
                    <div key={i} className="flex items-center justify-between p-3 bg-white rounded-lg">
                      <span className="text-sm font-medium">{item.game}</span>
                      <span className="text-xs text-neutral-500">{item.cost}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* High Investment */}
            <div className="animate-on-scroll delay-200">
              <div className="p-6 bg-neutral-900 text-white rounded-2xl h-full">
                <div className="flex items-center gap-3 mb-6">
                  <span className="w-10 h-10 rounded-full bg-[#3ecf8e] flex items-center justify-center">
                    <span className="text-lg font-semibold text-white">$$$</span>
                  </span>
                  <div>
                    <p className="font-semibold">High Investment</p>
                    <p className="text-sm text-neutral-400">$50,000+</p>
                  </div>
                </div>

                <div className="space-y-4">
                  {[
                    { game: "Bowling Lanes", cost: "$50-150K/lane", note: "Destination anchor" },
                    { game: "Golf Simulators", cost: "$30-75K each", note: "Premium experience" },
                    { game: "Axe Throwing", cost: "$20-50K", note: "Trending activity" },
                    { game: "Pickleball Courts", cost: "$20-50K/court", note: "Fastest growing sport" },
                    { game: "Mini Golf Course", cost: "$100K+", note: "Immersive theming" },
                  ].map((item, i) => (
                    <div key={i} className="flex items-center justify-between p-3 bg-neutral-800 rounded-lg">
                      <span className="text-sm font-medium">{item.game}</span>
                      <span className="text-xs text-neutral-400">{item.cost}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Revenue Impact */}
      <section className="py-20 md:py-28 bg-neutral-50">
        <div className="mx-auto max-w-6xl px-6">
          <div className="grid md:grid-cols-2 gap-12 md:gap-20 items-center">
            <div>
              <p className="animate-on-scroll text-xs font-medium tracking-wider text-[#059669] uppercase">The Numbers</p>
              <h2 className="animate-on-scroll mt-2 font-[family-name:var(--font-serif)] text-3xl sm:text-4xl font-semibold tracking-tight">
                Proven Revenue Impact
              </h2>
              <p className="animate-on-scroll delay-100 mt-6 text-neutral-600 leading-relaxed">
                The data is clear: games extend dwell time, increase per-visit spend, and create reasons for repeat visits that food and drinks alone can&apos;t match.
              </p>

              <div className="animate-on-scroll delay-200 mt-8 space-y-4">
                {[
                  { brand: "Dave & Buster's", metric: "19% sales increase", year: "2024" },
                  { brand: "Punch Bowl Social", metric: "17% revenue growth", year: "2024" },
                  { brand: "Bowlero", metric: "+20% traffic vs 2019", year: "2025" },
                  { brand: "Topgolf", metric: "+22% traffic vs 2019", year: "2025" },
                  { brand: "Experience venues", metric: "+22% vs traditional", year: "Toast 2024" },
                ].map((item, i) => (
                  <div key={i} className="flex items-center justify-between p-4 bg-white rounded-xl">
                    <div>
                      <span className="text-sm font-medium text-neutral-900">{item.brand}</span>
                      <p className="text-xs text-neutral-500">{item.year}</p>
                    </div>
                    <span className="text-lg font-semibold text-[#059669]">{item.metric}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="image-reveal rounded-2xl overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=800&q=80"
                alt="Entertainment venue atmosphere"
                width={600}
                height={450}
                className="w-full h-auto"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Consumer Preferences */}
      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-6">
          <div className="text-center max-w-2xl mx-auto">
            <p className="animate-on-scroll text-xs font-medium tracking-wider text-[#059669] uppercase">Consumer Insights</p>
            <h2 className="animate-on-scroll mt-2 font-[family-name:var(--font-serif)] text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight">
              What Guests Want
            </h2>
          </div>

          <div className="mt-16 grid md:grid-cols-3 gap-8">
            {[
              {
                stat: "33%",
                label: "Prefer combined venues",
                desc: "A third of Americans prefer venues that combine food, drinks, entertainment, and activities over single-purpose establishments.",
              },
              {
                stat: "25%",
                label: "Want more nearby",
                desc: "A quarter of Americans actively want more eatertainment venues close to them—signaling unmet demand in many markets.",
              },
              {
                stat: "21%",
                label: "Spend more here",
                desc: "Over a fifth of Americans will spend more at an eatertainment venue than a traditional bar or nightclub.",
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
        </div>
      </section>

      {/* Instagram Factor */}
      <section className="py-20 md:py-28 bg-neutral-900 text-white">
        <div className="mx-auto max-w-6xl px-6">
          <div className="grid md:grid-cols-2 gap-12 md:gap-16 items-center">
            <div className="image-reveal rounded-2xl overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1504196606672-aef5c9cefc92?w=800&q=80"
                alt="Friends taking photos at entertainment venue"
                width={600}
                height={450}
                className="w-full h-auto"
              />
            </div>

            <div>
              <p className="animate-on-scroll text-xs font-medium tracking-wider text-[#3ecf8e] uppercase">The Instagram Factor</p>
              <h2 className="animate-on-scroll mt-2 font-[family-name:var(--font-serif)] text-3xl sm:text-4xl font-semibold tracking-tight">
                Social Media as Marketing
              </h2>
              <p className="animate-on-scroll delay-100 mt-6 text-neutral-300 leading-relaxed">
                Activities look good in social media videos and photos. Many people are getting away from alcohol and looking for activities to do with friends, making games a great central focus.
              </p>
              <p className="animate-on-scroll delay-200 mt-4 text-neutral-300 leading-relaxed">
                Gen Z in particular is looking for something different to do when they go out. The Instagram-friendly decor and shareable moments that competitive socializing venues create become free marketing when guests post their experiences.
              </p>

              <div className="animate-on-scroll delay-300 mt-8 flex flex-wrap gap-3">
                {["Shareable Moments", "User Content", "Free Marketing", "Word of Mouth", "FOMO Effect"].map((tag, i) => (
                  <span key={i} className="px-4 py-2 bg-neutral-800 text-sm rounded-full">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Private Events */}
      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-6">
          <div className="grid md:grid-cols-2 gap-12 md:gap-16 items-center">
            <div>
              <p className="animate-on-scroll text-xs font-medium tracking-wider text-[#059669] uppercase">Revenue Driver</p>
              <h2 className="animate-on-scroll mt-2 font-[family-name:var(--font-serif)] text-3xl sm:text-4xl font-semibold tracking-tight">
                Private Events & Groups
              </h2>
              <p className="animate-on-scroll delay-100 mt-6 text-neutral-600 leading-relaxed">
                Private events are a huge revenue driver in the eatertainment space. Birthday parties, corporate team-building, bachelor/bachelorette parties, and celebrations drive high-margin bookings with guaranteed minimums.
              </p>
              <p className="animate-on-scroll delay-200 mt-4 text-neutral-600 leading-relaxed">
                Punch Bowl Social credited much of its 17% revenue bump to birthday parties, date nights, and celebrations. Games give groups a reason to gather and a structure for the event—making your venue the natural choice.
              </p>

              <div className="animate-on-scroll delay-300 mt-8 p-6 bg-neutral-50 rounded-xl">
                <p className="text-sm font-medium text-neutral-900 mb-3">High-Value Event Types</p>
                <div className="grid grid-cols-2 gap-3 text-sm">
                  {["Corporate Events", "Birthday Parties", "Team Building", "Bachelor/ette", "Holiday Parties", "Fundraisers"].map((type, i) => (
                    <div key={i} className="flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full bg-[#3ecf8e]" />
                      <span className="text-neutral-600">{type}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="image-reveal rounded-2xl overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1529543544277-750e1936babe?w=800&q=80"
                alt="Group celebration at venue"
                width={600}
                height={450}
                className="w-full h-auto"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Action Items */}
      <section className="py-20 md:py-28 border-t border-neutral-100">
        <div className="mx-auto max-w-3xl px-6">
          <h2 className="animate-on-scroll font-[family-name:var(--font-serif)] text-3xl sm:text-4xl font-semibold tracking-tight">
            Building Your Eatertainment Strategy
          </h2>

          <div className="animate-on-scroll delay-100 mt-10 space-y-6">
            {[
              { title: "Start small and measure", desc: "Add a dartboard, shuffleboard, or trivia night. Track dwell time and per-visit spend before making larger investments." },
              { title: "Think Instagram-first", desc: "Every game installation should have an Instagrammable feature. Good lighting, interesting backdrops, shareable moments." },
              { title: "Build for groups", desc: "Games are social. Design your space and programming around groups of 4-8, not individuals or couples." },
              { title: "Create event packages", desc: "Bundle games, food, and drinks into private event packages. Corporate and celebration bookings drive high-margin revenue." },
              { title: "Layer technology thoughtfully", desc: "Digital scoring, app integration, and social features enhance traditional games without replacing what makes them fun." },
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
              80% margins don&apos;t lie.<br />Games are hospitality&apos;s highest-margin play.
            </p>
          </div>
        </div>
      </section>

      {/* Sources */}
      <section className="py-12 border-t border-neutral-100 bg-neutral-50">
        <div className="mx-auto max-w-3xl px-6">
          <p className="text-xs font-medium tracking-wider text-neutral-400 uppercase mb-4">Sources</p>
          <div className="text-sm text-neutral-500 space-y-2">
            <p>• <a href="https://www.ibisworld.com/united-states/industry/arcade-food-entertainment-complexes/1647/" className="text-[#059669] hover:underline">IBISWorld - Arcade, Food & Entertainment Complexes Industry Analysis</a></p>
            <p>• <a href="https://www.restaurantbusinessonline.com/operations/eatertainment-booms-result-perfect-storm" className="text-[#059669] hover:underline">Restaurant Business - Eatertainment Booms as Result of Perfect Storm</a></p>
            <p>• <a href="https://www.barandrestaurant.com/guest-experience/elevating-experiences-how-eatertainment-shaping-consumer-spending" className="text-[#059669] hover:underline">Bar & Restaurant - How Eatertainment is Shaping Consumer Spending</a></p>
            <p>• <a href="https://www.icsc.com/news-and-views/icsc-exchange/shuffleboard-is-climbing-the-competitive-socializing-ranks" className="text-[#059669] hover:underline">ICSC - Shuffleboard Climbing Competitive Socializing Ranks</a></p>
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
            Ready to add games to your venue?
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
