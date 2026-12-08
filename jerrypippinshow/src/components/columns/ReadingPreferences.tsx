import { createContext, useContext, useState, type ReactNode } from "react";

const ReadingContext = createContext<{ step: number; change: (delta: number) => void } | null>(null);
export const clampReadingStep = (step: number) => Math.max(0, Math.min(2, step));
export const readingFontSize = (step: number) => 20 + clampReadingStep(step) * 2;

// React state is scoped to this app session: no browser storage or shared server state.
export function ReadingPreferences({ children }: { children: ReactNode }) {
  const [step, setStep] = useState(0);
  return <ReadingContext.Provider value={{ step, change: (delta) => setStep((current) => clampReadingStep(current + delta)) }}>{children}</ReadingContext.Provider>;
}
export function useReadingPreferences() {
  const preferences = useContext(ReadingContext);
  if (!preferences) throw new Error("ReadingPreferences is required");
  return preferences;
}
