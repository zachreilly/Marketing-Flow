import { Link } from "wouter";

const services = [
  {
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7.5 8.25h9m-9 3H12m-9.75 1.51c0 1.6 1.123 2.994 2.707 3.227 1.129.166 2.27.293 3.423.379.35.026.67.21.865.501L12 21l2.755-4.133a1.14 1.14 0 01.865-.501 48.172 48.172 0 003.423-.379c1.584-.233 2.707-1.626 2.707-3.228V6.741c0-1.602-1.123-2.995-2.707-3.228A48.394 48.394 0 0012 3c-2.392 0-4.744.175-7.043.513C3.373 3.746 2.25 5.14 2.25 6.741v6.018z" />
      </svg>
    ),
    title: "Social Media Automation",
    tagline: "Always-on social presence",
    description: "Schedule, publish, and optimise content across all your social channels automatically. Our AI suggests trending topics, optimal posting times, and engagement strategies.",
    features: ["Multi-platform scheduling", "AI content suggestions", "Engagement auto-responses", "Performance analytics"],
    color: "cyan",
  },
  {
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
      </svg>
    ),
    title: "Email Marketing",
    tagline: "Hyper-personalised at scale",
    description: "Send the right message to the right person at exactly the right moment. AI-driven segmentation, personalisation, and send-time optimisation that drives open rates and conversions.",
    features: ["Smart segmentation", "Behavioural triggers", "Personalised content blocks", "Deliverability optimisation"],
    color: "violet",
  },
  {
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M18 18.72a9.094 9.094 0 003.741-.479 3 3 0 00-4.682-2.72m.94 3.198l.001.031c0 .225-.012.447-.037.666A11.944 11.944 0 0112 21c-2.17 0-4.207-.576-5.963-1.584A6.062 6.062 0 016 18.719m12 0a5.971 5.971 0 00-.941-3.197m0 0A5.995 5.995 0 0012 12.75a5.995 5.995 0 00-5.058 2.772m0 0a3 3 0 00-4.681 2.72 8.986 8.986 0 003.74.477m.94-3.197a5.971 5.971 0 00-.94 3.197M15 6.75a3 3 0 11-6 0 3 3 0 016 0zm6 3a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0zm-13.5 0a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0z" />
      </svg>
    ),
    title: "Lead Generation",
    tagline: "Qualified leads on demand",
    description: "Attract, capture, and qualify prospects automatically. Our AI identifies high-intent signals and routes the best leads directly into your sales pipeline.",
    features: ["Intent-based targeting", "Landing page builder", "Lead scoring AI", "CRM auto-sync"],
    color: "green",
  },
  {
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M14.857 17.082a23.848 23.848 0 005.454-1.31A8.967 8.967 0 0118 9.75v-.7V9A6 6 0 006 9v.75a8.967 8.967 0 01-2.312 6.022c1.733.64 3.56 1.085 5.455 1.31m5.714 0a24.255 24.255 0 01-5.714 0m5.714 0a3 3 0 11-5.714 0" />
      </svg>
    ),
    title: "AutoPrompt",
    tagline: "Automated reminders, fewer last-minute panics",
    description: "Keep clients and prospects engaged with perfectly timed automated reminders. Reduce no-shows, follow up on quotes, and stay top of mind — all without lifting a finger.",
    features: ["Automated appointment reminders", "Quote & proposal follow-ups", "Custom reminder sequences", "SMS & email delivery"],
    color: "orange",
  },
  {
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0l3.181 3.183a8.25 8.25 0 0013.803-3.7M4.031 9.865a8.25 8.25 0 0113.803-3.7l3.181 3.182m0-4.991v4.99" />
      </svg>
    ),
    title: "Lead Reviver",
    tagline: "Turn cold leads into live conversations",
    description: "Instead of letting old leads go cold and die, Lead Reviver automatically reopens conversations at the right moment — reigniting interest and converting prospects who previously went quiet.",
    features: ["Automated re-engagement sequences", "Smart timing & personalisation", "Multi-channel outreach (SMS & email)", "Pipeline recovery reporting"],
    color: "violet",
  },
  {
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M11.48 3.499a.562.562 0 011.04 0l2.125 5.111a.563.563 0 00.475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 00-.182.557l1.285 5.385a.562.562 0 01-.84.61l-4.725-2.885a.563.563 0 00-.586 0L6.982 20.54a.562.562 0 01-.84-.61l1.285-5.386a.562.562 0 00-.182-.557l-4.204-3.602a.562.562 0 01.321-.988l5.518-.442a.563.563 0 00.475-.345L11.48 3.5z" />
      </svg>
    ),
    title: "Review Generation",
    tagline: "More 5-star reviews, on autopilot",
    description: "Automatically prompt happy customers to leave reviews on Google, Trustpilot, and other platforms — at exactly the right moment. Turn satisfied clients into powerful social proof.",
    features: ["Automated review requests", "Google & Trustpilot support", "Smart timing triggers", "Review monitoring & alerts"],
    color: "blue",
  },
  {
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
      </svg>
    ),
    title: "Reputation Management",
    tagline: "Protect & grow your brand image",
    description: "Build a strong, trustworthy online reputation that attracts new clients. We monitor your brand mentions, manage review responses, and proactively strengthen how your business is perceived.",
    features: ["Brand mention monitoring", "Review response management", "Reputation score tracking", "Competitor benchmarking"],
    color: "cyan",
  },
];

