"use client";

import type { ReactNode } from "react";
import type { CampaignStrategy, GeneratedAdsOutput, PromptCanva, SalesAngle, VideoScript } from "@/types/ads";

type OutputSectionProps = {
  output: GeneratedAdsOutput | null;
  copiedKey: string | null;
  onCopy: (key: string, text: string) => void;
  onCopyAll: () => void;
  onRegenerate: () => void;
  onReset: () => void;
  onDownload: () => void;
};

const asBullets = (items: string[]) => items.map((item) => `- ${item}`).join("\n");

function scriptsToText(scripts: VideoScript[]) {
  return scripts.map((script) => `${script.title} (${script.duration})\n${asBullets(script.steps)}`).join("\n\n");
}

function canvaToText(prompt: PromptCanva) {
  return `${prompt.title}\nFormato: ${prompt.format}\nStile: ${prompt.style}\nTesto visual: ${prompt.visualText}\nElementi: ${prompt.elements}\nAtmosfera: ${prompt.mood}\nCTA visual: ${prompt.visualCta}`;
}

function strategyToText(strategy: CampaignStrategy) {
  return [
    `Settore: ${strategy.sectorLabel}${strategy.sectorDetected ? "" : " (non riconosciuto)"}`,
    `Come decide chi compra: ${strategy.buyerInsight}`,
    `Fase: ${strategy.funnel.stage}. ${strategy.funnel.focus}`,
    "Obiezioni e risposte:",
    strategy.objections.map((o) => `- ${o.objection}\n  ${o.answer}`).join("\n"),
    `Cosa mostrare (prove reali):\n${asBullets(strategy.proofToShow)}`,
    `Note di piattaforma:\n${asBullets(strategy.platformNotes)}`,
    `Regole degli annunci:\n${asBullets(strategy.policyNotes)}`,
    `Cosa misurare: ${strategy.metricFocus}`,
    "Test A/B consigliati (una variabile alla volta):",
    strategy.abTests.map((t) => `- ${t.name}\n  A: ${t.variantA}\n  B: ${t.variantB}\n  Impari: ${t.learn}`).join("\n"),
    strategy.briefGaps.length ? `Per migliorare il brief:\n${asBullets(strategy.briefGaps)}` : ""
  ].filter(Boolean).join("\n");
}

export function outputToText(output: GeneratedAdsOutput): string {
  return [
    "Ads Creator PRO - Output generato",
    `Generato il: ${output.generatedAt}`,
    "",
    "STRATEGIA DI CAMPAGNA",
    strategyToText(output.strategy),
    "",
    "ANALISI RAPIDA",
    `Problema percepito: ${output.quickAnalysis.perceivedProblem}`,
    `Desiderio nascosto: ${output.quickAnalysis.hiddenDesire}`,
    `Promessa pubblicitaria: ${output.quickAnalysis.adPromise}`,
    `Leva emotiva: ${output.quickAnalysis.emotionalLever}`,
    `Obiezione: ${output.quickAnalysis.possibleObjection}`,
    `Risposta: ${output.quickAnalysis.objectionAnswer}`,
    "",
    "ANGOLI DI VENDITA",
    output.salesAngles.map((angle) => `${angle.type} - ${angle.title}\n${angle.explanation}\nEsempio: ${angle.example}`).join("\n\n"),
    "",
    "PRIMARY TEXT META ADS",
    asBullets(output.primaryTexts),
    "",
    "HEADLINE",
    asBullets(output.headlines),
    "",
    "DESCRIZIONI",
    asBullets(output.descriptions),
    "",
    "HOOK VIDEO",
    `Problema:\n${asBullets(output.videoHooks.problem)}`,
    `Desiderio:\n${asBullets(output.videoHooks.desire)}`,
    `Provocatori:\n${asBullets(output.videoHooks.provocative)}`,
    `Curiosità:\n${asBullets(output.videoHooks.curiosity)}`,
    "",
    "SCRIPT 8 SECONDI",
    scriptsToText(output.scripts8),
    "",
    "SCRIPT 15 SECONDI",
    scriptsToText(output.scripts15),
    "",
    "SCRIPT 30 SECONDI",
    scriptsToText(output.scripts30),
    "",
    "CTA",
    `Vendita diretta:\n${asBullets(output.ctas.directSale)}`,
    `WhatsApp/DM:\n${asBullets(output.ctas.whatsappDm)}`,
    `Download/acquisto digitale:\n${asBullets(output.ctas.digitalDownload)}`,
    `Urgenza:\n${asBullets(output.ctas.urgency)}`,
    `Retargeting:\n${asBullets(output.ctas.retargeting)}`,
    "",
    "PROMPT CANVA",
    output.canvaPrompts.map(canvaToText).join("\n\n"),
    "",
    "PROMPT HEYGEN",
    asBullets(output.heygenPrompts),
    "",
    "PROMPT INVIDEO",
    asBullets(output.invideoPrompts),
    "",
    "IDEE CREATIVE",
    output.creativeIdeas.map((idea) => `- ${idea.category}: ${idea.idea}`).join("\n"),
    "",
    "CAMPAGNA PRONTA DA TESTARE",
    `Primary text: ${output.readyCampaign.primaryText}`,
    `Headline: ${output.readyCampaign.headline}`,
    `Descrizione: ${output.readyCampaign.description}`,
    `Script video: ${output.readyCampaign.videoScript}`,
    `Prompt Canva: ${output.readyCampaign.canvaPrompt}`,
    `CTA finale: ${output.readyCampaign.finalCta}`,
    "",
    "Nota: I testi generati sono una base strategica da testare. Le performance dipendono da offerta, creatività, pubblico, budget e landing page."
  ].join("\n");
}

