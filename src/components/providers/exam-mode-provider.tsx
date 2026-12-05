"use client";

import { createContext, useContext, useEffect, useState, useCallback } from "react";

type ExamMode = "ELEVEN_PLUS" | "SATS";

const ExamModeContext = createContext<{
  examMode: ExamMode;
  loading: boolean;
  setExamMode: (mode: ExamMode) => void;
}>({
  examMode: "ELEVEN_PLUS",
  loading: true,
  setExamMode: () => {},
});

export function ExamModeProvider({ children }: { children: React.ReactNode }) {
  const [examMode, setExamMode] = useState<ExamMode>("ELEVEN_PLUS");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/user/settings")
      .then((r) => r.json())
      .then((data) => {
        if (data.examMode) setExamMode(data.examMode);
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const updateExamMode = useCallback((mode: ExamMode) => {
    setExamMode(mode);
  }, []);

  return (
    <ExamModeContext.Provider value={{ examMode, loading, setExamMode: updateExamMode }}>
      {children}
    </ExamModeContext.Provider>
  );
}

export function useExamMode() {
  return useContext(ExamModeContext);
}
