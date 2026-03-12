import { Link } from "wouter";

export default function CookiePolicy() {
  return (
    <>
      <section className="relative pt-32 pb-20 overflow-hidden grid-bg">
        <div className="radial-glow absolute inset-0 pointer-events-none" />
        <div className="max-w-4xl mx-auto px-6 lg:px-8 relative">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-blue-500/30 bg-blue-500/10 text-blue-400 text-xs font-medium mb-6">
            Legal
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-5 tracking-tight">
            Cookie Policy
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
              <h2 className="text-xl font-bold text-white mb-4">1. What are cookies?</h2>
              <p className="text-white/60 text-sm leading-relaxed">
                Cookies are small text files that are placed on your device when you visit a website. They are widely used to make websites work more efficiently, to remember your preferences, and to provide information to the website owner. Cookies can be "persistent" (remaining on your device until they expire or you delete them) or "session" cookies (deleted when you close your browser).
              </p>
            </div>

            <div>
              <h2 className="text-xl font-bold text-white mb-4">2. How we use cookies</h2>
              <p className="text-white/60 text-sm leading-relaxed mb-4">
                We use cookies on the Autopilot Systems website for the following purposes:
              </p>

              <div className="space-y-4">
                <div className="p-5 rounded-2xl border border-white/8 bg-white/[0.03]">
                  <h3 className="text-white font-semibold text-sm mb-2">Essential cookies</h3>
                  <p className="text-white/55 text-sm leading-relaxed">
                    These cookies are necessary for the website to function properly. They enable core features like page navigation and remembering your cookie consent preferences. The website cannot function properly without these cookies, and they cannot be switched off.
                  </p>
                </div>

                <div className="p-5 rounded-2xl border border-white/8 bg-white/[0.03]">
                  <h3 className="text-white font-semibold text-sm mb-2">Analytics cookies</h3>
                  <p className="text-white/55 text-sm leading-relaxed">
                    These cookies help us understand how visitors interact with our website by collecting and reporting information anonymously. This helps us improve the website's structure, content, and user experience. We may use services like Google Analytics for this purpose.
                  </p>
                </div>

                <div className="p-5 rounded-2xl border border-white/8 bg-white/[0.03]">
                  <h3 className="text-white font-semibold text-sm mb-2">Functional cookies</h3>
                  <p className="text-white/55 text-sm leading-relaxed">
                    These cookies allow the website to remember choices you make (such as your preferred language or region) and provide enhanced, more personal features.
                  </p>
                </div>
              </div>
            </div>

            <div>
              <h2 className="text-xl font-bold text-white mb-4">3. Third-party cookies</h2>
              <p className="text-white/60 text-sm leading-relaxed">
                Some cookies on our website are set by third-party services. For example, if we embed social media content or use analytics tools, those providers may set their own cookies. We do not control these cookies — please refer to the relevant third party's privacy and cookie policies for more information.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-bold text-white mb-4">4. Managing your cookies</h2>
              <p className="text-white/60 text-sm leading-relaxed mb-3">
                You can control and manage cookies in several ways:
              </p>
              <ul className="space-y-2 text-white/60 text-sm leading-relaxed">
                <li className="flex items-start gap-2.5">
                  <span className="text-blue-400 mt-1 flex-shrink-0">&#8226;</span>
                  <span><strong className="text-white/80">Browser settings:</strong> Most browsers allow you to refuse or delete cookies through their settings. The exact process varies by browser — check your browser's help section for instructions.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="text-blue-400 mt-1 flex-shrink-0">&#8226;</span>
                  <span><strong className="text-white/80">Our cookie banner:</strong> When you first visit our website, you will see a cookie consent banner. You can accept or decline non-essential cookies at that point.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="text-blue-400 mt-1 flex-shrink-0">&#8226;</span>
                  <span><strong className="text-white/80">Opt-out tools:</strong> For Google Analytics, you can install the{" "}
                    <a href="https://tools.google.com/dlpage/gaoptout" target="_blank" rel="noopener noreferrer" className="text-blue-400 hover:text-blue-300 transition-colors">
                      Google Analytics Opt-out Browser Add-on
                    </a>.
                  </span>
                </li>
              </ul>
              <p className="text-white/60 text-sm leading-relaxed mt-3">
                Please note that disabling cookies may affect the functionality of our website.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-bold text-white mb-4">5. Changes to this policy</h2>
              <p className="text-white/60 text-sm leading-relaxed">
                We may update this Cookie Policy from time to time to reflect changes in technology or legislation. Any updates will be posted on this page with a revised "Last updated" date.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-bold text-white mb-4">6. More information</h2>
              <p className="text-white/60 text-sm leading-relaxed">
                For more details on how we handle your personal data, please read our{" "}
                <Link href="/privacy-policy" className="text-blue-400 hover:text-blue-300 transition-colors">
                  Privacy Policy
                </Link>. If you have any questions about our use of cookies, contact us at{" "}
                <a href="mailto:Autopilotsystems@outlook.com" className="text-blue-400 hover:text-blue-300 transition-colors">
                  Autopilotsystems@outlook.com
                </a>.
              </p>
            </div>

            <div className="pt-6 border-t border-white/8">
              <p className="text-white/40 text-sm">
                If you have any questions about this Cookie Policy, please contact us at{" "}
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
