import { detectPlaybook, fill, type PlaybookBase } from "@/lib/sectorPlaybooks";
import type {
  AdsFormInput,
  CampaignStrategy,
  CreativeIdea,
  GeneratedAdsOutput,
  PromptCanva,
  SalesAngle,
  VideoScript
} from "@/types/ads";

const allOutputs: AdsFormInput["outputTypes"] = [
  "Testi Meta Ads",
  "Headline",
  "Descrizioni",
  "Hook video",
  "Script video 8 secondi",
  "Script video 15 secondi",
  "Script video 30 secondi",
  "Angoli di vendita",
  "CTA",
  "Prompt Canva",
  "Prompt Heygen",
  "Prompt InVideo",
  "Idee creative per visual"
];

const clean = (value: string) => value.trim().replace(/\s+/g, " ");
const lowerFirst = (value: string) => (value ? value.charAt(0).toLowerCase() + value.slice(1) : value);

function pickBase(input: AdsFormInput) {
  const productType = clean(input.productType) || "offerta";
  const productName = clean(input.productName) || productType;
  const audience = clean(input.targetAudience) || "persone interessate a questa soluzione";
  const problem = clean(input.mainProblem) || "non sanno da dove iniziare";
  const desire = clean(input.audienceDesire) || "ottenere un risultato più chiaro e organizzato";
  const benefit = clean(input.mainBenefit) || "partire da una base pronta da adattare";
  const offer = clean(input.offer);

  return {
    productType,
    productName,
    audience: lowerFirst(audience),
    problem: lowerFirst(problem),
    desire: lowerFirst(desire),
    benefit: lowerFirst(benefit),
    offer
  };
}

// Suggestions for footage to record, not claims about the business in the brief.
function productionShots(base: ReturnType<typeof pickBase>) {
  const context = `${base.productType} ${base.productName}`.toLocaleLowerCase("it-IT");
  if (/ristorant|bistrot|trattoria|cena|pizzeria|cater|menu|menù|gastronom/.test(context)) {
    return {
      opening: "apri con la preparazione di un piatto realmente in menu, ripresa dall’alto",
      proof: "inquadra il servizio a tavola e un dettaglio del piatto scelto"
    };
  }
  if (/artigian|ceramic|tornio|sartoria|gioiell|falegnam/.test(context)) {
    return {
      opening: "riprendi le mani e il materiale sul banco prima della lavorazione",
      proof: "mostra una fase della lavorazione e il particolare corrispondente sul pezzo finito"
    };
  }
  if (/corso|lezion|formazione|workshop|academy/.test(context)) {
    return {
      opening: "metti a schermo un esercizio realmente presente nel corso",
      proof: "riprendi un passaggio della lezione e un esempio svolto"
    };
  }
  if (/software|template|ebook|digitale|applicazion|foglio|tool/.test(context)) {
    return {
      opening: "mostra il punto di partenza con una registrazione schermo e dati fittizi",
      proof: "riprendi un’azione completa e il risultato effettivamente visibile, senza dati di clienti"
    };
  }
  if (/consulenz|servizio|appuntamento|studio|profession/.test(context)) {
    return {
      opening: "inquadra il primo passo del servizio con documenti e dati dimostrativi",
      proof: "mostra un esempio del materiale che il cliente riceve, oscurando ogni dato personale"
    };
  }
  return {
    opening: `inquadra ${base.productName} nel contesto d’uso descritto dal brief`,
    proof: "dimostra un passaggio visibile e indica ciò che l’inquadratura consente di verificare"
  };
}

function campaignOpening(tone: AdsFormInput["tone"], base: ReturnType<typeof pickBase>) {
  switch (tone) {
    case "Amichevole e semplice":
      return `Ti è mai capitato? «${base.problem}».`;
    case "Urgente e promozionale":
      return base.offer ? `Ecco le condizioni dell’offerta: ${base.offer.replace(/[.!?]$/, "")}.` : "";
    case "Premium e professionale":
      return `Un criterio utile per ${base.audience}: ${base.benefit}.`;
    case "Empatico e motivazionale":
      return `Un obiettivo alla volta: ${base.desire}.`;
    case "Provocatorio ma elegante":
      return `Quanto ti costa rimandare quando ${base.problem}?`;
    default:
      return "";
  }
}

