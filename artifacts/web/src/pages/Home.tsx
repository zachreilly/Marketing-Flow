import { Link } from "wouter";

const features = [
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09z" />
      </svg>
    ),
    title: "AI-Driven Campaigns",
    description: "Our algorithms analyse audience behavior in real time, auto-optimising every campaign for maximum ROI.",
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" />
      </svg>
    ),
    title: "Lightning Automation",
    description: "Set your strategy once. Our platform handles execution across every channel — 24/7, zero manual effort.",
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7.5 14.25v2.25m3-4.5v4.5m3-6.75v6.75m3-9v9M6 20.25h12A2.25 2.25 0 0020.25 18V6A2.25 2.25 0 0018 3.75H6A2.25 2.25 0 003.75 6v12A2.25 2.25 0 006 20.25z" />
      </svg>
    ),
    title: "Deep Analytics",
    description: "Unified dashboards give you a clear picture of what's working, with predictive insights to stay ahead.",
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    title: "Always-On Scaling",
    description: "Grow from startup to enterprise without adding headcount. Scale spend and reach at any pace.",
  },
];

const steps = [
  {
    number: "01",
    title: "Connect Your Stack",
    description: "Integrate your existing tools — CRM, ad accounts, email platforms — in minutes with our one-click connectors.",
  },
  {
    number: "02",
    title: "Define Your Goals",
    description: "Tell us what success looks like. Our AI maps your targets to the best-fit campaigns and automations.",
  },
  {
    number: "03",
    title: "Launch & Grow",
    description: "Go live instantly. Monitor performance in real time while we continuously optimise for better results.",
  },
];

const testimonials = [
  {
    quote: "Autopilot Systems tripled our qualified leads in 90 days. The AI just works — we barely had to lift a finger.",
    author: "Sarah Chen",
    title: "CMO, NovaTech Solutions",
    avatar: "SC",
  },
  {
    quote: "We cut our ad spend by 40% while increasing conversions. The ROI is unlike anything we've seen from a marketing tool.",
    author: "James Williams",
    title: "Founder, ScaleFast Agency",
    avatar: "JW",
  },
  {
    quote: "Finally, a platform that actually understands B2B marketing. Our pipeline has never been healthier.",
    author: "Priya Mehta",
    title: "Head of Growth, CloudBridge",
    avatar: "PM",
  },
];

