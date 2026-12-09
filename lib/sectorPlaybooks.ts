import type { AdsFormInput } from "@/types/ads";

// Playbook per settore: conoscenza di marketing strutturata, non testo generico.
// Ogni modello usa solo i dati del brief del cliente (token tra graffe) e non
// introduce numeri, sconti, recensioni o risultati che il cliente non ha dichiarato.

export type PlaybookBase = {
  productName: string;
  productType: string;
  audience: string;
  problem: string;
  desire: string;
  benefit: string;
  offer: string;
};

type Template = string;

export type SectorPlaybook = {
  id: string;
  label: string;
  match: RegExp;
  buyerInsight: Template;
  angles: { type: string; title: string; explanation: Template; example: Template }[];
  hooks: { problem: Template[]; desire: Template[]; provocative: Template[]; curiosity: Template[] };
  objections: { objection: Template; answer: Template }[];
  proofToShow: Template[];
  creativeIdeas: { category: string; idea: Template }[];
  policyNotes: string[];
  metricFocus: string;
};

export const sectorPlaybooks: SectorPlaybook[] = [
  {
    id: "ristorazione",
    label: "Ristorazione e food",
    match: /ristorant|bistrot|trattoria|pizzeria|osteria|bar\b|pasticcer|gastronom|catering|cena|aperitiv|menu|menù|food|panific|gelater/i,
    buyerInsight: "Chi sceglie dove mangiare decide in pochi secondi guardando piatti, locale e distanza: la fiducia nasce da foto vere e da cosa si ordina davvero.",
    angles: [
      { type: "Piatto simbolo", title: "Un piatto che racconta {product}", explanation: "Scegli un piatto realmente in menu e fallo diventare il volto dell'annuncio.", example: "{product}: {benefit}. Vieni a provarlo." },
      { type: "Occasione", title: "Per l'occasione di {audience}", explanation: "Collega il locale a un momento preciso (cena tra amici, pranzo di lavoro, festa) e non al generico 'mangiare bene'.", example: "{audience}: stai cercando dove ritrovarvi? {benefit}." },
      { type: "Prenotazione facile", title: "Ridurre l'attrito", explanation: "Il dubbio tipico è 'troverò posto?': rendi evidente come prenotare.", example: "Prenota {product}: {benefit}." },
      { type: "Origine e metodo", title: "Come lavoriamo", explanation: "Racconta ingredienti e metodo solo se verificabili (fornitori, lavorazione propria).", example: "{product}: {benefit}. Vieni a vedere come lavoriamo." },
      { type: "Problema", title: "Il problema di chi cerca", explanation: "Parti da ciò che frustra davvero: {problem}.", example: "Se il problema è «{problem}», {product} è pensato per {audience}." }
    ],
    hooks: {
      problem: ["Il problema di {audience}: {problem}. Succede a tanti di {audience}.", "Cerchi un posto dove {desire}?"],
      desire: ["{audience}: il posto dove {desire}.", "Immagina di {desire} senza pensieri."],
      provocative: ["Il solito posto non ti basta più?", "Quando è stata l'ultima volta che hai {desire}?"],
      curiosity: ["Il piatto che non ti aspetti da {product}.", "Cosa si prepara oggi da {product}?"]
    },
    objections: [
      { objection: "Troverò posto o dovrò aspettare?", answer: "Indica come prenotare e, se è vero, gli orari più tranquilli. Non scrivere 'sempre disponibile' se non lo è." },
      { objection: "Vale il prezzo?", answer: "Mostra porzioni, ingredienti e un piatto con il suo prezzo reale in menu; evita confronti con concorrenti." },
      { objection: "Come sarà l'ambiente?", answer: "Inserisci foto del locale scattate di recente, con luce naturale e senza filtri che alterano l'aspetto." }
    ],
    proofToShow: ["Un piatto in preparazione ripreso dall'alto", "Il locale all'ora per cui fai l'annuncio (pranzo o sera)", "Il menu aggiornato con i prezzi reali", "Il percorso di prenotazione (telefono, WhatsApp o modulo) mostrato a schermo"],
    creativeIdeas: [
      { category: "Prova reale", idea: "Time-lapse della preparazione di un piatto del menu, dalla materia prima al servizio a tavola." },
      { category: "Dimostrazione", idea: "Mani dello chef che finiscono il piatto in primo piano, audio ambientale della cucina." },
      { category: "Domande frequenti", idea: "Video 'Come prenotare da {product}' con la schermata reale di prenotazione." },
      { category: "Faceless", idea: "Carosello 4:5: 1) piatto, 2) ingrediente chiave, 3) locale, 4) come prenotare." }
    ],
    policyNotes: ["Se citi alcol, rispetta le regole di Meta/TikTok sul targeting per età: escludi i minori.", "Non promettere 'il migliore della città' senza una fonte pubblica citabile (premio, guida)."],
    metricFocus: "Prenotazioni o chiamate generate, non solo clic. Misura il costo per prenotazione."
  },
  {
    id: "beauty",
    label: "Beauty, estetica e benessere",
    match: /estetic|parrucch|hair|salone|barber|nail|unghie|massagg|spa\b|beauty|trucco|makeup|tatuagg|centro benessere/i,
    buyerInsight: "La scelta dipende da fiducia e risultati visibili del professionista: pesano le foto reali del lavoro e la facilità di prenotare.",
    angles: [
      { type: "Lavoro reale", title: "Il lavoro di {product}", explanation: "Mostra trattamenti eseguiti da voi, con il consenso delle persone fotografate.", example: "Guarda come funziona {product}. {benefit}." },
      { type: "Problema", title: "Il fastidio quotidiano", explanation: "Parti dal disagio concreto: {problem}.", example: "Il problema di {audience}: {problem}. {product} ti accompagna: {benefit}." },
      { type: "Esperienza", title: "Un momento per te", explanation: "Racconta l'esperienza in cabina o in salone: ambiente, tempi, accoglienza.", example: "{audience}: concediti {desire}. Prenota {product}." },
      { type: "Consulenza", title: "Prima si ascolta", explanation: "Offri una consulenza iniziale come primo passo a basso rischio, se la fate davvero.", example: "Per {audience}: {benefit}." },
      { type: "Professionalità", title: "Formazione e prodotti", explanation: "Cita certificazioni e marchi solo se documentabili.", example: "{product}: pensato per {audience}." }
    ],
    hooks: {
      problem: ["Il problema di {audience}: {problem}. Capita più spesso di quanto pensi.", "Per {audience}: come affrontare {problem}."],
      desire: ["{desire}: da dove cominciare?", "{audience}, prenditi un momento per {desire}."],
      provocative: ["Stai ancora rimandando {desire}?", "Il tuo solito trattamento è davvero quello giusto per te?"],
      curiosity: ["Cosa succede in cabina da {product}?", "La prima visita da {product}, passo per passo."]
    },
    objections: [
      { objection: "Sarà adatto a me?", answer: "Proponi una consulenza o un colloquio e spiega cosa viene valutato prima del trattamento." },
      { objection: "Quanto dura e quanto costa?", answer: "Indica durata e prezzo reali (o 'da' con prezzo minimo vero); evita fasce non confermate." },
      { objection: "Posso fidarmi?", answer: "Mostra ambiente, igiene e qualifiche reali; usa recensioni solo se pubbliche e citate con fonte." }
    ],
    proofToShow: ["Il lavoro finito, con il consenso scritto della cliente", "Ambiente e strumenti sanificati", "Qualifiche o attestati davvero posseduti", "La procedura di prenotazione"],
    creativeIdeas: [
      { category: "Dimostrazione", idea: "Video del trattamento in tempo reale, inquadrando mani e strumenti, senza mostrare volti non autorizzati." },
      { category: "Domande frequenti", idea: "Reel 'Le 3 domande della prima visita' con risposte brevi del professionista." },
      { category: "Prova reale", idea: "Carosello con più lavori diversi (non un solo caso), ognuno con descrizione del trattamento." }
    ],
    policyNotes: ["Meta limita le immagini 'prima/dopo' e i riferimenti a caratteristiche fisiche personali: evita frasi come 'hai la pelle rovinata'.", "Non promettere risultati garantiti o cambiamenti fisici specifici."],
    metricFocus: "Appuntamenti prenotati e costo per appuntamento; verifica quanti si presentano."
  },
  {
    id: "fitness",
    label: "Fitness e palestre",
    match: /palestr|fitness|personal trainer|allenament|crossfit|yoga|pilates|danza|sport|nuoto/i,
    buyerInsight: "Chi cerca un percorso fitness teme di non essere costante e di sentirsi fuori posto: pesano la prova gratuita (se esiste), l'accoglienza e il metodo.",
    angles: [
      { type: "Primo passo", title: "Iniziare senza paura", explanation: "Metti al centro il primo ingresso, non il risultato finale.", example: "{audience}: scopri {product}. {benefit}." },
      { type: "Metodo", title: "Come ci si allena qui", explanation: "Descrivi struttura delle sessioni, gruppi, seguiti da un istruttore.", example: "Con {product}: {benefit}." },
      { type: "Problema", title: "Perché si abbandona", explanation: "Affronta il motivo principale: {problem}.", example: "Il problema di {audience}: {problem}. Il programma di {product} parte dal tuo livello." },
      { type: "Comunità", title: "Allenarsi con altri", explanation: "Mostra l'ambiente e le persone, con il loro consenso.", example: "{audience}: {product} è pensato per voi. {benefit}." },
      { type: "Obiettivo", title: "Un obiettivo realistico", explanation: "Collega al desiderio: {desire}, senza promettere cifre di peso o tempi.", example: "{desire}: costruiamo il percorso con {product}." }
    ],
    hooks: {
      problem: ["Il problema di {audience}: {problem}. Non sei il solo.", "Hai già provato a iniziare e {problem}?"],
      desire: ["{audience}: inizia a {desire}.", "Come {desire} partendo dal tuo livello."],
      provocative: ["Quante volte hai detto 'da lunedì'?", "Il problema non è la voglia."],
      curiosity: ["Com'è la prima lezione da {product}?", "Una lezione da {product}, in breve."]
    },
    objections: [
      { objection: "Non sono abbastanza in forma", answer: "Mostra lezioni con livelli diversi e spiega come viene adattato il carico; evita immagini di corpi 'ideali'." },
      { objection: "Non avrò tempo", answer: "Indica orari e durata delle sessioni reali." },
      { objection: "Funzionerà?", answer: "Parla del metodo e dell'accompagnamento; non promettere perdita di peso o tempi precisi." }
    ],
    proofToShow: ["Una lezione reale con istruttore", "Gli spazi e gli orari", "Il percorso di iscrizione o prova"],
    creativeIdeas: [
      { category: "Dimostrazione", idea: "Una sessione intera accelerata, con l'istruttore che corregge l'esecuzione." },
      { category: "Domande frequenti", idea: "Risposte dell'istruttore: 'Posso venire se sono alle prime armi?'" }
    ],
    policyNotes: ["Meta vieta immagini e frasi che implichino difetti fisici dell'utente o promesse di perdita di peso garantita.", "Niente 'prima/dopo' con cambiamenti corporei drastici."],
    metricFocus: "Prove o iscrizioni, e costo per prova prenotata."
  },
  {
    id: "immobiliare",
    label: "Immobiliare",
    match: /immobil|agenzia immobiliare|appartament|casa\b|case\b|affitt|compravendit|mutuo|villa\b/i,
    buyerInsight: "Acquirenti e venditori decidono su poche informazioni: zona, metratura, prezzo e fiducia nell'agente. Annunci con dati completi generano contatti più qualificati.",
    angles: [
      { type: "Immobile", title: "Un immobile, tutti i dati", explanation: "Presenta zona, metratura, piano, servizi e prezzo esatti.", example: "{product}: {benefit}. Tutti i dettagli nella scheda." },
      { type: "Venditori", title: "Valutazione trasparente", explanation: "Proponi una valutazione del proprio immobile come azione principale per i proprietari.", example: "{audience}: vuoi sapere quanto vale il tuo immobile? {benefit}." },
      { type: "Problema", title: "Il timore di sbagliare", explanation: "Parti dal dubbio: {problem}.", example: "Il problema di {audience}: {problem}. Con {product} ti accompagniamo in ogni passaggio." },
      { type: "Zona", title: "Il quartiere", explanation: "Racconta servizi e collegamenti reali della zona.", example: "Vivere qui: {benefit}." }
    ],
    hooks: {
      problem: ["Il problema di {audience}: {problem}. Ecco da dove partire.", "Vendere o comprare: {problem}."],
      desire: ["{audience}: {desire} con meno incognite.", "Come {desire} senza sorprese."],
      provocative: ["Sai quanto vale davvero la tua casa?", "Quanto stai perdendo aspettando?"],
      curiosity: ["Visita virtuale dell'immobile.", "Cosa trovi in questa zona."]
    },
    objections: [
      { objection: "Quanto costa l'agenzia?", answer: "Dichiara con chiarezza le condizioni (provvigione, mandato) nella pagina di destinazione." },
      { objection: "È davvero disponibile?", answer: "Aggiorna e rimuovi gli annunci degli immobili venduti." }
    ],
    proofToShow: ["Foto reali e luminose di ogni ambiente", "Planimetria", "Prezzo, classe energetica e spese reali (obbligatori per legge nell'annuncio)", "Il tuo nominativo e il numero di iscrizione dell'agente, ove richiesto"],
    creativeIdeas: [
      { category: "Dimostrazione", idea: "Video walkthrough stanza per stanza con la planimetria a schermo." },
      { category: "Domande frequenti", idea: "Reel 'Cosa controllare prima di visitare una casa'." }
    ],
    policyNotes: ["Gli annunci immobiliari rientrano nella categoria speciale di Meta: il targeting per età, sesso e CAP è limitato. Impostala nella campagna.", "Indica sempre classe energetica e dati obbligatori richiesti dalla normativa italiana."],
    metricFocus: "Richieste di visita o valutazione, e costo per contatto qualificato."
  },
  {
    id: "formazione",
    label: "Corsi e formazione",
    match: /corso|corsi|lezion|formazione|workshop|academy|masterclass|mentor|coaching|webinar|scuola|ripetizion/i,
    buyerInsight: "Chi compra formazione compra una trasformazione di competenze: teme di non finire il corso e di non applicarlo. Programma, docente e primo passo concreto riducono il rischio percepito.",
    angles: [
      { type: "Programma", title: "Cosa imparerai davvero", explanation: "Elenca moduli e output pratici (cosa saprai fare a fine corso).", example: "{product}: {benefit}. Scopri il programma modulo per modulo." },
      { type: "Docente", title: "Chi insegna", explanation: "Presenta competenze e percorso reali del docente.", example: "Con {product} impari da chi lavora in questo campo." },
      { type: "Problema", title: "Dove ci si blocca", explanation: "Il blocco principale: {problem}.", example: "Il problema di {audience}: {problem}. In {product} partiamo da qui." },
      { type: "Anteprima", title: "Prova prima di scegliere", explanation: "Offri una lezione o un estratto gratuito, se disponibile.", example: "Guarda il programma di {product} prima di decidere." },
      { type: "Risultato", title: "Un output concreto", explanation: "Descrivi cosa produrrai (un progetto, un portfolio, una routine) senza garantire esiti professionali.", example: "{audience}: alla fine avrai {desire}." }
    ],
    hooks: {
      problem: ["Il problema di {audience}: {problem}. Ecco perché succede.", "{audience}: l'errore che rallenta chi vuole {desire}."],
      desire: ["Come {desire} partendo da zero.", "{desire}: il percorso passo per passo."],
      provocative: ["Hai già comprato un corso e non l'hai finito?", "Guardare altri video gratuiti non basta."],
      curiosity: ["Cosa c'è nel primo modulo di {product}.", "Una lezione da {product}, senza tagli."]
    },
    objections: [
      { objection: "Lo finirò davvero?", answer: "Indica durata, formato (a ritmo libero o guidato) e supporto previsto." },
      { objection: "Serve esperienza?", answer: "Specifica il livello di ingresso e a chi non è adatto: aumenta la fiducia." },
      { objection: "Funziona davvero?", answer: "Mostra programma, anteprima e testimonianze reali con consenso; non promettere guadagni o assunzioni." }
    ],
    proofToShow: ["Indice dei moduli e durata", "Estratto di lezione", "Profilo reale del docente", "Testimonianze autorizzate con nome e contesto"],
    creativeIdeas: [
      { category: "Dimostrazione", idea: "Registrazione schermo di un esercizio svolto nel corso, con il risultato finale." },
      { category: "Domande frequenti", idea: "Video 'Per chi NON è questo corso' per qualificare chi clicca." },
      { category: "Faceless", idea: "Carosello con indice dei moduli e un output per ogni modulo." }
    ],
    policyNotes: ["Evita promesse di guadagno, 'diventa ricco', 'lascia il lavoro': Meta le tratta come affermazioni ingannevoli.", "Testimonianze: indica che i risultati variano e usa solo casi reali."],
    metricFocus: "Iscrizioni e costo per iscrizione; se c'è una lezione di prova, anche costo per iscritto alla prova."
  },
  {
    id: "digitale",
    label: "Prodotti digitali, software e tool",
    match: /software|\bapp\b|applicazion|saas|template|ebook|e-book|digitale|piattaforma|tool|strumento|gestionale|plugin|prompt|download|bundle/i,
    buyerInsight: "Chi compra un prodotto digitale vuole vedere subito cosa riceve e quanto tempo risparmia: servono anteprima, formato e un caso d'uso concreto.",
    angles: [
      { type: "Cosa ricevi", title: "Dentro {product}", explanation: "Mostra contenuto e formato (file, accesso online, aggiornamenti) con schermate reali.", example: "{product}: {benefit}. Ecco cosa ricevi subito dopo l'acquisto." },
      { type: "Tempo risparmiato", title: "Partire da una base pronta", explanation: "Collega il beneficio al tempo che si evita di perdere, senza cifre non misurate.", example: "{audience}: invece di partire da zero, usa {product} per {desire}." },
      { type: "Problema", title: "Il collo di bottiglia", explanation: "Il blocco di partenza: {problem}.", example: "Il problema di {audience}: {problem}. {product} ti dà un punto d'appoggio." },
      { type: "Anteprima", title: "Provalo prima", explanation: "Se esiste una demo o una versione gratuita, fai partire il funnel da lì.", example: "Guarda i dettagli di {product} prima di decidere." },
      { type: "Caso d'uso", title: "Un esempio svolto", explanation: "Mostra un caso completo dall'input al risultato.", example: "Dal brief al risultato con {product} in un esempio reale." }
    ],
    hooks: {
      problem: ["Il problema di {audience}: {problem}. Prova a partire da una base pronta.", "{audience}: il passaggio che fa perdere più tempo."],
      desire: ["Come {desire} senza partire da zero.", "{desire} con uno strumento pensato per {audience}."],
      provocative: ["Stai ancora facendo tutto a mano?", "Quanto tempo hai già perso su questo?"],
      curiosity: ["Dentro {product}, in breve.", "Cosa ricevi acquistando {product}."]
    },
    objections: [
      { objection: "Cosa ricevo esattamente?", answer: "Elenca file, formato, accesso e aggiornamenti; mostra screenshot reali." },
      { objection: "È adatto al mio livello?", answer: "Dichiara il livello richiesto e un caso d'uso tipico." },
      { objection: "Posso chiedere rimborso?", answer: "Indica la politica di rimborso reale nella pagina di acquisto, rispettando la normativa sui contenuti digitali." }
    ],
    proofToShow: ["Schermate dell'interfaccia o del file reale", "Una demo con dati fittizi", "Formato e requisiti tecnici", "Politica di assistenza"],
    creativeIdeas: [
      { category: "Dimostrazione", idea: "Registrazione schermo: dal problema al risultato con {product}, dati fittizi, senza tagli." },
      { category: "Faceless", idea: "Carosello 'cosa trovi dentro': 1 schermata per slide, con didascalia breve." },
      { category: "Domande frequenti", idea: "Video 'Per chi è e per chi no' con 3 casi d'uso." }
    ],
    policyNotes: ["Non promettere guadagni o risultati finanziari.", "Il checkout deve mostrare il prezzo finale con IVA; la pagina di destinazione deve corrispondere all'annuncio."],
    metricFocus: "Acquisti e costo per acquisto; se c'è una versione gratuita, anche iscrizioni alla prova."
  },
  {
    id: "consulenza",
    label: "Consulenza e servizi professionali",
    match: /consulen|commercialista|avvocat|studio\b|architett|geometra|assicura|agenzia|marketing|web agency|sito web|fotograf[oai]\b|servizio fotografico|videomaker|traduzion/i,
    buyerInsight: "Chi cerca un professionista decide in base a fiducia e chiarezza del processo: un primo contatto semplice e senza impegno abbatte l'attrito.",
    angles: [
      { type: "Primo contatto", title: "Un primo passo senza impegno", explanation: "Offri una chiamata o un incontro conoscitivo solo se lo fai davvero.", example: "{audience}: parliamone. {benefit}." },
      { type: "Processo", title: "Come lavoriamo", explanation: "Descrivi 3-4 fasi del servizio, tempi indicativi veri.", example: "Con {product}: {benefit}, in fasi chiare." },
      { type: "Problema", title: "Il rischio di non agire", explanation: "Metti in luce il problema reale: {problem}.", example: "Il problema di {audience}: {problem}. {product} lo affronta con un metodo." },
      { type: "Competenza", title: "Casi trattati", explanation: "Descrivi tipologie di casi gestiti, senza dati sensibili.", example: "{product} segue {audience}. {benefit}." }
    ],
    hooks: {
      problem: ["Il problema di {audience}: {problem}. Ecco da dove si parte.", "{audience}: l'errore più comune."],
      desire: ["Come {desire} con un professionista accanto.", "{desire}: il primo passo."],
      provocative: ["Sei sicuro di non stare sbagliando?", "Cosa succede se rimandi ancora?"],
      curiosity: ["Come funziona il primo incontro con {product}.", "Cosa vediamo nella prima chiamata."]
    },
    objections: [
      { objection: "Quanto costa?", answer: "Indica una fascia o il criterio di preventivo; il silenzio sul prezzo fa perdere contatti." },
      { objection: "Quanto tempo richiede?", answer: "Specifica durata realistica del primo contatto e del servizio." },
      { objection: "Posso fidarmi?", answer: "Mostra qualifiche, albo o iscrizioni, e casi (anonimizzati)." }
    ],
    proofToShow: ["Qualifiche e iscrizioni reali", "Esempio di deliverable o documento (anonimizzato)", "Descrizione del processo in 3-4 passi", "Modo semplice di prenotare"],
    creativeIdeas: [
      { category: "Domande frequenti", idea: "Video 'Le 3 domande che mi fanno più spesso' con il professionista in prima persona." },
      { category: "Dimostrazione", idea: "Esempio svolto di un caso tipo con dati fittizi." }
    ],
    policyNotes: ["Per servizi legali, finanziari e sanitari Meta può richiedere categorie speciali o verifiche.", "Non garantire esiti (vincere cause, ottenere rimborsi)."],
    metricFocus: "Richieste di contatto qualificate e costo per contatto; verifica quante diventano clienti."
  },
  {
    id: "ecommerce",
    label: "Prodotti fisici, artigianato e moda",
    match: /negozio|boutique|abbigliament|moda|scarpe|borsa|gioiell|artigian|ceramic|sartoria|falegnam|candele|cosmetic|accessori|arredo|prodotto fisico|shop|e-?commerce/i,
    buyerInsight: "Chi compra online un prodotto fisico teme taglia, qualità reale e spedizione/reso: foto autentiche e condizioni chiare pesano più dei slogan.",
    angles: [
      { type: "Prodotto", title: "Il dettaglio che fa la differenza", explanation: "Zoom su materiale, finitura, misure reali.", example: "{product}: {benefit}. Guarda i dettagli." },
      { type: "Origine", title: "Come nasce", explanation: "Racconta lavorazione e materiali veri.", example: "Fatto per {audience}: {benefit}." },
      { type: "Problema", title: "Il problema che risolve", explanation: "Collega al problema: {problem}.", example: "Il problema di {audience}: {problem}. {product} è nato per questo." },
      { type: "Condizioni", title: "Spedizione e resi chiari", explanation: "Indica tempi e politica di reso reali nell'annuncio o nella pagina.", example: "{product}: {offer}" },
      { type: "Uso", title: "Come si usa o si indossa", explanation: "Mostra il prodotto in uso reale.", example: "{audience}: {desire} con {product}." }
    ],
    hooks: {
      problem: ["Il problema di {audience}: {problem}. Guarda questo.", "{audience}, non trovi {desire}?"],
      desire: ["{desire}: ecco {product}.", "Per {audience}: {benefit}."],
      provocative: ["Questo è davvero tutto quello che serve?", "Cosa ti aspetti da {product}?"],
      curiosity: ["Come nasce {product}.", "Il dettaglio di {product} che nessuno nota."]
    },
    objections: [
      { objection: "Sarà come nelle foto?", answer: "Usa foto del prodotto reale in luce naturale e mostra misure e materiali." },
      { objection: "E se non va bene?", answer: "Indica la politica di reso reale e i tempi di spedizione." },
      { objection: "È di qualità?", answer: "Mostra la lavorazione; evita aggettivi senza prova ('il migliore')." }
    ],
    proofToShow: ["Foto del prodotto reale da più angolazioni", "Misure e materiali", "Condizioni di spedizione e reso", "Recensioni reali pubblicate sul sito"],
    creativeIdeas: [
      { category: "Prova reale", idea: "Video di confezionamento di un ordine reale." },
      { category: "Dimostrazione", idea: "Il prodotto in uso, ripreso in un contesto vero." },
      { category: "Faceless", idea: "Carosello 'dettagli + misure + materiali + reso'." }
    ],
    policyNotes: ["Mostra solo prodotti realmente disponibili.", "Non usare prezzi barrati o sconti non applicati."],
    metricFocus: "Acquisti e ROAS sul catalogo; se i dati sono pochi, aggiunte al carrello come segnale intermedio."
  },
  {
    id: "turismo",
    label: "Turismo e ospitalità",
    match: /hotel|b&b|bed and breakfast|agriturism|affittacamere|struttura ricettiva|vacanz|viaggi|escursion|tour\b|campeggio|resort|guida turistica/i,
    buyerInsight: "Chi prenota una vacanza confronta molte offerte: servono foto autentiche, posizione precisa e condizioni di cancellazione chiare.",
    angles: [
      { type: "Esperienza", title: "Cosa vivrai", explanation: "Racconta l'esperienza concreta (colazione, vista, attività).", example: "{product}: {benefit}. {desire}." },
      { type: "Posizione", title: "Dove ti trovi", explanation: "Distanze reali da luoghi noti.", example: "A {audience} che cercano {desire}: {product}." },
      { type: "Condizioni", title: "Prenota senza ansia", explanation: "Indica cancellazione e pagamento reali.", example: "Prenota {product}: {offer}" },
      { type: "Problema", title: "Il dubbio del viaggiatore", explanation: "Affronta: {problem}.", example: "Il problema di {audience}: {problem}. {product} ci ha pensato." }
    ],
    hooks: {
      problem: ["Il problema di {audience}: {problem}. Ecco come lo evitiamo.", "Cerchi {desire}?"],
      desire: ["{desire}: ti aspettiamo da {product}.", "{audience}: ecco dove {desire}."],
      provocative: ["Stessa vacanza di sempre?", "E se questa volta cambiasse tutto?"],
      curiosity: ["Cosa si vede dalla camera.", "Una giornata da {product}."]
    },
    objections: [
      { objection: "È come nelle foto?", answer: "Usa solo foto recenti, senza grandangoli che alterano gli spazi." },
      { objection: "Posso annullare?", answer: "Dichiara la politica di cancellazione reale." },
      { objection: "Come arrivo?", answer: "Aggiungi indicazioni di trasporto e distanze reali." }
    ],
    proofToShow: ["Foto reali e recenti di camere e spazi", "La vista, nel periodo promosso", "Politica di cancellazione", "Recensioni su piattaforme terze (con fonte)"],
    creativeIdeas: [
      { category: "Prova reale", idea: "Tour video della struttura, senza tagli, dall'ingresso alla camera." },
      { category: "Faceless", idea: "Carosello con le 5 cose che si fanno a meno di 10 minuti (distanze verificate)." }
    ],
    policyNotes: ["Mostra prezzi finali con tasse e costi aggiuntivi dichiarati.", "Non usare foto di stock che non rappresentano la struttura."],
    metricFocus: "Richieste di prenotazione o prenotazioni dirette e costo per prenotazione."
  },
  {
    id: "auto",
    label: "Auto, officine e servizi per veicoli",
    match: /officina|auto\b|automobil|gomme|pneumatic|carrozzeri|concessionar|autolavaggio|moto\b|tagliando|revisione/i,
    buyerInsight: "Chi sceglie un'officina teme prezzi poco chiari e interventi superflui: trasparenza su preventivi e tempi pesa più della pubblicità.",
    angles: [
      { type: "Trasparenza", title: "Preventivo chiaro", explanation: "Spiega come si arriva al prezzo, prima di intervenire.", example: "{product}: {benefit}." },
      { type: "Problema", title: "Il fastidio concreto", explanation: "Parti dal problema: {problem}.", example: "Il problema di {audience}: {problem}. Contattaci per parlarne." },
      { type: "Tempi", title: "Quando è pronto", explanation: "Dichiara tempi realistici.", example: "{audience}: {desire} senza perdere giornate." },
      { type: "Competenza", title: "Cosa controlliamo", explanation: "Elenca i controlli reali di un tagliando.", example: "{product}: {benefit}." }
    ],
    hooks: {
      problem: ["Il problema di {audience}: {problem}. Controlliamolo.", "{audience}: la spia che non va ignorata."],
      desire: ["{desire} con un preventivo chiaro.", "{audience}: un'officina di cui fidarti."],
      provocative: ["Quanto ti hanno fatto pagare l'ultima volta?", "Sai cosa ti hanno controllato?"],
      curiosity: ["Cosa controlliamo in un tagliando.", "Dentro l'officina {product}."]
    },
    objections: [
      { objection: "Mi faranno spendere di più?", answer: "Prometti e rispetta: preventivo scritto e approvazione prima dei lavori extra." },
      { objection: "Quanto ci mette?", answer: "Indica tempi per intervento tipico." }
    ],
    proofToShow: ["Un intervento reale eseguito in officina", "Esempio di preventivo (anonimizzato)", "Certificazioni o convenzioni reali"],
    creativeIdeas: [
      { category: "Dimostrazione", idea: "Video 'Cosa controlliamo' durante un tagliando." },
      { category: "Domande frequenti", idea: "'3 segnali che non vanno ignorati' con il titolare." }
    ],
    policyNotes: ["Non promettere prezzi 'imbattibili' senza confronto documentabile."],
    metricFocus: "Chiamate e richieste di preventivo, costo per richiesta."
  },
  {
    id: "eventi",
    label: "Eventi, matrimoni e cerimonie",
    match: /matrimoni|wedding|evento|eventi|cerimoni|festa|catering evento|location|allestiment|dj\b|fiorista/i,
    buyerInsight: "Chi organizza un evento ha una data fissa e paura di imprevisti: disponibilità, esempi reali e un referente chiaro fanno la differenza.",
    angles: [
      { type: "Disponibilità", title: "Verifica la data", explanation: "Il primo passo: controllare la disponibilità della data.", example: "{audience}: verifica se la tua data è libera con {product}." },
      { type: "Lavori reali", title: "Eventi che abbiamo curato", explanation: "Mostra eventi veri, con consenso.", example: "{product}: {benefit}." },
      { type: "Problema", title: "Lo stress dell'organizzazione", explanation: "Affronta: {problem}.", example: "Il problema di {audience}: {problem}. {product} se ne occupa." }
    ],
    hooks: {
      problem: ["Il problema di {audience}: {problem}. Partiamo dalla data.", "{audience}: la lista delle cose da fissare."],
      desire: ["{desire}: parlane con {product}.", "Il giorno che desideri, curato nei dettagli."],
      provocative: ["La tua data è già libera?", "Quanti fornitori stai ancora cercando?"],
      curiosity: ["Dietro le quinte di un evento.", "Un evento da {product}, in breve."]
    },
    objections: [
      { objection: "Siete liberi nella mia data?", answer: "Invita a scrivere la data nel messaggio: prima risposta rapida." },
      { objection: "Quanto costa?", answer: "Indica una fascia di partenza reale." }
    ],
    proofToShow: ["Eventi reali con il permesso dei clienti", "Il processo dalla richiesta alla data", "Un referente con nome e volto"],
    creativeIdeas: [
      { category: "Prova reale", idea: "Reel dietro le quinte di un allestimento reale." },
      { category: "Domande frequenti", idea: "'Cosa serve per prenotare la data'." }
    ],
    policyNotes: ["Usa foto di eventi reali e liberatorie per le persone ritratte."],
    metricFocus: "Richieste di preventivo con data indicata e costo per richiesta."
  }
];

