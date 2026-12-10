"use client";

import { MotionConfig } from "framer-motion";
import type { ReactNode } from "react";
import { StageThemeProvider } from "./StageThemeProvider";

export function MotionProvider({ children }: { children: ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      <StageThemeProvider>{children}</StageThemeProvider>
    </MotionConfig>
  );
}