const stats = [
  { value: "3.2×", label: "Average ROI" },
  { value: "500+", label: "Brands Served" },
  { value: "40%", label: "Cost Reduction" },
  { value: "97%", label: "Client Retention" },
];

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="relative min-h-screen flex items-center overflow-hidden grid-bg">
        <div className="radial-glow absolute inset-0 pointer-events-none" />
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-blue-500/8 rounded-full blur-3xl animate-glow-pulse" />
          <div className="absolute bottom-1/4 left-1/4 w-80 h-80 bg-cyan-500/6 rounded-full blur-3xl animate-glow-pulse" style={{ animationDelay: "1.5s" }} />
        </div>

        <div className="relative max-w-7xl mx-auto px-6 lg:px-8 pt-32 pb-24 w-full">
          <div className="max-w-4xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-blue-500/30 bg-blue-500/10 text-blue-400 text-xs font-medium mb-8">
              <span className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-pulse" />
              AI-Powered Marketing Automation
            </div>

            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-tight tracking-tight mb-6">
              Put Your Marketing{" "}
              <span className="gradient-text">On Autopilot</span>
            </h1>

            <p className="text-lg md:text-xl text-white/60 leading-relaxed mb-10 max-w-2xl">
              Autopilot Systems uses intelligent AI to run your ads, emails, and social campaigns automatically — so you can focus on building your business, not managing campaigns.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-gradient-to-r from-blue-500 to-cyan-500 text-white font-semibold hover:opacity-90 transition-all duration-200 shadow-lg shadow-blue-500/25 hover:shadow-blue-500/40 hover:-translate-y-0.5"
              >
                Start Free Trial
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>
              <Link
                href="/services"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl border border-white/15 text-white/80 font-semibold hover:bg-white/5 hover:text-white hover:border-white/25 transition-all duration-200"
              >
                Explore Services
              </Link>
            </div>

            <div className="flex items-center gap-4 mt-10">
              <div className="flex -space-x-2">
                {["#3b82f6", "#06b6d4", "#8b5cf6"].map((color, i) => (
                  <div
                    key={i}
                    className="w-8 h-8 rounded-full border-2 border-[#080d1a] flex items-center justify-center text-xs text-white font-semibold"
                    style={{ backgroundColor: color }}
                  >
                    {["J", "M", "A"][i]}
                  </div>
                ))}
              </div>
              <p className="text-white/50 text-sm">
                Trusted by <span className="text-white/80 font-semibold">500+</span> marketing teams
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="border-y border-white/8 bg-[#080d1a]/50">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-3xl md:text-4xl font-bold gradient-text mb-1">{stat.value}</div>
                <div className="text-white/50 text-sm">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-24 lg:py-32">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-cyan-500/30 bg-cyan-500/10 text-cyan-400 text-xs font-medium mb-4">
              Why Autopilot Systems
            </div>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4">
              Everything you need to{" "}
              <span className="gradient-text">grow faster</span>
            </h2>
            <p className="text-white/50 text-lg max-w-2xl mx-auto">
              A complete marketing automation suite designed to multiply your results without multiplying your workload.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {features.map((feature, i) => (
              <div
                key={i}
                className="group p-6 rounded-2xl border border-white/8 bg-white/3 card-glow transition-all duration-300 hover:border-blue-500/30 hover:bg-blue-500/5"
              >
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500/20 to-cyan-500/20 border border-blue-500/20 flex items-center justify-center text-blue-400 mb-4 group-hover:border-blue-500/40 transition-colors">
                  {feature.icon}
                </div>
                <h3 className="text-white font-semibold text-lg mb-2">{feature.title}</h3>
                <p className="text-white/55 text-sm leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it Works */}
      <section className="py-24 lg:py-32 border-t border-white/8">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-blue-500/30 bg-blue-500/10 text-blue-400 text-xs font-medium mb-4">
              How It Works
            </div>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4">
              Live in three simple steps
            </h2>
            <p className="text-white/50 text-lg max-w-xl mx-auto">
              No long onboarding. No technical setup. Launch your automated marketing engine in a day.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 relative">
            <div className="hidden md:block absolute top-10 left-1/6 right-1/6 h-px bg-gradient-to-r from-transparent via-blue-500/30 to-transparent" />
            {steps.map((step, i) => (
              <div key={i} className="relative text-center px-6">
                <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-gradient-to-br from-blue-500/15 to-cyan-500/15 border border-blue-500/25 mb-6 relative z-10">
                  <span className="text-2xl font-bold gradient-text">{step.number}</span>
                </div>
                <h3 className="text-white font-semibold text-xl mb-3">{step.title}</h3>
                <p className="text-white/50 text-sm leading-relaxed">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 lg:py-32 border-t border-white/8">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-cyan-500/30 bg-cyan-500/10 text-cyan-400 text-xs font-medium mb-4">
              Client Stories
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Results that speak for themselves
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((testimonial, i) => (
              <div
                key={i}
                className="p-6 rounded-2xl border border-white/8 bg-white/3 card-glow transition-all duration-300 hover:border-blue-500/20 flex flex-col"
              >
                <div className="flex mb-4">
                  {[...Array(5)].map((_, si) => (
                    <svg key={si} className="w-4 h-4 text-blue-400" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                    </svg>
                  ))}
                </div>
                <blockquote className="text-white/70 text-sm leading-relaxed mb-6 flex-1">
                  "{testimonial.quote}"
                </blockquote>
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center text-white text-xs font-bold">
                    {testimonial.avatar}
                  </div>
                  <div>
                    <div className="text-white text-sm font-semibold">{testimonial.author}</div>
                    <div className="text-white/45 text-xs">{testimonial.title}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 lg:py-32 border-t border-white/8">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="relative rounded-3xl overflow-hidden border border-blue-500/20 bg-gradient-to-br from-blue-500/10 via-transparent to-cyan-500/10 p-12 md:p-16 text-center">
            <div className="absolute inset-0 grid-bg opacity-30" />
            <div className="relative">
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4">
                Ready to grow on autopilot?
              </h2>
              <p className="text-white/55 text-lg mb-10 max-w-xl mx-auto">
                Join hundreds of businesses already using Autopilot Systems to drive more revenue with less effort.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-xl bg-gradient-to-r from-blue-500 to-cyan-500 text-white font-semibold hover:opacity-90 transition-all shadow-lg shadow-blue-500/25 hover:-translate-y-0.5"
                >
                  Start Free Trial
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </Link>
                <Link
                  href="/about"
                  className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-xl border border-white/15 text-white/80 font-semibold hover:bg-white/5 hover:text-white transition-all"
                >
                  Learn More
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