export const genericPlaybook: SectorPlaybook = {
  id: "generico",
  label: "Attività non classificata",
  match: /$^/,
  buyerInsight: "Con le informazioni del brief non è possibile riconoscere un settore specifico: gli annunci seguono problema, desiderio e beneficio dichiarati. Aggiungere il tipo di attività (es. ristorante, corso, studio) rende il risultato più mirato.",
  angles: [],
  hooks: { problem: [], desire: [], provocative: [], curiosity: [] },
  objections: [
    { objection: "Perché dovrei scegliere proprio questa soluzione?", answer: "Indica un elemento verificabile di {product} (processo, materiale, esperienza, garanzia reale) invece di aggettivi generici." },
    { objection: "Quanto costa e cosa ottengo?", answer: "Rendi chiari prezzo, cosa è incluso e come si procede dopo il clic." }
  ],
  proofToShow: ["Foto o video reali di {product}", "Un esempio concreto di risultato ottenuto da un cliente reale, con consenso", "Condizioni e prezzi chiari nella pagina di destinazione"],
  creativeIdeas: [],
  policyNotes: ["Ogni affermazione nell'annuncio deve essere dimostrabile nella pagina di destinazione."],
  metricFocus: "Un solo risultato per campagna (acquisto, contatto o clic), misurato fino al costo per risultato."
};

