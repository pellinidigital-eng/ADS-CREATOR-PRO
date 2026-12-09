// Regression tests for campaign goal relevance. Run with: npm test
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const Module = require("node:module");
const ts = require("typescript");

const root = path.join(__dirname, "..");
// Loader minimale: transpila i .ts e risolve l'alias "@/" come fa Next.js.
require.extensions[".ts"] = (mod, file) => {
  const out = ts.transpileModule(fs.readFileSync(file, "utf8"), {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 }
  }).outputText;
  mod._compile(out, file);
};
const originalResolve = Module._resolveFilename;
Module._resolveFilename = function (request, ...rest) {
  if (request.startsWith("@/")) request = path.join(root, request.slice(2));
  return originalResolve.call(this, request, ...rest);
};
const generatedModule = { exports: require(path.join(root, "lib", "adGenerator.ts")) };
const { createEmptyInput, generateAds } = generatedModule.exports;

const goals = [
  ["Vendita diretta", /Scopri/i, /scopri/i],
  ["Lead", /Richiedi informazioni/i, /richiedi informazioni/i],
  ["Traffico alla landing", /Scopri i dettagli/i, /pagina dedicata/i],
  ["Messaggi WhatsApp\/DM", /Chiedi informazioni/i, /scrivici/i],
  ["Lancio prodotto", /Scopri/i, /ti presentiamo/i],
  ["Retargeting", /Riscopri/i, /stai ancora valutando/i]
];

for (const [goal, expectedCta, expectedText] of goals) {
  test(`campaign goal: ${goal}`, () => {
    const output = generateAds({
      ...createEmptyInput(),
      campaignGoal: goal,
      productName: "Agenda artigianale",
      productType: "Prodotto fisico",
      targetAudience: "professionisti",
      mainProblem: "perdono appuntamenti",
      audienceDesire: "organizzare le giornate",
      mainBenefit: "tenere traccia degli impegni"
    });
    assert.match(output.readyCampaign.finalCta, expectedCta);
    assert.ok(output.readyCampaign.videoScript.includes(output.readyCampaign.finalCta), "video CTA must match campaign goal");
    assert.doesNotMatch(output.readyCampaign.videoScript, /11–15s: invita a scoprire/i, "generic sales CTA must not override goal");
    assert.match(output.readyCampaign.primaryText, expectedText);
    assert.match(output.readyCampaign.primaryText, /Agenda artigianale/);
    assert.match(output.readyCampaign.primaryText, /professionisti/);
    assert.match(output.readyCampaign.primaryText, /tenere traccia degli impegni/);
    assert.doesNotMatch(output.readyCampaign.primaryText, /sconto del|spedizione gratuita|garantito al 100%/i);
  });
}

test("different business briefs do not leak product or audience details", () => {
  const first = generateAds({ ...createEmptyInput(), campaignGoal: "Lead", productName: "Agenda artigianale", targetAudience: "professionisti", mainBenefit: "organizzare appuntamenti" });
  const second = generateAds({ ...createEmptyInput(), campaignGoal: "Lead", productName: "Corso fotografia", targetAudience: "principianti", mainBenefit: "imparare le basi" });
  assert.match(first.readyCampaign.primaryText, /Agenda artigianale/);
  assert.match(second.readyCampaign.primaryText, /Corso fotografia/);
  assert.doesNotMatch(second.readyCampaign.primaryText, /Agenda artigianale|professionisti/);
  assert.notEqual(first.readyCampaign.primaryText, second.readyCampaign.primaryText);
});

test("ready scripts provide distinct shootable scenes and visual formats", () => {
  const defaults = {
    ...createEmptyInput(), campaignGoal: "Lead", targetAudience: "clienti locali",
    mainProblem: "hanno poco tempo", mainBenefit: "trovare una soluzione pratica"
  };
  const food = generateAds({ ...defaults, productName: "Bistrot del borgo", platform: "TikTok Ads" }).readyCampaign;
  const artisan = generateAds({ ...defaults, productName: "Laboratorio di ceramica", platform: "Meta Ads" }).readyCampaign;
  const digital = generateAds({ ...defaults, productName: "Template preventivi", platform: "Instagram Reels" }).readyCampaign;
  assert.match(food.videoScript, /piatto realmente in menu/);
  assert.match(artisan.videoScript, /mani e il materiale sul banco/);
  assert.match(digital.videoScript, /registrazione schermo e dati fittizi/);
  assert.match(food.canvaPrompt, /1080 × 1920/);
  assert.match(artisan.canvaPrompt, /1080 × 1350/);
  assert.match(digital.canvaPrompt, /Template preventivi/);
  for (const creative of [food, artisan, digital]) {
    assert.ok(creative.canvaPrompt.includes(creative.finalCta));
    assert.doesNotMatch(creative.primaryText, /senza impegno|sconto del|spedizione gratuita/);
  }
});

test("ready ad copy follows the selected voice without inventing promotion terms", () => {
  const brief = {
    ...createEmptyInput(), campaignGoal: "Traffico alla landing", productName: "Bistrot del borgo",
    targetAudience: "famiglie del quartiere", mainProblem: "non trovano un posto per pranzare",
    mainBenefit: "scegliere un tavolo adatto al gruppo"
  };
  const casual = generateAds({ ...brief, tone: "Amichevole e semplice" }).readyCampaign;
  const professional = generateAds({ ...brief, tone: "Premium e professionale" }).readyCampaign;
  assert.match(casual.primaryText, /^Ti è mai capitato\?/);
  assert.match(professional.primaryText, /^Un criterio utile per famiglie del quartiere/);
  assert.notEqual(casual.primaryText, professional.primaryText);
  assert.equal(casual.finalCta, professional.finalCta);
  const promotion = generateAds({ ...brief, tone: "Urgente e promozionale", offer: "Menù degustazione su prenotazione" }).readyCampaign;
  assert.match(promotion.primaryText, /^Ecco le condizioni dell’offerta: Menù degustazione su prenotazione\./);
  const noOffer = generateAds({ ...brief, tone: "Urgente e promozionale" }).readyCampaign;
  assert.doesNotMatch(noOffer.primaryText, /offerta|sconto|scade|solo oggi|beneficio indicato/i);
});

