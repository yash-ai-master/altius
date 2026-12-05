import { DashboardLayout } from "@/components/layout/dashboard-layout";
import { ExamModeProvider } from "@/components/providers/exam-mode-provider";

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <ExamModeProvider>
      <DashboardLayout>{children}</DashboardLayout>
    </ExamModeProvider>
  );
}