export function detectPlaybook(input: Pick<AdsFormInput, "productType" | "productName" | "targetAudience" | "mainProblem" | "audienceDesire" | "mainBenefit">): SectorPlaybook {
  // Punteggio: il tipo di attività pesa 3, il nome 2, il resto del brief 1. Vince il settore con più corrispondenze.
  const weighted: [string, number][] = [
    [input.productType, 3],
    [input.productName, 2],
    [`${input.targetAudience} ${input.mainProblem} ${input.audienceDesire} ${input.mainBenefit}`, 1]
  ];
  let best: SectorPlaybook | undefined;
  let bestScore = 0;
  for (const playbook of sectorPlaybooks) {
    const flags = playbook.match.flags.includes("g") ? playbook.match.flags : playbook.match.flags + "g";
    const re = new RegExp(playbook.match.source, flags);
    let score = 0;
    for (const [text, weight] of weighted) score += weight * (text.match(re)?.length ?? 0);
    if (score > bestScore) {
      best = playbook;
      bestScore = score;
    }
  }
  if (best) return best;
  return genericPlaybook;
}

export function fill(template: Template, base: PlaybookBase) {
  const trim = (v: string) => v.trim().replace(/[.!?;:,\s]+$/, "");
  const map: Record<string, string> = {
    product: base.productName,
    audience: base.audience,
    problem: trim(base.problem),
    desire: trim(base.desire),
    benefit: trim(base.benefit),
    offer: base.offer || "Scopri condizioni e dettagli nella pagina dedicata."
  };
  const text = template.replace(/\{(\w+)\}/g, (_, key: string) => map[key] ?? "");
  // Maiuscola a inizio frase e dopo i due punti seguiti da una nuova frase; niente doppia punteggiatura.
  return text
    .replace(/(^|[.!?]\s+)([a-zàèéìòù])/g, (_, sep: string, ch: string) => sep + ch.toLocaleUpperCase("it-IT"))
    .replace(/([.!?])\.+/g, "$1")
    .replace(/\s{2,}/g, " ");
}