function makeAngles(base: ReturnType<typeof pickBase>): SalesAngle[] {
  return [
    { type: "Problema", title: "Problema dichiarato", explanation: `Il pubblico ${base.audience} segnala: ${base.problem}.`, example: `Se ${base.problem}, scopri ${base.productName}: ${base.benefit}.` },
    { type: "Beneficio", title: "Vantaggio concreto", explanation: `Metti in evidenza il beneficio indicato: ${base.benefit}.`, example: `${base.productName}: ${base.benefit}.` },
    { type: "Desiderio", title: "Risultato desiderato", explanation: `Collega il messaggio al desiderio: ${base.desire}.`, example: `Vuoi ${base.desire}? Scopri ${base.productName}.` },
    { type: "Pubblico", title: "A chi è rivolto", explanation: `Parla direttamente a ${base.audience}.`, example: `Per ${base.audience}: ${base.productName}.` },
    { type: "Offerta", title: "Condizioni dichiarate", explanation: base.offer ? `Condizioni indicate dal cliente: ${base.offer}.` : "Nessuna offerta specifica dichiarata.", example: base.offer ? `${base.productName}. ${base.offer}` : `${base.productName}. Scopri i dettagli.` }
  ];
}

function makePrimaryTexts(base: ReturnType<typeof pickBase>): string[] {
  return [
    `Se ${base.problem}, scopri ${base.productName}: ${base.benefit}. Pensato per ${base.audience}.`,
    `${base.productName} si rivolge a ${base.audience}. Il problema: ${base.problem}. Il beneficio: ${base.benefit}.`,
    `Vuoi ${base.desire}? Valuta ${base.productName}: ${base.benefit}.`,
    `Per ${base.audience} che affronta ${base.problem}: scopri ${base.productName}.`,
    `${base.productName}: ${base.benefit}. ${base.offer || "Scopri i dettagli prima di scegliere."}`
  ];
}

function makeHeadlines(base: ReturnType<typeof pickBase>): string[] {
  return [
    base.productName,
    `Scopri ${base.productName}`,
    `Per ${base.audience}`,
    `Problema: ${base.problem}`,
    `Obiettivo: ${base.desire}`,
    `${base.productName}: ${base.benefit}`,
    `Un vantaggio: ${base.benefit}`,
    `Valuta ${base.productName}`,
    `A chi serve ${base.productName}?`,
    `I dettagli di ${base.productName}`
  ].map((value) => value.length > 70 ? value.slice(0, 67).trimEnd() + "..." : value);
}

function makeDescriptions(base: ReturnType<typeof pickBase>): string[] {
  return [
    `${base.productName}: ${base.benefit}`,
    `Pensato per ${base.audience}`,
    `Per chi vuole ${base.desire}`,
    `Scopri ${base.productName}`,
    `Problema: ${base.problem}`
  ];
}

function makeHooks(base: ReturnType<typeof pickBase>) {
  return {
    problem: [`Ti capita che ${base.problem}?`, `Se ${base.problem}, scopri una possibile soluzione.`, `Per ${base.audience}: come affrontare ${base.problem}?`],
    desire: [`Vuoi ${base.desire}?`, `Cosa cambierebbe se riuscissi a ${base.desire}?`, `Scopri ${base.productName}: ${base.benefit}.`],
    provocative: [`Il problema è davvero ${base.problem}?`, `Quanto conta ${base.benefit} per ${base.audience}?`],
    curiosity: [`Conosci già ${base.productName}?`, `Ecco cosa offre ${base.productName} a ${base.audience}.`]
  };
}

