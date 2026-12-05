import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-[var(--navy-light)] bg-[var(--navy)] text-white/60">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <div className="mb-4">
              <span className="font-heading text-lg font-bold tracking-wide text-white">ALTIUS</span>
            </div>
            <p className="text-sm">
              11+ and SATs exam preparation for GL and CEM assessments.
            </p>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-white mb-3">Platform</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/pricing" className="hover:text-white transition-colors">Pricing</Link></li>
              <li><Link href="/register" className="hover:text-white transition-colors">Free Trial</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-white mb-3">Subjects</h4>
            <ul className="space-y-2 text-sm">
              <li>English</li>
              <li>Maths</li>
              <li>Verbal Reasoning</li>
              <li>Non-Verbal Reasoning</li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-white mb-3">Support</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link></li>
              <li><Link href="/cookies" className="hover:text-white transition-colors">Cookie Policy</Link></li>
              <li><Link href="/terms" className="hover:text-white transition-colors">Terms of Service</Link></li>
            </ul>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-white/10 text-center text-sm text-white/40">
          &copy; {new Date().getFullYear()} Altius. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
