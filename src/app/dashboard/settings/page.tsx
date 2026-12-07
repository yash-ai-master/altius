"use client";

import { useState, useEffect } from "react";
import { useSession } from "next-auth/react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Settings, User, Bell, Shield, Loader2, Check, GraduationCap } from "lucide-react";
import { useExamMode } from "@/components/providers/exam-mode-provider";

export default function SettingsPage() {
  const { data: session } = useSession();
  const { setExamMode: setGlobalExamMode } = useExamMode();
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [parentEmail, setParentEmail] = useState("");
  const [linkedParentEmail, setLinkedParentEmail] = useState("");
  const [saveError, setSaveError] = useState("");
  const [examBoard, setExamBoard] = useState("BOTH");
  const [examMode, setExamMode] = useState("ELEVEN_PLUS");
  const [notifications, setNotifications] = useState({
    studyReminders: true,
    weeklyReport: true,
    achievements: true,
  });

  useEffect(() => {
    if (session?.user) {
      setFirstName((session.user as Record<string, string>).firstName || "");
      setLastName((session.user as Record<string, string>).lastName || "");
    }
    fetch("/api/user/settings")
      .then((r) => {
        if (!r.ok) throw new Error("Could not load your settings.");
        return r.json();
      })
      .then((data) => {
        if (data.examMode) setExamMode(data.examMode);
        if (data.examBoard) setExamBoard(data.examBoard);
        if (data.notifications) setNotifications(data.notifications);
        if (data.parentEmail) {
          setParentEmail(data.parentEmail);
          setLinkedParentEmail(data.parentEmail);
        }
      })
      .catch(() => {});
  }, [session]);

  async function handleSave() {
    setSaving(true);
    setSaveError("");
    try {
      const response = await fetch("/api/user/settings", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          firstName, lastName, examBoard, examMode, notifications,
          ...(parentEmail.trim() && !linkedParentEmail ? { parentEmail: parentEmail.trim() } : {}),
        }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Could not save your settings.");
      if (data.linkedParentEmail) {
        setParentEmail(data.linkedParentEmail);
        setLinkedParentEmail(data.linkedParentEmail);
      }
      setGlobalExamMode(examMode as "ELEVEN_PLUS" | "SATS");
      setSaved(true);
      setTimeout(() => setSaved(false), 2000);
    } catch (cause) {
      setSaveError(cause instanceof Error ? cause.message : "Could not save your settings.");
      setSaved(false);
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="space-y-6 max-w-2xl">
      <div>
        <h1 className="font-heading text-2xl font-bold text-[var(--text)]">Settings</h1>
        <p className="text-[var(--text-muted)] mt-1">Manage your account and preferences</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <User className="h-5 w-5 text-[var(--teal-dark)]" />
            Profile
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-[var(--text)] mb-1">First Name</label>
              <input
                type="text"
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
                className="w-full px-3 py-2 border border-[var(--border)] rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[var(--teal)] focus:border-transparent"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-[var(--text)] mb-1">Last Name</label>
              <input
                type="text"
                value={lastName}
                onChange={(e) => setLastName(e.target.value)}
                className="w-full px-3 py-2 border border-[var(--border)] rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[var(--teal)] focus:border-transparent"
              />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-[var(--text)] mb-1">Email</label>
            <input
              type="email"
              value={session?.user?.email || ""}
              disabled
              className="w-full px-3 py-2 border border-[var(--border)] rounded-lg text-sm bg-[var(--surface)] text-[var(--text-muted)]"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-[var(--text)] mb-1">Role</label>
            <Badge variant="blue">{(session?.user as Record<string, string>)?.role || "STUDENT"}</Badge>
          </div>
        </CardContent>
      </Card>

      {(session?.user as Record<string, string>)?.role === "STUDENT" && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Shield className="h-5 w-5 text-[var(--teal-dark)]" />
              Parent account
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <p className="text-sm text-[var(--text-muted)]">
              Link your student account to your parent&apos;s Altius account so they can view your progress.
            </p>
            <label htmlFor="parent-email" className="block text-sm font-medium text-[var(--text)]">Parent email</label>
            <input
              id="parent-email"
              type="email"
              value={parentEmail}
              disabled={Boolean(linkedParentEmail)}
              onChange={(event) => setParentEmail(event.target.value)}
              placeholder="parent@example.com"
              className="w-full max-w-md px-3 py-2 border border-[var(--border)] rounded-lg text-sm disabled:bg-[var(--surface)] disabled:text-[var(--text-muted)]"
            />
            {linkedParentEmail ? (
              <p className="text-xs text-[var(--text-muted)]">Linked to {linkedParentEmail}.</p>
            ) : (
              <p className="text-xs text-[var(--text-muted)]">Enter the email used for your parent&apos;s account, then choose Save Changes.</p>
            )}
          </CardContent>
        </Card>
      )}

      {/* Exam Mode Toggle */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <GraduationCap className="h-5 w-5 text-[var(--teal-dark)]" />
            Exam Mode
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-[var(--text-muted)] mb-4">
            Choose which exam you&apos;re preparing for. This changes the subjects and difficulty shown across the platform.
          </p>
          <div className="flex gap-3">
            {[
              { value: "ELEVEN_PLUS", label: "11+", desc: "English, Maths, VR & NVR" },
              { value: "SATS", label: "SATs (Year 6)", desc: "English & Maths (harder)" },
            ].map((mode) => (
              <button
                key={mode.value}
                onClick={() => setExamMode(mode.value)}
                className={`flex-1 px-4 py-4 rounded-xl border-2 text-left transition-all cursor-pointer ${
                  examMode === mode.value
                    ? "border-[var(--teal)] bg-[var(--teal)]/5"
                    : "border-[var(--border)] hover:border-[var(--border)]"
                }`}
              >
                <span className={`block text-sm font-semibold ${
                  examMode === mode.value ? "text-[var(--teal-dark)]" : "text-[var(--text)]"
                }`}>
                  {mode.label}
                </span>
                <span className="block text-xs text-[var(--text-muted)] mt-0.5">{mode.desc}</span>
              </button>
            ))}
          </div>
          {examMode === "SATS" && (
            <div className="mt-3 px-3 py-2 rounded-lg bg-[var(--navy)]/5 border border-[var(--navy)]/10">
              <p className="text-xs text-[var(--text-muted)]">
                In SATs mode, Verbal Reasoning and Non-Verbal Reasoning are hidden. English and Maths questions are set at a higher difficulty to match Year 6 SATs standards.
              </p>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Exam Board — only visible in 11+ mode */}
      {examMode === "ELEVEN_PLUS" && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Settings className="h-5 w-5 text-[var(--teal-dark)]" />
              Exam Board
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex gap-3">
              {["GL", "CEM", "BOTH"].map((board) => (
                <button
                  key={board}
                  onClick={() => setExamBoard(board)}
                  className={`px-4 py-2 rounded-lg border-2 text-sm font-medium transition-colors cursor-pointer ${
                    examBoard === board
                      ? "border-[var(--teal)] bg-[var(--teal)]/5 text-[var(--teal-dark)]"
                      : "border-[var(--border)] text-[var(--text-muted)] hover:border-[var(--text-muted)]"
                  }`}
                >
                  {board === "BOTH" ? "Both" : board}
                </button>
              ))}
            </div>
            <p className="text-xs text-[var(--text-muted)] mt-2">Select which exam board questions to practise</p>
          </CardContent>
        </Card>
      )}

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Bell className="h-5 w-5 text-[var(--teal-dark)]" />
            Notifications
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {[
            { key: "studyReminders" as const, label: "Study Reminders", desc: "Daily reminders to practise" },
            { key: "weeklyReport" as const, label: "Weekly Progress Report", desc: "Summary of your week" },
            { key: "achievements" as const, label: "Achievement Alerts", desc: "When you earn badges" },
          ].map((item) => (
            <div key={item.key} className="flex items-center justify-between py-2">
              <div>
                <p className="text-sm font-medium text-[var(--text)]">{item.label}</p>
                <p className="text-xs text-[var(--text-muted)]">{item.desc}</p>
              </div>
              <button
                onClick={() => setNotifications((n) => ({ ...n, [item.key]: !n[item.key] }))}
                className={`relative w-11 h-6 rounded-full transition-colors cursor-pointer ${
                  notifications[item.key] ? "bg-[var(--teal)]" : "bg-[var(--border)]"
                }`}
              >
                <span className={`absolute top-0.5 left-0.5 h-5 w-5 bg-white rounded-full transition-transform shadow-sm ${
                  notifications[item.key] ? "translate-x-5" : ""
                }`} />
              </button>
            </div>
          ))}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Shield className="h-5 w-5 text-[var(--teal-dark)]" />
            Account
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-[var(--text)]">Subscription</p>
              <p className="text-xs text-[var(--text-muted)]">Your current plan</p>
            </div>
            <Badge variant="success">
              {(session?.user as Record<string, string>)?.subscriptionTier || "FREE"}
            </Badge>
          </div>
        </CardContent>
      </Card>

      <div className="flex flex-col items-end gap-2">
        {saveError && <p role="alert" className="text-sm text-red-600">{saveError}</p>}
        <Button onClick={handleSave} disabled={saving} className="gap-2">
          {saving ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : saved ? (
            <Check className="h-4 w-4" />
          ) : null}
          {saved ? "Saved!" : "Save Changes"}
        </Button>
      </div>
    </div>
  );
}
