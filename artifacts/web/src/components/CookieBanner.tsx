import { useState, useEffect, useCallback } from "react";
import { Link } from "wouter";

export const COOKIE_CONSENT_KEY = "autopilot_cookie_consent";
export const COOKIE_REOPEN_EVENT = "reopen-cookie-banner";

export default function CookieBanner() {
  const [visible, setVisible] = useState(false);

  const show = useCallback(() => setVisible(true), []);

  useEffect(() => {
    const consent = localStorage.getItem(COOKIE_CONSENT_KEY);
    if (!consent) {
      const timer = setTimeout(show, 1000);
      return () => clearTimeout(timer);
    }
    return undefined;
  }, [show]);

  useEffect(() => {
    window.addEventListener(COOKIE_REOPEN_EVENT, show);
    return () => window.removeEventListener(COOKIE_REOPEN_EVENT, show);
  }, [show]);

  const accept = () => {
    localStorage.setItem(COOKIE_CONSENT_KEY, "accepted");
    setVisible(false);
  };

  const decline = () => {
    localStorage.setItem(COOKIE_CONSENT_KEY, "declined");
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 p-4 animate-slide-up">
      <div className="max-w-4xl mx-auto rounded-2xl border border-white/10 bg-[#0c1222]/95 backdrop-blur-xl shadow-2xl p-5 md:p-6">
        <div className="flex flex-col md:flex-row items-start md:items-center gap-4">
          <div className="flex-1">
            <p className="text-white text-sm font-semibold mb-1">We use cookies</p>
            <p className="text-white/50 text-sm leading-relaxed">
              We use cookies to improve your experience and analyse site traffic. Read our{" "}
              <Link href="/cookie-policy" className="text-blue-400 hover:text-blue-300 transition-colors underline underline-offset-2">
                Cookie Policy
              </Link>{" "}
              for more details.
            </p>
          </div>
          <div className="flex items-center gap-3 flex-shrink-0">
            <button
              onClick={decline}
              className="px-5 py-2.5 rounded-xl border border-white/15 text-white/70 text-sm font-medium hover:bg-white/5 hover:text-white transition-all"
            >
              Decline
            </button>
            <button
              onClick={accept}
              className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-blue-500 to-cyan-500 text-white text-sm font-semibold hover:opacity-90 transition-all shadow-lg shadow-blue-500/25"
            >
              Accept
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
