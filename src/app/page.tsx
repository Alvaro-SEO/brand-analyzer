"use client";

import { useState } from "react";
import { LandingHero } from "@/components/LandingHero";
import { AnalysisForm } from "@/components/AnalysisForm";
import { ResultsDashboard } from "@/components/ResultsDashboard";
import type { BrandAnalysis } from "@/lib/analyzer";

export default function Home() {
  const [analysis, setAnalysis] = useState<BrandAnalysis | null>(null);
  const [brandName, setBrandName] = useState("");

  const handleAnalysis = (result: BrandAnalysis, brand: string) => {
    setAnalysis(result);
    setBrandName(brand);
  };

  const handleReset = () => {
    setAnalysis(null);
    setBrandName("");
  };

  return (
    <main className="min-h-screen">
      {!analysis ? (
        <>
          <LandingHero />
          <AnalysisForm onAnalysis={handleAnalysis} />
        </>
      ) : (
        <ResultsDashboard
          analysis={analysis}
          brandName={brandName}
          onReset={handleReset}
        />
      )}
    </main>
  );
}
