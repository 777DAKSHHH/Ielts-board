import type { Task1Lesson } from "../../../types/task1Universal";

export const PROCESS_DIAGRAM_DEMO_LESSON: Task1Lesson = {
  id: "process-pet-recycling-demo",
  title: "Closed-Loop Recycling of Plastic (PET) Bottles",
  shortTitle: "PET Recycling (Process)",
  questionType: "process_diagram",
  questionTypeLabel: "Process Diagram",
  examSource: "IELTS Smart Board Demonstration Lesson",
  isDemonstration: true,
  unit: "6 sequential closed-loop stages",
  promptText:
    "The diagram below illustrates the closed-loop recycling process by which used plastic (PET) bottles are transformed into new bottles.\n\nSummarise the information by selecting and reporting the main features, and make comparisons where relevant.\n\nWrite at least 150 words.",
  promptParameters: [
    { label: "Format", value: "Cyclical Man-Made Process Diagram" },
    { label: "Stage Count", value: "6 Distinct Stages (Closed Loop)" },
    { label: "Core Grammar", value: "Present Simple Passive Voice" },
    { label: "Natural Split", value: "Preparation (1–3) vs Re-Manufacturing (4–6)" }
  ],

  audio: {
    heading: "Listen First: Six-Stage Closed-Loop Plastic Bottle Recycling",
    subtitle:
      "Play the audio briefing before looking at the process diagram. Note how the 6 stages divide cleanly into raw-material preparation (sorting, shredding, melting) and remanufacturing (pelletising, blow-moulding, retail return).",
    sources: [],
    clueScript:
      "This process diagram illustrates a six-stage cyclical system through which discarded PET plastic bottles are continuously remanufactured into new bottles. In the first half of the cycle, used bottles are collected and sorted optically, washed and shredded into clean flakes, and then heated in an extruder at two hundred and sixty degrees Celsius until molten. In the second half, the molten resin is cooled in a water bath and cut into uniform pellets, reheated and blow-moulded into fresh bottles, and finally filled and distributed to shops before consumers return empty bottles to begin the loop again."
  },

  visual: {
    kind: "process_diagram",
    title: "Closed-Loop PET Bottle Recycling Flow (6 Stages)",
    flowType: "cyclical",
    cycleNote:
      "After retail consumption at Stage 06, empty bottles are deposited in recycling bins and returned directly to Stage 01 (Collection & Sorting).",
    stages: [
      {
        id: "collection",
        stageNumber: 1,
        title: "Collection & Optical Sorting",
        shortLabel: "Sort",
        equipment: "Optical Sorting Belt",
        inputs: ["Used PET bottles"],
        outputs: ["Sorted clear bottles"],
        passiveVerb: "are collected and sorted",
        actionSummary: "Discarded bottles are gathered from recycling bins and separated by colour and resin type on an optical conveyor.",
        color: "#2563eb"
      },
      {
        id: "washing",
        stageNumber: 2,
        title: "Washing & Shredding",
        shortLabel: "Shred",
        equipment: "Industrial Washer & Shredder",
        inputs: ["Sorted clear bottles"],
        outputs: ["Clean PET flakes"],
        passiveVerb: "are washed and shredded",
        actionSummary: "Labels and residue are stripped in hot detergent baths before bottles are ground into small, uniform plastic flakes.",
        color: "#0284c7"
      },
      {
        id: "melting",
        stageNumber: 3,
        title: "Thermal Extrusion & Melting",
        shortLabel: "Melt",
        equipment: "Thermal Extruder (260°C)",
        inputs: ["Clean PET flakes"],
        outputs: ["Molten PET resin"],
        passiveVerb: "are heated and melted",
        actionSummary: "Clean flakes are fed into a heated extruder at 260°C and filtered into purified molten resin.",
        color: "#d97706"
      },
      {
        id: "pelletising",
        stageNumber: 4,
        title: "Cooling & Pelletising",
        shortLabel: "Pelletise",
        equipment: "Water Bath & Pelletiser",
        inputs: ["Molten PET resin"],
        outputs: ["Recycled PET pellets"],
        passiveVerb: "is cooled and cut",
        actionSummary: "Molten strands are rapidly solidified in a cold water bath and sliced into uniform recycled pellets.",
        color: "#7c3aed"
      },
      {
        id: "moulding",
        stageNumber: 5,
        title: "Injection Blow-Moulding",
        shortLabel: "Mould",
        equipment: "Blow-Moulding Press",
        inputs: ["Recycled PET pellets"],
        outputs: ["New PET bottles"],
        passiveVerb: "are reheated and moulded",
        actionSummary: "Recycled pellets are softened and expanded with compressed air inside steel moulds to form new bottles.",
        color: "#059669"
      },
      {
        id: "distribution",
        stageNumber: 6,
        title: "Filling, Retail & Loop Return",
        shortLabel: "Return",
        equipment: "Bottling Plant & Bins",
        inputs: ["New PET bottles"],
        outputs: ["Returned bottles → Stage 01"],
        passiveVerb: "are filled and distributed",
        actionSummary: "Finished bottles are filled with beverages, sold in shops, and placed back into recycling bins to restart the cycle.",
        color: "#0f766e"
      }
    ],
    edges: [
      { fromId: "collection", toId: "washing", label: "Conveyor" },
      { fromId: "washing", toId: "melting", label: "Clean Flakes" },
      { fromId: "melting", toId: "pelletising", label: "Molten Resin" },
      { fromId: "pelletising", toId: "moulding", label: "Raw Pellets" },
      { fromId: "moulding", toId: "distribution", label: "New Bottles" },
      { fromId: "distribution", toId: "collection", label: "Cycle Restarts" }
    ]
  },

  featureGroups: [
    { id: "prep", label: "Phase 1: Prep (Stages 1–3)", color: "#2563eb", bgLight: "#eff6ff", borderColor: "#bfdbfe" },
    { id: "remanufacture", label: "Phase 2: Remould (Stages 4–6)", color: "#059669", bgLight: "#ecfdf5", borderColor: "#a7f3d0" }
  ],

  features: [
    {
      id: "stage-collection",
      number: "01",
      shortTitle: "Collection & Sorting",
      shortSubtitle: "Optical Belt Separation",
      title: "Stage 01: Collection & Optical Sorting",
      category: "Phase 1: Material Recovery",
      groupId: "prep",
      color: "#2563eb",
      roleTag: "Cycle Entry Point",
      description:
        "Used PET bottles are collected from municipal recycling bins and conveyed across an optical sorting belt that separates clear recyclable bottles from contaminants.",
      modelSentence:
        "“The cycle begins when discarded plastic bottles are collected from recycling bins and sorted optically by material and colour.”",
      grammaticalFocus: "Present simple passive ('are collected... and sorted') — mandatory for man-made industrial processes.",
      examinerFocus: "Avoid naming human workers; keep the material ('discarded plastic bottles') as the grammatical subject.",
      metrics: [
        { label: "Equipment", value: "Optical Sorting Belt" },
        { label: "Output", value: "Sorted clear bottles" }
      ],
      visualRef: { kind: "process_diagram", stageIds: ["collection"] }
    },
    {
      id: "stage-washing",
      number: "02",
      shortTitle: "Washing & Shredding",
      shortSubtitle: "Clean Plastic Flakes",
      title: "Stage 02: Washing & Mechanical Shredding",
      category: "Phase 1: Preparation",
      groupId: "prep",
      color: "#0284c7",
      roleTag: "Decontamination",
      description:
        "Once sorted, the bottles are thoroughly washed to remove labels and residue, then mechanically shredded into clean, uniform PET flakes.",
      modelSentence:
        "“Once separated, the bottles are thoroughly washed to remove adhesive labels before being shredded into small, uniform plastic flakes.”",
      grammaticalFocus: "Passive participle ('Once separated,') + passive gerund ('before being shredded into...').",
      examinerFocus: "Combining two sub-actions (washing + shredding) prevents choppy 'Then... Next...' sentences.",
      metrics: [
        { label: "Equipment", value: "Washer & Shredder" },
        { label: "Output", value: "Clean PET flakes" }
      ],
      visualRef: { kind: "process_diagram", stageIds: ["washing"] }
    },
    {
      id: "stage-melting",
      number: "03",
      shortTitle: "Extrusion (260°C)",
      shortSubtitle: "Flakes → Molten Resin",
      title: "Stage 03: Thermal Extrusion & Melting at 260°C",
      category: "Phase 1: State Change",
      groupId: "prep",
      color: "#d97706",
      roleTag: "Key Physical Transformation",
      description:
        "The clean flakes are fed into a thermal extruder operating at 260°C, where they are melted and filtered into purified liquid PET resin.",
      modelSentence:
        "“These clean flakes are subsequently fed into a thermal extruder heated to 260°C, where they are melted into purified molten resin.”",
      grammaticalFocus: "Relative location clause ('heated to 260°C, where they are melted into...').",
      examinerFocus: "Explicitly reporting process parameters like '260°C' demonstrates complete visual accuracy.",
      metrics: [
        { label: "Temperature", value: "260°C Extruder" },
        { label: "Output", value: "Molten PET resin" }
      ],
      visualRef: { kind: "process_diagram", stageIds: ["melting"] }
    },
    {
      id: "stage-pelletising",
      number: "04",
      shortTitle: "Cooling & Pelletising",
      shortSubtitle: "Resin → Raw Pellets",
      title: "Stage 04: Rapid Cooling & Pelletising",
      category: "Phase 2: Re-Solidification",
      groupId: "remanufacture",
      color: "#7c3aed",
      roleTag: "Intermediate Feedstock",
      description:
        "Next, the molten resin is passed through a cold water bath to solidify rapidly and is cut by a pelletiser into standardised recycled PET pellets.",
      modelSentence:
        "“In the remanufacturing phase, the molten resin is rapidly cooled in a water bath and sliced into uniform recycled pellets.”",
      grammaticalFocus: "Topic-shift marker ('In the remanufacturing phase,') + compound passive predicate ('is rapidly cooled... and sliced').",
      examinerFocus: "Marks the exact transition between Body 1 (raw preparation) and Body 2 (remanufacturing).",
      metrics: [
        { label: "Equipment", value: "Water Bath & Pelletiser" },
        { label: "Output", value: "Recycled PET pellets" }
      ],
      visualRef: { kind: "process_diagram", stageIds: ["pelletising"] }
    },
    {
      id: "stage-moulding",
      number: "05",
      shortTitle: "Blow-Moulding",
      shortSubtitle: "Pellets → New Bottles",
      title: "Stage 05: Injection Blow-Moulding",
      category: "Phase 2: Shaping",
      groupId: "remanufacture",
      color: "#059669",
      roleTag: "Product Fabrication",
      description:
        "The recycled pellets are reheated and shaped inside a blow-moulding press using compressed air to fabricate brand-new PET bottles.",
      modelSentence:
        "“Following this, the pellets are reheated and expanded inside a blow-moulding press to manufacture brand-new plastic bottles.”",
      grammaticalFocus: "Sequencing prepositional phrase ('Following this,') + purpose infinitive ('to manufacture...').",
      examinerFocus: "Clearly shows how intermediate pellets become finished containers.",
      metrics: [
        { label: "Equipment", value: "Blow-Moulding Press" },
        { label: "Output", value: "New PET bottles" }
      ],
      visualRef: { kind: "process_diagram", stageIds: ["moulding"] }
    },
    {
      id: "stage-distribution",
      number: "06",
      shortTitle: "Retail & Loop Return",
      shortSubtitle: "Closes the 6-Stage Cycle",
      title: "Stage 06: Filling, Retail Distribution & Loop Closure",
      category: "Phase 2: Cyclical Return",
      groupId: "remanufacture",
      color: "#0f766e",
      roleTag: "Restarts Stage 01",
      description:
        "Finally, the newly moulded bottles are filled at a bottling plant, distributed to retail stores, and—once consumed—returned to recycling bins so the cycle begins anew.",
      modelSentence:
        "“Finally, the newly formed bottles are filled and distributed to retailers, after which used containers are deposited back into recycling bins, allowing the closed-loop cycle to repeat.”",
      grammaticalFocus: "Non-finite result clause ('allowing the closed-loop cycle to repeat') explicitly closing the diagram.",
      examinerFocus: "For cyclical diagrams, ALWAYS explicitly state how the final stage reconnects to Stage 1.",
      metrics: [
        { label: "Final Step", value: "Bottling & Retail" },
        { label: "Loop Return", value: "Returns to Stage 01" }
      ],
      visualRef: { kind: "process_diagram", stageIds: ["distribution"] }
    }
  ],

  vocabSectionTitle: "Industrial Process & Passive Voice Lexicon",
  vocabSectionSubtitle: "Band 9 process verbs, state-change vocabulary, and sequencing phrases",
  vocabulary: [
    {
      word: "Closed-Loop Cycle",
      meaning: "A continuous circular process in which used outputs return as raw inputs.",
      example: "PET bottle recycling operates as a six-stage closed-loop cycle."
    },
    {
      word: "Sorted Optically",
      meaning: "Separated automatically using optical sensors on a conveyor belt.",
      example: "Collected bottles are sorted optically to isolate clear PET plastic."
    },
    {
      word: "Shredded into Flakes",
      meaning: "Cut mechanically into tiny uniform pieces prior to heating.",
      example: "Washed bottles are shredded into clean plastic flakes before extrusion."
    },
    {
      word: "Thermal Extruder",
      meaning: "Heated industrial machinery that melts and forces polymer through a die.",
      example: "Flakes enter a thermal extruder at 260°C to produce molten PET resin."
    },
    {
      word: "Solidify Rapidly",
      meaning: "To harden quickly from liquid to solid state through cooling.",
      example: "Molten strands solidify rapidly when passed through a cold water bath."
    },
    {
      word: "Pelletised",
      meaning: "Cut into small, uniform granules ready for moulding.",
      example: "Once cooled, the solidified plastic is pelletised into uniform feedstock."
    },
    {
      word: "Blow-Moulded",
      meaning: "Shaped into hollow containers by expanding softened plastic with air inside a mould.",
      example: "Recycled pellets are reheated and blow-moulded into new beverage bottles."
    },
    {
      word: "Begin Anew",
      meaning: "To start a recurring cycle over again from its opening stage.",
      example: "Returned bottles re-enter collection bins, allowing the cycle to begin anew."
    }
  ],

  introduction: {
    sample:
      "The diagram illustrates the cyclical industrial process through which discarded PET plastic bottles are collected, reprocessed, and manufactured back into new bottles.",
    badge: "Cyclical Process Scope",
    architectureTitle: "4-Element Process Introduction Architecture",
    elements: [
      { num: 1, label: "Reporting Verb", detail: "“The diagram illustrates...” introduces a schematic flowchart cleanly." },
      { num: 2, label: "Process Type", detail: "Explicitly classifies it as a “cyclical industrial process”." },
      { num: 3, label: "Input & Output", detail: "Names both the starting input ('discarded PET plastic bottles') and end product ('new bottles')." },
      { num: 4, label: "Passive Tone", detail: "Uses passive verbs ('are collected, reprocessed, and manufactured') right from Sentence 1." }
    ]
  },

  overview: {
    sample:
      "Overall, the recycling sequence consists of six continuous stages divided into two main phases: initial material preparation—where used bottles are cleaned, shredded, and melted—and remanufacturing, during which the purified resin is pelletised, remoulded into fresh containers, and ultimately returned to the start of the loop.",
    badge: "6 Stages · 2 Phases · Loop Noted",
    architectureTitle: "3-Check Process Overview Architecture",
    pillars: [
      { num: 1, label: "Total Stages & Flow Type", detail: "States exact stage count (six) and classifies the system as a continuous closed loop." },
      { num: 2, label: "Two-Phase Bifurcation", detail: "Divides the cycle cleanly into Material Preparation (1–3) and Remanufacturing (4–6)." }
    ]
  },

  groupingSubtitle:
    "Always split a process diagram at its clearest physical state change—here, right after Stage 03 when solid flakes become molten resin.",
  groupingStrategies: [
    {
      id: "two-phase-split",
      title: "Strategy A: Preparation (Stages 1–3) vs Remanufacturing (Stages 4–6) (Recommended)",
      subtitle: "Body 1: Sorting, Shredding & Melting • Body 2: Pelletising, Blow-Moulding & Loop Return",
      badge: "Band 9 Recommended",
      isRecommended: true,
      accentColor: "#16a34a",
      body1: {
        title: "Body 1: Recovery & Raw-Material Preparation (Stages 1–3)",
        wordCount: 70,
        summary: "Tracks used bottles from recycling bins through optical sorting, washing/shredding into flakes, and melting at 260°C.",
        bullets: [
          { lead: "Stage 1 (Sort)", text: "Collected bottles are optically sorted by colour and resin type." },
          { lead: "Stage 2 (Wash & Shred)", text: "Labels stripped in hot washes before mechanical shredding into clean flakes." },
          { lead: "Stage 3 (Melt)", text: "Thermal extruder melts flakes at 260°C into purified molten resin." }
        ],
        excerpt:
          "The cycle begins when discarded plastic bottles are collected from recycling bins and sorted optically by colour and material..."
      },
      body2: {
        title: "Body 2: Remanufacturing & Cycle Closure (Stages 4–6)",
        wordCount: 68,
        summary: "Traces molten resin through cooling/pelletising, blow-moulding into new bottles, bottling/retail, and return to Stage 1.",
        bullets: [
          { lead: "Stage 4 (Pelletise)", text: "Molten resin cools in a water bath and is cut into uniform pellets." },
          { lead: "Stage 5 (Blow-Mould)", text: "Pellets are reheated and blow-moulded into fresh bottles." },
          { lead: "Stage 6 (Loop Return)", text: "Filled bottles reach shops before empty bottles return to Stage 1." }
        ],
        excerpt:
          "In the remanufacturing phase, the molten resin is rapidly cooled in a water bath and cut into uniform recycled pellets..."
      }
    }
  ],

  body1: {
    badge: "Body 1 — Stages 01 to 03 (Recovery & Melting)",
    heading: "Deconstructing Body Paragraph 1: Passive Sequencing (Stages 1–3)",
    subtitle:
      "Observe how varied passive connectors ('Once separated,', 'before being shredded', 'subsequently') replace monotonous 'First / Next / Then' chains.",
    modelBadge: "Passive Voice Mastery",
    clusters: [
      {
        title: "1. Stage 01 — Collection & Optical Sorting",
        badge: "Entry Stage",
        color: "#2563eb",
        highlightLabel: "Passive Structure",
        highlightValue: "are collected ... and sorted optically",
        analysisLabel: "Subject Control",
        analysisText: "Keeps 'discarded plastic bottles' as the subject throughout Stages 1–2 for seamless cohesion."
      },
      {
        title: "2. Stage 02 — Washing & Shredding",
        badge: "Combined Clause",
        color: "#0284c7",
        highlightLabel: "Complex Linker",
        highlightValue: "Once separated ... before being shredded",
        analysisLabel: "Grammar Band 9",
        analysisText: "Pairing a past-participle opener with a passive gerund achieves Band 9 Grammatical Range."
      },
      {
        title: "3. Stage 03 — Thermal Extrusion (260°C)",
        badge: "State Change",
        color: "#d97706",
        highlightLabel: "Key Metric",
        highlightValue: "Heated to 260°C → Molten Resin",
        analysisLabel: "End-of-Body Anchor",
        analysisText: "Closes Body 1 cleanly at the exact liquid-resin state transition."
      }
    ],
    blueprintTitle: "3-Sentence Passive Flow for Body 1",
    sentenceBlueprint: [
      {
        step: 1,
        label: "Stage 01 Opener",
        quote: "“The cycle begins when discarded plastic bottles are collected from recycling bins and sorted optically on a conveyor belt by colour and resin type.”"
      },
      {
        step: 2,
        label: "Stage 02 Passive Gerund",
        quote: "“Once separated, the bottles are thoroughly washed to remove labels and residue before being mechanically shredded into clean, uniform plastic flakes.”"
      },
      {
        step: 3,
        label: "Stage 03 Thermal Melting",
        quote: "“These flakes are subsequently fed into a thermal extruder heated to 260°C, where they are melted and filtered into purified molten resin.”"
      }
    ]
  },

  modelAnalysisHeading: "Process Diagram Analysis & Complete Band 9 Model Report",
  phrasingBankTitle: "Band 9 Passive Process & Sequencing Bank",
  phrasingGroups: [
    {
      title: "Opening & Mid-Process Linkers",
      items: [
        "The cycle begins when — natural opening without 'Firstly,'",
        "Once separated, — concise passive participle transition",
        "before being mechanically shredded into — high-band passive gerund"
      ]
    },
    {
      title: "Physical State Transitions",
      items: [
        "heated to 260°C, where they are melted into — embeds technical detail smoothly",
        "rapidly cooled in a water bath and sliced into — links cooling + cutting",
        "reheated and expanded inside a blow-moulding press — precise manufacturing verb"
      ]
    },
    {
      title: "Closing a Cyclical Loop",
      items: [
        "after which used containers are deposited back into — links consumption to return",
        "allowing the closed-loop cycle to repeat — explicit cyclical closure"
      ]
    }
  ],

  modelAnswer: {
    wordCount: 215,
    paragraphs: [
      {
        id: "intro",
        title: "Paragraph 1 — Introduction",
        wordCount: 24,
        badges: ["Cyclical Scope", "Input → Output", "Passive Voice"],
        text: "The diagram illustrates the cyclical industrial process through which discarded PET plastic bottles are collected, reprocessed, and manufactured back into new bottles."
      },
      {
        id: "overview",
        title: "Paragraph 2 — Macro Overview",
        wordCount: 47,
        badges: ["6 Stages Named", "2 Phases", "Loop Highlighted"],
        text: "Overall, the recycling sequence consists of six continuous stages divided into two main phases: initial material preparation—where used bottles are cleaned, shredded, and melted—and remanufacturing, during which the purified resin is pelletised, remoulded into fresh containers, and ultimately returned to the start of the loop."
      },
      {
        id: "body1",
        title: "Paragraph 3 — Body 1 (Stages 01–03: Recovery & Melting)",
        wordCount: 73,
        badges: ["Present Simple Passive", "260°C Extruder", "Passive Gerund"],
        text: "The cycle begins when discarded plastic bottles are collected from recycling bins and sorted optically on a conveyor belt by colour and resin type. Once separated, the bottles are thoroughly washed to remove labels and residue before being mechanically shredded into clean, uniform plastic flakes. These flakes are subsequently fed into a thermal extruder heated to 260°C, where they are melted and filtered into purified molten resin."
      },
      {
        id: "body2",
        title: "Paragraph 4 — Body 2 (Stages 04–06: Remanufacturing & Loop Closure)",
        wordCount: 71,
        badges: ["Water Bath & Pelletiser", "Blow-Moulding", "Cycle Restarts"],
        text: "In the remanufacturing phase, the molten resin is rapidly cooled in a cold water bath and sliced by a pelletiser into uniform recycled pellets. Following this, the pellets are reheated and expanded with compressed air inside a blow-moulding press to form brand-new PET bottles. Finally, the finished bottles are filled and distributed to retail shops, after which empty containers are returned to recycling bins, allowing the closed-loop cycle to begin anew."
      }
    ]
  },

  connectorsHeading: "Sequential & Passive Connectors for Process Diagrams",
  connectorsSubtitle:
    "Replace repetitive 'First, Second, Then, Next' lists with participle clauses and passive prepositional transitions.",
  connectorBadgeLabel: "Sequence Linker",
  connectors: [
    {
      phrase: "Once separated,",
      purpose: "Links Stage 01 output directly into Stage 02 using a reduced passive time clause.",
      example: "Once separated, the bottles are washed thoroughly to remove labels and residue."
    },
    {
      phrase: "Before being [past participle]",
      purpose: "Merges two consecutive actions cleanly into a single Band 9 passive sentence.",
      example: "The bottles are washed in hot water before being shredded into clean PET flakes."
    },
    {
      phrase: "Subsequently,",
      purpose: "Formal academic equivalent of 'next' or 'then' for industrial sequences.",
      example: "These flakes are subsequently fed into a thermal extruder heated to 260°C."
    },
    {
      phrase: "Following this,",
      purpose: "Transitions cleanly between remanufacturing stages without starting with 'Then'.",
      example: "Following this, the pellets are reheated and blow-moulded into new PET bottles."
    },
    {
      phrase: "After which",
      purpose: "Connects retail distribution directly back to recycling bin collection.",
      example: "Finished bottles are distributed to retailers, after which empty containers re-enter recycling bins."
    }
  ]
};
