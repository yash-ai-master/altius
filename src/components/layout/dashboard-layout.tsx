import { Sidebar } from "./sidebar";
import { ChatWidget } from "@/components/ui/chat-widget";

export function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-[var(--surface)] overflow-x-hidden">
      <Sidebar />
      <main className="lg:pl-64 pt-16 w-full overflow-x-hidden">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
          {children}
        </div>
      </main>
      <ChatWidget />
    </div>
  );
}
