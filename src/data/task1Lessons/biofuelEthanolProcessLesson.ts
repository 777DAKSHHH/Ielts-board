import type { Task1Lesson } from "../../types/task1Universal";

export const BIOFUEL_ETHANOL_PROCESS_LESSON: Task1Lesson = {
  id: "task1-biofuel-ethanol-process",
  title: "Biofuel Production: How Ethanol Is Made",
  shortTitle: "Biofuel Ethanol (Process)",
  questionType: "process_diagram",
  questionTypeLabel: "Process Diagram",
  examSource: "IELTS Academic Writing Task 1 • Cyclical Process Diagram",
  isDemonstration: false,
  unit: "6 cyclical closed-loop stages",
  promptText:
    "The diagram below shows how the biofuel ethanol is produced.\n\nSummarise the information by selecting and reporting the main features, and make comparisons where relevant.\n\nWrite at least 150 words.",
  originalScanImageUrl: "/materials/biofuel-ethanol-smartboard.svg",
  promptParameters: [
    { label: "Format", value: "Cyclical Biofuel Process (Closed Loop)" },
    { label: "Inputs", value: "Sunlight + CO₂ → Plants & Trees + Microbes" },
    { label: "End Product", value: "Ethanol (Cars, Trucks & Aeroplanes)" },
    { label: "Core Grammar", value: "Active (Nature) + Present Simple Passive" }
  ],

  audio: {
    heading: "Listen First: Closed-Loop Biofuel (Ethanol) Production Cycle",
    subtitle:
      "Listen before viewing the diagram. Notice how the cycle splits cleanly into Natural Growth & Cellulose Extraction (Body 1) and Chemical Processing, Fermentation, Transport Fuel Use & CO₂ Return (Body 2).",
    sources: [],
    clueScript:
      "This cyclical diagram illustrates how the biofuel ethanol is produced from plant matter and recycled through the atmosphere. First, plants and trees absorb energy from sunlight and carbon dioxide to grow. Next, they are harvested by tractor and pre-processed in a machine to produce cellulose. In the second half of the cycle, the cellulose undergoes chemical processing to form sugars, to which microbes are added to create ethanol. Finally, this ethanol fuels cars, trucks, and aeroplanes, releasing carbon dioxide back into the air where plants reabsorb it to restart the cycle."
  },

  visual: {
    kind: "process_diagram",
    title: "Biofuel Production: How Ethanol Is Made (Closed Carbon Loop)",
    flowType: "cyclical",
    cycleNote:
      "When cars, trucks, and aeroplanes burn ethanol at Stage 06, the released carbon dioxide rises back to Stage 01 and is reabsorbed by growing plants and trees.",
    stages: [
      {
        id: "growth",
        stageNumber: 1,
        title: "Natural Growth (Sunlight + CO₂)",
        shortLabel: "Grow",
        equipment: "Sunlight & Atmospheric CO₂",
        inputs: ["Sunlight", "Carbon dioxide (CO₂)"],
        outputs: ["Mature plants & trees"],
        passiveVerb: "absorb energy and grow (Active)",
        actionSummary: "Plants and trees absorb sunlight and carbon dioxide to grow.",
        color: "#16a34a"
      },
      {
        id: "harvesting",
        stageNumber: 2,
        title: "Mechanical Harvesting",
        shortLabel: "Harvest",
        equipment: "Agricultural Tractor",
        inputs: ["Mature plants & trees"],
        outputs: ["Harvested plant biomass"],
        passiveVerb: "are harvested mechanically",
        actionSummary: "Mature vegetation is cut and collected using a tractor.",
        color: "#15803d"
      },
      {
        id: "preprocessing",
        stageNumber: 3,
        title: "Pre-processing → Cellulose",
        shortLabel: "Cellulose",
        equipment: "Industrial Shredder",
        inputs: ["Harvested biomass"],
        outputs: ["Fibrous cellulose"],
        passiveVerb: "is shredded / pre-processed",
        actionSummary: "Plant matter is shredded into tiny chips to extract cellulose.",
        color: "#0d9488"
      },
      {
        id: "processing",
        stageNumber: 4,
        title: "Chemical Processing → Sugars",
        shortLabel: "Sugars",
        equipment: "Chemical Lab / Refinery",
        inputs: ["Cellulose fibres"],
        outputs: ["Simple sugars"],
        passiveVerb: "is chemically processed",
        actionSummary: "Cellulose is broken down chemically in a plant to yield sugars.",
        color: "#2563eb"
      },
      {
        id: "fermentation",
        stageNumber: 5,
        title: "Microbes Added → Ethanol",
        shortLabel: "Ethanol",
        equipment: "Microorganisms (Microbes)",
        inputs: ["Sugars", "Microbes"],
        outputs: ["Liquid ethanol biofuel"],
        passiveVerb: "are added to ferment",
        actionSummary: "Microbes are added to sugars, fermenting them into ethanol.",
        color: "#7c3aed"
      },
      {
        id: "transport-co2",
        stageNumber: 6,
        title: "Transport Use → CO₂ Return",
        shortLabel: "CO₂ Loop",
        equipment: "Cars, Trucks & Aeroplanes",
        inputs: ["Ethanol fuel"],
        outputs: ["Carbon dioxide → Stage 01"],
        passiveVerb: "is burned / is reabsorbed",
        actionSummary: "Vehicles burn ethanol, emitting CO₂ back to plants to restart the loop.",
        color: "#dc2626"
      }
    ],
    edges: [
      { fromId: "growth", toId: "harvesting", label: "Mature Plants" },
      { fromId: "harvesting", toId: "preprocessing", label: "Raw Crops" },
      { fromId: "preprocessing", toId: "processing", label: "Cellulose" },
      { fromId: "processing", toId: "fermentation", label: "Sugars" },
      { fromId: "fermentation", toId: "transport-co2", label: "Ethanol Fuel" },
      { fromId: "transport-co2", toId: "growth", label: "CO₂ Reabsorbed" }
    ]
  },

  featureGroups: [
    {
      id: "phase1",
      label: "Body 1: Growth → Cellulose (1–3)",
      color: "#16a34a",
      bgLight: "#f0fdf4",
      borderColor: "#bbf7d0"
    },
    {
      id: "phase2",
      label: "Body 2: Sugars → Ethanol → CO₂ (4–6)",
      color: "#2563eb",
      bgLight: "#eff6ff",
      borderColor: "#bfdbfe"
    }
  ],

  features: [
    {
      id: "feat-growth",
      number: "01",
      shortTitle: "Plants & Trees Grow",
      shortSubtitle: "Sunlight + CO₂ input",
      title: "Stage 01: Natural Growth (Sunlight + CO₂)",
      category: "Body 1 • Natural Start",
      groupId: "phase1",
      color: "#16a34a",
      roleTag: "Natural Entry",
      description: "Plants and trees absorb sunlight and CO₂ to grow.",
      modelSentence: "“Plants and trees absorb energy from sunlight and carbon dioxide in order to grow.”",
      grammaticalFocus: "Active voice for natural events ('absorb', 'grow').",
      examinerFocus: "Never use passive for plant growth—nature acts on its own.",
      metrics: [
        { label: "Inputs", value: "Sunlight + CO₂" },
        { label: "Voice", value: "Active Simple" }
      ],
      visualRef: { kind: "process_diagram", stageIds: ["growth"] }
    },
    {
      id: "feat-harvesting",
      number: "02",
      shortTitle: "Harvesting",
      shortSubtitle: "Tractor cuts crops",
      title: "Stage 02: Mechanical Harvesting",
      category: "Body 1 • Agricultural",
      groupId: "phase1",
      color: "#15803d",
      roleTag: "Human Step 1",
      description: "Mature vegetation is harvested mechanically by tractor.",
      modelSentence: "“Once mature, this vegetation is harvested mechanically using tractors.”",
      grammaticalFocus: "Switch to passive voice ('is harvested mechanically').",
      examinerFocus: "Use 'Once mature,' to link Stage 1 and Stage 2 smoothly.",
      metrics: [
        { label: "Equipment", value: "Tractor" },
        { label: "Voice", value: "Present Passive" }
      ],
      visualRef: { kind: "process_diagram", stageIds: ["harvesting"] }
    },
    {
      id: "feat-cellulose",
      number: "03",
      shortTitle: "Pre-processing → Cellulose",
      shortSubtitle: "Shredded into cellulose",
      title: "Stage 03: Pre-processing & Cellulose Extraction",
      category: "Body 1 • Mechanical Prep",
      groupId: "phase1",
      color: "#0d9488",
      roleTag: "Body 1 Endpoint",
      description: "Shredder breaks biomass into tiny bits to extract cellulose.",
      modelSentence: "“The biomass undergoes pre-processing in a machine to extract fibrous cellulose.”",
      grammaticalFocus: "Formal process verb ('undergoes pre-processing').",
      examinerFocus: "Stop Body 1 cleanly at Cellulose before lab chemistry starts.",
      metrics: [
        { label: "Stage", value: "Pre-processing" },
        { label: "Output", value: "Cellulose" }
      ],
      visualRef: { kind: "process_diagram", stageIds: ["preprocessing"] }
    },
    {
      id: "feat-sugars",
      number: "04",
      shortTitle: "Processing → Sugars",
      shortSubtitle: "Lab converts cellulose",
      title: "Stage 04: Chemical Processing into Sugars",
      category: "Body 2 • Chemical Lab",
      groupId: "phase2",
      color: "#2563eb",
      roleTag: "Body 2 Opener",
      description: "Cellulose is chemically processed in a plant to form sugars.",
      modelSentence: "“Next, the extracted cellulose is chemically processed to convert it into sugars.”",
      grammaticalFocus: "Passive + infinitive of purpose ('is processed to convert...').",
      examinerFocus: "Clearly contrast mechanical pre-processing vs chemical processing.",
      metrics: [
        { label: "Input", value: "Cellulose" },
        { label: "Output", value: "Sugars" }
      ],
      visualRef: { kind: "process_diagram", stageIds: ["processing"] }
    },
    {
      id: "feat-ethanol",
      number: "05",
      shortTitle: "Microbes → Ethanol",
      shortSubtitle: "Fermentation creates fuel",
      title: "Stage 05: Microbes Added → Ethanol",
      category: "Body 2 • Biological Step",
      groupId: "phase2",
      color: "#7c3aed",
      roleTag: "Final Product",
      description: "Microbes are added to sugars, producing liquid ethanol.",
      modelSentence: "“Microbes are then added to these sugars, transforming them into liquid ethanol.”",
      grammaticalFocus: "Present passive + participle result ('transforming them into...').",
      examinerFocus: "Name both the catalyst ('microbes') and end fuel ('ethanol').",
      metrics: [
        { label: "Catalyst", value: "Microbes" },
        { label: "Output", value: "Ethanol" }
      ],
      visualRef: { kind: "process_diagram", stageIds: ["fermentation"] }
    },
    {
      id: "feat-co2-loop",
      number: "06",
      shortTitle: "Transport → CO₂ Loop",
      shortSubtitle: "Cars, trucks, planes → CO₂",
      title: "Stage 06: Fuel Use & CO₂ Return Cycle",
      category: "Body 2 • Loop Closure",
      groupId: "phase2",
      color: "#dc2626",
      roleTag: "Closes Cycle",
      description: "Cars, trucks & planes burn ethanol, releasing CO₂ back to plants.",
      modelSentence: "“Burning ethanol in cars, trucks, and planes releases CO₂ that plants reabsorb.”",
      grammaticalFocus: "Gerund subject ('Burning ethanol...') + cyclical return clause.",
      examinerFocus: "Name all 3 vehicles (cars, trucks, planes) and close the CO₂ loop!",
      metrics: [
        { label: "Vehicles", value: "Cars · Trucks · Planes" },
        { label: "Loop", value: "CO₂ → Stage 01" }
      ],
      visualRef: { kind: "process_diagram", stageIds: ["transport-co2"] }
    }
  ],

  mindmap: {
    title: "Biofuel Ethanol Cycle — Intro to Body 2 One-Liner Map",
    badge: "Closed-Loop Carbon Cycle",
    branches: [
      {
        id: "branch-phase1",
        title: "Body 1: Growth, Harvesting & Cellulose (Stages 1–3)",
        badge: "Natural + Mechanical",
        color: "#16a34a",
        borderColor: "#bbf7d0",
        bgLight: "#f0fdf4",
        summary: "Plants absorb sunlight & CO₂, are harvested by tractor, and shredded into cellulose.",
        correlationNote: "Switch cleanly from Active (plants grow) to Passive (is harvested & pre-processed).",
        pieces: [
          {
            label: "Sunlight + CO₂",
            value: "Stage 01",
            detail: "Plants & trees absorb energy from sunlight and CO₂ to grow.",
            band9Application: "“Plants and trees absorb energy from sunlight and carbon dioxide to grow.”"
          },
          {
            label: "Harvesting",
            value: "Stage 02",
            detail: "Mature vegetation is cut mechanically using tractors.",
            band9Application: "“Once mature, this vegetation is harvested mechanically using tractors.”"
          },
          {
            label: "Pre-processing",
            value: "Cellulose",
            detail: "Shredding machine breaks biomass down to extract fibrous cellulose.",
            band9Application: "“The collected biomass undergoes pre-processing to extract fibrous cellulose.”"
          }
        ]
      },
      {
        id: "branch-phase2",
        title: "Body 2: Sugars, Ethanol, Transport & CO₂ Loop (Stages 4–6)",
        badge: "Chemical + Bio + Loop",
        color: "#2563eb",
        borderColor: "#bfdbfe",
        bgLight: "#eff6ff",
        summary: "Cellulose becomes sugars, microbes produce ethanol, vehicles burn it, and CO₂ returns.",
        correlationNote: "Name all 3 vehicles (cars, trucks, planes) and explicitly close the CO₂ loop.",
        pieces: [
          {
            label: "Lab Processing",
            value: "Sugars",
            detail: "Cellulose is chemically processed inside a refinery to form sugars.",
            band9Application: "“The extracted cellulose is chemically processed to convert it into sugars.”"
          },
          {
            label: "Microbes Added",
            value: "Ethanol",
            detail: "Microorganisms ferment sugars into liquid ethanol biofuel.",
            band9Application: "“Microbes are added to these sugars, transforming them into liquid ethanol.”"
          },
          {
            label: "Transport → CO₂",
            value: "Loop Closes",
            detail: "Cars, trucks & planes burn ethanol, releasing CO₂ reabsorbed by plants.",
            band9Application: "“Burning ethanol releases CO₂ back into the air, where plants reabsorb it.”"
          }
        ]
      }
    ]
  },

  flashcards: [
    {
      id: 1,
      category: "Overview Hook",
      badgeColor: "#16a34a",
      question: "What makes this biofuel diagram a CLOSED-LOOP cycle rather than a linear process?",
      answerTitle: "CO₂ Exhaust Returns to Stage 01",
      bulletPoints: [
        "Burning ethanol in cars, trucks, and planes emits carbon dioxide.",
        "Growing plants and trees reabsorb that CO₂ alongside sunlight, restarting the loop."
      ],
      band9Phrase: "“Crucially, the carbon dioxide emitted when vehicles burn ethanol is reabsorbed by growing plants and trees, enabling the cycle to repeat indefinitely.”"
    },
    {
      id: 2,
      category: "Active vs Passive",
      badgeColor: "#2563eb",
      question: "When must you use ACTIVE voice vs PASSIVE voice in this process?",
      answerTitle: "Active for Nature · Passive for Industry",
      bulletPoints: [
        "Natural step: Plants and trees grow / absorb sunlight (ACTIVE).",
        "Industrial steps: Vegetation is harvested / cellulose is processed / microbes are added (PASSIVE)."
      ],
      band9Phrase: "“Plants and trees absorb energy from sunlight and carbon dioxide to grow, before being harvested mechanically by tractors.”"
    },
    {
      id: 3,
      category: "Body Split",
      badgeColor: "#0d9488",
      question: "Where is the cleanest logical split between Body 1 and Body 2?",
      answerTitle: "Split Right at Cellulose",
      bulletPoints: [
        "Body 1: Sunlight/CO₂ → Plants grow → Harvesting → Pre-processing → Cellulose.",
        "Body 2: Chemical Processing → Sugars → Microbes added → Ethanol → Transport & CO₂ return."
      ],
      band9Phrase: "“In the subsequent industrial phase, the extracted cellulose is chemically processed inside a refinery facility to convert it into sugars.”"
    },
    {
      id: 4,
      category: "Pre-processing vs Processing",
      badgeColor: "#7c3aed",
      question: "How do you clearly distinguish 'Pre-processing' from 'Processing'?",
      answerTitle: "Mechanical Shredding vs Chemical Breakdown",
      bulletPoints: [
        "Pre-processing uses a physical shredding machine to produce cellulose fragments.",
        "Processing uses laboratory/refinery chemistry to break cellulose down into sugars."
      ],
      band9Phrase: "“The collected biomass undergoes mechanical pre-processing to extract cellulose, which is then chemically processed into sugars.”"
    },
    {
      id: 5,
      category: "Biological Catalyst",
      badgeColor: "#d97706",
      question: "How do you report the 'Microbes added' stage accurately?",
      answerTitle: "Microbial Fermentation → Ethanol",
      bulletPoints: [
        "Microbes (microorganisms) are added directly to the sugars.",
        "This biological reaction converts sugars into finished liquid ethanol."
      ],
      band9Phrase: "“Microbes are then added to these sugars, triggering fermentation that transforms them into liquid ethanol.”"
    },
    {
      id: 6,
      category: "Transport Coverage",
      badgeColor: "#dc2626",
      question: "Which three vehicles MUST be named in Body 2 for Band 9 Task Achievement?",
      answerTitle: "Cars, Trucks & Aeroplanes",
      bulletPoints: [
        "Never write just 'vehicles'—list all three shown: cars, trucks (lorries), and aeroplanes.",
        "Link all three directly to the carbon dioxide return arrow."
      ],
      band9Phrase: "“Once produced, the ethanol is used to power various forms of transport, including cars, trucks, and aeroplanes.”"
    }
  ],

  vocabSectionTitle: "Cyclical Biofuel Process & Passive-Voice Lexicon",
  vocabSectionSubtitle: "Band 8–9 vocabulary for photosynthesis, mechanical shredding, chemical conversion, and closed-loop carbon cycles",
  vocabulary: [
    {
      word: "Cyclical Process",
      phonetic: "/ˈsaɪ.klɪ.kəl ˈprəʊ.ses/",
      meaning: "A continuous sequence of stages whose final output feeds back into the start.",
      example: "The diagram illustrates the cyclical process by which ethanol biofuel is produced."
    },
    {
      word: "Closed-Loop Cycle",
      phonetic: "/kləʊzd luːp ˈsaɪ.kəl/",
      meaning: "A self-sustaining system in which emissions or outputs are recycled back as inputs.",
      example: "Overall, ethanol production operates as a continuous, closed-loop cycle."
    },
    {
      word: "Biomass",
      phonetic: "/ˈbaɪ.əʊ.mæs/",
      meaning: "Organic plant and tree matter harvested to generate renewable biofuel.",
      example: "The harvested biomass undergoes pre-processing in a shredding machine."
    },
    {
      word: "Undergo Pre-processing",
      phonetic: "/ˌʌn.dəˈɡəʊ priːˈprəʊ.ses.ɪŋ/",
      meaning: "To pass through an initial mechanical preparation step before chemical treatment.",
      example: "Collected crops undergo pre-processing to extract fibrous cellulose."
    },
    {
      word: "Extract Cellulose",
      phonetic: "/ɪkˈstrækt ˈsel.jʊ.ləʊs/",
      meaning: "To separate tough fibrous plant walls from shredded vegetation.",
      example: "Mechanical shredding breaks plant matter down to extract cellulose."
    },
    {
      word: "Chemically Processed",
      phonetic: "/ˈkem.ɪ.kli ˈprəʊ.sest/",
      meaning: "Treated with industrial chemical reactions to alter molecular structure.",
      example: "The extracted cellulose is chemically processed to convert it into sugars."
    },
    {
      word: "Microbial Fermentation",
      phonetic: "/maɪˈkrəʊ.bi.əl ˌfɜː.menˈteɪ.ʃən/",
      meaning: "Biological conversion of sugars into ethanol triggered by adding microbes.",
      example: "Adding microbes triggers fermentation that converts sugars into liquid ethanol."
    },
    {
      word: "Reabsorb",
      phonetic: "/ˌriː.əbˈzɔːb/",
      meaning: "To take back in again (e.g., plants absorbing emitted carbon dioxide).",
      example: "Emitted carbon dioxide is reabsorbed by growing plants and trees."
    },
    {
      word: "Emit / Release",
      phonetic: "/ɪˈmɪt/",
      meaning: "To discharge gas or exhaust into the atmosphere during fuel combustion.",
      example: "Burning ethanol in cars, trucks, and planes emits carbon dioxide into the air."
    },
    {
      word: "Indefinitely",
      phonetic: "/ɪnˈdef.ɪ.nət.li/",
      meaning: "Continuously without a fixed end point as a repeating cycle.",
      example: "Reabsorbing CO₂ enables the biofuel production cycle to repeat indefinitely."
    }
  ],

  introduction: {
    sample:
      "The diagram illustrates the cyclical process by which the biofuel ethanol is manufactured from plant matter and subsequently consumed as transport fuel.",
    badge: "Present Simple Passive · 1 Crisp Sentence",
    architectureTitle: "4-Element Cyclical Process Introduction",
    elements: [
      {
        num: 1,
        label: "Visual Verb",
        detail: "Paraphrase 'shows' → 'illustrates the cyclical process by which...'."
      },
      {
        num: 2,
        label: "Product & Source",
        detail: "Upgrade 'how ethanol is made' → 'the biofuel ethanol is manufactured from plant matter'."
      },
      {
        num: 3,
        label: "End Use Scope",
        detail: "Include 'and subsequently consumed as transport fuel' to capture the full diagram."
      },
      {
        num: 4,
        label: "Present Tense Lock",
        detail: "No dates exist—stay strictly in Present Simple throughout the entire report."
      }
    ]
  },

  overview: {
    sample:
      "Overall, ethanol production is a continuous, closed-loop cycle combining natural growth, mechanical harvesting, chemical processing, and microbial fermentation. Crucially, the carbon dioxide emitted when vehicles burn ethanol is reabsorbed by growing plants and trees, enabling the cycle to repeat indefinitely.",
    badge: "Closed Loop + 4 Process Types Named",
    architectureTitle: "2-Pillar Cyclical Process Overview",
    pillars: [
      {
        num: 1,
        label: "Nature of the Process",
        detail: "Continuous closed-loop cycle combining natural, mechanical, chemical, and biological stages."
      },
      {
        num: 2,
        label: "How the Loop Closes",
        detail: "CO₂ emitted by vehicles burning ethanol is reabsorbed by growing plants, repeating indefinitely."
      }
    ]
  },

  groupingSubtitle:
    "The diagram divides naturally into two balanced halves right at Cellulose: raw plant growth & mechanical prep (Body 1) versus lab chemistry, fermentation, transport combustion & CO₂ return (Body 2).",
  groupingStrategies: [
    {
      id: "biomass-vs-refining",
      title: "Strategy A: Growth → Cellulose (Body 1) + Sugars → Ethanol → CO₂ Return (Body 2) (Recommended)",
      subtitle: "Body 1: Sunlight/CO₂ → Plants Grow → Harvest → Pre-processing → Cellulose • Body 2: Processing → Sugars → Microbes → Ethanol → Transport → CO₂",
      badge: "Band 9 Recommended",
      isRecommended: true,
      accentColor: "#16a34a",
      body1: {
        title: "Body 1: Natural Growth, Harvesting & Cellulose Extraction",
        wordCount: 55,
        summary: "Covers natural inputs (sunlight + CO₂), plant/tree growth, tractor harvesting, and mechanical pre-processing into cellulose.",
        bullets: [
          { lead: "Natural Start", text: "Plants and trees absorb sunlight and CO₂ to grow (active voice)." },
          { lead: "Harvest & Prep", text: "Tractor harvests vegetation → shredder pre-processes biomass into cellulose." }
        ],
        excerpt:
          "The cycle begins naturally as plants and trees absorb energy from sunlight and carbon dioxide in order to grow. Once mature, this vegetation is harvested mechanically..."
      },
      body2: {
        title: "Body 2: Chemical Processing, Fermentation, Fuel Use & CO₂ Loop",
        wordCount: 75,
        summary: "Traces cellulose → sugars → microbes added → ethanol → cars, trucks & planes → CO₂ reabsorbed to restart the cycle.",
        bullets: [
          { lead: "Lab & Microbes", text: "Cellulose chemically processed into sugars → microbes ferment sugars into ethanol." },
          { lead: "Fuel & Loop Closure", text: "Powers cars, trucks & aeroplanes → emits CO₂ back to plants." }
        ],
        excerpt:
          "In the subsequent industrial phase, the extracted cellulose is chemically processed inside a refinery facility to convert it into sugars..."
      }
    },
    {
      id: "production-vs-consumption",
      title: "Strategy B: Full Ethanol Manufacture (Body 1) + Fuel Use & Carbon Return (Body 2)",
      subtitle: "Body 1: Growth through Fermentation to Ethanol • Body 2: Transport Combustion & Atmospheric CO₂ Cycle",
      badge: "Alternative",
      accentColor: "#2563eb",
      body1: {
        title: "Body 1: From Sunlight to Liquid Ethanol",
        wordCount: 82,
        summary: "Groups all manufacturing stages (growth, harvest, pre-processing, cellulose, processing, sugars, microbes → ethanol) together.",
        bullets: [
          { lead: "Pros", text: "Keeps every production step inside one chronological paragraph." },
          { lead: "Watch-out", text: "Body 2 can feel slightly short unless transport and CO₂ return are developed fully." }
        ],
        excerpt:
          "Ethanol manufacture starts when plants absorb sunlight and CO₂, are harvested, pre-processed into cellulose, refined into sugars, and fermented with microbes..."
      },
      body2: {
        title: "Body 2: Transport Consumption & CO₂ Reabsorption",
        wordCount: 48,
        summary: "Focuses exclusively on cars, trucks, and aeroplanes burning ethanol and returning carbon dioxide to plants.",
        bullets: [
          { lead: "Transport Trio", text: "Ethanol fuels road vehicles (cars, trucks) and aviation (aeroplanes)." },
          { lead: "Carbon Return", text: "Exhaust CO₂ rises back into the atmosphere for plants to absorb again." }
        ],
        excerpt:
          "Once manufactured, ethanol serves as fuel for cars, trucks, and aeroplanes, releasing carbon dioxide that restarts plant growth..."
      }
    }
  ],

  body1: {
    badge: "Body 1 — Growth to Cellulose (Stages 1–3)",
    heading: "Deconstructing Body Paragraph 1: Natural Growth & Mechanical Preparation",
    subtitle:
      "Blend active voice for natural plant growth with crisp present-simple passive voice for mechanical harvesting and shredding.",
    modelBadge: "Natural + Mechanical",
    clusters: [
      {
        title: "1. Natural Growth (Active)",
        badge: "Sunlight + CO₂",
        color: "#16a34a",
        highlightLabel: "Grammar Alert",
        highlightValue: "Active Voice ('absorb', 'grow')",
        analysisLabel: "Smartboard Strategy",
        analysisText: "Open with 'The cycle begins naturally as plants and trees absorb energy from sunlight and carbon dioxide to grow.'"
      },
      {
        title: "2. Mechanical Harvesting",
        badge: "Tractor",
        color: "#15803d",
        highlightLabel: "Voice Pivot",
        highlightValue: "Passive ('is harvested')",
        analysisLabel: "Smooth Link",
        analysisText: "Bridge with 'Once mature,' before shifting cleanly into passive voice for tractor harvesting."
      },
      {
        title: "3. Pre-processing → Cellulose",
        badge: "Shredder",
        color: "#0d9488",
        highlightLabel: "Intermediate Output",
        highlightValue: "Fibrous Cellulose",
        analysisLabel: "Clean Cut-Off",
        analysisText: "End Body 1 right at Cellulose so Body 2 opens dramatically inside the chemical lab."
      }
    ],
    blueprintTitle: "3-Sentence Flow for Body 1",
    sentenceBlueprint: [
      {
        step: 1,
        label: "Natural Input & Growth (Active)",
        quote: "“The cycle begins naturally as plants and trees absorb energy from sunlight and carbon dioxide in order to grow.”"
      },
      {
        step: 2,
        label: "Mechanical Harvesting (Passive)",
        quote: "“Once mature, this vegetation is harvested mechanically using agricultural machinery such as tractors.”"
      },
      {
        step: 3,
        label: "Pre-processing → Cellulose",
        quote: "“The collected biomass then undergoes pre-processing in a shredding machine, which breaks the plant matter down into small fragments to extract fibrous cellulose.”"
      }
    ]
  },

  modelAnalysisHeading: "Cyclical Biofuel Process Analysis & Band 9 Model Report",
  phrasingBankTitle: "Band 9 Process Sequencing & Active/Passive Phrasing Bank",
  phrasingGroups: [
    {
      title: "Natural Entry & Voice Pivot",
      items: [
        "The cycle begins naturally as plants and trees absorb energy from sunlight and carbon dioxide",
        "Once mature, this vegetation is harvested mechanically using agricultural machinery",
        "undergoes pre-processing in a shredding machine... to extract fibrous cellulose"
      ]
    },
    {
      title: "Chemical & Microbial Conversion",
      items: [
        "In the subsequent industrial phase, the extracted cellulose is chemically processed",
        "Microbes are then added to these sugars, triggering fermentation that transforms them into",
        "Once produced, the ethanol is used to power various forms of transport"
      ]
    },
    {
      title: "Closing the Carbon Loop",
      items: [
        "Burning this fuel releases carbon dioxide back into the atmosphere",
        "where it is again absorbed by plants and trees to restart the process",
        "enabling the cycle to repeat indefinitely"
      ]
    }
  ],

  modelAnswer: {
    wordCount: 192,
    paragraphs: [
      {
        id: "intro",
        title: "Paragraph 1 — Introduction",
        wordCount: 22,
        badges: ["Present Simple Passive", "Cyclical Scope", "1 Sentence"],
        text: "The diagram illustrates the cyclical process by which the biofuel ethanol is manufactured from plant matter and subsequently consumed as transport fuel."
      },
      {
        id: "overview",
        title: "Paragraph 2 — Macro Overview",
        wordCount: 40,
        badges: ["Closed-Loop Cycle", "4 Stage Types", "CO₂ Return Highlighted"],
        text: "Overall, ethanol production is a continuous, closed-loop cycle combining natural growth, mechanical harvesting, chemical processing, and microbial fermentation. Crucially, the carbon dioxide emitted when vehicles burn ethanol is reabsorbed by growing plants and trees, enabling the cycle to repeat indefinitely."
      },
      {
        id: "body1",
        title: "Paragraph 3 — Body 1 (Natural Growth, Harvesting & Cellulose)",
        wordCount: 55,
        badges: ["Active → Passive Pivot", "Tractor Harvesting", "Cellulose Endpoint"],
        text: "The cycle begins naturally as plants and trees absorb energy from sunlight and carbon dioxide in order to grow. Once mature, this vegetation is harvested mechanically using agricultural machinery such as tractors. The collected biomass then undergoes pre-processing in a shredding machine, which breaks the plant matter down into small fragments to extract fibrous cellulose."
      },
      {
        id: "body2",
        title: "Paragraph 4 — Body 2 (Processing, Fermentation, Vehicles & CO₂ Loop)",
        wordCount: 75,
        badges: ["Sugars + Microbes", "Cars · Trucks · Planes", "Cycle Closes"],
        text: "In the subsequent industrial phase, the extracted cellulose is chemically processed inside a refinery facility to convert it into sugars. Microbes are then added to these sugars, triggering fermentation that transforms them into liquid ethanol. Once produced, the ethanol is used to power various forms of transport, including cars, trucks, and aeroplanes. Burning this fuel releases carbon dioxide back into the atmosphere, where it is again absorbed by plants and trees to restart the process."
      }
    ]
  },

  connectorsHeading: "Cyclical Process Sequencers & Cause-Result Linkers",
  connectorsSubtitle:
    "Natural sequencing transitions that eliminate repetitive 'First... Then... Next...' chains in process diagrams.",
  connectorBadgeLabel: "Process Sequencer",
  connectors: [
    {
      phrase: "The cycle begins naturally as",
      purpose: "Opens a cyclical natural-plus-industrial process with active voice.",
      example: "The cycle begins naturally as plants and trees absorb energy from sunlight and carbon dioxide."
    },
    {
      phrase: "Once mature,",
      purpose: "Bridges Stage 1 (growth) directly into Stage 2 (harvesting) cleanly.",
      example: "Once mature, this vegetation is harvested mechanically using tractors."
    },
    {
      phrase: "In the subsequent industrial phase,",
      purpose: "Signals the Body 2 transition from agricultural prep into chemical refining.",
      example: "In the subsequent industrial phase, the extracted cellulose is chemically processed into sugars."
    },
    {
      phrase: "triggering ... that transforms them into",
      purpose: "Shows cause-and-effect smoothly during microbial fermentation.",
      example: "Microbes are then added to these sugars, triggering fermentation that transforms them into liquid ethanol."
    },
    {
      phrase: "Once produced,",
      purpose: "Moves smoothly from manufacturing output (ethanol) into end-use transport.",
      example: "Once produced, the ethanol is used to power cars, trucks, and aeroplanes."
    },
    {
      phrase: "where it is again absorbed ... to restart the process",
      purpose: "Closes a cyclical diagram explicitly so the examiner sees complete loop awareness.",
      example: "Burning this fuel releases CO₂ back into the atmosphere, where it is again absorbed by plants to restart the process."
    }
  ]
};
