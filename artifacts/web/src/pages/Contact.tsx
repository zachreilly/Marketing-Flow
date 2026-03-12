import { useState } from "react";

const API_BASE = import.meta.env.BASE_URL.endsWith("/") ? import.meta.env.BASE_URL : import.meta.env.BASE_URL + "/";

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
    value: "autopilotsystems.ai",
    href: "https://autopilotsystems.ai",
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
  {
    q: "What's included in the free trial?",
    a: "Full access to all features for 14 days. No credit card required. No limitations.",
  },
  {
    q: "Which ad platforms do you support?",
    a: "Google Ads, Meta (Facebook & Instagram), TikTok, LinkedIn, Twitter/X, Pinterest, and more.",
  },
];

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", company: "", service: "", message: "" });
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError("");

    try {
      const res = await fetch(`${API_BASE}api/contact`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      if (!res.ok) {
        throw new Error("Failed to send message");
      }

      setSubmitted(true);
      setForm({ name: "", email: "", company: "", service: "", message: "" });
    } catch {
      setError("Something went wrong. Please try again or email us directly.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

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
              <div className="rounded-2xl border border-white/8 bg-white/3 p-8">
                {submitted ? (
                  <div className="text-center py-12">
                    <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-500/20 to-cyan-500/10 border border-blue-500/20 flex items-center justify-center mx-auto mb-5">
                      <svg className="w-8 h-8 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <h3 className="text-white font-bold text-2xl mb-3">Message Received!</h3>
                    <p className="text-white/55">
                      Thank you for getting in touch. A member of our team will reach out within 1 business day.
                    </p>
                    <button
                      className="mt-6 px-6 py-2.5 rounded-lg border border-white/15 text-white/80 text-sm font-medium hover:bg-white/5 hover:text-white transition-colors"
                      onClick={() => setSubmitted(false)}
                    >
                      Send Another Message
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div>
                      <h2 className="text-white font-bold text-2xl mb-1">Send us a message</h2>
                      <p className="text-white/50 text-sm mb-6">We'll get back to you within 1 business day.</p>
                    </div>
                    {error && (
                      <div className="p-3 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400 text-sm">
                        {error}
                      </div>
                    )}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-white/70 text-sm font-medium mb-1.5">Full Name *</label>
                        <input
                          type="text"
                          name="name"
                          required
                          value={form.name}
                          onChange={handleChange}
                          placeholder="John Smith"
                          className="w-full px-4 py-2.5 rounded-lg border border-white/12 bg-white/5 text-white placeholder-white/30 text-sm focus:outline-none focus:border-blue-500/50 focus:ring-1 focus:ring-blue-500/30 transition-colors"
                        />
                      </div>
                      <div>
                        <label className="block text-white/70 text-sm font-medium mb-1.5">Email Address *</label>
                        <input
                          type="email"
                          name="email"
                          required
                          value={form.email}
                          onChange={handleChange}
                          placeholder="john@company.com"
                          className="w-full px-4 py-2.5 rounded-lg border border-white/12 bg-white/5 text-white placeholder-white/30 text-sm focus:outline-none focus:border-blue-500/50 focus:ring-1 focus:ring-blue-500/30 transition-colors"
                        />
                      </div>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-white/70 text-sm font-medium mb-1.5">Company Name</label>
                        <input
                          type="text"
                          name="company"
                          value={form.company}
                          onChange={handleChange}
                          placeholder="Acme Corp"
                          className="w-full px-4 py-2.5 rounded-lg border border-white/12 bg-white/5 text-white placeholder-white/30 text-sm focus:outline-none focus:border-blue-500/50 focus:ring-1 focus:ring-blue-500/30 transition-colors"
                        />
                      </div>
                      <div>
                        <label className="block text-white/70 text-sm font-medium mb-1.5">Service of Interest</label>
                        <select
                          name="service"
                          value={form.service}
                          onChange={handleChange}
                          className="w-full px-4 py-2.5 rounded-lg border border-white/12 bg-[#080d1a] text-white/80 text-sm focus:outline-none focus:border-blue-500/50 focus:ring-1 focus:ring-blue-500/30 transition-colors"
                        >
                          <option value="">Select a service...</option>
                          <option>AI-Powered Advertising</option>
                          <option>Social Media Automation</option>
                          <option>Email Marketing</option>
                          <option>Lead Generation</option>
                          <option>CRM Integration</option>
                          <option>Analytics & Reporting</option>
                          <option>Full Package</option>
                        </select>
                      </div>
                    </div>
                    <div>
                      <label className="block text-white/70 text-sm font-medium mb-1.5">Message *</label>
                      <textarea
                        name="message"
                        required
                        rows={5}
                        value={form.message}
                        onChange={handleChange}
                        placeholder="Tell us about your business and what you're looking to achieve..."
                        className="w-full px-4 py-2.5 rounded-lg border border-white/12 bg-white/5 text-white placeholder-white/30 text-sm focus:outline-none focus:border-blue-500/50 focus:ring-1 focus:ring-blue-500/30 transition-colors resize-none"
                      />
                    </div>
                    <button
                      type="submit"
                      disabled={submitting}
                      className="w-full py-3 rounded-lg bg-gradient-to-r from-blue-500 to-cyan-500 text-white font-semibold hover:opacity-90 transition-all shadow-lg shadow-blue-500/20 hover:-translate-y-0.5 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:translate-y-0"
                    >
                      {submitting ? "Sending..." : "Send Message"}
                    </button>
                    <p className="text-white/35 text-xs text-center">
                      By submitting this form, you agree to our Privacy Policy.
                    </p>
                  </form>
                )}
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
