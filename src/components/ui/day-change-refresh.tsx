"use client";

import { useEffect } from "react";

export function DayChangeRefresh() {
  useEffect(() => {
    function scheduleRefresh() {
      const now = new Date();
      const tomorrow = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1);
      const ms = tomorrow.getTime() - now.getTime() + 1000;
      return setTimeout(() => window.location.reload(), ms);
    }

    const timer = scheduleRefresh();
    return () => clearTimeout(timer);
  }, []);

  return null;
}