const colorMap: Record<string, { icon: string; badge: string; border: string }> = {
  blue: {
    icon: "from-blue-500/20 to-blue-400/10 border-blue-500/20 text-blue-400",
    badge: "bg-blue-500/10 text-blue-400 border-blue-500/20",
    border: "hover:border-blue-500/30 hover:bg-blue-500/5",
  },
  cyan: {
    icon: "from-cyan-500/20 to-cyan-400/10 border-cyan-500/20 text-cyan-400",
    badge: "bg-cyan-500/10 text-cyan-400 border-cyan-500/20",
    border: "hover:border-cyan-500/30 hover:bg-cyan-500/5",
  },
  violet: {
    icon: "from-violet-500/20 to-violet-400/10 border-violet-500/20 text-violet-400",
    badge: "bg-violet-500/10 text-violet-400 border-violet-500/20",
    border: "hover:border-violet-500/30 hover:bg-violet-500/5",
  },
  green: {
    icon: "from-emerald-500/20 to-emerald-400/10 border-emerald-500/20 text-emerald-400",
    badge: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
    border: "hover:border-emerald-500/30 hover:bg-emerald-500/5",
  },
  orange: {
    icon: "from-orange-500/20 to-orange-400/10 border-orange-500/20 text-orange-400",
    badge: "bg-orange-500/10 text-orange-400 border-orange-500/20",
    border: "hover:border-orange-500/30 hover:bg-orange-500/5",
  },
};

export default function Services() {
  return (
    <>
      {/* Hero */}
      <section className="relative pt-32 pb-20 overflow-hidden grid-bg">
        <div className="radial-glow absolute inset-0 pointer-events-none" />
        <div className="max-w-7xl mx-auto px-6 lg:px-8 text-center relative">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-blue-500/30 bg-blue-500/10 text-blue-400 text-xs font-medium mb-6">
            Our Services
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-5 tracking-tight">
            A full marketing engine,{" "}
            <span className="gradient-text">fully automated</span>
          </h1>
          <p className="text-white/55 text-lg max-w-2xl mx-auto mb-10">
            Every service is powered by AI that learns, adapts, and optimises — delivering consistent results without constant management.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-gradient-to-r from-blue-500 to-cyan-500 text-white font-semibold hover:opacity-90 transition-all shadow-lg shadow-blue-500/25 hover:-translate-y-0.5"
          >
            Get Started Today
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </Link>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, i) => {
              const colors = colorMap[service.color] || colorMap.blue;
              return (
                <div
                  key={i}
                  className={`group p-7 rounded-2xl border border-white/8 bg-white/3 card-glow transition-all duration-300 flex flex-col ${colors.border}`}
                >
                  <div className={`w-14 h-14 rounded-xl bg-gradient-to-br border flex items-center justify-center mb-5 group-hover:scale-105 transition-transform ${colors.icon}`}>
                    {service.icon}
                  </div>
                  <div className={`inline-flex self-start items-center px-2.5 py-1 rounded-full border text-xs font-medium mb-3 ${colors.badge}`}>
                    {service.tagline}
                  </div>
                  <h3 className="text-white font-bold text-xl mb-3">{service.title}</h3>
                  <p className="text-white/55 text-sm leading-relaxed mb-5 flex-1">{service.description}</p>
                  <ul className="space-y-2">
                    {service.features.map((feature, fi) => (
                      <li key={fi} className="flex items-center gap-2.5 text-white/60 text-sm">
                        <svg className="w-4 h-4 text-blue-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 border-t border-white/8">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="relative rounded-3xl overflow-hidden border border-blue-500/20 bg-gradient-to-br from-blue-500/10 via-transparent to-cyan-500/10 p-10 md:p-14 text-center">
            <div className="absolute inset-0 grid-bg opacity-30" />
            <div className="relative">
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                Not sure where to start?
              </h2>
              <p className="text-white/55 text-lg mb-8 max-w-lg mx-auto">
                Book a free strategy call and we'll recommend the right combination of services for your business.
              </p>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl bg-gradient-to-r from-blue-500 to-cyan-500 text-white font-semibold hover:opacity-90 transition-all shadow-lg shadow-blue-500/25"
              >
                Book a Free Strategy Call
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
