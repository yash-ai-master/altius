"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { BookOpen, PenLine } from "lucide-react";
import { cn } from "@/lib/utils";

const links = [
  { label: "Question bank", href: "/dashboard/questions", icon: BookOpen },
  { label: "Practice sets", href: "/dashboard/practice", icon: PenLine },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="hidden lg:flex lg:fixed lg:inset-y-0 lg:w-64 lg:flex-col lg:border-r lg:border-[var(--border)] lg:bg-white lg:pt-16">
      <div className="flex flex-1 flex-col px-4 py-6">
        <div className="mb-6 px-3">
          <span className="text-sm font-semibold tracking-wide text-[var(--navy)]">Question practice</span>
          <p className="mt-1 text-xs text-[var(--text-muted)]">Pick a topic. Give it a go.</p>
        </div>
        <nav aria-label="Question practice" className="space-y-1">
          {links.map(({ label, href, icon: Icon }) => {
            const active = pathname === href || pathname.startsWith(`${href}/`);
            return (
              <Link key={href} href={href} aria-current={active ? "page" : undefined} className={cn(
                "flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium transition",
                active ? "bg-[var(--navy)] text-white" : "text-[var(--text-muted)] hover:bg-[var(--surface)] hover:text-[var(--text)]"
              )}>
                <Icon className={cn("h-[18px] w-[18px]", active ? "text-[var(--teal)]" : "text-current")} />
                {label}
              </Link>
            );
          })}
        </nav>
      </div>
    </aside>
  );
}
