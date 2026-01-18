"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useRef } from "react";

export default function BreweryThirdSpaceArticle() {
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
            src="https://images.unsplash.com/photo-1559526324-593bc073d938?w=1600&q=80"
            alt="Busy brewery taproom with customers"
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
                Brewery Strategy
              </span>
              <span className="text-sm text-white/70">10 min read</span>
            </div>

            <h1
              className="font-[family-name:var(--font-serif)] text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-semibold text-white leading-[1.1] max-w-4xl"
              style={{ animation: "fade-in-up 0.8s ease forwards", animationDelay: "0.2s", opacity: 0 }}
            >
              Building the Third Space
            </h1>

            <p
              className="mt-4 text-xl md:text-2xl text-white/80 max-w-2xl font-[family-name:var(--font-serif)]"
              style={{ animation: "fade-in-up 0.8s ease forwards", animationDelay: "0.3s", opacity: 0 }}
            >
              How Breweries Are Transforming Into Community Hubs That Drive Revenue and Loyalty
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
              { value: "85%", label: "Trivia participants return weekly" },
              { value: "98%", label: "Table fill rate at trivia nights" },
              { value: "2x", label: "Customer spend with food programs" },
              { value: "$72.5B", label: "Craft brewery economic impact" },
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
            The craft beer segment faces headwinds—closures outpacing openings for the second consecutive year. But the breweries thriving share a common strategy: they&apos;ve stopped being just tasting rooms and started being destinations. They&apos;ve become the &quot;third space&quot;—a gathering place between home and work where community happens.
          </p>
          <div className="section-divider mt-12 animate-on-scroll delay-100" />
        </div>
      </section>

      {/* The Third Space Concept */}
      <section className="pb-20 md:pb-28">
        <div className="mx-auto max-w-6xl px-6">
          <div className="grid md:grid-cols-2 gap-12 md:gap-16 items-center">
            <div className="animate-on-scroll">
              <p className="text-xs font-medium tracking-wider text-[#059669] uppercase">The Concept</p>
              <h2 className="mt-2 font-[family-name:var(--font-serif)] text-3xl sm:text-4xl font-semibold tracking-tight">
                Beyond the Pint
              </h2>
              <p className="mt-6 text-neutral-600 leading-relaxed">
                Creating reasons for people to visit outside of traditional drinking occasions helps shift your brewery&apos;s taproom from being just a stop for a pint to becoming a genuine third space—a spot where people gather, participate, and feel part of something.
              </p>
              <p className="mt-4 text-neutral-600 leading-relaxed">
                Diverse programming invites different types of drinkers and activity-seekers, broadening your reach and deepening community ties. The goal isn&apos;t just selling beer—it&apos;s creating a place people want to be.
              </p>
            </div>

            <div className="image-reveal rounded-2xl overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1584225064785-c62a8b43d148?w=800&q=80"
                alt="Friends enjoying beer at brewery"
                width={600}
                height={450}
                className="w-full h-auto"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Weekly Programming */}
      <section className="py-20 md:py-28 bg-neutral-50">
        <div className="mx-auto max-w-6xl px-6">
          <div className="text-center max-w-2xl mx-auto">
            <p className="animate-on-scroll text-xs font-medium tracking-wider text-[#059669] uppercase">Weekly Rituals</p>
            <h2 className="animate-on-scroll mt-2 font-[family-name:var(--font-serif)] text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight">
              Programming That Drives Traffic
            </h2>
            <p className="animate-on-scroll delay-100 mt-6 text-lg text-neutral-600">
              If your brewery can build weekly rituals, you&apos;ll see stronger loyalty, more predictable foot traffic, and steadier revenue across the week.
            </p>
          </div>

          <div className="mt-16">
            <div className="animate-on-scroll rounded-2xl overflow-hidden mb-12">
              <Image
                src="https://images.unsplash.com/photo-1574096079513-d8259312b785?w=1200&q=80"
                alt="Trivia night at brewery"
                width={1200}
                height={500}
                className="w-full h-64 md:h-80 object-cover"
              />
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                {
                  day: "Monday",
                  event: "Member Mondays",
                  desc: "Exclusive deals for loyalty members. Builds your repeat customer base.",
                },
                {
                  day: "Tuesday",
                  event: "Trivia Tuesdays",
                  desc: "85% of trivia participants return weekly. 98% table fill rate.",
                },
                {
                  day: "Wednesday",
                  event: "Live Music",
                  desc: "Local musicians create atmosphere and become weekly staples.",
                },
                {
                  day: "Thursday",
                  event: "Food Truck Night",
                  desc: "Rotating food trucks drive variety and repeat visits.",
                },
              ].map((item, i) => (
                <div
                  key={i}
                  className={`animate-on-scroll delay-${(i + 1) * 100} bg-white rounded-2xl p-6 hover-lift`}
                >
                  <p className="text-xs font-semibold text-[#059669] uppercase tracking-wider">{item.day}</p>
                  <h3 className="mt-2 font-[family-name:var(--font-serif)] text-xl font-semibold">{item.event}</h3>
                  <p className="mt-3 text-sm text-neutral-600 leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Trivia Deep Dive */}
      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-6">
          <div className="grid md:grid-cols-2 gap-12 md:gap-20 items-center">
            <div className="order-2 md:order-1 image-reveal rounded-2xl overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1543269865-cbf427effbad?w=800&q=80"
                alt="Group at trivia night"
                width={600}
                height={450}
                className="w-full h-auto"
              />
            </div>

            <div className="order-1 md:order-2">
              <p className="animate-on-scroll text-xs font-medium tracking-wider text-[#059669] uppercase">Trivia Nights</p>
              <h2 className="animate-on-scroll mt-2 font-[family-name:var(--font-serif)] text-3xl sm:text-4xl font-semibold tracking-tight">
                The Midweek MVP
              </h2>
              <p className="animate-on-scroll delay-100 mt-6 text-neutral-600 leading-relaxed">
                Trivia continues to be one of the strongest midweek draws across taprooms of all sizes. King Trivia, which has been involved in over <strong className="text-neutral-900">65,000 events since 2014</strong>, reports remarkable retention and engagement numbers.
              </p>

              <div className="animate-on-scroll delay-200 mt-8 space-y-4">
                {[
                  { stat: "85%", label: "of trivia participants return week after week" },
                  { stat: "98%", label: "average table fill rate at trivia nights" },
                  { stat: "65,000+", label: "trivia events hosted since 2014" },
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-4 p-4 bg-neutral-50 rounded-xl">
                    <span className="text-2xl font-semibold text-[#059669] min-w-[80px]">{item.stat}</span>
                    <span className="text-sm text-neutral-600">{item.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pull Quote */}
      <section className="py-16 md:py-20 bg-neutral-900">
        <div className="mx-auto max-w-4xl px-6">
          <blockquote className="animate-on-scroll">
            <p className="font-[family-name:var(--font-serif)] text-2xl md:text-3xl lg:text-4xl text-white leading-relaxed">
              &quot;Running a brewery is about more than great beer—it&apos;s about creating memorable experiences that keep your community coming back week after week.&quot;
            </p>
            <footer className="mt-8 flex items-center gap-4">
              <div className="w-12 h-0.5 bg-[#3ecf8e]" />
              <cite className="text-neutral-400 not-italic">
                Brewer Magazine
              </cite>
            </footer>
          </blockquote>
        </div>
      </section>

      {/* Food Programs */}
      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-6">
          <div className="max-w-3xl">
            <p className="animate-on-scroll text-xs font-medium tracking-wider text-[#059669] uppercase">Food Strategy</p>
            <h2 className="animate-on-scroll mt-2 font-[family-name:var(--font-serif)] text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight">
              The Food Multiplier
            </h2>
            <p className="animate-on-scroll delay-100 mt-6 text-lg text-neutral-600 leading-relaxed">
              Customers spend nearly twice as much time and money at breweries serving food. Opening an on-site kitchen doesn&apos;t just drive additional sales—it encourages customers to stay longer and order more drinks.
            </p>
          </div>

          <div className="mt-16 grid md:grid-cols-3 gap-8">
            <div className="animate-on-scroll md:col-span-2">
              <Image
                src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=1000&q=80"
                alt="Brewery food and beer pairing"
                width={800}
                height={400}
                className="w-full h-64 object-cover rounded-2xl"
              />
            </div>

            <div className="animate-on-scroll delay-100 bg-[#059669] text-white rounded-2xl p-8 flex flex-col justify-center">
              <p className="text-5xl md:text-6xl font-[family-name:var(--font-serif)] font-semibold">2x</p>
              <p className="mt-2 text-white/80">time and money spent with food programs</p>
            </div>
          </div>

          <div className="mt-12 grid md:grid-cols-3 gap-6">
            {[
              {
                title: "Full Kitchen",
                investment: "$250K-$350K",
                margin: "15-25% revenue add",
                desc: "Complete food menu with dedicated kitchen staff. Highest revenue potential but significant upfront investment.",
              },
              {
                title: "Food Trucks",
                investment: "Low/No Cost",
                margin: "Revenue share",
                desc: "Partner with rotating food trucks. No capital outlay, adds variety, builds community partnerships.",
              },
              {
                title: "Ghost Kitchen",
                investment: "$10K-$50K",
                margin: "10-15% revenue add",
                desc: "Partner with virtual kitchen services. Food delivered to your taproom without kitchen buildout.",
              },
            ].map((item, i) => (
              <div
                key={i}
                className={`animate-on-scroll delay-${(i + 1) * 100} border border-neutral-200 rounded-2xl p-6 hover-lift`}
              >
                <h3 className="font-[family-name:var(--font-serif)] text-xl font-semibold">{item.title}</h3>
                <div className="mt-4 flex gap-4 text-sm">
                  <div>
                    <p className="text-neutral-400">Investment</p>
                    <p className="font-semibold text-neutral-900">{item.investment}</p>
                  </div>
                  <div>
                    <p className="text-neutral-400">Impact</p>
                    <p className="font-semibold text-[#059669]">{item.margin}</p>
                  </div>
                </div>
                <p className="mt-4 text-sm text-neutral-600 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Live Music Section */}
      <section className="py-20 md:py-28 bg-neutral-50">
        <div className="mx-auto max-w-6xl px-6">
          <div className="grid md:grid-cols-2 gap-12 md:gap-16 items-center">
            <div>
              <p className="animate-on-scroll text-xs font-medium tracking-wider text-[#059669] uppercase">Atmosphere</p>
              <h2 className="animate-on-scroll mt-2 font-[family-name:var(--font-serif)] text-3xl sm:text-4xl font-semibold tracking-tight">
                Live Music & Events
              </h2>
              <p className="animate-on-scroll delay-100 mt-6 text-neutral-600 leading-relaxed">
                Book local musicians or host open mic nights to create a vibrant atmosphere. These events attract music lovers and can become weekly staples that draw in a consistent crowd.
              </p>
              <p className="animate-on-scroll delay-200 mt-4 text-neutral-600 leading-relaxed">
                Fridays and Saturdays should focus on energy: markets, live music, food trucks, limited beer releases. Thursday night live music gives guests a dependable start to their weekend routine.
              </p>

              <div className="animate-on-scroll delay-300 mt-8 p-6 bg-white rounded-xl">
                <p className="text-sm font-medium text-neutral-900 mb-2">Weekend Programming Formula</p>
                <div className="flex flex-wrap gap-2">
                  {["Live Music", "Food Trucks", "Markets", "Limited Releases", "Special Events"].map((tag, i) => (
                    <span key={i} className="px-3 py-1 bg-[#3ecf8e]/10 text-[#059669] text-sm rounded-full">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="image-reveal rounded-2xl overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=800&q=80"
                alt="Live music at venue"
                width={600}
                height={450}
                className="w-full h-auto"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Product Mix Evolution */}
      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-6">
          <div className="text-center max-w-2xl mx-auto">
            <p className="animate-on-scroll text-xs font-medium tracking-wider text-[#059669] uppercase">Product Strategy</p>
            <h2 className="animate-on-scroll mt-2 font-[family-name:var(--font-serif)] text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight">
              Beyond Beer
            </h2>
            <p className="animate-on-scroll delay-100 mt-6 text-lg text-neutral-600">
              Smart operators are diversifying beyond traditional beer into new categories that meet evolving consumer preferences.
            </p>
          </div>

          <div className="mt-16 grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { category: "NA Beer", growth: "+33.7%", note: "On-premise growth YOY" },
              { category: "NA IPAs", growth: "+170%", note: "Fastest growing segment" },
              { category: "Seltzers", growth: "Expanding", note: "Diversification play" },
              { category: "Lagers", growth: "Renaissance", note: "Simplicity trending" },
            ].map((item, i) => (
              <div
                key={i}
                className={`animate-on-scroll delay-${(i + 1) * 100} text-center p-8 rounded-2xl border border-neutral-200 hover-lift`}
              >
                <p className="text-sm text-neutral-500 uppercase tracking-wider">{item.category}</p>
                <p className="mt-2 text-3xl font-[family-name:var(--font-serif)] font-semibold text-[#059669]">{item.growth}</p>
                <p className="mt-2 text-sm text-neutral-600">{item.note}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Action Items */}
      <section className="py-20 md:py-28 border-t border-neutral-100">
        <div className="mx-auto max-w-3xl px-6">
          <h2 className="animate-on-scroll font-[family-name:var(--font-serif)] text-3xl sm:text-4xl font-semibold tracking-tight">
            Building Your Third Space
          </h2>

          <div className="animate-on-scroll delay-100 mt-10 space-y-6">
            {[
              { title: "Establish weekly rituals", desc: "Give each day a clear purpose. Member Mondays, Trivia Tuesdays, Food Truck Sundays. Build habits that keep people returning." },
              { title: "Start with trivia", desc: "Low investment, high return. Partner with established trivia companies for turnkey programming with proven retention." },
              { title: "Add food strategically", desc: "Start with food trucks to test demand before committing to kitchen buildout. Ghost kitchens offer middle-ground options." },
              { title: "Program weekends for energy", desc: "Live music, markets, limited releases, special events. Make Friday and Saturday destinations, not just stops." },
              { title: "Diversify your product mix", desc: "Non-alcoholic options are the fastest-growing segment. Meet customers where they are, not where they were." },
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
              Great beer gets them in the door.<br />Community keeps them coming back.
            </p>
          </div>
        </div>
      </section>

      {/* Sources */}
      <section className="py-12 border-t border-neutral-100 bg-neutral-50">
        <div className="mx-auto max-w-3xl px-6">
          <p className="text-xs font-medium tracking-wider text-neutral-400 uppercase mb-4">Sources</p>
          <div className="text-sm text-neutral-500 space-y-2">
            <p>• <a href="https://thebrewermagazine.com/building-community-in-your-taproom-through-weekly-programming/" className="text-[#059669] hover:underline">Brewer Magazine - Building Community Through Weekly Programming</a></p>
            <p>• <a href="https://tripleseat.com/blog/innovative-ideas-for-brewery-events-from-tastings-to-tap-takeovers/" className="text-[#059669] hover:underline">Tripleseat - Brewery Event Ideas</a></p>
            <p>• <a href="https://beerandbrewing.com/how-2ndkitchen-is-helping-breweries-increase-revenue-by-serving-food/" className="text-[#059669] hover:underline">Craft Beer & Brewing - Food Programs Increasing Revenue</a></p>
            <p>• <a href="https://www.brewersassociation.org/statistics-and-data/economic-impact-data/" className="text-[#059669] hover:underline">Brewers Association - Economic Impact Data</a></p>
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
            Want more hospitality insights?
          </h2>
          <p className="mt-4 text-neutral-600">
            Explore our library of expert articles on revenue optimization and industry trends.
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