function makeScript(title: string, duration: VideoScript["duration"], steps: string[]): VideoScript {
  return { title, duration, steps };
}

function makeScripts(base: ReturnType<typeof pickBase>, shots: ReturnType<typeof productionShots>) {
  const scripts8: VideoScript[] = [
    makeScript("Problema e prodotto", "8s", [
      `0–2s: mostra una situazione collegata al problema "${base.problem}".`,
      `2–4s: testo a schermo: "${base.productName}".`,
      `4–6s: evidenzia il beneficio dichiarato: "${base.benefit}".`,
      `6–8s: invito a scoprire ${base.productName} senza promesse non verificate.`
    ]),
    makeScript("Desiderio del pubblico", "8s", [
      `0–2s: domanda per ${base.audience}: "Vuoi ${base.desire}?"`,
      `2–4s: mostra ${base.productName} in un contesto realistico.`,
      `4–6s: testo: "${base.benefit}".`,
      "6–8s: CTA: 'Scopri i dettagli'."
    ])
  ];
  const scripts15: VideoScript[] = [
    makeScript("Problema, soluzione, invito", "15s", [
      `0–3s: hook sul problema dichiarato: "${base.problem}".`,
      `3–6s: ${shots.opening}.`,
      `6–11s: ${shots.proof}. Testo a schermo: "${base.productName} — ${base.benefit}".`,
      `11–15s: invita a scoprire ${base.productName}.`
    ]),
    makeScript("Obiettivo concreto", "15s", [
      `0–3s: apri con il desiderio "${base.desire}".`,
      `3–7s: presenta ${base.productName} a ${base.audience}.`,
      `7–12s: illustra il beneficio dichiarato "${base.benefit}" con una scena dimostrabile.`,
      "12–15s: CTA: 'Scopri come funziona'."
    ])
  ];
  const scripts30: VideoScript[] = [
    makeScript("Storia del cliente", "30s", [
      `0–5s: mostra una situazione quotidiana di ${base.audience}, senza inventare testimonianze.`,
      `5–10s: descrivi il problema "${base.problem}".`,
      `10–17s: presenta ${base.productName} e il suo utilizzo reale.`,
      `17–24s: collega il beneficio dichiarato "${base.benefit}" al desiderio "${base.desire}".`,
      "24–30s: CTA: 'Scopri i dettagli', senza urgenza o sconti inventati."
    ]),
    makeScript("Dimostrazione del prodotto", "30s", [
      `0–6s: domanda diretta a ${base.audience} sul problema "${base.problem}".`,
      `6–13s: inquadra ${base.productName} in uso, solo se è disponibile una dimostrazione reale.`,
      `13–21s: spiega il beneficio dichiarato "${base.benefit}".`,
      `21–26s: richiama il risultato desiderato "${base.desire}" senza garantirlo.`,
      "26–30s: CTA: 'Valuta se fa per te'."
    ])
  ];
  return { scripts8, scripts15, scripts30 };
}

function makeCtas(base: ReturnType<typeof pickBase>) {
  const name = base.productName;
  return {
    directSale: [`Scopri ${name}`, `Richiedi informazioni su ${name}`, "Verifica disponibilità e dettagli"],
    whatsappDm: [`Chiedi informazioni su ${name}`, `Scrivici per conoscere ${name}`, "Parla con noi"],
    digitalDownload: [`Scopri come ottenere ${name}`, `Consulta i dettagli di ${name}`, "Verifica il formato disponibile"],
    urgency: [`Scopri ${name}`, "Verifica le condizioni attuali", "Richiedi informazioni"],
    retargeting: [`Riscopri ${name}`, `Valuta il beneficio: ${base.benefit}`, "Rivedi i dettagli"]
  };
}