function Card({
  id,
  title,
  description,
  featured = false,
  children,
  text,
  copiedKey,
  onCopy
}: {
  id: string;
  title: string;
  description?: string;
  featured?: boolean;
  children: ReactNode;
  text: string;
  copiedKey: string | null;
  onCopy: (key: string, text: string) => void;
}) {
  return (
    <section className={featured ? "rounded-[24px] border border-indigo-200 bg-indigo-50 p-4 shadow-sm sm:p-5" : "rounded-[22px] border border-slate-200 bg-white p-4 shadow-sm sm:p-5"}>
      <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h3 className="text-lg font-black text-slate-950">{title}</h3>
          {description ? <p className="mt-1 text-sm leading-5 text-slate-500">{description}</p> : null}
        </div>
        <button
          onClick={() => onCopy(id, text)}
          className="no-print inline-flex min-h-10 items-center justify-center rounded-2xl border border-slate-200 bg-white px-3 py-2 text-sm font-black text-slate-700"
        >
          {copiedKey === id ? "Copiato!" : "Copia sezione"}
        </button>
      </div>
      {children}
    </section>
  );
}

export function OutputSection({
  output,
  copiedKey,
  onCopy,
  onCopyAll,
  onRegenerate,
  onReset,
  onDownload
}: OutputSectionProps) {
  if (!output) {
    return (
      <div id="output-preview" className="rounded-[24px] border border-dashed border-slate-300 bg-white p-6 text-center shadow-sm">
        <p className="text-xl font-black text-slate-950">Qui apparirà la tua campagna</p>
        <p className="mx-auto mt-2 max-w-xl text-sm leading-6 text-slate-600 sm:text-base">
          Compila il form e genera testi, hook, script, CTA, prompt visual e una campagna pronta da copiare.
        </p>
        <div className="mt-5 flex flex-wrap justify-center gap-2">
          {["Hook", "Primary text", "Script video", "Prompt Canva"].map((item) => (
            <span key={item} className="rounded-full border border-indigo-100 bg-indigo-50 px-3 py-1.5 text-xs font-black text-indigo-700">
              {item}
            </span>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div id="output-preview" className="print-area space-y-5">
      <div className="rounded-[24px] border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="text-sm font-bold uppercase text-indigo-700">Output generato</p>
            <h2 className="mt-1 text-2xl font-black text-slate-950">La tua campagna pubblicitaria</h2>
            <p className="mt-1 text-sm leading-5 text-slate-500">
              Usa questi testi come base: testa 2/3 varianti e confronta i risultati.
            </p>
          </div>
          <div className="no-print grid grid-cols-2 gap-2 sm:flex sm:flex-wrap">
            <button onClick={onCopyAll} className="min-h-12 rounded-2xl bg-slate-950 px-3 py-2 text-sm font-black text-white">
              {copiedKey === "all" ? "Copiato!" : "Copia tutto"}
            </button>
            <button onClick={onDownload} className="min-h-12 rounded-2xl border border-slate-200 bg-white px-3 py-2 text-sm font-black text-slate-700">
              Scarica TXT
            </button>
            <button onClick={() => window.print()} className="min-h-12 rounded-2xl border border-slate-200 bg-white px-3 py-2 text-sm font-black text-slate-700">
              PDF
            </button>
            <button onClick={onRegenerate} className="min-h-12 rounded-2xl border border-slate-200 bg-white px-3 py-2 text-sm font-black text-slate-700">
              Rigenera
            </button>
            <button onClick={onReset} className="min-h-12 rounded-2xl border border-slate-200 bg-white px-3 py-2 text-sm font-black text-slate-700">
              Svuota form
            </button>
          </div>
        </div>
      </div>

      <Card id="strategy" title="Strategia di campagna" description={`Settore: ${output.strategy.sectorLabel}`} featured copiedKey={copiedKey} onCopy={onCopy} text={strategyToText(output.strategy)}>
        <div className="grid gap-3">
          {output.strategy.briefGaps.length > 0 ? (
            <div role="note" className="rounded-2xl border border-amber-200 bg-amber-50 p-3">
              <p className="text-sm font-black text-amber-900">Per un risultato più mirato, completa il brief</p>
              <ul className="mt-2 list-disc space-y-1 pl-5 text-sm leading-6 text-amber-900">
                {output.strategy.briefGaps.map((gap) => <li key={gap}>{gap}</li>)}
              </ul>
            </div>
          ) : null}
          <div className="rounded-2xl bg-white p-3">
            <p className="text-sm font-black text-slate-950">Come decide chi compra</p>
            <p className="mt-1 leading-6 text-slate-700">{output.strategy.buyerInsight}</p>
          </div>
          <div className="rounded-2xl bg-white p-3">
            <p className="text-sm font-black text-slate-950">Obiettivo: {output.strategy.funnel.stage}</p>
            <p className="mt-1 leading-6 text-slate-700">{output.strategy.funnel.focus}</p>
            <p className="mt-2 text-sm font-bold text-indigo-800">Cosa misurare: {output.strategy.metricFocus}</p>
          </div>
          <div className="rounded-2xl bg-white p-3">
            <p className="text-sm font-black text-slate-950">Obiezioni da anticipare</p>
            <ul className="mt-2 space-y-3">
              {output.strategy.objections.map((item) => (
                <li key={item.objection}>
                  <p className="font-bold text-slate-900">{item.objection}</p>
                  <p className="leading-6 text-slate-700">{item.answer}</p>
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-2xl bg-white p-3">
            <p className="text-sm font-black text-slate-950">Cosa mostrare negli annunci (solo materiale reale)</p>
            <ul className="mt-2 list-disc space-y-1 pl-5 leading-6 text-slate-700">{output.strategy.proofToShow.map((item) => <li key={item}>{item}</li>)}</ul>
          </div>
          <div className="rounded-2xl bg-white p-3">
            <p className="text-sm font-black text-slate-950">Test A/B: una sola variabile alla volta</p>
            <div className="mt-2 grid gap-3 sm:grid-cols-3">
              {output.strategy.abTests.map((test) => (
                <div key={test.name} className="rounded-2xl bg-slate-50 p-3">
                  <p className="text-sm font-black text-indigo-700">{test.name}</p>
                  <p className="mt-2 text-sm leading-5 text-slate-700"><span className="font-black">A:</span> {test.variantA}</p>
                  <p className="mt-2 text-sm leading-5 text-slate-700"><span className="font-black">B:</span> {test.variantB}</p>
                  <p className="mt-2 text-xs leading-5 text-slate-500">{test.learn}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="rounded-2xl bg-white p-3">
              <p className="text-sm font-black text-slate-950">Note per la piattaforma</p>
              <ul className="mt-2 list-disc space-y-1 pl-5 text-sm leading-6 text-slate-700">{output.strategy.platformNotes.map((item) => <li key={item}>{item}</li>)}</ul>
            </div>
            <div className="rounded-2xl bg-white p-3">
              <p className="text-sm font-black text-slate-950">Regole degli annunci da rispettare</p>
              <ul className="mt-2 list-disc space-y-1 pl-5 text-sm leading-6 text-slate-700">{output.strategy.policyNotes.map((item) => <li key={item}>{item}</li>)}</ul>
            </div>
          </div>
        </div>
      </Card>

      <Card id="quick" title="1. Analisi rapida dell'angolo di vendita" copiedKey={copiedKey} onCopy={onCopy} text={Object.values(output.quickAnalysis).join("\n")}>
        <dl className="grid gap-3">
          {[
            ["Problema percepito", output.quickAnalysis.perceivedProblem],
            ["Desiderio nascosto", output.quickAnalysis.hiddenDesire],
            ["Promessa pubblicitaria", output.quickAnalysis.adPromise],
            ["Leva emotiva", output.quickAnalysis.emotionalLever],
            ["Possibile obiezione", output.quickAnalysis.possibleObjection],
            ["Risposta all'obiezione", output.quickAnalysis.objectionAnswer]
          ].map(([label, value]) => (
            <div key={label} className="rounded-2xl bg-slate-50 p-3">
              <dt className="text-sm font-black text-slate-950">{label}</dt>
              <dd className="mt-1 leading-6 text-slate-700">{value}</dd>
            </div>
          ))}
        </dl>
      </Card>

      <Card id="angles" title="2. Angoli di vendita" copiedKey={copiedKey} onCopy={onCopy} text={output.salesAngles.map((a) => `${a.type}: ${a.title}\n${a.explanation}\n${a.example}`).join("\n\n")}>
        <div className="grid gap-3">
          {output.salesAngles.map((angle: SalesAngle) => (
            <article key={angle.type} className="rounded-2xl bg-slate-50 p-3">
              <p className="text-sm font-black text-indigo-700">{angle.type}</p>
              <h4 className="mt-1 font-black text-slate-950">{angle.title}</h4>
              <p className="mt-2 leading-6 text-slate-700">{angle.explanation}</p>
              <p className="mt-2 rounded-2xl bg-white p-3 text-sm leading-6 text-slate-700">{angle.example}</p>
            </article>
          ))}
        </div>
      </Card>

      <Card id="primary" title="3. Primary text per Meta Ads" copiedKey={copiedKey} onCopy={onCopy} text={asBullets(output.primaryTexts)}>
        <List items={output.primaryTexts} />
      </Card>

      <Card id="headlines" title="4. Headline" copiedKey={copiedKey} onCopy={onCopy} text={asBullets(output.headlines)}>
        <TagList items={output.headlines} />
      </Card>

      <Card id="descriptions" title="5. Descrizioni brevi" copiedKey={copiedKey} onCopy={onCopy} text={asBullets(output.descriptions)}>
        <TagList items={output.descriptions} />
      </Card>

      <Card id="hooks" title="6. Hook per video ads" copiedKey={copiedKey} onCopy={onCopy} text={Object.values(output.videoHooks).flat().join("\n")}>
        <div className="grid gap-4 md:grid-cols-2">
          <HookGroup title="Hook problema" items={output.videoHooks.problem} />
          <HookGroup title="Hook desiderio" items={output.videoHooks.desire} />
          <HookGroup title="Hook provocatori" items={output.videoHooks.provocative} />
          <HookGroup title="Hook curiosità" items={output.videoHooks.curiosity} />
        </div>
      </Card>

      <ScriptCards id="scripts8" title="7. Script video da 8 secondi" scripts={output.scripts8} copiedKey={copiedKey} onCopy={onCopy} />
      <ScriptCards id="scripts15" title="8. Script video da 15 secondi" scripts={output.scripts15} copiedKey={copiedKey} onCopy={onCopy} />
      <ScriptCards id="scripts30" title="9. Script video da 30 secondi" scripts={output.scripts30} copiedKey={copiedKey} onCopy={onCopy} />

      <Card id="ctas" title="10. CTA variations" copiedKey={copiedKey} onCopy={onCopy} text={Object.values(output.ctas).flat().join("\n")}>
        <div className="grid gap-3 md:grid-cols-2">
          <HookGroup title="Vendita diretta" items={output.ctas.directSale} />
          <HookGroup title="WhatsApp/DM" items={output.ctas.whatsappDm} />
          <HookGroup title="Download/acquisto digitale" items={output.ctas.digitalDownload} />
          <HookGroup title="Urgenza" items={output.ctas.urgency} />
          <HookGroup title="Retargeting" items={output.ctas.retargeting} />
        </div>
      </Card>

      <Card id="canva" title="11. Prompt Canva" copiedKey={copiedKey} onCopy={onCopy} text={output.canvaPrompts.map(canvaToText).join("\n\n")}>
        <div className="grid gap-3">
          {output.canvaPrompts.map((prompt) => (
            <article key={prompt.title} className="rounded-2xl bg-slate-50 p-3 leading-6 text-slate-700">
              <h4 className="font-black text-slate-950">{prompt.title}</h4>
              <p><strong>Formato:</strong> {prompt.format}</p>
              <p><strong>Stile:</strong> {prompt.style}</p>
              <p><strong>Testo:</strong> {prompt.visualText}</p>
              <p><strong>Elementi:</strong> {prompt.elements}</p>
              <p><strong>Atmosfera:</strong> {prompt.mood}</p>
              <p><strong>CTA:</strong> {prompt.visualCta}</p>
            </article>
          ))}
        </div>
      </Card>

      <Card id="heygen" title="12. Prompt Heygen" copiedKey={copiedKey} onCopy={onCopy} text={asBullets(output.heygenPrompts)}>
        <List items={output.heygenPrompts} />
      </Card>

      <Card id="invideo" title="13. Prompt InVideo" copiedKey={copiedKey} onCopy={onCopy} text={asBullets(output.invideoPrompts)}>
        <List items={output.invideoPrompts} />
      </Card>

      <Card id="creative" title="14. Idee creative per ads" copiedKey={copiedKey} onCopy={onCopy} text={output.creativeIdeas.map((idea) => `${idea.category}: ${idea.idea}`).join("\n")}>
        <div className="grid gap-3 sm:grid-cols-2">
          {output.creativeIdeas.map((idea) => (
            <div key={`${idea.category}-${idea.idea}`} className="rounded-2xl bg-slate-50 p-3">
              <p className="text-sm font-black text-indigo-700">{idea.category}</p>
              <p className="mt-1 leading-6 text-slate-700">{idea.idea}</p>
            </div>
          ))}
        </div>
      </Card>

      <Card id="ready" title="15. Campagna pronta da testare" featured copiedKey={copiedKey} onCopy={onCopy} text={Object.values(output.readyCampaign).join("\n")}>
        <div className="space-y-3 rounded-[20px] bg-slate-950 p-4 text-white">
          <Ready label="Primary text migliore" value={output.readyCampaign.primaryText} />
          <Ready label="Headline migliore" value={output.readyCampaign.headline} />
          <Ready label="Descrizione migliore" value={output.readyCampaign.description} />
          <Ready label="Script video consigliato" value={output.readyCampaign.videoScript} />
          <Ready label="Prompt Canva consigliato" value={output.readyCampaign.canvaPrompt} />
          <Ready label="CTA finale" value={output.readyCampaign.finalCta} />
        </div>
      </Card>

      <p className="rounded-[22px] border border-slate-200 bg-white p-4 text-sm leading-6 text-slate-500">
        I testi generati sono una base strategica da testare. Le performance dipendono da offerta, creatività, pubblico, budget e landing page.
      </p>
    </div>
  );
}

function List({ items }: { items: string[] }) {
  return (
    <ul className="space-y-2">
      {items.map((item) => (
        <li key={item} className="rounded-2xl bg-slate-50 p-3 leading-6 text-slate-700">
          {item}
        </li>
      ))}
    </ul>
  );
}

function TagList({ items }: { items: string[] }) {
  return (
    <div className="flex flex-wrap gap-2">
      {items.map((item) => (
        <span key={item} className="rounded-full border border-indigo-100 bg-indigo-50 px-3 py-2 text-sm font-bold text-indigo-800">
          {item}
        </span>
      ))}
    </div>
  );
}

function HookGroup({ title, items }: { title: string; items: string[] }) {
  return (
    <div className="rounded-2xl bg-slate-50 p-3">
      <h4 className="font-black text-slate-950">{title}</h4>
      <ul className="mt-2 space-y-2">
        {items.map((item) => (
          <li key={item} className="leading-6 text-slate-700">{item}</li>
        ))}
      </ul>
    </div>
  );
}

function ScriptCards({
  id,
  title,
  scripts,
  copiedKey,
  onCopy
}: {
  id: string;
  title: string;
  scripts: VideoScript[];
  copiedKey: string | null;
  onCopy: (key: string, text: string) => void;
}) {
  return (
    <Card id={id} title={title} copiedKey={copiedKey} onCopy={onCopy} text={scriptsToText(scripts)}>
      <div className="grid gap-3">
        {scripts.map((script) => (
          <article key={script.title} className="rounded-2xl bg-slate-50 p-3">
            <h4 className="font-black text-slate-950">{script.title}</h4>
            <p className="text-sm font-bold text-indigo-700">{script.duration}</p>
            <ul className="mt-2 space-y-2">
              {script.steps.map((step) => (
                <li key={step} className="leading-6 text-slate-700">{step}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </Card>
  );
}

function Ready({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="text-xs font-black uppercase text-indigo-200">{label}</p>
      <p className="mt-1 leading-6">{value}</p>
    </div>
  );
}
