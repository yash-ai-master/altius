"use client";

import Link from "next/link";
import { useSession, signOut } from "next-auth/react";
import { LogOut, LayoutDashboard, Menu, X } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";

export function Navbar() {
  const { data: session } = useSession();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 border-b border-[var(--border)] bg-white/90 backdrop-blur-md">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <Link href="/" className="flex items-center gap-2.5">
            <span className="font-heading text-xl font-bold tracking-wide text-[var(--navy)]">
              ALTIUS
            </span>
          </Link>

          <div className="hidden md:flex items-center gap-6">
            {!session ? (
              <>
                <Link href="/pricing" className="text-sm font-medium text-[var(--text-muted)] hover:text-[var(--text)] transition-colors">
                  Pricing
                </Link>
                <Link href="/login">
                  <Button variant="secondary" size="sm">Log in</Button>
                </Link>
                <Link href="/register">
                  <Button size="sm">Start Free Trial</Button>
                </Link>
              </>
            ) : (
              <>
                <Link href={session.user.role === "PARENT" ? "/parent/dashboard" : "/dashboard"}>
                  <Button variant="ghost" size="sm" className="gap-2">
                    <LayoutDashboard className="h-4 w-4" />
                    Dashboard
                  </Button>
                </Link>
                <div className="flex items-center gap-3">
                  <div className="h-8 w-8 rounded-full bg-[var(--navy)] text-white flex items-center justify-center text-xs font-semibold">
                    {session.user.firstName?.[0]}{session.user.lastName?.[0]}
                  </div>
                  <div className="text-sm">
                    <p className="font-medium text-[var(--text)]">{session.user.firstName}</p>
                    <p className="text-xs text-[var(--text-muted)] capitalize">{session.user.role?.toLowerCase()}</p>
                  </div>
                  <button onClick={() => signOut({ callbackUrl: "/" })} className="text-gray-400 hover:text-gray-600 ml-2 cursor-pointer">
                    <LogOut className="h-4 w-4" />
                  </button>
                </div>
              </>
            )}
          </div>

          <button className="md:hidden cursor-pointer" onClick={() => setMobileOpen(!mobileOpen)}>
            {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="md:hidden border-t border-[var(--border)] bg-white p-4 space-y-3">
          {!session ? (
            <>
              <Link href="/pricing" className="block text-sm font-medium text-[var(--text-muted)] py-2">Pricing</Link>
              <Link href="/login"><Button variant="secondary" className="w-full">Log in</Button></Link>
              <Link href="/register"><Button className="w-full">Start Free Trial</Button></Link>
            </>
          ) : (
            <>
              <Link href={session.user.role === "PARENT" ? "/parent/dashboard" : "/dashboard"}>
                <Button variant="ghost" className="w-full justify-start gap-2">
                  <LayoutDashboard className="h-4 w-4" /> Dashboard
                </Button>
              </Link>
              <button onClick={() => signOut({ callbackUrl: "/" })} className="flex items-center gap-2 text-sm text-[var(--text-muted)] py-2 cursor-pointer">
                <LogOut className="h-4 w-4" /> Sign out
              </button>
            </>
          )}
        </div>
      )}
    </nav>
  );
}