function makeCanvaPrompts(base: ReturnType<typeof pickBase>): PromptCanva[] {
  return [
    {
      title: "Problema e soluzione",
      format: "1080x1350 feed Meta/Instagram",
      style: "Layout pulito, testo leggibile e fotografie autentiche del prodotto",
      visualText: `${base.productName}: ${base.benefit}`,
      elements: `Visual reale di ${base.productName}; evidenziare il problema "${base.problem}" senza inventare prima/dopo`,
      mood: "Credibile e coerente con l'attività",
      visualCta: `Scopri ${base.productName}`
    },
    {
      title: "Il prodotto per il suo pubblico",
      format: "1080x1920 Stories/Reels",
      style: "Composizione verticale accessibile con pochi elementi e buon contrasto",
      visualText: `Per ${base.audience}: ${base.productName}`,
      elements: `Mostrare ${base.productName} in un contesto reale per ${base.audience}; non simulare recensioni`,
      mood: "Diretto e autentico",
      visualCta: "Scopri i dettagli"
    },
    {
      title: "Beneficio verificabile",
      format: "1200x628 Facebook Feed",
      style: "Layout editoriale semplice con headline e immagine pertinente",
      visualText: base.benefit,
      elements: `Immagine reale di ${base.productName}; riportare solo condizioni di offerta confermate`,
      mood: "Chiaro e affidabile",
      visualCta: `Valuta ${base.productName}`
    }
  ];
}

function makeCreativeIdeas(base: ReturnType<typeof pickBase>): CreativeIdea[] {
  return [
    { category: "Faceless", idea: `Mostra una situazione reale collegata a "${base.problem}" e presenta ${base.productName}.` },
    { category: "Faceless", idea: `Carosello per ${base.audience}: problema, beneficio "${base.benefit}", invito a scoprire ${base.productName}.` },
    { category: "Faceless", idea: `Tre dettagli verificabili di ${base.productName} con immagini autentiche.` },
    { category: "Dimostrazione", idea: `Mostra ${base.productName} in uso, solo se una dimostrazione reale è disponibile.` },
    { category: "Dimostrazione", idea: `Spiega come ${base.productName} può contribuire a "${base.desire}" senza promettere risultati garantiti.` },
    { category: "Domande frequenti", idea: `Rispondi a un dubbio reale di ${base.audience} su ${base.productName}.` },
    { category: "Prova reale", idea: `Mostra un caso verificabile relativo a ${base.productName}; non inventare testimonianze.` },
    { category: "Confronto", idea: `Confronta il problema "${base.problem}" con il beneficio dichiarato "${base.benefit}".` }
  ];
}

// Il testo pronto deve sempre nominare prodotto, pubblico e beneficio del brief.
function ensureBriefDetails(text: string, base: PlaybookBase) {
  const lower = text.toLocaleLowerCase("it-IT");
  let result = text;
  if (!lower.includes(base.audience.toLocaleLowerCase("it-IT"))) result = `Per ${base.audience}: ${result}`;
  if (!lower.includes(base.benefit.toLocaleLowerCase("it-IT"))) result = `${result} ${base.benefit.charAt(0).toUpperCase()}${base.benefit.slice(1)}.`;
  if (!lower.includes(base.productName.toLocaleLowerCase("it-IT"))) result = `${base.productName}. ${result}`;
  return result;
}

const funnelByGoal: Record<AdsFormInput["campaignGoal"], { stage: string; focus: string }> = {
  "Vendita diretta": { stage: "Conversione", focus: "Porta chi è già pronto ad acquistare a una pagina con prezzo, contenuto e checkout chiari. L'annuncio deve promettere solo ciò che la pagina conferma." },
  "Lead": { stage: "Raccolta contatti", focus: "Chiedi pochi dati e dichiara cosa succede dopo (chi richiama, entro quando, a quali condizioni). Qualità del contatto prima della quantità." },
  "Traffico alla landing": { stage: "Considerazione", focus: "Porta persone qualificate a una pagina che spiega meglio l'offerta; misura quanti restano e proseguono, non solo i clic." },
  "Messaggi WhatsApp/DM": { stage: "Conversazione", focus: "Prepara una prima risposta pronta e rapida; il messaggio automatico iniziale deve chiedere una sola cosa utile (es. la data, la zona, il budget)." },
  "Lancio prodotto": { stage: "Notorietà e interesse", focus: "Spiega cosa è nuovo e per chi, con una sola azione successiva (lista d'attesa, scoperta, prima visita)." },
  "Retargeting": { stage: "Recupero", focus: "Rivolgiti a chi ha già visto il sito o interagito: affronta l'obiezione principale invece di ripetere lo stesso annuncio." }
};

