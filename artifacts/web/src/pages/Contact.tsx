const contactDetails = [
  {
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
      </svg>
    ),
    label: "Email",
    value: "Autopilotsystems@outlook.com",
    href: "mailto:Autopilotsystems@outlook.com",
  },
  {
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 21a9.004 9.004 0 008.716-6.747M12 21a9.004 9.004 0 01-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 017.843 4.582M12 3a8.997 8.997 0 00-7.843 4.582m15.686 0A11.953 11.953 0 0112 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0121 12c0 .778-.099 1.533-.284 2.253m0 0A17.919 17.919 0 0112 16.5c-3.162 0-6.133-.815-8.716-2.247m0 0A9.015 9.015 0 013 12c0-1.605.42-3.113 1.157-4.418" />
      </svg>
    ),
    label: "Website",
    value: "apsgrowth.ai",
    href: "https://apsgrowth.ai",
  },
  {
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
      </svg>
    ),
    label: "Phone",
    value: "07723 557583",
    href: "tel:07723557583",
  },
];

const faqs = [
  {
    q: "How quickly can we get started?",
    a: "Most clients are live within 48 hours of signing up. Our onboarding team handles the integrations and setup.",
  },
  {
    q: "Do I need technical knowledge to use Autopilot Growth?",
    a: "Not at all. Our platform is designed to be used by marketers, not engineers. If you can run a Facebook ad, you can use Autopilot Growth.",
  },
];

const steps = [
  { number: "01", title: "Fill out the form", desc: "Share a few details about your business and goals." },
  { number: "02", title: "We review your application", desc: "Our team assesses your business to ensure we're the right fit." },
  { number: "03", title: "Get your growth plan", desc: "We'll reach out with a tailored strategy within 1 business day." },
];

export default function Contact() {
  return (
    <>
      <section className="relative pt-32 pb-20 overflow-hidden grid-bg">
        <div className="radial-glow absolute inset-0 pointer-events-none" />
        <div className="max-w-7xl mx-auto px-6 lg:px-8 text-center relative">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-blue-500/30 bg-blue-500/10 text-blue-400 text-xs font-medium mb-6">
            Contact Us
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-5 tracking-tight">
            Let's grow your business{" "}
            <span className="gradient-text">together</span>
          </h1>
          <p className="text-white/55 text-lg max-w-xl mx-auto">
            Tell us about your goals and we'll show you exactly how Autopilot Growth can help you achieve them faster.
          </p>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">

            <div className="lg:col-span-3">
              <div className="relative rounded-2xl border border-blue-500/25 bg-gradient-to-br from-blue-500/10 via-white/3 to-cyan-500/5 p-8 overflow-hidden">
                <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl pointer-events-none -translate-y-1/2 translate-x-1/2" />
                <div className="absolute bottom-0 left-0 w-48 h-48 bg-cyan-500/8 rounded-full blur-3xl pointer-events-none translate-y-1/2 -translate-x-1/2" />

                <div className="relative">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-green-500/30 bg-green-500/10 text-green-400 text-xs font-medium mb-5">
                    <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
                    Now accepting new clients
                  </div>

                  <h2 className="text-2xl md:text-3xl font-bold text-white mb-3">
                    Apply to work with us
                  </h2>
                  <p className="text-white/55 text-sm leading-relaxed mb-8 max-w-md">
                    We work with a select number of businesses each month to ensure every client gets the attention they deserve. Fill out our short application to see if we're the right fit.
                  </p>

                  <div className="space-y-4 mb-8">
                    {steps.map((step) => (
                      <div key={step.number} className="flex items-start gap-4">
                        <div className="w-8 h-8 rounded-lg bg-blue-500/15 border border-blue-500/25 flex items-center justify-center flex-shrink-0">
                          <span className="text-blue-400 text-xs font-bold">{step.number}</span>
                        </div>
                        <div>
                          <div className="text-white text-sm font-semibold">{step.title}</div>
                          <div className="text-white/45 text-xs mt-0.5">{step.desc}</div>
                        </div>
                      </div>
                    ))}
                  </div>

                  <a
                    href="https://scale.apsgrowth.ai/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center justify-center gap-3 w-full py-4 px-6 rounded-xl bg-gradient-to-r from-blue-500 to-cyan-500 text-white font-semibold text-base hover:opacity-90 transition-all duration-200 shadow-lg shadow-blue-500/30 hover:shadow-blue-500/50 hover:-translate-y-0.5"
                  >
                    <svg className="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                    Start Your Application
                    <svg className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </a>

                  <p className="text-white/30 text-xs text-center mt-3">
                    Takes less than 2 minutes &middot; No commitment required
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-2 space-y-6">
              <div className="rounded-2xl border border-white/8 bg-white/3 p-6">
                <h3 className="text-white font-semibold text-lg mb-4">Contact Information</h3>
                <div className="space-y-4">
                  {contactDetails.map((detail, i) => (
                    <a
                      key={i}
                      href={detail.href}
                      className="flex items-center gap-3.5 group"
                    >
                      <div className="w-9 h-9 rounded-lg bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400 flex-shrink-0 group-hover:border-blue-500/40 transition-colors">
                        {detail.icon}
                      </div>
                      <div>
                        <div className="text-white/40 text-xs">{detail.label}</div>
                        <div className="text-white/80 text-sm font-medium group-hover:text-white transition-colors">{detail.value}</div>
                      </div>
                    </a>
                  ))}
                </div>
              </div>

              <div className="rounded-2xl border border-blue-500/20 bg-gradient-to-br from-blue-500/10 to-transparent p-6">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                  <span className="text-white text-sm font-semibold">Average response time</span>
                </div>
                <div className="text-4xl font-bold gradient-text mb-1">Instant</div>
                <p className="text-white/45 text-sm">7 days a week, Mon–Sun</p>
              </div>

              <div className="rounded-2xl border border-white/8 bg-white/3 p-6">
                <h3 className="text-white font-semibold mb-4">FAQs</h3>
                <div className="space-y-4">
                  {faqs.map((faq, i) => (
                    <div key={i} className="border-b border-white/8 last:border-0 pb-4 last:pb-0">
                      <div className="text-white/80 text-sm font-medium mb-1.5">{faq.q}</div>
                      <div className="text-white/45 text-xs leading-relaxed">{faq.a}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>
    </>
  );
}
