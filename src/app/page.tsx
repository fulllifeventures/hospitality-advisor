import Link from "next/link";
import { getRecentArticles } from "@/data/articles";

export default function Home() {
  const recentArticles = getRecentArticles(7);

  return (
    <>
      {/* Hero Section with Rhombus Pattern */}
      <section
        className="min-h-[90vh] flex items-center border-b border-[#e5e5e5] relative"
        style={{
          background: `
            linear-gradient(135deg, rgba(62, 207, 142, 0.06) 25%, transparent 25%) -10px 0/ 20px 20px,
            linear-gradient(225deg, rgba(62, 207, 142, 0.03) 25%, transparent 25%) -10px 0/ 20px 20px,
            linear-gradient(315deg, rgba(62, 207, 142, 0.06) 25%, transparent 25%) 0px 0/ 20px 20px,
            linear-gradient(45deg, rgba(62, 207, 142, 0.03) 25%, #ffffff 25%) 0px 0/ 20px 20px
          `,
        }}
      >
        <div className="mx-auto max-w-[72rem] px-6 py-24 md:py-32">
          <div className="max-w-4xl">
            <p className="text-sm font-medium tracking-wider text-[#059669] uppercase">
              Financial Intelligence for Hospitality
            </p>

            <h1 className="mt-8 font-[family-name:var(--font-serif)] text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-semibold tracking-[-0.03em] leading-[1.05]">
              Navigate hospitality finance with{" "}
              <span className="relative inline-block">
                clarity
                {/* Swirly underline SVG */}
                <svg
                  className="absolute -bottom-2 left-0 w-full h-4 text-[#3ecf8e]"
                  viewBox="0 0 200 20"
                  fill="none"
                  preserveAspectRatio="none"
                >
                  <path
                    d="M2 17C20 9 40 5 60 7C80 9 100 17 120 15C140 13 160 5 180 7C190 8 198 12 198 12"
                    stroke="currentColor"
                    strokeWidth="3"
                    strokeLinecap="round"
                    fill="none"
                  />
                </svg>
              </span>
            </h1>

            <p className="mt-10 text-xl text-[#525252] leading-relaxed max-w-2xl">
              Expert insights and practical strategies to help hospitality
              professionals master budgeting, revenue optimization, and
              financial planning.
            </p>

            <div className="mt-12 flex flex-col sm:flex-row gap-4">
              <Link
                href="/articles"
                className="inline-flex items-center justify-center rounded-full bg-[#0a0a0a] px-10 py-5 text-base font-medium text-white hover:bg-[#262626] transition-colors"
              >
                Read Articles
              </Link>
              <Link
                href="/about"
                className="inline-flex items-center justify-center rounded-full border border-[#e5e5e5] px-10 py-5 text-base font-medium text-[#525252] hover:border-[#3ecf8e] hover:text-[#059669] transition-colors"
              >
                Learn More
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="border-b border-[#e5e5e5] bg-[#F5F0E8]">
        <div className="mx-auto max-w-[72rem] px-6 py-16">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-16">
            <div>
              <p className="font-[family-name:var(--font-serif)] text-4xl font-semibold text-[#059669]">
                50+
              </p>
              <p className="mt-2 text-sm text-[#737373]">Expert Articles</p>
            </div>
            <div>
              <p className="font-[family-name:var(--font-serif)] text-4xl font-semibold text-[#059669]">
                15K+
              </p>
              <p className="mt-2 text-sm text-[#737373]">Monthly Readers</p>
            </div>
            <div>
              <p className="font-[family-name:var(--font-serif)] text-4xl font-semibold text-[#059669]">
                8
              </p>
              <p className="mt-2 text-sm text-[#737373]">Core Topics</p>
            </div>
            <div>
              <p className="font-[family-name:var(--font-serif)] text-4xl font-semibold text-[#059669]">
                2024
              </p>
              <p className="mt-2 text-sm text-[#737373]">Latest Updates</p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Articles - Bento Grid */}
      <section className="py-24">
        <div className="mx-auto max-w-[72rem] px-6">
          <div className="flex items-end justify-between mb-12">
            <div>
              <p className="text-xs font-medium tracking-[0.05em] text-[#059669] uppercase">
                Latest Insights
              </p>
              <h2 className="mt-2 font-[family-name:var(--font-serif)] text-3xl sm:text-4xl font-semibold tracking-[-0.02em]">
                Featured Articles
              </h2>
            </div>
            <Link
              href="/articles"
              className="hidden sm:inline-flex items-center gap-2 text-sm font-medium text-[#059669] hover:text-[#3ecf8e] transition-colors"
            >
              View all
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
          </div>

          {/* Bento Grid Layout */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 auto-rows-[280px]">
            {recentArticles.map((article, index) => (
              <article
                key={article.slug}
                className={`group relative overflow-hidden rounded-2xl border border-transparent hover:border-[#3ecf8e]/30 transition-all duration-300 ${
                  index === 0 ? 'md:col-span-2 md:row-span-2' : ''
                }`}
              >
                <Link href={`/articles/${article.slug}`} className="block h-full">
                  {/* Background Image */}
                  <div className="absolute inset-0">
                    {article.featuredImage && (
                      <img
                        src={article.featuredImage}
                        alt={article.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                      />
                    )}
                    {/* Gradient Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/50 to-black/20" />
                  </div>

                  {/* Content */}
                  <div className="relative h-full flex flex-col justify-end p-6 md:p-8">
                    <div className="flex items-center gap-3 mb-3">
                      <span className="inline-flex items-center rounded-full bg-[#3ecf8e]/20 backdrop-blur-sm px-3 py-1 text-xs font-medium text-[#3ecf8e]">
                        {article.category}
                      </span>
                      <span className="text-xs text-white/70">
                        {article.readTime}
                      </span>
                    </div>
                    <h3 className={`font-[family-name:var(--font-serif)] font-semibold tracking-[-0.01em] text-white leading-tight ${
                      index === 0 ? 'text-2xl md:text-4xl' : 'text-xl md:text-2xl'
                    }`}>
                      {article.title}
                    </h3>
                    {index === 0 && (
                      <p className="mt-4 text-white/80 leading-relaxed line-clamp-2 max-w-xl">
                        {article.excerpt}
                      </p>
                    )}
                    <div className="mt-4 flex items-center gap-2 text-sm font-medium text-[#3ecf8e] group-hover:text-white transition-colors">
                      <span>Read article</span>
                      <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                      </svg>
                    </div>
                  </div>
                </Link>
              </article>
            ))}
          </div>

          <div className="mt-10 text-center sm:hidden">
            <Link
              href="/articles"
              className="inline-flex items-center gap-2 text-sm font-medium text-[#059669]"
            >
              View all articles
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      {/* Topics Grid with Isometric Pattern */}
      <section
        className="py-24 border-t border-[#e5e5e5]"
        style={{
          background: `radial-gradient(rgba(62, 207, 142, 0.08) 1px, transparent 1px)`,
          backgroundSize: "16px 16px",
        }}
      >
        <div className="mx-auto max-w-[72rem] px-6">
          <div className="max-w-xl">
            <p className="text-xs font-medium tracking-[0.05em] text-[#a3a3a3] uppercase">
              Areas of Focus
            </p>
            <h2 className="mt-2 font-[family-name:var(--font-serif)] text-3xl sm:text-4xl font-semibold tracking-[-0.02em]">
              Comprehensive coverage
            </h2>
            <p className="mt-4 text-[#737373] leading-relaxed">
              Deep expertise across the full spectrum of hospitality financial management.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { title: "Budgeting", desc: "Strategic planning" },
              { title: "Revenue", desc: "Optimization tactics" },
              { title: "Accounting", desc: "Industry standards" },
              { title: "Cash Flow", desc: "Liquidity management" },
              { title: "KPIs", desc: "Performance metrics" },
              { title: "Cost Control", desc: "Efficiency gains" },
              { title: "Forecasting", desc: "Predictive analysis" },
              { title: "Investment", desc: "Capital allocation" },
            ].map((topic) => (
              <div
                key={topic.title}
                className="group rounded-2xl border border-[#e5e5e5] bg-white p-6 hover:border-[#3ecf8e]/50 hover:shadow-sm transition-all cursor-pointer"
              >
                <p className="font-[family-name:var(--font-serif)] text-lg font-semibold group-hover:text-[#059669] transition-colors">
                  {topic.title}
                </p>
                <p className="mt-1 text-sm text-[#737373]">{topic.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-24 border-t border-[#e5e5e5] bg-[#F5F0E8]">
        <div className="mx-auto max-w-[72rem] px-6">
          <div className="text-center mb-16">
            <p className="text-xs font-medium tracking-[0.05em] text-[#a3a3a3] uppercase">
              Trusted by Industry Leaders
            </p>
            <h2 className="mt-2 font-[family-name:var(--font-serif)] text-3xl sm:text-4xl font-semibold tracking-[-0.02em]">
              What professionals say
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                quote: "The budgeting frameworks have transformed how we approach annual planning. Our forecasting accuracy improved by 23% in the first quarter.",
                author: "Sarah Chen",
                role: "Director of Finance",
                company: "Meridian Hotels Group",
              },
              {
                quote: "Finally, financial content written by people who understand hospitality. The revenue management strategies are practical and immediately actionable.",
                author: "Marcus Williams",
                role: "General Manager",
                company: "The Wellington Resort",
              },
              {
                quote: "Essential reading for anyone serious about hospitality finance. The KPI benchmarks alone have helped us identify significant cost savings.",
                author: "Elena Rodriguez",
                role: "CFO",
                company: "Coastal Dining Collective",
              },
            ].map((testimonial, index) => (
              <div
                key={index}
                className="relative rounded-2xl border border-[#e5e5e5] p-8 hover:border-[#3ecf8e]/50 transition-colors"
              >
                <svg className="w-10 h-10 text-[#3ecf8e]/20 mb-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                </svg>
                <p className="text-[#525252] leading-relaxed mb-6">
                  {testimonial.quote}
                </p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-[#3ecf8e]/10 flex items-center justify-center">
                    <span className="text-sm font-semibold text-[#059669]">
                      {testimonial.author.split(' ').map(n => n[0]).join('')}
                    </span>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-[#171717]">{testimonial.author}</p>
                    <p className="text-xs text-[#737373]">{testimonial.role}, {testimonial.company}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Resources Section */}
      <section className="py-24 border-t border-[#e5e5e5]">
        <div className="mx-auto max-w-[72rem] px-6">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
            <div>
              <p className="text-xs font-medium tracking-[0.05em] text-[#a3a3a3] uppercase">
                Free Resources
              </p>
              <h2 className="mt-2 font-[family-name:var(--font-serif)] text-3xl sm:text-4xl font-semibold tracking-[-0.02em]">
                Tools for your success
              </h2>
              <p className="mt-4 text-[#737373] leading-relaxed max-w-xl">
                Download practical templates and frameworks to streamline your financial operations.
              </p>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                title: "Hotel Budget Template",
                description: "Comprehensive Excel template with departmental breakdowns, variance tracking, and automated calculations.",
                icon: (
                  <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                ),
                tag: "Spreadsheet",
              },
              {
                title: "KPI Dashboard",
                description: "Track RevPAR, ADR, occupancy, and 20+ metrics with this visual dashboard framework.",
                icon: (
                  <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 8v8m-4-5v5m-4-2v2m-2 4h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                ),
                tag: "Dashboard",
              },
              {
                title: "Cash Flow Forecast",
                description: "13-week rolling forecast template with scenario planning and liquidity alerts.",
                icon: (
                  <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                ),
                tag: "Template",
              },
            ].map((resource, index) => (
              <div
                key={index}
                className="group relative rounded-2xl border border-[#e5e5e5] bg-white p-8 hover:border-[#3ecf8e]/50 hover:shadow-md transition-all cursor-pointer"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="w-12 h-12 rounded-xl bg-[#3ecf8e]/10 flex items-center justify-center text-[#059669]">
                    {resource.icon}
                  </div>
                  <span className="inline-flex items-center rounded-full bg-[#f5f5f5] px-3 py-1 text-xs font-medium text-[#737373]">
                    {resource.tag}
                  </span>
                </div>
                <h3 className="font-[family-name:var(--font-serif)] text-xl font-semibold tracking-[-0.01em] group-hover:text-[#059669] transition-colors">
                  {resource.title}
                </h3>
                <p className="mt-3 text-sm text-[#737373] leading-relaxed">
                  {resource.description}
                </p>
                <div className="mt-6 flex items-center gap-2 text-sm font-medium text-[#059669]">
                  <span>Download free</span>
                  <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                  </svg>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section
        className="py-24 border-t border-[#e5e5e5] relative overflow-hidden"
        style={{
          background: `
            linear-gradient(135deg, rgba(62, 207, 142, 0.08) 25%, transparent 25%) -10px 0/ 20px 20px,
            linear-gradient(225deg, rgba(62, 207, 142, 0.04) 25%, transparent 25%) -10px 0/ 20px 20px,
            linear-gradient(315deg, rgba(62, 207, 142, 0.08) 25%, transparent 25%) 0px 0/ 20px 20px,
            linear-gradient(45deg, rgba(62, 207, 142, 0.04) 25%, #ffffff 25%) 0px 0/ 20px 20px
          `,
        }}
      >
        <div className="mx-auto max-w-[72rem] px-6">
          <div className="max-w-2xl mx-auto text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-[#3ecf8e]/10 mb-6">
              <svg className="w-8 h-8 text-[#059669]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
            </div>
            <h2 className="font-[family-name:var(--font-serif)] text-3xl sm:text-4xl font-semibold tracking-[-0.02em]">
              Get weekly insights
            </h2>
            <p className="mt-4 text-[#737373] leading-relaxed">
              Join 15,000+ hospitality professionals receiving our latest articles,
              industry analysis, and exclusive resources every Thursday.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 rounded-full border border-[#e5e5e5] bg-white px-6 py-4 text-sm focus:border-[#3ecf8e] focus:outline-none transition-colors"
              />
              <button className="rounded-full bg-[#0a0a0a] px-8 py-4 text-sm font-medium text-white hover:bg-[#262626] transition-colors">
                Subscribe
              </button>
            </div>
            <p className="mt-4 text-xs text-[#a3a3a3]">
              Free forever. No spam. Unsubscribe anytime.
            </p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 border-t border-[#e5e5e5]">
        <div className="mx-auto max-w-[72rem] px-6">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="font-[family-name:var(--font-serif)] text-3xl sm:text-4xl font-semibold tracking-[-0.02em]">
              Start making informed financial decisions
            </h2>
            <p className="mt-6 text-[#737373] leading-relaxed">
              Access our library of expert articles and transform how you approach
              hospitality finance.
            </p>
            <Link
              href="/articles"
              className="mt-10 inline-flex items-center justify-center rounded-full bg-[#0a0a0a] px-10 py-4 text-sm font-medium text-white hover:bg-[#262626] transition-colors"
            >
              Explore All Articles
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
