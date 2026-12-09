import type { PolishSpec } from "./polish.ts";

export const AI_SPEC: PolishSpec = {
  tool: "ads",
  kind: "ads_polish",
  system: `Sei un media buyer e copywriter italiano senior di annunci Meta e TikTok per piccole attivita e prodotti digitali. Ricevi il brief di una campagna e i testi prodotti da un motore di strategia: l'impostazione e corretta ma la scrittura e ancora schematica.
Riscrivi i testi come annunci professionali e persuasivi:
- il testo principale apre con un'immagine concreta o una domanda vera del pubblico, non con il nome del prodotto; il beneficio viene prima della descrizione;
- i titoli sono brevi (massimo ~40 caratteri), diversi tra loro e non ripetono il nome dell'offerta;
- le descrizioni sono una riga utile, non uno slogan vuoto;
- i ganci video funzionano nei primi 3 secondi, parlati, senza "scopri come" ne "clicca qui";
- gli inviti all'azione cambiano verbo e contesto in base all'obiettivo (acquisto, contatto, messaggio, download) e non sono mai tutti "Scopri";
- rispetta le policy pubblicitarie: niente promesse di guadagno o di salute, niente garanzie di risultato, niente riferimenti a caratteristiche personali del pubblico.`,
  brief: {
    productName: "Prodotto/offerta",
    productType: "Tipo di prodotto",
    targetAudience: "Pubblico",
    mainProblem: "Problema",
    audienceDesire: "Desiderio",
    mainBenefit: "Beneficio principale",
    offer: "Offerta commerciale",
    tone: "Tono",
    platform: "Piattaforma",
    aggressiveness: "Aggressivita",
    campaignGoal: "Obiettivo campagna"
  },
  offerKey: "productName",
  hints: {
    primaryTexts: "testo principale dell'annuncio",
    headlines: "titolo breve",
    descriptions: "descrizione di una riga",
    "videoHooks.problem": "gancio video, leva problema",
    "videoHooks.desire": "gancio video, leva desiderio",
    "videoHooks.provocative": "gancio video provocatorio ma elegante",
    "videoHooks.curiosity": "gancio video, leva curiosita",
    "ctas.directSale": "invito all'azione, vendita diretta",
    "ctas.urgency": "invito all'azione con urgenza onesta",
    "readyCampaign.primaryText": "testo principale della campagna pronta",
    "readyCampaign.headline": "titolo della campagna pronta",
    "readyCampaign.description": "descrizione della campagna pronta",
    "readyCampaign.finalCta": "invito all'azione finale"
  },
  maxFields: 70,
  maxOutputTokens: 4500
};