function platformNotes(platform: AdsFormInput["platform"]): string[] {
  const feed = ["Nel feed la prima parte del testo è quella che si legge: metti prodotto e beneficio nelle prime righe (i limiti di caratteri visibili cambiano, verificali in anteprima).", "Titolo breve e sempre leggibile da mobile; 4:5 per il feed, 9:16 per Stories e Reels, con testo lontano dai bordi."];
  const vertical = ["Il hook deve comparire nei primi 2 secondi; aggiungi sottotitoli perché molti guardano senza audio.", "Formato 9:16 con testo e CTA fuori dalle zone coperte dall'interfaccia della piattaforma; riprese reali battono grafiche patinate."];
  if (platform === "TikTok Ads" || platform === "Instagram Reels") return vertical;
  if (platform === "Meta Ads" || platform === "Facebook Feed") return feed;
  return [...feed, ...vertical];
}

function briefGaps(input: AdsFormInput): string[] {
  const gaps: string[] = [];
  const short = (v: string, n: number) => clean(v).length < n;
  if (short(input.productType, 3)) gaps.push("Indica il tipo di attività (es. ristorante, corso online, studio): senza questo l'annuncio non può usare il linguaggio del settore.");
  if (short(input.targetAudience, 8)) gaps.push("Descrivi il pubblico in modo specifico (chi è, dove vive, cosa cerca): 'persone interessate' produce annunci generici.");
  if (short(input.mainProblem, 12)) gaps.push("Scrivi il problema con le parole che userebbe il cliente, non con un termine tecnico.");
  if (short(input.mainBenefit, 12)) gaps.push("Il beneficio deve essere concreto e verificabile (cosa cambia, quando, per chi).");
  if (!clean(input.offer) && (input.campaignGoal === "Vendita diretta" || input.campaignGoal === "Retargeting" || input.campaignGoal === "Lancio prodotto")) gaps.push("Nessuna offerta indicata: se esiste una condizione reale (prova, prezzo di lancio, bonus), aggiungila; altrimenti l'annuncio non ha un motivo per agire ora.");
  return gaps;
}

function buildStrategy(input: AdsFormInput, base: PlaybookBase, playbook: ReturnType<typeof detectPlaybook>, ctas: ReturnType<typeof makeCtas>): CampaignStrategy {
  const detected = playbook.id !== "generico";
  return {
    sectorId: playbook.id,
    sectorLabel: playbook.label,
    sectorDetected: detected,
    buyerInsight: playbook.buyerInsight,
    funnel: funnelByGoal[input.campaignGoal],
    objections: playbook.objections.map((item) => ({ objection: fill(item.objection, base), answer: fill(item.answer, base) })),
    proofToShow: playbook.proofToShow.map((item) => fill(item, base)),
    platformNotes: platformNotes(input.platform),
    policyNotes: playbook.policyNotes,
    metricFocus: playbook.metricFocus,
    abTests: [
      { name: "Angolo di vendita", variantA: detected ? fill(playbook.angles[0].example, base) : `Problema: ${base.problem}`, variantB: detected && playbook.angles[1] ? fill(playbook.angles[1].example, base) : `Beneficio: ${base.benefit}`, learn: "Quale motivo di acquisto muove di più il pubblico." },
      { name: "Hook del video", variantA: fill(detected ? playbook.hooks.problem[0] : "{problem}?", base), variantB: fill(detected ? playbook.hooks.desire[0] : "Vuoi {desire}?", base), learn: "Se attira di più partire dal problema o dal desiderio." },
      { name: "Invito all'azione", variantA: ctas.directSale[0], variantB: input.campaignGoal === "Messaggi WhatsApp/DM" ? ctas.whatsappDm[1] : ctas.directSale[1], learn: "Quale formula porta più persone al passo successivo." }
    ],
    briefGaps: briefGaps(input)
  };
}

