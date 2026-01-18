import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn about Hospitality Advisor and our mission to help hospitality professionals succeed with financial management.",
};

export default function AboutPage() {
  return (
    <>
      {/* Header with Grid Pattern */}
      <section
        className="py-24 border-b border-[#e5e5e5]"
        style={{
          background: `
            linear-gradient(rgba(62, 207, 142, 0.04) 1px, transparent 1px),
            linear-gradient(to right, rgba(62, 207, 142, 0.04) 1px, transparent 1px)
          `,
          backgroundSize: "40px 40px",
        }}
      >
        <div className="mx-auto max-w-[72rem] px-6">
          <p className="text-xs font-medium tracking-[0.05em] text-[#a3a3a3] uppercase">
            Our Story
          </p>
          <h1 className="mt-2 font-[family-name:var(--font-serif)] text-4xl sm:text-5xl font-semibold tracking-[-0.02em] max-w-2xl">
            Clarity in hospitality finance
          </h1>
          <p className="mt-6 text-lg text-[#737373] max-w-2xl leading-relaxed">
            We combine deep industry expertise with data-driven insights to help
            hospitality professionals navigate financial complexity with confidence.
          </p>
        </div>
      </section>

      {/* Mission */}
      <section className="py-24">
        <div className="mx-auto max-w-[72rem] px-6">
          <div className="grid md:grid-cols-2 gap-16">
            <div>
              <p className="text-xs font-medium tracking-[0.05em] text-[#a3a3a3] uppercase">
                Mission
              </p>
              <h2 className="mt-2 font-[family-name:var(--font-serif)] text-2xl sm:text-3xl font-semibold tracking-[-0.02em]">
                Democratizing financial intelligence
              </h2>
            </div>
            <div className="space-y-6">
              <p className="text-[#525252] leading-relaxed">
                Financial literacy is the foundation of success in hospitality.
                Whether you are managing a boutique hotel, running a restaurant, or
                overseeing a large portfolio, understanding your finances is
                essential, but it should not require a finance degree.
              </p>
              <p className="text-[#525252] leading-relaxed">
                We exist to bridge that gap. By combining rigorous analysis with
                industry expertise, we make hospitality financial knowledge
                accessible to everyone, from first-time managers to seasoned
                executives.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* What We Do */}
      <section className="py-24 border-t border-[#e5e5e5]">
        <div className="mx-auto max-w-[72rem] px-6">
          <p className="text-xs font-medium tracking-[0.05em] text-[#a3a3a3] uppercase">
            What We Do
          </p>
          <h2 className="mt-2 font-[family-name:var(--font-serif)] text-2xl sm:text-3xl font-semibold tracking-[-0.02em]">
            Three pillars of value
          </h2>

          <div className="mt-16 grid md:grid-cols-3 gap-6">
            <div className="rounded-2xl border border-[#e5e5e5] p-8 hover:border-[#3ecf8e]/50 hover:shadow-sm transition-all">
              <div className="w-12 h-12 rounded-xl bg-[#3ecf8e]/10 flex items-center justify-center text-[#059669] font-semibold">
                01
              </div>
              <h3 className="mt-6 font-[family-name:var(--font-serif)] text-xl font-semibold tracking-[-0.01em]">
                Expert Content
              </h3>
              <p className="mt-3 text-[#737373] leading-relaxed">
                In-depth articles covering budgeting, revenue management, accounting,
                and cash flow, written specifically for hospitality professionals.
              </p>
            </div>

            <div className="rounded-2xl border border-[#e5e5e5] p-8 hover:border-[#3ecf8e]/50 hover:shadow-sm transition-all">
              <div className="w-12 h-12 rounded-xl bg-[#3ecf8e]/10 flex items-center justify-center text-[#059669] font-semibold">
                02
              </div>
              <h3 className="mt-6 font-[family-name:var(--font-serif)] text-xl font-semibold tracking-[-0.01em]">
                Data-Driven Analysis
              </h3>
              <p className="mt-3 text-[#737373] leading-relaxed">
                Leverage industry benchmarks and financial models to analyze trends,
                measure performance, and discover optimization opportunities.
              </p>
            </div>

            <div className="rounded-2xl border border-[#e5e5e5] p-8 hover:border-[#3ecf8e]/50 hover:shadow-sm transition-all">
              <div className="w-12 h-12 rounded-xl bg-[#3ecf8e]/10 flex items-center justify-center text-[#059669] font-semibold">
                03
              </div>
              <h3 className="mt-6 font-[family-name:var(--font-serif)] text-xl font-semibold tracking-[-0.01em]">
                Practical Frameworks
              </h3>
              <p className="mt-3 text-[#737373] leading-relaxed">
                Ready-to-use templates and frameworks you can implement immediately
                to improve your financial operations.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Topics */}
      <section className="py-24 border-t border-[#e5e5e5]">
        <div className="mx-auto max-w-[72rem] px-6">
          <div className="grid md:grid-cols-2 gap-16">
            <div>
              <p className="text-xs font-medium tracking-[0.05em] text-[#a3a3a3] uppercase">
                Coverage
              </p>
              <h2 className="mt-2 font-[family-name:var(--font-serif)] text-2xl sm:text-3xl font-semibold tracking-[-0.02em]">
                Comprehensive expertise
              </h2>
              <p className="mt-4 text-[#737373] leading-relaxed">
                We cover the full spectrum of hospitality financial management,
                from daily operations to long-term strategic planning.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3">
              {[
                "Budgeting",
                "Revenue Management",
                "Accounting",
                "Cash Flow",
                "KPIs and Metrics",
                "Cost Control",
                "Forecasting",
                "Investment Analysis",
              ].map((topic) => (
                <div
                  key={topic}
                  className="rounded-xl border border-[#e5e5e5] px-4 py-3 text-sm hover:border-[#3ecf8e]/50 transition-colors"
                >
                  {topic}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 border-t border-[#e5e5e5]">
        <div className="mx-auto max-w-[72rem] px-6">
          <div className="max-w-xl">
            <h2 className="font-[family-name:var(--font-serif)] text-2xl sm:text-3xl font-semibold tracking-[-0.02em]">
              Ready to gain clarity?
            </h2>
            <p className="mt-4 text-[#737373] leading-relaxed">
              Explore our articles and start making more informed financial
              decisions for your hospitality business.
            </p>
            <Link
              href="/articles"
              className="mt-8 inline-flex items-center justify-center rounded-full bg-[#0a0a0a] px-8 py-4 text-sm font-medium text-white hover:bg-[#262626] transition-colors"
            >
              Browse Articles
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
