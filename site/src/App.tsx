import { MotionConfig } from "motion/react";
import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { ComparisonCurtain } from "./components/ComparisonCurtain";
import { PrinciplesLedger } from "./components/PrinciplesLedger";
import { InstallSection } from "./components/InstallSection";

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-[100svh] bg-[var(--color-bg)] text-[var(--color-ink)]">
        <Navbar />
        <main>
          <Hero />
          <ComparisonCurtain />
          <PrinciplesLedger />
          <InstallSection />
        </main>
      </div>
    </MotionConfig>
  );
}