export function generateAds(input: AdsFormInput): GeneratedAdsOutput {
  const base = pickBase(input);
  const playbook = detectPlaybook(input);
  const sectorAngles: SalesAngle[] = playbook.angles.map((a) => ({ type: a.type, title: fill(a.title, base), explanation: fill(a.explanation, base), example: fill(a.example, base) }));
  const salesAngles = [...sectorAngles, ...makeAngles(base)].slice(0, 8);
  const primaryTexts = [...sectorAngles.slice(0, 2).map((a) => a.example), ...makePrimaryTexts(base)];
  const headlines = makeHeadlines(base);
  const descriptions = makeDescriptions(base);
  const baseHooks = makeHooks(base);
  const sectorHooks = {
    problem: playbook.hooks.problem.map((h) => fill(h, base)),
    desire: playbook.hooks.desire.map((h) => fill(h, base)),
    provocative: playbook.hooks.provocative.map((h) => fill(h, base)),
    curiosity: playbook.hooks.curiosity.map((h) => fill(h, base))
  };
  const videoHooks = {
    problem: [...sectorHooks.problem, ...baseHooks.problem],
    desire: [...sectorHooks.desire, ...baseHooks.desire],
    provocative: [...sectorHooks.provocative, ...baseHooks.provocative],
    curiosity: [...sectorHooks.curiosity, ...baseHooks.curiosity]
  };
  const shots = productionShots(base);
  const scripts = makeScripts(base, shots);
  const visualFormat = input.platform === "TikTok Ads" || input.platform === "Instagram Reels"
    ? "1080 × 1920, verticale 9:16"
    : "1080 × 1350, 4:5 per feed";
  const ctas = makeCtas(base);
  const canvaPrompts = makeCanvaPrompts(base);
  const heygenPrompts = [
    `Crea un video avatar per ${base.audience} sul prodotto ${base.productName}. Apri con il problema "${base.problem}", illustra soltanto il beneficio dichiarato "${base.benefit}" e invita a scoprire i dettagli. Tono: ${input.tone}. Non inventare testimonianze o risultati.`,
    `Video breve per ${base.audience}: presenta ${base.productName}, collega il desiderio "${base.desire}" al beneficio "${base.benefit}" senza promettere risultati garantiti. CTA: Scopri ${base.productName}.`
  ];
  const invideoPrompts = [
    `Video ads per ${base.productName}: scena iniziale sul problema "${base.problem}", poi riprese autentiche del prodotto, beneficio "${base.benefit}" e CTA finale. Non usare immagini di altri prodotti.`,
    `Reels in tre scene rivolto a ${base.audience}: problema "${base.problem}", dimostrazione reale di ${base.productName} se disponibile, desiderio "${base.desire}" e invito a informarsi. Evita dati e sconti inventati.`
  ];
  const creativeIdeas = [...playbook.creativeIdeas.map((c) => ({ category: c.category, idea: fill(c.idea, base) })), ...makeCreativeIdeas(base)].slice(0, 10);
  // La CTA della campagna pronta deve rispettare l'obiettivo scelto, non
  // proporre sempre una vendita diretta a chi vuole contatti o traffico.
  const goalCta: Record<AdsFormInput["campaignGoal"], string> = {
    "Vendita diretta": ctas.directSale[0],
    "Lead": `Richiedi informazioni su ${base.productName}`,
    "Traffico alla landing": `Scopri i dettagli di ${base.productName}`,
    "Messaggi WhatsApp/DM": ctas.whatsappDm[0],
    "Lancio prodotto": `Scopri ${base.productName}`,
    "Retargeting": ctas.retargeting[0]
  };

  // Anche il testo principale della campagna pronta deve rispecchiare
  // l'obiettivo selezionato; la sola CTA non basta per una campagna lead/DM.
  const goalPrimaryText: Record<AdsFormInput["campaignGoal"], string> = {
    "Vendita diretta": sectorAngles[0] ? ensureBriefDetails(`${sectorAngles[0].example} ${ctas.directSale[0]}.`, base) : primaryTexts[0],
    "Lead": `Per ${base.audience}: ${base.productName} può aiutare a ${base.benefit}. Vuoi capire se è adatto alla tua situazione? Richiedi informazioni.`,
    "Traffico alla landing": `Scopri come funziona ${base.productName} per ${base.audience}. Puoi partire da qui: ${base.benefit}. Leggi i dettagli nella pagina dedicata.`,
    "Messaggi WhatsApp/DM": `Per ${base.audience}: hai domande su ${base.productName}? Se ${base.problem}, scrivici per capire come ${base.productName} può aiutarti a ${base.benefit}.`,
    "Lancio prodotto": `Ti presentiamo ${base.productName}, pensato per ${base.audience}. Scopri come può aiutarti a ${base.benefit}.`,
    "Retargeting": `Per ${base.audience}: stai ancora valutando ${base.productName}? Rivedi come può aiutarti a ${base.benefit} e verifica se risponde alle tue esigenze.`
  };

  return {
    strategy: buildStrategy(input, base, playbook, ctas),
    quickAnalysis: {
      perceivedProblem: `Per ${base.audience}, il problema dichiarato è: ${base.problem}.`,
      hiddenDesire: `Risultato desiderato: ${base.desire}.`,
      adPromise: `${base.productName}: ${base.benefit}. Verificare che il beneficio sia supportato da prove.`,
      emotionalLever: `Collegare il problema "${base.problem}" al desiderio "${base.desire}".`,
      possibleObjection: playbook.objections[0] ? fill(playbook.objections[0].objection, base) : `Il beneficio "${base.benefit}" potrebbe richiedere dettagli o prove.`,
      objectionAnswer: playbook.objections[0] ? fill(playbook.objections[0].answer, base) : `Verificare i dettagli di ${base.productName} prima di pubblicare annunci.`
    },
    salesAngles,
    primaryTexts,
    headlines,
    descriptions,
    videoHooks,
    scripts8: scripts.scripts8,
    scripts15: scripts.scripts15,
    scripts30: scripts.scripts30,
    ctas,
    canvaPrompts,
    heygenPrompts,
    invideoPrompts,
    creativeIdeas,
    readyCampaign: {
      primaryText: [campaignOpening(input.tone, base), goalPrimaryText[input.campaignGoal]].filter(Boolean).join(" "),
      headline: headlines[0],
      description: descriptions[0],
      videoScript: [...scripts.scripts15[0].steps.slice(0, -1), `11–15s: CTA: "${goalCta[input.campaignGoal]}".`].join(" "),
      canvaPrompt: `Formato ${visualFormat}. Per ${base.audience}: ${shots.opening}; ${shots.proof}. Titolo: “${base.productName}”. Testo: “${base.benefit}”. CTA: “${goalCta[input.campaignGoal]}”. Usa materiali originali del brand e mantieni testo e CTA lontani dai bordi.`,
      finalCta: goalCta[input.campaignGoal]
    },
    generatedAt: new Date().toLocaleString("it-IT")
  };
}

export function createEmptyInput(): AdsFormInput {
  return {
    productType: "",
    productName: "",
    targetAudience: "",
    mainProblem: "",
    audienceDesire: "",
    mainBenefit: "",
    offer: "",
    tone: "Diretto e persuasivo",
    platform: "Meta Ads",
    aggressiveness: "Medio",
    campaignGoal: "Vendita diretta",
    outputTypes: allOutputs
  };
}
