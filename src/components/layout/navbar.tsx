"use client";

import Link from "next/link";
import { useSession, signOut } from "next-auth/react";
import { BookOpen, LogOut, Menu, X } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";

export function Navbar() {
  const { data: session } = useSession();
  const [mobileOpen, setMobileOpen] = useState(false);
  const questionHref = session ? "/dashboard/questions" : "/login";

  return (
    <nav className="sticky top-0 z-50 border-b border-slate-200 bg-white/95 backdrop-blur">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex h-16 items-center justify-between">
          <Link href="/" className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-teal-700 text-white"><BookOpen className="h-4 w-4" /></span>
            <span className="font-heading text-lg font-bold tracking-wide text-slate-950">ALTIUS<span className="ml-2 hidden text-sm font-medium tracking-normal text-slate-400 sm:inline">Question practice</span></span>
          </Link>
          <div className="hidden items-center gap-3 md:flex">
            {session ? <><Link href={questionHref} className="text-sm font-semibold text-slate-600 hover:text-teal-800">Question bank</Link><button onClick={() => signOut({ callbackUrl: "/" })} aria-label="Sign out" className="rounded-lg p-2 text-slate-500 hover:bg-slate-100"><LogOut className="h-4 w-4" /></button></> : <><Link href="/login"><Button variant="secondary" size="sm">Log in</Button></Link><Link href="/register"><Button size="sm" className="bg-teal-700 text-white hover:bg-teal-800">Create account</Button></Link></>}
          </div>
          <button aria-label={mobileOpen ? "Close menu" : "Open menu"} className="cursor-pointer md:hidden" onClick={() => setMobileOpen(!mobileOpen)}>{mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}</button>
        </div>
      </div>
      {mobileOpen && <div className="space-y-2 border-t border-slate-200 bg-white p-4 md:hidden">
        {session ? <><Link href={questionHref} onClick={() => setMobileOpen(false)}><Button variant="ghost" className="w-full justify-start">Question bank</Button></Link><button onClick={() => signOut({ callbackUrl: "/" })} className="flex w-full items-center gap-2 px-3 py-2 text-sm text-slate-600"><LogOut className="h-4 w-4" /> Sign out</button></> : <><Link href="/login"><Button variant="secondary" className="w-full">Log in</Button></Link><Link href="/register"><Button className="w-full bg-teal-700 text-white">Create account</Button></Link></>}
      </div>}
    </nav>
  );
}
