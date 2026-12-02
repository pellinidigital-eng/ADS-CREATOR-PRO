"use client";

import { useEffect, useState } from "react";
import { AdsForm } from "@/components/AdsForm";
import { Hero } from "@/components/Hero";
import { InfoSections } from "@/components/InfoSections";
import { OutputSection, outputToText } from "@/components/OutputSection";
import { createEmptyInput, generateAds } from "@/lib/adGenerator";
import type { AdsFormInput, GeneratedAdsOutput } from "@/types/ads";

export default function Home() {
  const [form, setForm] = useState<AdsFormInput>(() => createEmptyInput());
  const [output, setOutput] = useState<GeneratedAdsOutput | null>(null);
  const [validationMessage, setValidationMessage] = useState<string | null>(null);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const scrollToGenerator = () => {
    document.getElementById("generator")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const scrollToOutput = () => {
    document.getElementById("output-preview")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  useEffect(() => {
    if (output) document.getElementById("output-preview")?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, [output]);

  const validate = () => {
    const required = [form.productType, form.targetAudience, form.mainProblem, form.mainBenefit];
    return required.every((item) => item.trim().length > 0);
  };

  const handleGenerate = () => {
    if (!validate()) {
      setValidationMessage("Compila almeno prodotto, pubblico, problema e beneficio per ottenere un output più preciso.");
      scrollToGenerator();
      return;
    }

    setValidationMessage(null);
    setCopiedKey(null);
    setOutput(generateAds(form));
  };

  const handleChange = (nextForm: AdsFormInput) => {
    setForm(nextForm);
    setOutput(null);
    setValidationMessage(null);
    setCopiedKey(null);
  };

  const handleReset = () => {
    handleChange(createEmptyInput());
  };

  const copyText = async (key: string, text: string) => {
    await navigator.clipboard.writeText(text);
    setCopiedKey(key);
    window.setTimeout(() => setCopiedKey(null), 1600);
  };

  const handleCopyAll = async () => {
    if (!output) return;
    await copyText("all", outputToText(output));
  };

  const handleDownload = () => {
    if (!output) return;
    const blob = new Blob([outputToText(output)], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "ads-creator-pro-output.txt";
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <main>
      <Hero onGenerateClick={scrollToGenerator} onPreviewClick={scrollToOutput} />

      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-8 sm:px-6 sm:py-10 lg:grid-cols-[0.92fr_1.08fr] lg:px-8">
        <div className="lg:sticky lg:top-5 lg:self-start">
          <AdsForm
            value={form}
            validationMessage={validationMessage}
            onChange={handleChange}
            onSubmit={handleGenerate}
            onReset={handleReset}
          />
        </div>

        <OutputSection
          output={output}
          copiedKey={copiedKey}
          onCopy={copyText}
          onCopyAll={handleCopyAll}
          onRegenerate={handleGenerate}
          onReset={handleReset}
          onDownload={handleDownload}
        />
      </div>

      <div className="mx-auto max-w-6xl px-4 pb-16 sm:px-6 lg:px-8">
        <InfoSections />
      </div>
    </main>
  );
}
