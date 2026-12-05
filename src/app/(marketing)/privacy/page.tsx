import type { Metadata } from "next";
import Link from "next/link";
import { Footer } from "@/components/layout/footer";

export const metadata: Metadata = {
  title: "Privacy Policy | Altius",
  description: "How Altius collects, uses, and protects your personal data.",
};

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mb-10">
      <h2 className="font-heading text-xl font-semibold text-[var(--text)] mb-3">{title}</h2>
      <div className="space-y-3 text-[var(--text-muted)] leading-relaxed">{children}</div>
    </section>
  );
}

export default function PrivacyPolicyPage() {
  return (
    <div className="flex flex-col">
      <div className="bg-[var(--navy)] text-white py-16">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <h1 className="font-heading text-3xl font-bold">Privacy Policy</h1>
          <p className="mt-3 text-white/60">Last updated: 24 June 2026</p>
        </div>
      </div>

      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-12">
        <Section title="1. Who We Are">
          <p>
            Altius (&quot;we&quot;, &quot;us&quot;, &quot;our&quot;) operates the Altius 11+ exam preparation platform at altius.co.uk. We are committed to protecting the privacy of all users, including children and their parents or guardians.
          </p>
          <p>
            As a platform used by children, we take extra care to comply with the UK General Data Protection Regulation (UK GDPR), the Data Protection Act 2018, and the Age Appropriate Design Code (Children&apos;s Code).
          </p>
        </Section>

        <Section title="2. Information We Collect">
          <p>We collect the following types of information:</p>
          <ul className="list-disc pl-6 space-y-2">
            <li><strong className="text-[var(--text)]">Account information:</strong> Name, email address, and password when you register. For child accounts, we collect the child&apos;s first name and year group (Years 3–6). Year group is used solely to tailor content difficulty and is not shared with third parties.</li>
            <li><strong className="text-[var(--text)]">Learning data:</strong> Answers to questions, test scores, time spent on activities, skill progress, and learning journey completion. This data is essential to provide personalised learning.</li>
            <li><strong className="text-[var(--text)]">Usage data:</strong> Pages visited, features used, device type, browser type, and IP address. We use this to improve the platform and fix issues.</li>
            <li><strong className="text-[var(--text)]">Payment information:</strong> If you subscribe to a paid plan, payment is processed securely by our payment providers — Stripe (card payments) and GoCardless (Direct Debit). We do not store your full card or bank details.</li>
          </ul>
        </Section>

        <Section title="3. How We Use Your Information">
          <p>We use personal data to:</p>
          <ul className="list-disc pl-6 space-y-2">
            <li>Provide and personalise the learning experience</li>
            <li>Track progress and generate performance reports for parents</li>
            <li>Send important account notifications (e.g. password resets)</li>
            <li>Improve our platform, content, and AI tutoring features</li>
            <li>Comply with legal obligations</li>
          </ul>
          <p>
            We do <strong className="text-[var(--text)]">not</strong> use children&apos;s data for marketing purposes. We do not sell personal data to third parties.
          </p>
        </Section>

        <Section title="4. Legal Basis for Processing">
          <p>We process your data on the following legal bases under UK GDPR:</p>
          <ul className="list-disc pl-6 space-y-2">
            <li><strong className="text-[var(--text)]">Contract:</strong> To provide the services you have signed up for.</li>
            <li><strong className="text-[var(--text)]">Legitimate interests:</strong> To improve our platform and ensure security, where this does not override your rights.</li>
            <li><strong className="text-[var(--text)]">Consent:</strong> For optional communications such as newsletters or product updates. You can withdraw consent at any time.</li>
          </ul>
        </Section>

        <Section title="5. Children's Privacy">
          <p>
            Altius is designed for use by children aged 7–11 preparing for the 11+ or SATs exams. Child accounts are always created and managed by a parent or guardian.
          </p>
          <p>
            During registration, we ask for the child&apos;s year group (Years 3–6). This is used exclusively to deliver age-appropriate content and adjust question difficulty. We do not collect the child&apos;s date of birth, and year group data is never used for profiling, marketing, or shared with third parties.
          </p>
          <ul className="list-disc pl-6 space-y-2">
            <li>We collect only the minimum data necessary for the learning experience.</li>
            <li>Children cannot make purchases or access external links without parental controls.</li>
            <li>We do not display behavioural advertising to children.</li>
            <li>AI tutor interactions are not used to profile children for any purpose beyond their learning.</li>
            <li>Parents can review, download, or delete their child&apos;s data at any time from the Parent Dashboard.</li>
          </ul>
        </Section>

        <Section title="6. Data Sharing">
          <p>We may share data with:</p>
          <ul className="list-disc pl-6 space-y-2">
            <li><strong className="text-[var(--text)]">Service providers:</strong> Hosting (Vercel), database (PostgreSQL), payment processing (Stripe and GoCardless), and email delivery services. These providers process data on our behalf under strict data processing agreements.</li>
            <li><strong className="text-[var(--text)]">Legal requirements:</strong> If required by law, regulation, or legal process.</li>
          </ul>
          <p>We do not sell, rent, or trade your personal data.</p>
        </Section>

        <Section title="7. Data Retention">
          <p>
            We retain your data for as long as your account is active. If you delete your account, we will remove your personal data within 30 days, except where we are required by law to retain it for longer.
          </p>
          <p>
            Anonymised, aggregated data (e.g. question difficulty statistics) may be retained indefinitely to improve the platform.
          </p>
        </Section>

        <Section title="8. Data Security">
          <p>
            We implement appropriate technical and organisational measures to protect your data, including:
          </p>
          <ul className="list-disc pl-6 space-y-2">
            <li>Encryption in transit (TLS/HTTPS) and at rest</li>
            <li>Secure password hashing (bcrypt)</li>
            <li>Role-based access controls</li>
            <li>Regular security reviews</li>
          </ul>
        </Section>

        <Section title="9. Your Rights">
          <p>Under UK GDPR, you have the right to:</p>
          <ul className="list-disc pl-6 space-y-2">
            <li><strong className="text-[var(--text)]">Access</strong> — request a copy of the personal data we hold about you</li>
            <li><strong className="text-[var(--text)]">Rectification</strong> — ask us to correct inaccurate data</li>
            <li><strong className="text-[var(--text)]">Erasure</strong> — ask us to delete your data (&quot;right to be forgotten&quot;)</li>
            <li><strong className="text-[var(--text)]">Portability</strong> — receive your data in a machine-readable format</li>
            <li><strong className="text-[var(--text)]">Object</strong> — object to processing based on legitimate interests</li>
            <li><strong className="text-[var(--text)]">Withdraw consent</strong> — where processing is based on consent</li>
          </ul>
          <p>
            To exercise any of these rights, contact us at <a href="mailto:privacy@altius.co.uk" className="text-[var(--teal-dark)] font-medium underline underline-offset-2">privacy@altius.co.uk</a>.
          </p>
        </Section>

        <Section title="10. Cookies">
          <p>
            We use cookies and similar technologies to keep you signed in and to understand how the platform is used. For full details, see our{" "}
            <Link href="/cookies" className="text-[var(--teal-dark)] font-medium underline underline-offset-2">Cookie Policy</Link>.
          </p>
        </Section>

        <Section title="11. Changes to This Policy">
          <p>
            We may update this policy from time to time. We will notify you of significant changes by email or through the platform. The &quot;last updated&quot; date at the top of this page indicates when the policy was last revised.
          </p>
        </Section>

        <Section title="12. Contact Us">
          <p>
            If you have questions about this privacy policy or how we handle your data, please contact us:
          </p>
          <ul className="list-none space-y-1">
            <li>Email: <a href="mailto:privacy@altius.co.uk" className="text-[var(--teal-dark)] font-medium underline underline-offset-2">privacy@altius.co.uk</a></li>
          </ul>
          <p>
            You also have the right to lodge a complaint with the Information Commissioner&apos;s Office (ICO) at{" "}
            <span className="text-[var(--text)]">ico.org.uk</span>.
          </p>
        </Section>
      </div>

      <Footer />
    </div>
  );
}
