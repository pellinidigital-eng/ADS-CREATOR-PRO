// Regression tests for campaign goal relevance. Run with: npm test
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const Module = require("node:module");
const ts = require("typescript");

const filename = path.join(__dirname, "..", "lib", "adGenerator.ts");
const source = fs.readFileSync(filename, "utf8");
const compiled = ts.transpileModule(source, {
  compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 }
}).outputText;
const generatedModule = new Module(filename, module);
generatedModule.filename = filename;
generatedModule.paths = module.paths;
generatedModule._compile(compiled, filename);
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
