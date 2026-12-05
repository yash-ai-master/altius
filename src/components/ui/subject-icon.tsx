import { BookOpen, Calculator, Brain, Shapes } from "lucide-react";
import { cn } from "@/lib/utils";

const subjectConfig = {
  ENGLISH: { icon: BookOpen, color: "text-sky-600", bg: "bg-sky-50", label: "English" },
  MATHS: { icon: Calculator, color: "text-[var(--teal-dark)]", bg: "bg-[var(--teal)]/10", label: "Maths" },
  VERBAL_REASONING: { icon: Brain, color: "text-[var(--navy)]", bg: "bg-[var(--navy)]/10", label: "Verbal Reasoning" },
  NON_VERBAL_REASONING: { icon: Shapes, color: "text-[var(--gold)]", bg: "bg-[var(--gold)]/10", label: "Non-Verbal Reasoning" },
};

interface SubjectIconProps {
  subject: string;
  size?: "sm" | "md" | "lg";
  showLabel?: boolean;
  className?: string;
}

export function SubjectIcon({ subject, size = "md", showLabel = false, className }: SubjectIconProps) {
  const config = subjectConfig[subject as keyof typeof subjectConfig];
  if (!config) return null;
  const Icon = config.icon;
  const sizes = { sm: "h-4 w-4", md: "h-5 w-5", lg: "h-6 w-6" };
  const paddings = { sm: "p-1.5", md: "p-2", lg: "p-2.5" };

  return (
    <div className={cn("flex items-center gap-2", className)}>
      <div className={cn("rounded-lg", config.bg, paddings[size])}>
        <Icon className={cn(sizes[size], config.color)} />
      </div>
      {showLabel && <span className="text-sm font-medium text-[var(--text)]">{config.label}</span>}
    </div>
  );
}
