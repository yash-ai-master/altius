import type { Metadata } from "next";
import Link from "next/link";
import { Footer } from "@/components/layout/footer";

export const metadata: Metadata = {
  title: "Cookie Policy | Altius",
  description: "How Altius uses cookies and similar technologies.",
};

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mb-10">
      <h2 className="font-heading text-xl font-semibold text-[var(--text)] mb-3">{title}</h2>
      <div className="space-y-3 text-[var(--text-muted)] leading-relaxed">{children}</div>
    </section>
  );
}

function CookieTable({ cookies }: { cookies: { name: string; purpose: string; duration: string; type: string }[] }) {
  return (
    <div className="overflow-x-auto rounded-xl border border-[var(--border)]">
      <table className="w-full text-sm">
        <thead>
          <tr className="bg-[var(--surface)]">
            <th className="text-left px-4 py-3 font-semibold text-[var(--text)]">Cookie</th>
            <th className="text-left px-4 py-3 font-semibold text-[var(--text)]">Purpose</th>
            <th className="text-left px-4 py-3 font-semibold text-[var(--text)]">Duration</th>
            <th className="text-left px-4 py-3 font-semibold text-[var(--text)]">Type</th>
          </tr>
        </thead>
        <tbody>
          {cookies.map((cookie) => (
            <tr key={cookie.name} className="border-t border-[var(--border)]">
              <td className="px-4 py-3 font-mono text-xs text-[var(--text)]">{cookie.name}</td>
              <td className="px-4 py-3 text-[var(--text-muted)]">{cookie.purpose}</td>
              <td className="px-4 py-3 text-[var(--text-muted)]">{cookie.duration}</td>
              <td className="px-4 py-3">
                <span className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium ${
                  cookie.type === "Essential"
                    ? "bg-[var(--teal)]/15 text-[var(--teal-dark)]"
                    : cookie.type === "Analytics"
                    ? "bg-[var(--navy)]/10 text-[var(--navy)]"
                    : "bg-[var(--gold)]/15 text-[var(--gold)]"
                }`}>
                  {cookie.type}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

const essentialCookies = [
  { name: "next-auth.session-token", purpose: "Keeps you signed in to your account", duration: "30 days", type: "Essential" },
  { name: "next-auth.csrf-token", purpose: "Prevents cross-site request forgery attacks", duration: "Session", type: "Essential" },
  { name: "next-auth.callback-url", purpose: "Remembers where to redirect after sign-in", duration: "Session", type: "Essential" },
  { name: "__Host-next-auth.csrf-token", purpose: "Secure CSRF protection (HTTPS)", duration: "Session", type: "Essential" },
];

const functionalCookies = [
  { name: "cookie-consent", purpose: "Remembers your cookie preferences", duration: "1 year", type: "Functional" },
  { name: "theme", purpose: "Remembers your display preferences", duration: "1 year", type: "Functional" },
];

const analyticsCookies = [
  { name: "_ga", purpose: "Distinguishes unique users for Google Analytics", duration: "2 years", type: "Analytics" },
  { name: "_ga_*", purpose: "Maintains session state for Google Analytics", duration: "2 years", type: "Analytics" },
];

export default function CookiePolicyPage() {
  return (
    <div className="flex flex-col">
      <div className="bg-[var(--navy)] text-white py-16">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <h1 className="font-heading text-3xl font-bold">Cookie Policy</h1>
          <p className="mt-3 text-white/60">Last updated: 24 June 2026</p>
        </div>
      </div>

      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-12">
        <Section title="1. What Are Cookies?">
          <p>
            Cookies are small text files placed on your device when you visit a website. They are widely used to make websites work efficiently and to provide information to the site owners.
          </p>
          <p>
            We use cookies and similar technologies (such as local storage) on the Altius platform to keep you signed in, remember your preferences, and understand how the platform is used.
          </p>
        </Section>

        <Section title="2. Essential Cookies">
          <p>
            These cookies are necessary for the platform to function. Without them, you would not be able to sign in or use core features. They cannot be switched off.
          </p>
          <CookieTable cookies={essentialCookies} />
        </Section>

        <Section title="3. Functional Cookies">
          <p>
            These cookies remember choices you make (such as display preferences) to provide a more personalised experience. You can disable them, but some features may not work as expected.
          </p>
          <CookieTable cookies={functionalCookies} />
        </Section>

        <Section title="4. Analytics Cookies">
          <p>
            These cookies help us understand how visitors use the platform, which pages are most popular, and where users encounter issues. All analytics data is aggregated and anonymous — we cannot identify individual users from this data.
          </p>
          <p>
            Analytics cookies are only set if you give consent. We do <strong className="text-[var(--text)]">not</strong> use analytics cookies for children&apos;s accounts, in line with the Age Appropriate Design Code.
          </p>
          <CookieTable cookies={analyticsCookies} />
        </Section>

        <Section title="5. Third-Party Cookies">
          <p>
            We use the following third-party services that may set their own cookies:
          </p>
          <ul className="list-disc pl-6 space-y-2">
            <li><strong className="text-[var(--text)]">Stripe</strong> — for secure card payment processing. Stripe may set cookies to detect fraud and process payments. See <span className="text-[var(--text)]">stripe.com/privacy</span> for details.</li>
            <li><strong className="text-[var(--text)]">GoCardless</strong> — for Direct Debit payment processing. GoCardless may set cookies during the payment setup flow to verify your identity and authorise payments. See <span className="text-[var(--text)]">gocardless.com/privacy</span> for details.</li>
            <li><strong className="text-[var(--text)]">Google Analytics</strong> — for understanding platform usage (parent accounts only, with consent). See <span className="text-[var(--text)]">policies.google.com/privacy</span> for details.</li>
          </ul>
          <p>
            We do not allow advertising cookies or tracking pixels on the platform.
          </p>
        </Section>

        <Section title="6. Managing Your Cookies">
          <p>
            You can control cookies through your browser settings. Most browsers allow you to:
          </p>
          <ul className="list-disc pl-6 space-y-2">
            <li>View what cookies are set</li>
            <li>Delete individual or all cookies</li>
            <li>Block cookies from specific or all sites</li>
            <li>Block third-party cookies</li>
            <li>Accept or reject cookies when they are set</li>
          </ul>
          <p>
            Please note that blocking essential cookies will prevent you from using the platform. Instructions for managing cookies in common browsers:
          </p>
          <ul className="list-disc pl-6 space-y-1">
            <li>Chrome: Settings &gt; Privacy and Security &gt; Cookies</li>
            <li>Firefox: Settings &gt; Privacy &amp; Security &gt; Cookies</li>
            <li>Safari: Preferences &gt; Privacy</li>
            <li>Edge: Settings &gt; Cookies and Site Permissions</li>
          </ul>
        </Section>

        <Section title="7. Cookies and Children">
          <p>
            In accordance with the UK Age Appropriate Design Code (Children&apos;s Code), we apply the following protections for child accounts:
          </p>
          <ul className="list-disc pl-6 space-y-2">
            <li>Only essential cookies are set for child accounts.</li>
            <li>No analytics or tracking cookies are used for children.</li>
            <li>No third-party advertising or profiling cookies are present.</li>
            <li>We apply the highest privacy settings by default for all child users.</li>
          </ul>
        </Section>

        <Section title="8. Changes to This Policy">
          <p>
            We may update this cookie policy from time to time. Any significant changes will be communicated through the platform. The date at the top of this page indicates when this policy was last updated.
          </p>
        </Section>

        <Section title="9. Contact Us">
          <p>
            If you have questions about our use of cookies, please contact us at{" "}
            <a href="mailto:privacy@altius.co.uk" className="text-[var(--teal-dark)] font-medium underline underline-offset-2">privacy@altius.co.uk</a>.
          </p>
          <p>
            For our full data protection practices, see our{" "}
            <Link href="/privacy" className="text-[var(--teal-dark)] font-medium underline underline-offset-2">Privacy Policy</Link>.
          </p>
        </Section>
      </div>

      <Footer />
    </div>
  );
}
