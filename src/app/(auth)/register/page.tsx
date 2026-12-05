"use client";

import { useState } from "react";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { GraduationCap, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";

export default function RegisterPage() {
  const router = useRouter();
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    role: "PARENT" as "PARENT" | "STUDENT",
    yearGroup: "" as string,
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  function update(field: string, value: string) {
    setForm((prev) => ({ ...prev, [field]: value }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const res = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          yearGroup: form.yearGroup ? parseInt(form.yearGroup) : undefined,
        }),
      });

      if (!res.ok) {
        const data = await res.json();
        setError(data.error || "Registration failed");
        setLoading(false);
        return;
      }

      const result = await signIn("credentials", {
        email: form.email,
        password: form.password,
        redirect: false,
      });

      if (result?.error) {
        setError("Account created but sign-in failed. Please log in.");
        setLoading(false);
        return;
      }

      router.push("/dashboard");
      router.refresh();
    } catch {
      setError("Something went wrong. Please try again.");
      setLoading(false);
    }
  }

  return (
    <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center bg-gray-50 px-4 py-12">
      <Card className="w-full max-w-lg p-10">
        <div className="text-center mb-10">
          <div className="inline-flex h-14 w-14 items-center justify-center rounded-xl bg-[#0f172a] mb-5">
            <GraduationCap className="h-7 w-7 text-white" />
          </div>
          <h1 className="text-3xl font-bold text-[#0f172a]">Create Your Account</h1>
          <p className="text-base text-gray-500 mt-2">Start your 7-day free trial today</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          {error && (
            <div className="rounded-lg bg-red-50 border border-red-200 px-4 py-3 text-base text-red-600">
              {error}
            </div>
          )}

          <div className="flex gap-2 p-1.5 bg-gray-100 rounded-lg">
            {(["PARENT", "STUDENT"] as const).map((role) => (
              <button
                key={role}
                type="button"
                onClick={() => update("role", role)}
                className={`flex-1 py-2.5 text-base font-medium rounded-md transition-colors cursor-pointer ${
                  form.role === role
                    ? "bg-white text-[#0f172a] shadow-sm"
                    : "text-gray-500 hover:text-gray-700"
                }`}
              >
                {role === "PARENT" ? "Parent" : "Student"}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-2 gap-4">
            <Input
              id="firstName"
              label="First Name"
              placeholder="John"
              value={form.firstName}
              onChange={(e) => update("firstName", e.target.value)}
              required
            />
            <Input
              id="lastName"
              label="Last Name"
              placeholder="Smith"
              value={form.lastName}
              onChange={(e) => update("lastName", e.target.value)}
              required
            />
          </div>

          <Input
            id="email"
            label="Email Address"
            type="email"
            placeholder="parent@example.com"
            value={form.email}
            onChange={(e) => update("email", e.target.value)}
            required
          />

          <Input
            id="password"
            label="Password"
            type="password"
            placeholder="Minimum 8 characters"
            value={form.password}
            onChange={(e) => update("password", e.target.value)}
            minLength={8}
            required
          />

          <div>
            <label htmlFor="yearGroup" className="block text-sm font-medium text-gray-700 mb-1.5">
              Child&apos;s Year Group
            </label>
            <select
              id="yearGroup"
              value={form.yearGroup}
              onChange={(e) => update("yearGroup", e.target.value)}
              className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-base text-gray-900 focus:border-[var(--teal)] focus:ring-2 focus:ring-[var(--teal)]/20 focus:outline-none transition-colors"
            >
              <option value="">Select year group (optional)</option>
              <option value="3">Year 3 (age 7-8)</option>
              <option value="4">Year 4 (age 8-9)</option>
              <option value="5">Year 5 (age 9-10)</option>
              <option value="6">Year 6 (age 10-11)</option>
            </select>
            <p className="text-xs text-gray-400 mt-1">Helps us tailor content difficulty to your child&apos;s level</p>
          </div>

          <Button type="submit" className="w-full" size="lg" disabled={loading}>
            {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : "Create Account"}
          </Button>
        </form>

        <p className="mt-8 text-center text-base text-gray-500">
          Already have an account?{" "}
          <Link href="/login" className="font-medium text-blue-600 hover:text-blue-700">
            Sign In
          </Link>
        </p>
      </Card>
    </div>
  );
}
