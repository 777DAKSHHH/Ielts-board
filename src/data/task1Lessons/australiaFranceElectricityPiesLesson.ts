import type { Task1Lesson } from "../../types/task1Universal";

export const AUSTRALIA_FRANCE_ELECTRICITY_PIES_LESSON: Task1Lesson = {
  id: "task1-australia-france-electricity-pies",
  title: "Electricity Production by Fuel Source: Australia & France (1980 vs 2000)",
  shortTitle: "Australia & France (Pies)",
  questionType: "pie_chart",
  questionTypeLabel: "Pie Charts",
  examSource: "IELTS Academic Writing Task 1",
  isDemonstration: false,
  unit: "units of electricity production",
  promptText:
    "The pie charts below show the units of electricity production by fuel source in Australia and France in 1980 and 2000.\n\nSummarise the information by selecting and reporting the main features, and make comparisons where relevant.\n\nWrite at least 150 words.",
  originalScanImageUrl: "/materials/australia-france-electricity-pies.jpg",
  originalScanCaption:
    "Original Exam Scan • Units of Electricity Production by Fuel Source in Australia & France (1980 & 2000)",
  promptParameters: [
    { label: "Format", value: "4 Comparative Pie Charts (2 Countries × 2 Years)" },
    { label: "Units", value: "Raw Units (NOT %): Aus 100→170 · Fr 90→180" },
    { label: "Australia Leader", value: "Coal: 50 → 130 units (Over 76% in 2000)" },
    { label: "France Leader", value: "Nuclear: 15 → 126 units (Exact 70% in 2000)" }
  ],

  audio: {
    heading: "Listen First: Diverging Energy Paths in Australia and France (1980–2000)",
    subtitle:
      "Play the audio briefing before looking at the four pie charts. Notice that totals are measured in raw units rather than percentages, and track which single fuel came to dominate each country.",
    sources: [],
    clueScript:
      "The four pie charts compare electricity production in units across five fuel sources in Australia and France in 1980 and 2000. Overall, total electricity generation grew sharply in both countries, rising from 100 to 170 units in Australia and doubling from 90 to 180 units in France. By 2000, each country relied overwhelmingly on one primary energy source: coal in Australia and nuclear power in France. In Australia, coal was already the main source in 1980 at 50 units, and it rose sharply to 130 units in 2000, accounting for over three-quarters of total output. Hydro power also increased from 20 to 36 units, while oil and natural gas fell sharply from 10 and 20 units respectively to just 2 units each. Australia produced no nuclear power in either year. In France, electricity production was far more evenly distributed in 1980, with coal and natural gas at 25 units each, oil at 20, nuclear at 15, and hydro at 5. By 2000, nuclear power expanded more than eightfold to 126 units, representing 70 percent of French output. Coal remained steady at 25 units and oil rose slightly to 25, whereas natural gas and hydro power dropped to 2 units each."
  },

  visual: {
    kind: "pie_chart",
    title: "Electricity Production by Fuel Source (Units)",
    unit: "units",
    categories: [
      { id: "coal", label: "Coal", shortLabel: "Coal", color: "#334155", group: "fossil" },
      { id: "oil", label: "Oil", shortLabel: "Oil", color: "#0f172a", group: "fossil" },
      { id: "gas", label: "Natural Gas", shortLabel: "Nat. Gas", color: "#d97706", group: "fossil" },
      { id: "hydro", label: "Hydro Power", shortLabel: "Hydro", color: "#0284c7", group: "renewable" },
      { id: "nuclear", label: "Nuclear Power", shortLabel: "Nuclear", color: "#7c3aed", group: "nuclear" }
    ],
    charts: [
      {
        id: "aus-1980",
        title: "Australia 1980",
        subtitle: "Total: 100 units",
        slices: [
          { categoryId: "coal", value: 50 },
          { categoryId: "oil", value: 10 },
          { categoryId: "gas", value: 20 },
          { categoryId: "hydro", value: 20 },
          { categoryId: "nuclear", value: 0 }
        ]
      },
      {
        id: "aus-2000",
        title: "Australia 2000",
        subtitle: "Total: 170 units",
        slices: [
          { categoryId: "coal", value: 130 },
          { categoryId: "oil", value: 2 },
          { categoryId: "gas", value: 2 },
          { categoryId: "hydro", value: 36 },
          { categoryId: "nuclear", value: 0 }
        ]
      },
      {
        id: "fra-1980",
        title: "France 1980",
        subtitle: "Total: 90 units",
        slices: [
          { categoryId: "coal", value: 25 },
          { categoryId: "oil", value: 20 },
          { categoryId: "gas", value: 25 },
          { categoryId: "hydro", value: 5 },
          { categoryId: "nuclear", value: 15 }
        ]
      },
      {
        id: "fra-2000",
        title: "France 2000",
        subtitle: "Total: 180 units",
        slices: [
          { categoryId: "coal", value: 25 },
          { categoryId: "oil", value: 25 },
          { categoryId: "gas", value: 2 },
          { categoryId: "hydro", value: 2 },
          { categoryId: "nuclear", value: 126 }
        ]
      }
    ]
  },

  featureGroups: [
    {
      id: "australia",
      label: "Body 1 (1–3: Totals & Australia)",
      color: "#1d4ed8",
      bgLight: "#eff6ff",
      borderColor: "#bfdbfe"
    },
    {
      id: "france",
      label: "Body 2 (4–6: France)",
      color: "#7c3aed",
      bgLight: "#f5f3ff",
      borderColor: "#ddd6fe"
    }
  ],

  features: [
    {
      id: "total-production-growth",
      number: "01",
      shortTitle: "Total Output Growth",
      shortSubtitle: "Aus 100→170 · Fr 90→180",
      title: "Sharp Growth in Total Electricity Output in Both Nations",
      category: "Macro Totals",
      groupId: "australia",
      color: "#2563eb",
      roleTag: "Overview Anchor",
      description: "Australia rose 100 → 170 units; France doubled 90 → 180 units.",
      modelSentence:
        "“Total electricity production rose substantially in both nations, increasing from 100 to 170 units in Australia and doubling from 90 to 180 units in France.”",
      grammaticalFocus: "Past simple + participial expansion ('doubling from 90 to 180').",
      examinerFocus: "Always report raw totals — never call these figures percentages.",
      metrics: [
        { label: "Australia", value: "100 → 170 units" },
        { label: "France", value: "90 → 180 units (2×)" }
      ],
      visualRef: { kind: "pie_chart", categoryIds: ["coal", "nuclear"], highlightType: "group" }
    },
    {
      id: "australia-coal-surge",
      number: "02",
      shortTitle: "Australia: Coal Surge",
      shortSubtitle: "50 → 130 units (>75%)",
      title: "Coal Became Australia's Dominant Fuel Source",
      category: "Australia Leader",
      groupId: "australia",
      color: "#334155",
      roleTag: "Aus #1 · 50 → 130",
      description: "Coal surged 50 → 130 units (over three-quarters of Australian output).",
      modelSentence:
        "“In Australia, coal remained the primary source, increasing from 50 units in 1980 to 130 units in 2000, or over three-quarters of total output.”",
      grammaticalFocus: "Exact units paired with fractional share ('over three-quarters').",
      examinerFocus: "50/100 = 50% in 1980; 130/170 = 76.5% in 2000.",
      metrics: [
        { label: "Aus Coal", value: "50 → 130 units" },
        { label: "2000 Share", value: "76.5% (>3/4)" }
      ],
      visualRef: { kind: "pie_chart", categoryIds: ["coal"], chartIndices: [0, 1], highlightType: "largest" }
    },
    {
      id: "australia-hydro-other",
      number: "03",
      shortTitle: "Australia: Hydro, Oil & Gas",
      shortSubtitle: "Hydro 20→36 · Oil/Gas → 2",
      title: "Hydro Grew While Oil, Gas & Nuclear Stayed Minimal in Australia",
      category: "Australia Secondary",
      groupId: "australia",
      color: "#0284c7",
      roleTag: "Aus · Zero Nuclear",
      description: "Hydro grew 20 → 36; oil & gas fell to 2 each; zero nuclear.",
      modelSentence:
        "“Hydro power also expanded from 20 to 36 units, whereas oil and natural gas fell sharply to just 2 units each, with no nuclear power used.”",
      grammaticalFocus: "Contrast marker ('whereas') + grouping equal figures ('2 units each').",
      examinerFocus: "Explicitly mention that Australia used zero nuclear power in both years.",
      metrics: [
        { label: "Hydro", value: "20 → 36 units" },
        { label: "Oil / Gas", value: "10 & 20 → 2 each" }
      ],
      visualRef: { kind: "pie_chart", categoryIds: ["hydro", "oil", "gas"], chartIndices: [0, 1], highlightType: "group" }
    },
    {
      id: "france-nuclear-surge",
      number: "04",
      shortTitle: "France: Nuclear Boom",
      shortSubtitle: "15 → 126 units (70%)",
      title: "Nuclear Power Expanded More Than Eightfold in France",
      category: "France Leader",
      groupId: "france",
      color: "#7c3aed",
      roleTag: "Fr #1 · 15 → 126",
      description: "Nuclear jumped 15 → 126 units (exactly 70% of French total).",
      modelSentence:
        "“In France, nuclear power grew more than eightfold from 15 units in 1980 to 126 units in 2000, accounting for 70 percent of national production.”",
      grammaticalFocus: "Multiplier phrasing ('more than eightfold') + 'accounting for 70%'.",
      examinerFocus: "126 / 180 = exact 70% — highlight this clean ratio.",
      metrics: [
        { label: "Fr Nuclear", value: "15 → 126 units" },
        { label: "2000 Share", value: "70.0% (8.4×)" }
      ],
      visualRef: { kind: "pie_chart", categoryIds: ["nuclear"], chartIndices: [2, 3], highlightType: "shift" }
    },
    {
      id: "france-coal-oil-steady",
      number: "05",
      shortTitle: "France: Coal & Oil",
      shortSubtitle: "Coal 25→25 · Oil 20→25",
      title: "Coal Stayed Unchanged While Oil Edged Up in France",
      category: "France Mid-Tier",
      groupId: "france",
      color: "#0f172a",
      roleTag: "Fr · Both 25 in 2000",
      description: "Coal stayed flat at 25 units; oil rose slightly 20 → 25.",
      modelSentence:
        "“Coal production remained unchanged at 25 units, while oil rose modestly from 20 to 25 units.”",
      grammaticalFocus: "Stability verb ('remained unchanged at') + modest increase.",
      examinerFocus: "Note both ended equal at 25 units in 2000 despite smaller visual wedges.",
      metrics: [
        { label: "Fr Coal", value: "25 → 25 units" },
        { label: "Fr Oil", value: "20 → 25 units" }
      ],
      visualRef: { kind: "pie_chart", categoryIds: ["coal", "oil"], chartIndices: [2, 3], highlightType: "group" }
    },
    {
      id: "france-gas-hydro-drop",
      number: "06",
      shortTitle: "France: Gas & Hydro Drop",
      shortSubtitle: "Gas 25→2 · Hydro 5→2",
      title: "Natural Gas and Hydro Power Shrank to 2 Units Each in France",
      category: "France Minor",
      groupId: "france",
      color: "#d97706",
      roleTag: "Fr · Both Fell to 2",
      description: "Natural gas plunged 25 → 2 units; hydro fell 5 → 2 units.",
      modelSentence:
        "“By contrast, natural gas fell steeply from 25 to 2 units, and hydro power declined from 5 to 2 units.”",
      grammaticalFocus: "Clean contrast ('By contrast,') grouping both tiny 2-unit slices.",
      examinerFocus: "Natural gas fell dramatically in BOTH countries (down to 2 units).",
      metrics: [
        { label: "Fr Nat. Gas", value: "25 → 2 units" },
        { label: "Fr Hydro", value: "5 → 2 units" }
      ],
      visualRef: { kind: "pie_chart", categoryIds: ["gas", "hydro"], chartIndices: [2, 3], highlightType: "smallest" }
    }
  ],

  mindmap: {
    title: "Australia & France Electricity Pies — One-Liner Strategic Map",
    badge: "Intro → Body 2 Blueprint",
    branches: [
      {
        id: "branch-intro-overview",
        title: "Intro & Overview",
        badge: "Paragraphs 1–2",
        color: "#2563eb",
        borderColor: "#bfdbfe",
        bgLight: "#eff6ff",
        summary: "Paraphrase the 4-chart comparison in units and report the two macro patterns without figures.",
        correlationNote: "Totals grew sharply in both nations; coal dominated Australia while nuclear dominated France.",
        pieces: [
          {
            label: "Intro",
            value: "1 Sentence",
            detail: "Compare electricity units from 5 fuel sources in Australia & France (1980 and 2000).",
            band9Application: "“The four pie charts compare electricity production in units by fuel source in Australia and France in 1980 and 2000.”"
          },
          {
            label: "Overview",
            value: "2 Trends",
            detail: "Total output rose strongly in both nations; Australia relied on coal, France shifted to nuclear.",
            band9Application: "“Overall, total output grew substantially in both countries, with coal dominating Australia and nuclear power dominating France by 2000.”"
          }
        ]
      },
      {
        id: "branch-body1-aus",
        title: "Body 1: Australia (100 → 170 units)",
        badge: "Paragraph 3",
        color: "#0284c7",
        borderColor: "#bae6fd",
        bgLight: "#f0f9ff",
        summary: "Report Australia's total growth, coal dominance, hydro expansion, oil/gas drop, and zero nuclear.",
        correlationNote: "Coal + Hydro made up 166 of 170 units in 2000.",
        pieces: [
          {
            label: "Coal",
            value: "50 → 130",
            detail: "Rose from half to over three-quarters of total output.",
            band9Application: "“Coal remained the dominant fuel, rising from 50 to 130 units.”"
          },
          {
            label: "Hydro",
            value: "20 → 36",
            detail: "Almost doubled as the clear second source.",
            band9Application: "“Hydro power also expanded from 20 to 36 units.”"
          },
          {
            label: "Oil, Gas & Nuclear",
            value: "→ 2, 2, 0",
            detail: "Oil (10) & gas (20) fell to 2 each; zero nuclear power.",
            band9Application: "“Oil and natural gas fell to 2 units each, and no nuclear power was produced.”"
          }
        ]
      },
      {
        id: "branch-body2-fra",
        title: "Body 2: France (90 → 180 units)",
        badge: "Paragraph 4",
        color: "#7c3aed",
        borderColor: "#ddd6fe",
        bgLight: "#f5f3ff",
        summary: "Report France's doubling total, nuclear's 8× surge to 70%, steady coal/oil, and collapsing gas/hydro.",
        correlationNote: "France shifted from a balanced 1980 mix to 70% nuclear in 2000.",
        pieces: [
          {
            label: "Nuclear",
            value: "15 → 126",
            detail: "More than eightfold rise to 70% of 2000 output.",
            band9Application: "“Nuclear power expanded from 15 to 126 units, accounting for 70 percent of production.”"
          },
          {
            label: "Coal & Oil",
            value: "25 & 25",
            detail: "Coal stayed at 25 units; oil edged up 20 → 25.",
            band9Application: "“Coal stayed unchanged at 25 units, while oil rose slightly from 20 to 25.”"
          },
          {
            label: "Gas & Hydro",
            value: "→ 2 each",
            detail: "Natural gas plunged 25 → 2; hydro fell 5 → 2.",
            band9Application: "“By contrast, natural gas fell steeply from 25 to 2 units, and hydro dropped from 5 to 2.”"
          }
        ]
      }
    ]
  },

  flashcards: [
    {
      id: 1,
      category: "Critical Unit Trap",
      badgeColor: "#dc2626",
      question: "What is the #1 mistake students make on the Australia & France electricity pie charts?",
      answerTitle: "Writing '%' Instead of 'Units'",
      bulletPoints: [
        "The charts measure raw UNITS of electricity (Totals: 100, 170, 90, 180)—NOT percentages!",
        "Only Australia 1980 happens to total 100; calling 130 '130%' is a major Task Achievement error."
      ],
      band9Phrase: "“Total electricity production rose from 100 to 170 units in Australia and doubled from 90 to 180 units in France.”"
    },
    {
      id: 2,
      category: "Macro Overview",
      badgeColor: "#2563eb",
      question: "What TWO big-picture trends belong in the Overview?",
      answerTitle: "Higher Totals + Different Dominant Fuels",
      bulletPoints: [
        "Total output expanded substantially in both countries (doubling in France).",
        "By 2000, Australia relied primarily on coal while France relied primarily on nuclear power."
      ],
      band9Phrase: "“Overall, both countries increased total electricity output significantly, with coal becoming dominant in Australia and nuclear power in France.”"
    },
    {
      id: 3,
      category: "Australia Detail",
      badgeColor: "#334155",
      question: "Which fuel never appeared in Australia, and which two grew?",
      answerTitle: "Zero Nuclear · Coal & Hydro Grew",
      bulletPoints: [
        "Australia produced 0 units of nuclear power in both 1980 and 2000.",
        "Coal surged 50 → 130 units (>3/4 of output) and hydro grew 20 → 36 units, while oil & gas fell to 2 each."
      ],
      band9Phrase: "“...coal climbed from 50 to 130 units, whereas oil and natural gas fell to 2 units each and no nuclear power was generated.”"
    },
    {
      id: 4,
      category: "France Detail",
      badgeColor: "#7c3aed",
      question: "How did France's 1980 mix compare with its 2000 mix?",
      answerTitle: "Balanced Mix (1980) → 70% Nuclear (2000)",
      bulletPoints: [
        "In 1980, output was spread across coal (25), natural gas (25), oil (20), nuclear (15), and hydro (5).",
        "By 2000, nuclear jumped to 126 of 180 units (exact 70%), coal stayed at 25, oil rose to 25, and gas & hydro dropped to 2 each."
      ],
      band9Phrase: "“...nuclear power expanded more than eightfold from 15 to 126 units, accounting for 70 percent of French electricity in 2000.”"
    }
  ],

  vocabSectionTitle: "Formal Proportion, Units & Energy Comparison Lexicon",
  vocabSectionSubtitle: "Natural, strictly formal IELTS vocabulary for multi-chart energy data",
  vocabulary: [
    {
      word: "Account For",
      phonetic: "/əˈkaʊnt fɔːr/",
      meaning: "To represent a specific share or proportion of a total figure.",
      example: "By 2000, nuclear power accounted for 70 percent of total electricity production in France."
    },
    {
      word: "Over Three-Quarters",
      phonetic: "/ˈəʊ.vər θriː ˈkwɔː.təz/",
      meaning: "Slightly more than 75% of a total amount (ideal for 130 out of 170 units = 76.5%).",
      example: "Coal rose to 130 units in 2000, representing over three-quarters of Australia's output."
    },
    {
      word: "More Than Eightfold",
      phonetic: "/mɔː ðæn ˈeɪt.fəʊld/",
      meaning: "Increasing by more than eight times the original amount (15 → 126 = 8.4×).",
      example: "Nuclear electricity generation in France increased more than eightfold between 1980 and 2000."
    },
    {
      word: "Remained Unchanged At",
      phonetic: "/rɪˈmeɪnd ʌnˈtʃeɪndʒd æt/",
      meaning: "Stayed at the exact same numerical figure across both years.",
      example: "Coal output in France remained unchanged at 25 units in both 1980 and 2000."
    },
    {
      word: "More Evenly Distributed",
      phonetic: "/mɔːr ˈiː.vən.li dɪˈstrɪb.juː.tɪd/",
      meaning: "Spread fairly broadly across several categories rather than dominated by one.",
      example: "In 1980, French electricity production was much more evenly distributed across fuel sources."
    },
    {
      word: "Primary Source",
      phonetic: "/ˈpraɪ.mər.i sɔːs/",
      meaning: "The single largest or main supplier of energy or output.",
      example: "Coal was already Australia's primary source of electricity in 1980."
    },
    {
      word: "Declined Sharply",
      phonetic: "/dɪˈklaɪnd ˈʃɑːp.li/",
      meaning: "Fell quickly and substantially from a larger figure to a very small one.",
      example: "Natural gas output declined sharply in both nations to just 2 units by 2000."
    },
    {
      word: "Doubled",
      phonetic: "/ˈdʌb.əld/",
      meaning: "Increased to exactly twice the original quantity (90 → 180 units).",
      example: "Total electricity production in France doubled from 90 units in 1980 to 180 units in 2000."
    }
  ],

  introduction: {
    sample:
      "The four pie charts compare the number of units of electricity generated from five fuel sources in Australia and France in 1980 and 2000.",
    badge: "Crisp 1-Sentence Paraphrase · Exact Units",
    architectureTitle: "3-Element Pie Chart Introduction Architecture",
    elements: [
      { num: 1, label: "Visual Type", detail: "Use 'The four pie charts compare...' (omit 'below')." },
      { num: 2, label: "Exact Metric", detail: "State 'the number of units of electricity generated from five fuel sources'." },
      { num: 3, label: "Countries & Years", detail: "Use 'in Australia and France in 1980 and 2000' (two discrete snapshots)." }
    ]
  },

  overview: {
    sample:
      "Overall, total electricity production increased substantially in both nations over the twenty-year period, doubling in France and rising by 70 percent in Australia. By 2000, both countries relied heavily on a single primary energy source—coal in Australia and nuclear power in France—while the use of natural gas declined sharply in both.",
    badge: "Totals + Dominant Fuel Contrast",
    architectureTitle: "2-Pillar Comparative Overview",
    pillars: [
      { num: 1, label: "Total Expansion", detail: "Output rose substantially in both countries (doubling in France, +70% in Australia)." },
      { num: 2, label: "Dominant Fuel Split", detail: "Coal dominated Australia; nuclear dominated France; natural gas fell sharply in both." }
    ]
  },

  groupingSubtitle:
    "Grouping by Country (Body 1 = Australia 1980→2000; Body 2 = France 1980→2000) keeps each nation's total units and fuel shifts crystal-clear for the examiner.",
  groupingStrategies: [
    {
      id: "country-split",
      title: "Strategy A: Australia (Body 1) vs France (Body 2) — Recommended",
      subtitle: "Body 1: Australia (100 → 170 units: Coal, Hydro, Oil/Gas, Zero Nuclear) • Body 2: France (90 → 180 units: Nuclear, Coal/Oil, Gas/Hydro)",
      badge: "Band 9 Recommended",
      isRecommended: true,
      accentColor: "#16a34a",
      body1: {
        title: "Body 1: Electricity Production in Australia (1980 & 2000)",
        wordCount: 78,
        summary: "Tracks Australia's rise from 100 to 170 units, coal's surge to 130, hydro's growth to 36, oil/gas dropping to 2 each, and zero nuclear.",
        bullets: [
          { lead: "Total & Coal", text: "Total rose 100 → 170; coal climbed 50 → 130 units (>3/4 of output)." },
          { lead: "Hydro", text: "Increased from 20 to 36 units." },
          { lead: "Oil, Gas & Nuclear", text: "Oil (10) & gas (20) dropped to 2 units each; no nuclear power." }
        ],
        excerpt:
          "In Australia, total electricity generation rose from 100 units in 1980 to 170 units in 2000. Coal was already the main source in 1980 at 50 units..."
      },
      body2: {
        title: "Body 2: Electricity Production in France (1980 & 2000)",
        wordCount: 82,
        summary: "Tracks France's doubling from 90 to 180 units, nuclear's 8.4× expansion to 126 (70%), steady coal (25) & slight oil gain (20→25), and gas/hydro drop to 2 each.",
        bullets: [
          { lead: "1980 Balance", text: "Coal & gas 25 each, oil 20, nuclear 15, hydro 5 (total 90)." },
          { lead: "2000 Nuclear Surge", text: "Nuclear jumped 15 → 126 units (70% of 180 total)." },
          { lead: "Other Sources", text: "Coal stayed 25, oil rose 20 → 25, gas & hydro fell to 2 each." }
        ],
        excerpt:
          "In France, total production doubled from 90 to 180 units over the same period, accompanied by a marked shift in fuel mix..."
      }
    },
    {
      id: "year-split",
      title: "Strategy B: 1980 Snapshot (Body 1) vs 2000 Snapshot (Body 2)",
      subtitle: "Body 1: Both Countries in 1980 • Body 2: Both Countries in 2000",
      badge: "Alternative",
      accentColor: "#ea580c",
      body1: {
        title: "Body 1: Australia & France in 1980",
        wordCount: 68,
        summary: "Compares Australia (100 units, 50 coal) directly with France (90 units, balanced across coal, gas, oil, nuclear, hydro).",
        bullets: [
          { lead: "Totals", text: "Australia 100 units vs France 90 units." },
          { lead: "Fuel Mix", text: "Australia led by coal (50); France evenly split across coal (25), gas (25), oil (20), nuclear (15), hydro (5)." }
        ],
        excerpt:
          "In 1980, total output was similar in both countries, at 100 units in Australia and 90 units in France..."
      },
      body2: {
        title: "Body 2: Australia & France in 2000",
        wordCount: 74,
        summary: "Compares how each country became dominated by one fuel by 2000 (Aus: 130/170 coal; Fr: 126/180 nuclear).",
        bullets: [
          { lead: "Dominant Fuels", text: "Coal reached 130/170 in Australia; nuclear reached 126/180 in France." },
          { lead: "Minor Fuels", text: "Gas & oil fell to 2 each in Australia; gas & hydro fell to 2 each in France." }
        ],
        excerpt:
          "By 2000, both nations had sharply expanded output and concentrated on a single dominant fuel..."
      }
    }
  ],

  body1: {
    badge: "Body 1 — Australia (1980 vs 2000)",
    heading: "Deconstructing Body Paragraph 1: Australia's Fuel Mix",
    subtitle: "Present Australia's total output rise, coal's dominance, hydro growth, and the decline of oil and natural gas in natural formal English.",
    modelBadge: "Country Flow",
    clusters: [
      {
        title: "1. Total & Coal Dominance",
        badge: "50 → 130 units",
        color: "#334155",
        highlightLabel: "Primary Source",
        highlightValue: "Total 100 → 170 · Coal 50 → 130 (>3/4)",
        analysisLabel: "Exact Units + Fraction",
        analysisText: "States raw units first and adds 'over three-quarters' cleanly for Band 9 precision."
      },
      {
        title: "2. Hydro Power Growth",
        badge: "20 → 36 units",
        color: "#0284c7",
        highlightLabel: "Second Source",
        highlightValue: "Hydro 20 → 36 units (+16 units)",
        analysisLabel: "Secondary Trend",
        analysisText: "Shows hydro was the only other fuel to expand in Australia."
      },
      {
        title: "3. Oil, Gas & Zero Nuclear",
        badge: "2, 2 & 0 units",
        color: "#d97706",
        highlightLabel: "Sharp Decline",
        highlightValue: "Oil 10→2 · Gas 20→2 · Nuclear 0",
        analysisLabel: "Clean Grouping",
        analysisText: "Groups oil and gas together ('2 units each') and notes zero nuclear power."
      }
    ],
    blueprintTitle: "3-Sentence Formal Flow for Body 1",
    sentenceBlueprint: [
      {
        step: 1,
        label: "Total Growth & Coal Dominance",
        quote: "“In Australia, total electricity generation rose from 100 units in 1980 to 170 units in 2000, driven mainly by coal, which climbed from 50 to 130 units to represent over three-quarters of total output.”"
      },
      {
        step: 2,
        label: "Hydro Expansion vs Oil & Gas Drop",
        quote: "“Hydro power was the only other growing source, increasing from 20 to 36 units, whereas natural gas and oil declined sharply from 20 and 10 units respectively to just 2 units each.”"
      },
      {
        step: 3,
        label: "Zero Nuclear Power",
        quote: "“Australia did not generate any electricity from nuclear power in either year.”"
      }
    ]
  },

  modelAnalysisHeading: "Australia & France Pie Charts Analysis & Complete Model Report",
  phrasingBankTitle: "Natural Formal Pie-Chart Phrasing Bank",
  phrasingGroups: [
    {
      title: "Reporting Totals & Ratios",
      items: [
        "doubling from 90 to 180 units in France — clean exact multiplier",
        "rising by 70 percent in Australia — accurate calculation from 100 to 170",
        "accounting for exactly 70 percent of national output — exact 126/180 share"
      ]
    },
    {
      title: "Comparing Fuel Shifts",
      items: [
        "driven mainly by coal, which climbed from 50 to 130 units",
        "expanded more than eightfold from 15 units to 126 units",
        "remained unchanged at 25 units, while oil rose modestly from 20 to 25"
      ]
    },
    {
      title: "Grouping Small Figures",
      items: [
        "declined sharply from 20 and 10 units respectively to just 2 units each",
        "did not generate any electricity from nuclear power in either year",
        "natural gas fell steeply from 25 to 2 units, and hydro power dropped from 5 to 2"
      ]
    }
  ],

  modelAnswer: {
    wordCount: 235,
    paragraphs: [
      {
        id: "intro",
        title: "Paragraph 1 — Introduction",
        wordCount: 24,
        badges: ["Exact Units", "4 Pie Charts", "Clean Paraphrase"],
        text: "The four pie charts compare the number of units of electricity generated from five fuel sources in Australia and France in 1980 and 2000."
      },
      {
        id: "overview",
        title: "Paragraph 2 — Overview",
        wordCount: 51,
        badges: ["Total Growth", "Coal vs Nuclear", "Formal Tone"],
        text: "Overall, total electricity production increased substantially in both nations over the twenty-year period, doubling in France and rising by 70 percent in Australia. By 2000, both countries relied heavily on a single primary energy source—coal in Australia and nuclear power in France—while the use of natural gas declined sharply in both."
      },
      {
        id: "body1",
        title: "Paragraph 3 — Body 1 (Australia: 1980 vs 2000)",
        wordCount: 78,
        badges: ["100 → 170 Units", "Coal 50 → 130", "Zero Nuclear"],
        text: "In Australia, total electricity generation rose from 100 units in 1980 to 170 units in 2000, driven mainly by coal, which climbed from 50 to 130 units to represent over three-quarters of total output. Hydro power was the only other growing source, increasing from 20 to 36 units, whereas natural gas and oil declined sharply from 20 and 10 units respectively to just 2 units each. Australia did not generate any electricity from nuclear power in either year."
      },
      {
        id: "body2",
        title: "Paragraph 4 — Body 2 (France: 1980 vs 2000)",
        wordCount: 82,
        badges: ["90 → 180 Units", "Nuclear 15 → 126 (70%)", "Gas & Hydro → 2"],
        text: "In France, electricity production was more evenly distributed in 1980, totalling 90 units across coal and natural gas (25 units each), oil (20), nuclear power (15), and hydro power (5). By 2000, however, total output had doubled to 180 units as nuclear power expanded more than eightfold to 126 units, accounting for 70 percent of French electricity. Meanwhile, coal remained unchanged at 25 units and oil rose modestly to 25, whereas natural gas and hydro power fell to just 2 units each."
      }
    ]
  },

  connectorsHeading: "Formal Comparison & Grouping Connectors",
  connectorsSubtitle: "Natural academic signposts for comparing two countries across two years.",
  connectorBadgeLabel: "Comparison Linker",
  connectors: [
    {
      phrase: "Overall, ... over the twenty-year period,",
      purpose: "Opens the Overview smoothly with the macro trend across both nations.",
      example: "Overall, total electricity production increased substantially in both nations over the twenty-year period."
    },
    {
      phrase: "driven mainly by..., which climbed from...",
      purpose: "Connects total growth directly to the primary fuel source.",
      example: "Total generation rose from 100 to 170 units, driven mainly by coal, which climbed from 50 to 130 units."
    },
    {
      phrase: "whereas ... respectively to just 2 units each",
      purpose: "Contrasts growing sources with collapsing minor fuels concisely.",
      example: "Hydro increased from 20 to 36 units, whereas natural gas and oil declined from 20 and 10 units respectively to 2 units each."
    },
    {
      phrase: "By 2000, however, total output had doubled...",
      purpose: "Signals France's dramatic structural transformation cleanly.",
      example: "By 2000, however, total output had doubled to 180 units as nuclear power expanded more than eightfold."
    },
    {
      phrase: "Meanwhile, coal remained unchanged at...",
      purpose: "Transitions smoothly to steady secondary figures.",
      example: "Meanwhile, coal remained unchanged at 25 units and oil rose modestly to 25."
    }
  ]
};
