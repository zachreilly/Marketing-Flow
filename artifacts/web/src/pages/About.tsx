import { Link } from "wouter";

const values = [
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09z" />
      </svg>
    ),
    title: "Innovation First",
    description: "We invest heavily in research and AI development to ensure our clients always have access to the most advanced marketing technology.",
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15.182 15.182a4.5 4.5 0 01-6.364 0M21 12a9 9 0 11-18 0 9 9 0 0118 0zM9.75 9.75c0 .414-.168.75-.375.75S9 10.164 9 9.75 9.168 9 9.375 9s.375.336.375.75zm-.375 0h.008v.015h-.008V9.75zm5.625 0c0 .414-.168.75-.375.75s-.375-.336-.375-.75.168-.75.375-.75.375.336.375.75zm-.375 0h.008v.015h-.008V9.75z" />
      </svg>
    ),
    title: "Client Obsessed",
    description: "Every decision we make is driven by the question: does this create real, measurable value for our clients?",
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" />
      </svg>
    ),
    title: "Speed & Scale",
    description: "We build for the long game — infrastructure and algorithms that grow with you, from your first campaign to your thousandth.",
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    title: "Radical Transparency",
    description: "No black boxes. You'll always understand what our AI is doing and why, with full reporting at every level.",
  },
];

const team = [
  {
    name: "Alex Morgan",
    role: "CEO & Co-Founder",
    bio: "Former VP of Growth at a Series C SaaS company. 10+ years in performance marketing.",
    avatar: "/images/team-1.png",
    initials: "AM",
  },
  {
    name: "Jordan Lee",
    role: "CTO & Co-Founder",
    bio: "Machine learning engineer who built ad optimisation systems at scale. Ex-Google.",
    avatar: "/images/team-2.png",
    initials: "JL",
  },
  {
    name: "Sam Rivera",
    role: "Head of Client Success",
    bio: "Dedicated to ensuring every client unlocks the full potential of the platform.",
    avatar: "/images/team-3.png",
    initials: "SR",
  },
];

const milestones = [
  { year: "2020", event: "Founded with a simple idea: marketing should run itself." },
  { year: "2021", event: "Launched beta with 20 early-access clients. 100% retention." },
  { year: "2022", event: "Raised seed funding. Expanded to social media and email automation." },
  { year: "2023", event: "Crossed 300 clients and launched AI creative generation." },
  { year: "2024", event: "Expanded globally. 500+ brands across 15 countries." },
];

export default function About() {
  return (
    <>
      {/* Hero */}
      <section className="relative pt-32 pb-20 overflow-hidden grid-bg">
        <div className="radial-glow absolute inset-0 pointer-events-none" />
        <div className="max-w-7xl mx-auto px-6 lg:px-8 relative">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-cyan-500/30 bg-cyan-500/10 text-cyan-400 text-xs font-medium mb-6">
              Our Story
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-5 tracking-tight">
              Built by marketers,{" "}
              <span className="gradient-text">powered by AI</span>
            </h1>
            <p className="text-white/60 text-lg leading-relaxed">
              We started Autopilot Systems because we were tired of watching great businesses lose to competitors who simply outspent them. We knew there had to be a smarter way — and we built it.
            </p>
          </div>
        </div>
      </section>

      {/* Mission */}
      <section className="py-20 border-t border-white/8">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-blue-500/30 bg-blue-500/10 text-blue-400 text-xs font-medium mb-6">
                Our Mission
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-5">
                Levelling the playing field for every business
              </h2>
              <p className="text-white/55 leading-relaxed mb-5">
                Enterprise marketing teams have always had an advantage: dedicated specialists, big budgets, and sophisticated tools. We built Autopilot Systems to give every business — regardless of size — access to that same level of marketing intelligence.
              </p>
              <p className="text-white/55 leading-relaxed">
                Our AI doesn't sleep, doesn't take holidays, and never stops learning. It works around the clock to find new audiences, optimise spend, and drive growth — so you can focus on what you do best.
              </p>
            </div>
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-cyan-500/10 rounded-3xl blur-3xl" />
              <div className="relative rounded-3xl border border-white/8 bg-white/3 p-8">
                <div className="space-y-4">
                  {milestones.map((m, i) => (
                    <div key={i} className="flex gap-5 items-start">
                      <div className="text-blue-400 font-bold text-sm w-10 flex-shrink-0 pt-0.5">{m.year}</div>
                      <div className="flex-1 flex items-start gap-3">
                        <div className="w-2 h-2 rounded-full bg-gradient-to-br from-blue-400 to-cyan-400 mt-1.5 flex-shrink-0" />
                        <p className="text-white/65 text-sm leading-relaxed">{m.event}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 border-t border-white/8">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-14">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-blue-500/30 bg-blue-500/10 text-blue-400 text-xs font-medium mb-4">
              Our Values
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-white">
              The principles we build on
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {values.map((value, i) => (
              <div
                key={i}
                className="group p-6 rounded-2xl border border-white/8 bg-white/3 card-glow transition-all duration-300 hover:border-blue-500/25"
              >
                <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-blue-500/20 to-cyan-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400 mb-4">
                  {value.icon}
                </div>
                <h3 className="text-white font-semibold text-lg mb-2">{value.title}</h3>
                <p className="text-white/55 text-sm leading-relaxed">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-20 border-t border-white/8">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-14">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-cyan-500/30 bg-cyan-500/10 text-cyan-400 text-xs font-medium mb-4">
              The Team
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-white">
              The people behind the platform
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {team.map((member, i) => (
              <div
                key={i}
                className="group p-7 rounded-2xl border border-white/8 bg-white/3 card-glow transition-all duration-300 hover:border-blue-500/20 text-center"
              >
                <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center text-white font-bold text-2xl mx-auto mb-5 shadow-lg shadow-blue-500/20 overflow-hidden">
                  <img
                    src={member.avatar}
                    alt={member.name}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      const target = e.target as HTMLImageElement;
                      target.style.display = "none";
                      target.parentElement!.textContent = member.initials;
                    }}
                  />
                </div>
                <h3 className="text-white font-bold text-lg mb-1">{member.name}</h3>
                <div className="text-blue-400 text-sm font-medium mb-3">{member.role}</div>
                <p className="text-white/50 text-sm leading-relaxed">{member.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 border-t border-white/8">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Ready to join 500+ growing brands?
          </h2>
          <p className="text-white/55 text-lg mb-8 max-w-lg mx-auto">
            Start your free trial today and see what intelligent marketing automation can do for your business.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-xl bg-gradient-to-r from-blue-500 to-cyan-500 text-white font-semibold hover:opacity-90 transition-all shadow-lg shadow-blue-500/25 hover:-translate-y-0.5"
            >
              Get In Touch
            </Link>
            <Link
              href="/services"
              className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-xl border border-white/15 text-white/80 font-semibold hover:bg-white/5 hover:text-white transition-all"
            >
              View Our Services
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
