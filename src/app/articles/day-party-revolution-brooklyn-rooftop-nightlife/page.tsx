"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useRef } from "react";

export default function DayPartyRevolutionArticle() {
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
              Industry Trends
            </span>
            <span className="text-sm text-neutral-400">9 min read</span>
          </div>

          <h1 className="font-[family-name:var(--font-serif)] text-3xl sm:text-4xl md:text-5xl font-semibold text-neutral-900 leading-[1.15] tracking-tight">
            The Day Party Revolution
          </h1>

          <p className="mt-6 text-lg md:text-xl text-neutral-600 leading-relaxed">
            How Brooklyn&apos;s Rooftop Scene Is Reshaping Nightlife Across America
          </p>

          <div className="mt-6 flex items-center gap-4 text-sm text-neutral-400">
            <span>Hospitality Advisor</span>
            <span>·</span>
            <time>January 18, 2026</time>
          </div>
        </div>
      </section>

      {/* Featured Image */}
      <section className="pb-12 md:pb-16">
        <div className="mx-auto max-w-4xl px-6">
          <div className="rounded-2xl overflow-hidden shadow-xl shadow-neutral-200/50">
            <Image
              src="https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?w=1600&q=80"
              alt="Rooftop day party with city skyline"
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
              { value: "478%", label: "Rise in coffee clubbing events" },
              { value: "92%", label: "Increase in sober-curious gatherings" },
              { value: "1,000%", label: "Thermal gathering attendance spike" },
              { value: "9pm", label: "Typical wrap time for day events" },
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
            Every weekend from May through September, Williamsburg and Bushwick fill up with day parties and rooftop gatherings. What started as a niche alternative to traditional nightlife has become a defining feature of Brooklyn&apos;s social calendar, and a model for scenes emerging across the country.
          </p>
          <div className="section-divider mt-12 animate-on-scroll delay-100" />
        </div>
      </section>

      {/* The Brooklyn Scene */}
      <section className="pb-12 md:pb-16">
        <div className="mx-auto max-w-6xl px-6">
          <div className="animate-on-scroll">
            <p className="text-xs font-medium tracking-wider text-[#059669] uppercase">The Epicenter</p>
            <h2 className="mt-2 font-[family-name:var(--font-serif)] text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight">
              The Brooklyn Scene
            </h2>
          </div>

          <div className="mt-12 grid md:grid-cols-2 gap-12 md:gap-16 items-start">
            <div className="animate-on-scroll delay-100 space-y-6">
              <div className="p-6 border border-neutral-200 rounded-2xl hover-lift">
                <h3 className="font-[family-name:var(--font-serif)] text-xl font-semibold text-neutral-900">Azure Day Party</h3>
                <p className="text-sm text-[#059669] font-medium mt-1">Arlo Williamsburg</p>
                <p className="mt-3 text-neutral-600 leading-relaxed">
                  Sunday afternoons have become a destination for house music lovers, drawing crowds for everything from afro house to tech house against unobstructed Manhattan views. If weather turns, the party moves indoors.
                </p>
              </div>

              <div className="p-6 border border-neutral-200 rounded-2xl hover-lift">
                <h3 className="font-[family-name:var(--font-serif)] text-xl font-semibold text-neutral-900">Sunny Side Up</h3>
                <p className="text-sm text-[#059669] font-medium mt-1">Superior Ingredients · 74 Wythe Avenue</p>
                <p className="mt-3 text-neutral-600 leading-relaxed">
                  A golden-hour series every Friday built around feel-good house, disco, and soulful grooves on their iconic multilevel rooftop.
                </p>
              </div>

              <div className="p-6 border border-neutral-200 rounded-2xl hover-lift">
                <h3 className="font-[family-name:var(--font-serif)] text-xl font-semibold text-neutral-900">Elsewhere Rooftop</h3>
                <p className="text-sm text-[#059669] font-medium mt-1">Bushwick · 3,000 sq ft</p>
                <p className="mt-3 text-neutral-600 leading-relaxed">
                  A seasonal anchor for the underground scene, programming acts like Skream, Röyksopp, and Danny Krivit&apos;s legendary 718 Sessions throughout the summer.
                </p>
              </div>
            </div>

            <div className="image-reveal rounded-2xl overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=800&q=80"
                alt="Brooklyn rooftop party atmosphere"
                width={600}
                height={700}
                className="w-full h-auto"
              />
            </div>
          </div>
        </div>
      </section>

      {/* The Producers */}
      <section className="py-16 md:py-20 bg-neutral-50">
        <div className="mx-auto max-w-6xl px-6">
          <div className="max-w-3xl">
            <p className="animate-on-scroll text-xs font-medium tracking-wider text-[#059669] uppercase">Behind the Scenes</p>
            <h2 className="animate-on-scroll mt-2 font-[family-name:var(--font-serif)] text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight">
              The Producers Behind It
            </h2>
            <p className="animate-on-scroll delay-100 mt-6 text-lg text-neutral-600 leading-relaxed">
              Behind many of these experiences are production companies that have turned day parties into a craft.
            </p>
          </div>

          <div className="mt-16 grid md:grid-cols-2 gap-8">
            <div className="animate-on-scroll delay-100 bg-white rounded-2xl p-8 shadow-sm">
              <h3 className="font-[family-name:var(--font-serif)] text-2xl font-semibold">Project 91</h3>
              <p className="mt-4 text-neutral-600 leading-relaxed">
                Built a reputation for large-scale outdoor events across the city, from their annual Fourth of July Block Party at Greenpoint&apos;s Skyline Drive-In to boat parties on the Hudson.
              </p>
              <div className="mt-6 space-y-3">
                {[
                  "Festival-scale production with neighborhood intimacy",
                  "Multiple bars and food vendors",
                  "Headliners like Chromeo and Bakermat",
                  "All wrapped by 9pm",
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-2">
                    <svg className="w-4 h-4 text-[#3ecf8e] mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span className="text-sm text-neutral-600">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="animate-on-scroll delay-200 bg-white rounded-2xl p-8 shadow-sm">
              <h3 className="font-[family-name:var(--font-serif)] text-2xl font-semibold">Rose Gold Presents</h3>
              <p className="mt-4 text-neutral-600 leading-relaxed">
                A different approach: cultivating a community around house music and curated experiences. Their event series attracts a loyal following.
              </p>
              <div className="mt-6 space-y-3">
                {[
                  "\"Solstice Sunset Saturdays\" series",
                  "Summer boat parties",
                  "Community over headliners",
                  "Atmosphere-first programming",
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-2">
                    <svg className="w-4 h-4 text-[#3ecf8e] mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span className="text-sm text-neutral-600">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Chicago Section */}
      <section className="py-16 md:py-20">
        <div className="mx-auto max-w-6xl px-6">
          <div className="grid md:grid-cols-2 gap-12 md:gap-16 items-center">
            <div className="image-reveal rounded-2xl overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1571266028243-e4733b0f0bb0?w=800&q=80"
                alt="Chicago house music scene"
                width={600}
                height={450}
                className="w-full h-auto"
              />
            </div>

            <div>
              <p className="animate-on-scroll text-xs font-medium tracking-wider text-[#059669] uppercase">The Roots</p>
              <h2 className="animate-on-scroll mt-2 font-[family-name:var(--font-serif)] text-3xl sm:text-4xl font-semibold tracking-tight">
                Chicago Runs Deep
              </h2>
              <p className="animate-on-scroll delay-100 mt-6 text-neutral-600 leading-relaxed">
                Chicago&apos;s day party culture has its own history. The birthplace of house music continues to lead with events that blend tradition with innovation.
              </p>

              <div className="animate-on-scroll delay-200 mt-8 space-y-4">
                <div className="p-4 bg-neutral-50 rounded-xl">
                  <p className="font-semibold text-neutral-900">Auris &quot;DAY ONE&quot;</p>
                  <p className="text-sm text-neutral-600 mt-1">
                    Returns each New Year&apos;s Day at Prysm for 21 hours of house and techno featuring acts like Adam Beyer, Derrick Carter, and Kevin de Vries.
                  </p>
                </div>

                <div className="p-4 bg-neutral-50 rounded-xl">
                  <p className="font-semibold text-neutral-900">The Chosen Few Picnic</p>
                  <p className="text-sm text-neutral-600 mt-1">
                    The nation&apos;s longest-running house music celebration, bringing fans to lakefront Jackson Park.
                  </p>
                </div>

                <div className="p-4 bg-neutral-50 rounded-xl">
                  <p className="font-semibold text-neutral-900">SmartBar</p>
                  <p className="text-sm text-neutral-600 mt-1">
                    Keeps the tradition alive with Sunday parties hosting names like Blessed Madonna and Mark Farina.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pull Quote */}
      <section className="py-16 md:py-20 bg-neutral-50">
        <div className="mx-auto max-w-4xl px-6">
          <blockquote className="animate-on-scroll">
            <p className="font-[family-name:var(--font-serif)] text-2xl md:text-3xl lg:text-4xl text-neutral-900 leading-relaxed">
              &quot;Gen Z is rewriting what &apos;a night out&apos; means. They want presence over excess, connection over consumption.&quot;
            </p>
            <footer className="mt-8 flex items-center gap-4">
              <div className="w-12 h-0.5 bg-[#3ecf8e]" />
              <cite className="text-neutral-500 not-italic">
                The Soft Clubbing Movement
              </cite>
            </footer>
          </blockquote>
        </div>
      </section>

      {/* Why Daytime Works */}
      <section className="py-16 md:py-20">
        <div className="mx-auto max-w-6xl px-6">
          <div className="text-center max-w-2xl mx-auto">
            <p className="animate-on-scroll text-xs font-medium tracking-wider text-[#059669] uppercase">The Shift</p>
            <h2 className="animate-on-scroll mt-2 font-[family-name:var(--font-serif)] text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight">
              Why Daytime Works
            </h2>
            <p className="animate-on-scroll delay-100 mt-6 text-lg text-neutral-600">
              This shift is generational. The industry calls it soft clubbing: social dance events where wellness and connection matter more than bottle service.
            </p>
          </div>

          <div className="mt-16 grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                title: "Morning Sets",
                desc: "Coffee shops hosting early DJ sets that energize instead of exhaust.",
                icon: (
                  <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707" />
                  </svg>
                ),
              },
              {
                title: "Golden Hour Shows",
                desc: "Late afternoon events that wrap by 10pm, respecting the work week ahead.",
                icon: (
                  <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                ),
              },
              {
                title: "Sauna Raves",
                desc: "Wellness-forward gatherings that combine music with thermal experiences.",
                icon: (
                  <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 18.657A8 8 0 016.343 7.343S7 9 9 10c0-2 .5-5 2.986-7C14 5 16.09 5.777 17.656 7.343A7.975 7.975 0 0120 13a7.975 7.975 0 01-2.343 5.657z" />
                  </svg>
                ),
              },
              {
                title: "Cold Plunge Parties",
                desc: "Contrast therapy meets social gathering in the latest wellness trend.",
                icon: (
                  <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
                  </svg>
                ),
              },
              {
                title: "Non-Traditional Venues",
                desc: "Cafes, fitness spaces, and galleries becoming the new dance floors.",
                icon: (
                  <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                  </svg>
                ),
              },
              {
                title: "Sober-Curious Options",
                desc: "92% increase in events catering to those seeking connection without alcohol.",
                icon: (
                  <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                  </svg>
                ),
              },
            ].map((item, i) => (
              <div
                key={i}
                className={`animate-on-scroll delay-${(i % 3 + 1) * 100} border border-neutral-200 rounded-2xl p-6 hover-lift`}
              >
                <div className="w-12 h-12 rounded-xl bg-[#3ecf8e]/10 flex items-center justify-center text-[#059669]">
                  {item.icon}
                </div>
                <h3 className="mt-4 font-[family-name:var(--font-serif)] text-xl font-semibold">{item.title}</h3>
                <p className="mt-3 text-neutral-600 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>

          {/* Global Comparison */}
          <div className="mt-16 animate-on-scroll">
            <div className="bg-neutral-50 border border-neutral-200 rounded-2xl p-8 md:p-12">
              <h3 className="font-[family-name:var(--font-serif)] text-xl font-semibold mb-6">The Global Format</h3>
              <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
                {[
                  { city: "Vegas", format: "Pool clubs" },
                  { city: "Miami", format: "Brunch parties" },
                  { city: "Ibiza", format: "Day raves" },
                  { city: "Dubai", format: "Day brunches" },
                  { city: "Brooklyn", format: "Rooftop sessions" },
                ].map((item, i) => (
                  <div key={i} className="text-center p-4 bg-white rounded-xl">
                    <p className="font-semibold text-neutral-900">{item.city}</p>
                    <p className="text-sm text-[#059669] mt-1">{item.format}</p>
                  </div>
                ))}
              </div>
              <p className="mt-6 text-neutral-600 text-center">The format adapts, but the demand is universal.</p>
            </div>
          </div>
        </div>
      </section>

      {/* For Operators */}
      <section className="py-16 md:py-20 bg-neutral-50">
        <div className="mx-auto max-w-6xl px-6">
          <div className="max-w-3xl">
            <p className="animate-on-scroll text-xs font-medium tracking-wider text-[#059669] uppercase">The Opportunity</p>
            <h2 className="animate-on-scroll mt-2 font-[family-name:var(--font-serif)] text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight">
              For Operators
            </h2>
            <p className="animate-on-scroll delay-100 mt-6 text-lg text-neutral-600 leading-relaxed">
              The day party model unlocks something traditional nightlife can&apos;t: new dayparts, new audiences, and new revenue without cannibalizing existing programming.
            </p>
          </div>

          <div className="mt-16 grid md:grid-cols-3 gap-8">
            {[
              {
                stat: "2x",
                label: "Customer Base",
                desc: "A venue hosting Friday nights can now capture Sunday afternoons, often reaching an entirely different demographic.",
              },
              {
                stat: "Lower",
                label: "Operating Costs",
                desc: "Lower staffing and security costs than late-night operations mean better margins on daytime events.",
              },
              {
                stat: "Multi-Category",
                label: "Spend",
                desc: "Daytime guests aren't just drinking—they're eating, staying longer, and spending across categories.",
              },
            ].map((item, i) => (
              <div
                key={i}
                className={`animate-on-scroll delay-${(i + 1) * 100} text-center p-8 bg-white rounded-2xl shadow-sm`}
              >
                <p className="text-5xl md:text-6xl font-[family-name:var(--font-serif)] font-semibold text-[#059669]">{item.stat}</p>
                <p className="mt-4 font-semibold text-neutral-900">{item.label}</p>
                <p className="mt-2 text-sm text-neutral-600 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>

          <div className="mt-12 animate-on-scroll">
            <div className="p-6 bg-white border border-neutral-200 rounded-xl">
              <p className="font-semibold text-neutral-900 mb-2">Weather Flexibility Matters</p>
              <p className="text-neutral-600">
                Rain-or-shine models protect revenue. Covered outdoor spaces and retractable rooftops have become essential infrastructure for operators serious about daytime programming.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Action Items */}
      <section className="py-16 md:py-20 border-t border-neutral-100">
        <div className="mx-auto max-w-3xl px-6">
          <h2 className="animate-on-scroll font-[family-name:var(--font-serif)] text-3xl sm:text-4xl font-semibold tracking-tight">
            Key Takeaways
          </h2>

          <div className="animate-on-scroll delay-100 mt-10 space-y-6">
            {[
              { title: "New dayparts, new revenue", desc: "Day programming creates additional revenue streams without competing with existing night events." },
              { title: "Different audience, different spend", desc: "Daytime crowds skew toward multi-category spending: food, drinks, experiences, and merchandise." },
              { title: "Lower overhead, better margins", desc: "Reduced staffing, security, and operational costs compared to late-night events." },
              { title: "Weather contingency is essential", desc: "Indoor backup options and covered spaces protect against revenue loss from weather." },
              { title: "The industry is moving", desc: "Operators who aren't programming daytime are leaving money on the table." },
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
              The day party revolution isn&apos;t coming.<br />It&apos;s already here.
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
      <section className="py-16 md:py-20 bg-neutral-50">
        <div className="mx-auto max-w-3xl px-6 text-center">
          <h2 className="font-[family-name:var(--font-serif)] text-2xl sm:text-3xl font-semibold tracking-tight">
            Want more insights on hospitality trends?
          </h2>
          <p className="mt-4 text-neutral-600">
            Explore our latest articles on industry shifts, revenue strategies, and operational best practices.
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
