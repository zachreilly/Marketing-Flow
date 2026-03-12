import { Link } from "wouter";

export default function PrivacyPolicy() {
  return (
    <>
      <section className="relative pt-32 pb-20 overflow-hidden grid-bg">
        <div className="radial-glow absolute inset-0 pointer-events-none" />
        <div className="max-w-4xl mx-auto px-6 lg:px-8 relative">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-blue-500/30 bg-blue-500/10 text-blue-400 text-xs font-medium mb-6">
            Legal
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-5 tracking-tight">
            Privacy Policy
          </h1>
          <p className="text-white/55 text-sm">
            Last updated: March 2026
          </p>
        </div>
      </section>

      <section className="py-16 lg:py-20">
        <div className="max-w-4xl mx-auto px-6 lg:px-8">
          <div className="space-y-10">
            <div>
              <h2 className="text-xl font-bold text-white mb-4">1. Who we are</h2>
              <p className="text-white/60 text-sm leading-relaxed">
                Autopilot Systems ("we", "us", "our") is a marketing automation agency based in the United Kingdom. We provide lead generation, reputation management, review generation, and related digital marketing services. If you have any questions about this policy, you can contact us at{" "}
                <a href="mailto:Autopilotsystems@outlook.com" className="text-blue-400 hover:text-blue-300 transition-colors">
                  Autopilotsystems@outlook.com
                </a>
                {" "}or call us on{" "}
                <a href="tel:07723557583" className="text-blue-400 hover:text-blue-300 transition-colors">
                  07723 557583
                </a>.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-bold text-white mb-4">2. What data we collect</h2>
              <p className="text-white/60 text-sm leading-relaxed mb-3">
                When you use our website or engage with our services, we may collect the following personal information:
              </p>
              <ul className="space-y-2 text-white/60 text-sm leading-relaxed">
                <li className="flex items-start gap-2.5">
                  <span className="text-blue-400 mt-1 flex-shrink-0">&#8226;</span>
                  <span><strong className="text-white/80">Contact form data:</strong> your name, email address, phone number, company name, and any message you submit through our contact form.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="text-blue-400 mt-1 flex-shrink-0">&#8226;</span>
                  <span><strong className="text-white/80">Usage data:</strong> information about how you interact with our website, including pages visited, time spent, and referring URLs.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="text-blue-400 mt-1 flex-shrink-0">&#8226;</span>
                  <span><strong className="text-white/80">Technical data:</strong> IP address, browser type, device type, and operating system.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="text-blue-400 mt-1 flex-shrink-0">&#8226;</span>
                  <span><strong className="text-white/80">Cookie data:</strong> information collected through cookies and similar technologies (see our <Link href="/cookie-policy" className="text-blue-400 hover:text-blue-300 transition-colors">Cookie Policy</Link> for details).</span>
                </li>
              </ul>
            </div>

            <div>
              <h2 className="text-xl font-bold text-white mb-4">3. How we use your data</h2>
              <p className="text-white/60 text-sm leading-relaxed mb-3">
                We use your personal data for the following purposes:
              </p>
              <ul className="space-y-2 text-white/60 text-sm leading-relaxed">
                <li className="flex items-start gap-2.5">
                  <span className="text-blue-400 mt-1 flex-shrink-0">&#8226;</span>
                  <span>To respond to your enquiries and provide the services you have requested.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="text-blue-400 mt-1 flex-shrink-0">&#8226;</span>
                  <span>To send you relevant information about our services, where you have given consent or where we have a legitimate interest to do so.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="text-blue-400 mt-1 flex-shrink-0">&#8226;</span>
                  <span>To improve our website and services based on usage patterns.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="text-blue-400 mt-1 flex-shrink-0">&#8226;</span>
                  <span>To comply with legal obligations.</span>
                </li>
              </ul>
            </div>

            <div>
              <h2 className="text-xl font-bold text-white mb-4">4. Legal basis for processing</h2>
              <p className="text-white/60 text-sm leading-relaxed">
                Under UK GDPR, we process your personal data on the following legal bases: (a) your consent, for example when you submit a contact form or accept cookies; (b) performance of a contract, when we deliver services you have engaged us for; (c) legitimate interests, such as improving our website and marketing our services, provided these interests do not override your rights; and (d) legal obligation, where we are required by law to process your data.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-bold text-white mb-4">5. How long we keep your data</h2>
              <p className="text-white/60 text-sm leading-relaxed">
                We retain your personal data only for as long as necessary to fulfil the purposes outlined above. Contact form submissions are kept for up to 24 months unless you become a client, in which case we retain your information for the duration of our working relationship and for up to 6 years afterwards to comply with legal and accounting obligations.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-bold text-white mb-4">6. Who we share your data with</h2>
              <p className="text-white/60 text-sm leading-relaxed">
                We do not sell your personal data. We may share it with trusted third-party service providers who help us operate our business (such as email platforms and CRM tools), but only where necessary and under appropriate data processing agreements. We may also disclose your data if required to do so by law.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-bold text-white mb-4">7. Your rights</h2>
              <p className="text-white/60 text-sm leading-relaxed mb-3">
                Under UK GDPR, you have the following rights in relation to your personal data:
              </p>
              <ul className="space-y-2 text-white/60 text-sm leading-relaxed">
                <li className="flex items-start gap-2.5">
                  <span className="text-blue-400 mt-1 flex-shrink-0">&#8226;</span>
                  <span><strong className="text-white/80">Right of access</strong> — to request a copy of the personal data we hold about you.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="text-blue-400 mt-1 flex-shrink-0">&#8226;</span>
                  <span><strong className="text-white/80">Right to rectification</strong> — to request correction of inaccurate or incomplete data.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="text-blue-400 mt-1 flex-shrink-0">&#8226;</span>
                  <span><strong className="text-white/80">Right to erasure</strong> — to request deletion of your personal data in certain circumstances.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="text-blue-400 mt-1 flex-shrink-0">&#8226;</span>
                  <span><strong className="text-white/80">Right to restrict processing</strong> — to request that we limit how we use your data.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="text-blue-400 mt-1 flex-shrink-0">&#8226;</span>
                  <span><strong className="text-white/80">Right to data portability</strong> — to receive your data in a structured, commonly used format.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="text-blue-400 mt-1 flex-shrink-0">&#8226;</span>
                  <span><strong className="text-white/80">Right to object</strong> — to object to processing based on legitimate interests or direct marketing.</span>
                </li>
              </ul>
              <p className="text-white/60 text-sm leading-relaxed mt-3">
                To exercise any of these rights, please contact us at{" "}
                <a href="mailto:Autopilotsystems@outlook.com" className="text-blue-400 hover:text-blue-300 transition-colors">
                  Autopilotsystems@outlook.com
                </a>. You also have the right to lodge a complaint with the Information Commissioner's Office (ICO) at{" "}
                <a href="https://ico.org.uk" target="_blank" rel="noopener noreferrer" className="text-blue-400 hover:text-blue-300 transition-colors">
                  ico.org.uk
                </a>.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-bold text-white mb-4">8. Data security</h2>
              <p className="text-white/60 text-sm leading-relaxed">
                We take appropriate technical and organisational measures to protect your personal data against unauthorised access, loss, or misuse. However, no method of transmission over the internet is completely secure, and we cannot guarantee absolute security.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-bold text-white mb-4">9. Changes to this policy</h2>
              <p className="text-white/60 text-sm leading-relaxed">
                We may update this Privacy Policy from time to time. Any changes will be posted on this page with an updated "Last updated" date. We encourage you to review this policy periodically.
              </p>
            </div>

            <div className="pt-6 border-t border-white/8">
              <p className="text-white/40 text-sm">
                If you have any questions about this Privacy Policy, please contact us at{" "}
                <a href="mailto:Autopilotsystems@outlook.com" className="text-blue-400 hover:text-blue-300 transition-colors">
                  Autopilotsystems@outlook.com
                </a>.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