// --- Qualità per settore: pertinenza, differenziazione e assenza di dati inventati ---
const briefs = {
  ristorazione: { productType: "Ristorante di pesce", productName: "Trattoria del Porto", targetAudience: "coppie e gruppi di amici in zona centro", mainProblem: "non trovano un posto dove cenare bene senza prenotare per giorni", audienceDesire: "una cena rilassata con pesce fresco", mainBenefit: "menu stagionale e prenotazione in pochi secondi" },
  beauty: { productType: "Centro estetico", productName: "Studio Aura", targetAudience: "donne tra i 30 e i 50 anni", mainProblem: "non hanno tempo per prendersi cura di sé", audienceDesire: "un momento di relax", mainBenefit: "trattamenti su appuntamento con consulenza iniziale" },
  formazione: { productType: "Corso online di fotografia", productName: "Fotografia da zero", targetAudience: "appassionati alle prime armi", mainProblem: "scattano foto che non rendono come speravano", audienceDesire: "controllare luce e composizione", mainBenefit: "lezioni pratiche con esercizi guidati" },
  digitale: { productType: "Template digitale per Notion", productName: "Planner Creator", targetAudience: "freelance e creator", mainProblem: "perdono ore a organizzare i contenuti", audienceDesire: "pianificare un mese di contenuti", mainBenefit: "base già pronta da adattare" },
  immobiliare: { productType: "Agenzia immobiliare", productName: "Casa Nova", targetAudience: "proprietari che vogliono vendere", mainProblem: "non sanno quanto vale il proprio immobile", audienceDesire: "vendere al giusto prezzo", mainBenefit: "valutazione con analisi della zona" }
};

for (const [sector, brief] of Object.entries(briefs)) {
  test(`sector playbook: ${sector} is detected and grounded in the brief`, () => {
    const out = generateAds({ ...createEmptyInput(), ...brief, campaignGoal: "Lead", offer: "" });
    assert.equal(out.strategy.sectorId, sector);
    assert.equal(out.strategy.sectorDetected, true);
    assert.ok(out.strategy.objections.length >= 2, "needs sector objections with answers");
    assert.ok(out.strategy.proofToShow.length >= 3, "needs concrete proof to shoot");
    assert.ok(out.strategy.policyNotes.length >= 1);
    assert.equal(out.strategy.abTests.length, 3);
    assert.ok(out.salesAngles.length >= 6, "sector angles plus brief angles");
    const text = JSON.stringify([out.salesAngles, out.videoHooks, out.primaryTexts, out.creativeIdeas, out.strategy]);
    assert.ok(text.includes(brief.productName), "product name must appear");
    assert.doesNotMatch(text, /\{\w+\}|undefined|\bnull\b/, "no unresolved template tokens");
    // Nessun numero inventato (percentuali, prezzi, sconti, risultati) oltre a quelli del brief.
    const briefDigits = new Set(JSON.stringify(brief).match(/\d+/g) || []);
    const visible = JSON.stringify([out.primaryTexts, out.headlines, out.descriptions, out.salesAngles, out.videoHooks, out.readyCampaign.primaryText]);
    for (const n of visible.match(/\d+/g) || []) assert.ok(briefDigits.has(n), `invented number ${n} in ${sector}`);
    assert.doesNotMatch(visible, /garantit|100%|il migliore|numero uno|gratis|sconto/i);
  });
}

test("sectors produce clearly different strategies for the same goal", () => {
  const sets = Object.values(briefs).map((b) => generateAds({ ...createEmptyInput(), ...b }).strategy.proofToShow.join("|"));
  assert.equal(new Set(sets).size, sets.length);
});

test("unclassified briefs fall back honestly and ask for more detail", () => {
  const out = generateAds({ ...createEmptyInput(), productType: "", productName: "Xyz", targetAudience: "gente", mainProblem: "", mainBenefit: "" });
  assert.equal(out.strategy.sectorDetected, false);
  assert.ok(out.strategy.briefGaps.length >= 3);
  assert.match(out.strategy.buyerInsight, /tipo di attività/);
});

test("platform notes follow the selected platform", () => {
  const tiktok = generateAds({ ...createEmptyInput(), platform: "TikTok Ads", ...briefs.digitale }).strategy.platformNotes.join(" ");
  const meta = generateAds({ ...createEmptyInput(), platform: "Meta Ads", ...briefs.digitale }).strategy.platformNotes.join(" ");
  assert.match(tiktok, /2 secondi/);
  assert.match(meta, /feed/);
});

test("il settore si sceglie per punteggio, non per primo match", () => {
  const { detectPlaybook } = require(path.join(root, "lib", "sectorPlaybooks.ts"));
  const viaggi = detectPlaybook({ productType: "Agenzia viaggi", productName: "Viaggi su misura Puglia", targetAudience: "coppie", mainProblem: "non sanno organizzare la vacanza", audienceDesire: "una vacanza senza pensieri", mainBenefit: "itinerario pronto" });
  assert.equal(viaggi.id, "turismo");
  const consulenza = detectPlaybook({ productType: "Consulente fiscale", productName: "Studio Rossi", targetAudience: "freelance", mainProblem: "tasse", audienceDesire: "ordine", mainBenefit: "consulenza chiara" });
  assert.equal(consulenza.id, "consulenza");
});
