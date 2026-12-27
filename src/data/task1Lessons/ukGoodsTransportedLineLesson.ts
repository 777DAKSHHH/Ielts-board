import type { Task1Lesson } from "../../types/task1Universal";

export const UK_GOODS_TRANSPORTED_LINE_LESSON: Task1Lesson = {
  id: "task1-uk-goods-transported-line",
  title: "Goods Transported in the UK by Four Modes (1974–2002)",
  shortTitle: "UK Goods Transport (Line)",
  questionType: "line_graph",
  questionTypeLabel: "Line Graph",
  examSource: "IELTS Academic Writing Task 1",
  isDemonstration: false,
  unit: "million tonnes",
  promptText:
    "The graph below shows the quantities of goods transported in the UK between 1974 and 2002 by four different modes of transport.\n\nSummarise the information by selecting and reporting the main features, and make comparisons where relevant.\n\nWrite at least 150 words.",
  originalScanImageUrl: "/materials/uk-goods-transported-line.png",
  originalScanCaption:
    "Original Exam Scan • Quantities of Goods Transported in the UK (1974–2002, Million Tonnes)",
  promptParameters: [
    { label: "Format", value: "Multi-Series Line Graph (4 Transport Modes)" },
    { label: "Time Span", value: "1974 – 2002 (28 Years · 4-Year Intervals)" },
    { label: "Measurement Unit", value: "Million Tonnes (Scale: 0 to 120)" },
    { label: "Key Crossover", value: "1978: Water Overtook Rail at 40 Million Tonnes" }
  ],

  audio: {
    heading: "Listen First: UK Freight Transport Trends Across Four Modes (1974–2002)",
    subtitle:
      "Play the audio briefing before looking at the line graph. Track which transport mode stayed clearly highest, which stayed lowest, when Water overtook Rail, and which mode ended almost back where it started.",
    sources: [],
    clueScript:
      "The line graph compares the quantities of goods transported in the United Kingdom by road, water, rail, and pipeline between 1974 and 2002, measured in million tonnes. Overall, total freight increased over the twenty-eight-year period for three of the four modes—road, water, and pipeline—while rail fluctuated before returning close to its original level. Road remained by far the most widely used method throughout, whereas pipeline consistently accounted for the smallest quantity. Road transport began at 70 million tonnes in 1974, fluctuated mildly through the 1980s, and then climbed steadily to around 95 million tonnes in 2002. Water started just below rail at 38 million tonnes, caught up with rail at 40 million tonnes in 1978, rose sharply to nearly 58 million tonnes between 1986 and 1990, dipped to 50 million in 1998, and recovered to 65 million tonnes by 2002. By contrast, rail started at 40 million tonnes, dropped to lows of 30 million in 1986 and 1994, and recovered to 41 million tonnes in 2002. Pipeline started lowest at 5 million tonnes, rose sharply to roughly 25 million between 1982 and 1990, and levelled off at around 21 million tonnes from 1994 onwards."
  },

  visual: {
    kind: "line_graph",
    title: "Goods Transported in the UK (1974–2002)",
    xAxisLabel: "Year",
    yAxisLabel: "Million tonnes",
    unit: "million tonnes",
    xLabels: ["1974", "1978", "1982", "1986", "1990", "1994", "1998", "2002"],
    yDomain: [0, 120],
    yTicks: [0, 20, 40, 60, 80, 100, 120],
    series: [
      {
        id: "road",
        label: "Road",
        color: "#2563eb",
        values: [70, 72, 68, 70, 78, 78, 90, 95],
        trendSummary: "Highest throughout: 70 → 95 million tonnes"
      },
      {
        id: "water",
        label: "Water",
        color: "#dc2626",
        values: [38, 40, 55, 58, 58, 57, 50, 65],
        trendSummary: "Overtook Rail in 1978: 38 → 65 million tonnes"
      },
      {
        id: "rail",
        label: "Rail",
        color: "#16a34a",
        values: [40, 40, 35, 30, 35, 30, 38, 41],
        trendSummary: "Fluctuated (lows of 30) & returned to 41"
      },
      {
        id: "pipeline",
        label: "Pipeline",
        color: "#7c3aed",
        values: [5, 10, 25, 25, 26, 21, 21, 21],
        trendSummary: "Lowest throughout, yet quadrupled: 5 → 21"
      }
    ],
    intersections: [
      { xIndex: 1, value: 40, label: "1978: Water = Rail (40m)" }
    ]
  },

  featureGroups: [
    {
      id: "leaders",
      label: "Body 1 (1–3: Road, Water & 1978 Crossover)",
      color: "#1d4ed8",
      bgLight: "#eff6ff",
      borderColor: "#bfdbfe"
    },
    {
      id: "lower_modes",
      label: "Body 2 (4–6: Rail, Pipeline & Ranking)",
      color: "#7c3aed",
      bgLight: "#f5f3ff",
      borderColor: "#ddd6fe"
    }
  ],

  features: [
    {
      id: "road-leader",
      number: "01",
      shortTitle: "Road: Clear Leader",
      shortSubtitle: "70 → 95m tonnes (+25m)",
      title: "Road Remained the Dominant Transport Mode Throughout",
      category: "Top Mode",
      groupId: "leaders",
      color: "#2563eb",
      roleTag: "#1 All 28 Years",
      description: "Road stayed highest throughout, rising from 70 to 95 million tonnes.",
      modelSentence:
        "“Road was by far the most widely used mode throughout, rising from 70 million tonnes in 1974 to around 95 million tonnes in 2002.”",
      grammaticalFocus: "Superlative ranking + past simple trend.",
      examinerFocus: "Note the mild dip to 68 in 1982 and flat pause at 78 (1990–1994) before the late climb.",
      metrics: [
        { label: "1974 → 2002", value: "70 → 95m tonnes" },
        { label: "Net Rise", value: "+25m tonnes" }
      ],
      visualRef: { kind: "line_graph", seriesIds: ["road"], xIndices: [0, 4, 7], highlightType: "peak" }
    },
    {
      id: "water-climb",
      number: "02",
      shortTitle: "Water: Strong Growth",
      shortSubtitle: "38 → 65m (Dip 50 in 1998)",
      title: "Water Expanded Strongly to Hold Clear Second Place",
      category: "Second Mode",
      groupId: "leaders",
      color: "#dc2626",
      roleTag: "#2 From 1978 Onwards",
      description: "Water rose from 38 to 65 million tonnes despite a 1998 dip to 50.",
      modelSentence:
        "“Water transport grew from 38 million tonnes in 1974 to nearly 58 million by 1986, dipped to 50 million in 1998, and climbed to 65 million in 2002.”",
      grammaticalFocus: "Chained past simple verbs capturing rise, dip, and recovery.",
      examinerFocus: "Report both the 1986–1990 plateau (~58m) and the 1998 dip (50m) before the 2002 high (65m).",
      metrics: [
        { label: "1974 → 2002", value: "38 → 65m tonnes" },
        { label: "1998 Dip", value: "50m tonnes" }
      ],
      visualRef: { kind: "line_graph", seriesIds: ["water"], xIndices: [0, 3, 6, 7], highlightType: "fluctuation" }
    },
    {
      id: "water-rail-crossover",
      number: "03",
      shortTitle: "1978 Crossover (40m)",
      shortSubtitle: "Water Overtook Rail",
      title: "Water Caught Up With and Overtook Rail in 1978",
      category: "Key Intersection",
      groupId: "leaders",
      color: "#ea580c",
      roleTag: "1978 Parity Point",
      description: "Water met Rail at 40 million tonnes in 1978, then pulled well ahead.",
      modelSentence:
        "“Having started slightly below rail, water matched it at 40 million tonnes in 1978 before pulling decisively ahead.”",
      grammaticalFocus: "Perfect participle ('Having started...') + crossover verb ('matched / overtook').",
      examinerFocus: "Highlight this single intersection on the graph—examiners look for it.",
      metrics: [
        { label: "Crossover Year", value: "1978" },
        { label: "Shared Level", value: "40m tonnes" }
      ],
      visualRef: { kind: "line_graph", seriesIds: ["water", "rail"], xIndices: [1], highlightType: "intersection" }
    },
    {
      id: "rail-fluctuation",
      number: "04",
      shortTitle: "Rail: Dipped & Returned",
      shortSubtitle: "40 → 30 → 41m tonnes",
      title: "Rail Fluctuated Below Starting Level Before Returning to 41m",
      category: "Fluctuating Mode",
      groupId: "lower_modes",
      color: "#16a34a",
      roleTag: "Only Non-Growing Mode",
      description: "Rail dipped to 30 million in 1986 and 1994, then returned to 41.",
      modelSentence:
        "“Rail was the only mode without notable net growth, falling from 40 million tonnes to lows of 30 million in 1986 and 1994 before recovering to 41 million in 2002.”",
      grammaticalFocus: "Contrastive observation ('the only mode without notable net growth').",
      examinerFocus: "Emphasise that Rail finished nearly identical to its 1974 figure (40 → 41).",
      metrics: [
        { label: "1974 → 2002", value: "40 → 41m tonnes" },
        { label: "Double Trough", value: "30m (1986 & 1994)" }
      ],
      visualRef: { kind: "line_graph", seriesIds: ["rail"], xIndices: [0, 3, 5, 7], highlightType: "trough" }
    },
    {
      id: "pipeline-quadruple",
      number: "05",
      shortTitle: "Pipeline: 4× Yet Lowest",
      shortSubtitle: "5 → 26 → 21m tonnes",
      title: "Pipeline Remained Lowest Despite Roughly Quadrupling Overall",
      category: "Lowest Mode",
      groupId: "lower_modes",
      color: "#7c3aed",
      roleTag: "Lowest All 28 Years",
      description: "Pipeline stayed lowest throughout, rising from 5 to 26 then settling at 21.",
      modelSentence:
        "“Pipeline carried the smallest quantity throughout, though its figure rose from 5 million tonnes in 1974 to a peak of 26 million in 1990 before levelling off at 21 million.”",
      grammaticalFocus: "Concession ('though...') + plateau verb ('levelling off at').",
      examinerFocus: "5 → 21 is roughly a fourfold rise—great contrast with staying last.",
      metrics: [
        { label: "1974 → 1990 Peak", value: "5 → 26m tonnes" },
        { label: "1994–2002 Plateau", value: "21m tonnes" }
      ],
      visualRef: { kind: "line_graph", seriesIds: ["pipeline"], xIndices: [0, 4, 5, 7], highlightType: "trough" }
    },
    {
      id: "ranking-hierarchy",
      number: "06",
      shortTitle: "Overall Ranking Gap",
      shortSubtitle: "Road 95 vs Pipeline 21",
      title: "Road Carried Over Four Times More Freight Than Pipeline in 2002",
      category: "Cross-Mode Comparison",
      groupId: "lower_modes",
      color: "#0f766e",
      roleTag: "2002 Final Spread",
      description: "By 2002, Road (95m) carried over four times Pipeline (21m) and double Rail (41m).",
      modelSentence:
        "“By 2002, road transport (95 million tonnes) carried more than double the volume of rail and over four times that of pipeline.”",
      grammaticalFocus: "Multiplicative comparisons ('more than double', 'over four times').",
      examinerFocus: "Cross-series ratios in 2002 satisfy 'make comparisons where relevant'.",
      metrics: [
        { label: "Road vs Rail (2002)", value: "95 vs 41 (>2×)" },
        { label: "Road vs Pipeline", value: "95 vs 21 (>4×)" }
      ],
      visualRef: { kind: "line_graph", seriesIds: ["road", "water", "rail", "pipeline"], xIndices: [7], highlightType: "peak" }
    }
  ],

  mindmap: {
    title: "UK Goods Transported (1974–2002) — One-Liner Strategic Map",
    badge: "Intro → Body 2 Blueprint",
    branches: [
      {
        id: "branch-intro-overview",
        title: "Intro & Overview",
        badge: "Paragraphs 1–2",
        color: "#2563eb",
        borderColor: "#bfdbfe",
        bgLight: "#eff6ff",
        summary: "Paraphrase the 1974–2002 UK freight comparison and summarise growth vs ranking.",
        correlationNote: "Road stayed #1, Pipeline stayed #4, and Rail was the only mode without clear net growth.",
        pieces: [
          {
            label: "Intro",
            value: "1 Sentence",
            detail: "Compare quantities of freight (million tonnes) moved by road, water, rail & pipeline (1974–2002).",
            band9Application: "“The line graph compares the quantities of goods transported in the UK by four modes—road, water, rail, and pipeline—between 1974 and 2002.”"
          },
          {
            label: "Overview",
            value: "2 Trends",
            detail: "Road, water & pipeline all grew while rail returned to its starting level; road stayed highest and pipeline lowest.",
            band9Application: "“Overall, freight carried by road, water, and pipeline rose over the period, whereas rail fluctuated without significant net change; road remained dominant throughout.”"
          }
        ]
      },
      {
        id: "branch-body1-leaders",
        title: "Body 1: Top Two Modes (Road & Water)",
        badge: "Paragraph 3",
        color: "#dc2626",
        borderColor: "#fecaca",
        bgLight: "#fef2f2",
        summary: "Trace the two largest and growing modes—Road (70→95m) and Water (38→65m)—plus the 1978 crossover.",
        correlationNote: "Water overtook Rail at 40m in 1978 and held clear 2nd place thereafter.",
        pieces: [
          {
            label: "Road",
            value: "70 → 95m",
            detail: "Dipped slightly to 68 (1982), paused at 78 (1990–94), then climbed to 95 in 2002.",
            band9Application: "“Road started at 70 million tonnes, fluctuated slightly before 1986, and climbed to 95 million in 2002.”"
          },
          {
            label: "Water",
            value: "38 → 65m",
            detail: "Matched Rail at 40 (1978), rose to 58 (1986–90), dipped to 50 (1998), and peaked at 65.",
            band9Application: "“Water matched rail at 40 million tonnes in 1978 before rising to 58 million, dipping to 50 in 1998, and reaching 65 million in 2002.”"
          }
        ]
      },
      {
        id: "branch-body2-lower",
        title: "Body 2: Lower Two Modes (Rail & Pipeline)",
        badge: "Paragraph 4",
        color: "#7c3aed",
        borderColor: "#ddd6fe",
        bgLight: "#f5f3ff",
        summary: "Contrast fluctuating Rail (40→30→41m) with steadily growing yet lowest Pipeline (5→26→21m).",
        correlationNote: "Pipeline quadrupled overall yet still carried less than half of Rail's volume in 2002.",
        pieces: [
          {
            label: "Rail",
            value: "40 → 41m",
            detail: "Fell to 30m in 1986 and 1994, then recovered to 41m in 2002 (almost unchanged net).",
            band9Application: "“Rail declined from 40 million tonnes to lows of 30 million in 1986 and 1994 before returning to 41 million in 2002.”"
          },
          {
            label: "Pipeline",
            value: "5 → 21m",
            detail: "Rose sharply from 5 to 25 (1982) and peaked at 26 (1990), then levelled off at 21 (1994–2002).",
            band9Application: "“Pipeline rose from 5 million tonnes to peak at 26 million in 1990, then levelled off at 21 million from 1994 onwards.”"
          }
        ]
      }
    ]
  },

  flashcards: [
    {
      id: 1,
      category: "Macro Overview",
      badgeColor: "#2563eb",
      question: "What TWO big-picture observations belong in the Overview of this line graph?",
      answerTitle: "3 Modes Rose (Rail Flat) + Road Highest / Pipeline Lowest",
      bulletPoints: [
        "Road, water, and pipeline all ended noticeably higher in 2002 than in 1974, whereas rail fluctuated and returned almost to its starting point.",
        "Road remained the dominant mode throughout all 28 years, while pipeline consistently carried the smallest quantity."
      ],
      band9Phrase: "“Overall, the quantities of goods transported by road, water, and pipeline increased over the period, whereas rail showed little overall change.”"
    },
    {
      id: 2,
      category: "Key Intersection",
      badgeColor: "#ea580c",
      question: "Which two modes crossed on the graph, in what year, and at what exact quantity?",
      answerTitle: "Water Overtook Rail in 1978 (40 Million Tonnes)",
      bulletPoints: [
        "In 1974, Rail stood at 40 million tonnes—just ahead of Water at 38 million tonnes.",
        "By 1978, both modes met at 40 million tonnes, after which Water climbed sharply to 58m while Rail fell toward 30m."
      ],
      band9Phrase: "“Water started slightly below rail at 38 million tonnes, matched it at 40 million in 1978, and pulled decisively ahead thereafter.”"
    },
    {
      id: 3,
      category: "Rail Pattern",
      badgeColor: "#16a34a",
      question: "Why is Rail the most distinct trend among the four lines?",
      answerTitle: "Fluctuated With Two Troughs (30m) & Zero Net Growth",
      bulletPoints: [
        "Rail began at 40 million tonnes, fell to 30 million in both 1986 and 1994 (with a brief 1990 rise to 35m), and recovered to 41 million in 2002.",
        "It was the only mode that finished almost back at its 1974 figure."
      ],
      band9Phrase: "“In contrast, rail was the only mode without substantial net growth, fluctuating between 30 and 41 million tonnes over the twenty-eight years.”"
    },
    {
      id: 4,
      category: "Pipeline Nuance",
      badgeColor: "#7c3aed",
      question: "What clever contrast makes your description of Pipeline read like Band 9?",
      answerTitle: "Lowest Volume Throughout, Yet Roughly Quadrupled (5 → 21m)",
      bulletPoints: [
        "Pipeline started at just 5 million tonnes, jumped to 25m by 1982, peaked at 26m in 1990, and stayed flat at 21m from 1994 to 2002.",
        "Despite remaining last, its proportional increase (over fourfold) was the steepest of all four modes."
      ],
      band9Phrase: "“Although pipeline remained the least-used method throughout, its tonnage roughly quadrupled from 5 million in 1974 to 21 million in 2002.”"
    }
  ],

  vocabSectionTitle: "Natural Formal Line-Graph & Trend Lexicon",
  vocabSectionSubtitle: "Clean, authentic IELTS vocabulary for reporting multi-series historical trends",
  vocabulary: [
    {
      word: "Quantities of Goods",
      phonetic: "/ˈkwɒn.tə.tiz əv ɡʊdz/",
      meaning: "Amounts or volumes of freight transported (formal synonym: 'volumes of freight').",
      example: "The line graph compares the volumes of freight transported across the UK by four modes."
    },
    {
      word: "Remained Dominant",
      phonetic: "/rɪˈmeɪnd ˈdɒm.ɪ.nənt/",
      meaning: "Stayed clearly in first place across the entire timeframe.",
      example: "Road transport remained dominant throughout the twenty-eight-year period."
    },
    {
      word: "Fluctuated Mildly",
      phonetic: "/ˈflʌk.tʃu.eɪ.tɪd ˈmaɪld.li/",
      meaning: "Moved up and down within a narrow range before establishing a clearer trend.",
      example: "Road freight fluctuated mildly around 70 million tonnes between 1974 and 1986."
    },
    {
      word: "Overtook",
      phonetic: "/ˌəʊ.vəˈtʊk/",
      meaning: "Rose above another line to take a higher ranking.",
      example: "Water matched rail in 1978 and quickly overtook it to become the second-largest mode."
    },
    {
      word: "Dipped Temporarily",
      phonetic: "/dɪpt ˌtem.pərˈer.əl.i/",
      meaning: "Experienced a brief downward drop before recovering again.",
      example: "Water freight dipped temporarily to 50 million tonnes in 1998 before climbing to 65 million."
    },
    {
      word: "Levelled Off At",
      phonetic: "/ˈlev.əld ɒf æt/",
      meaning: "Stopped rising or falling and stayed completely flat at a steady figure.",
      example: "Pipeline transport declined slightly after 1990 and levelled off at 21 million tonnes."
    },
    {
      word: "Roughly Quadrupled",
      phonetic: "/ˈrʌf.li kwɒˈdruː.pəld/",
      meaning: "Increased to approximately four times its original starting figure (5 → 21).",
      example: "Despite staying lowest overall, pipeline freight roughly quadrupled between 1974 and 2002."
    },
    {
      word: "Returned Close To",
      phonetic: "/rɪˈtɜːnd kləʊs tuː/",
      meaning: "Recovered back to nearly the exact level where it began.",
      example: "After dipping to 30 million tonnes twice, rail returned close to its 1974 level at 41 million."
    }
  ],

  introduction: {
    sample:
      "The line graph compares the quantities of freight transported in the United Kingdom by four modes—road, water, rail, and pipeline—between 1974 and 2002, measured in million tonnes.",
    badge: "Crisp 1-Sentence Paraphrase · Exact Units",
    architectureTitle: "3-Element Line Graph Introduction Architecture",
    elements: [
      { num: 1, label: "Visual & Subject", detail: "Paraphrase 'quantities of goods' → 'quantities of freight transported in the United Kingdom'." },
      { num: 2, label: "Named Categories", detail: "Name all four modes clearly: road, water, rail, and pipeline." },
      { num: 3, label: "Time Span & Unit", detail: "Include 'between 1974 and 2002, measured in million tonnes'." }
    ]
  },

  overview: {
    sample:
      "Overall, the volumes of goods carried by road, water, and pipeline all increased over the twenty-eight-year period, whereas rail fluctuated and ended close to its starting level. Throughout these years, road remained by far the most widely used method of transport, while pipeline consistently accounted for the smallest quantity.",
    badge: "Direction + Ranking · Zero Figures",
    architectureTitle: "2-Pillar Multi-Line Overview",
    pillars: [
      { num: 1, label: "Net Direction", detail: "Road, water & pipeline all grew overall; rail fluctuated and returned near its starting point." },
      { num: 2, label: "Stable Ranking", detail: "Road remained clearly #1 throughout; pipeline stayed lowest throughout." }
    ]
  },

  groupingSubtitle:
    "Grouping the two largest growing modes in Body 1 (Road & Water + the 1978 crossover) and the two smaller modes in Body 2 (Rail & Pipeline) creates a clean, balanced Band 9 structure.",
  groupingStrategies: [
    {
      id: "top-two-vs-bottom-two",
      title: "Strategy A: Top Two Modes (Road & Water) vs Lower Two Modes (Rail & Pipeline) — Recommended",
      subtitle: "Body 1: Road (70→95m) & Water (38→65m + 1978 crossover) • Body 2: Rail (40→30→41m) & Pipeline (5→26→21m)",
      badge: "Band 9 Recommended",
      isRecommended: true,
      accentColor: "#16a34a",
      body1: {
        title: "Body 1: Dominant & Growing Modes (Road and Water)",
        wordCount: 85,
        summary: "Reports Road's continuous leadership (70 → 95m) and Water's strong expansion (38 → 65m), highlighting the 1978 crossover with Rail at 40m and the 1998 dip to 50m.",
        bullets: [
          { lead: "Road", text: "70m (1974) → slight dip to 68m (1982) → flat at 78m (1990–94) → peak 95m (2002)." },
          { lead: "Water", text: "38m (1974) → met Rail at 40m (1978) → 58m (1986–90) → dipped to 50m (1998) → 65m (2002)." }
        ],
        excerpt:
          "Road transport carried 70 million tonnes in 1974 and, after minor fluctuations around that figure until 1986, climbed steadily to reach 95 million tonnes in 2002..."
      },
      body2: {
        title: "Body 2: Smaller Modes (Rail and Pipeline)",
        wordCount: 77,
        summary: "Contrasts fluctuating Rail (40 → 30 → 41m) with Pipeline's sharp early growth and 1994–2002 plateau (5 → 26 → 21m).",
        bullets: [
          { lead: "Rail", text: "40m (1974–78) → fell to 30m in 1986 & 1994 (35m in 1990) → recovered to 41m (2002)." },
          { lead: "Pipeline", text: "5m (1974) → rose to 25m (1982) & peaked at 26m (1990) → levelled off at 21m (1994–2002)." }
        ],
        excerpt:
          "By contrast, rail freight showed no lasting growth over the period. Starting at 40 million tonnes in 1974, it declined to lows of 30 million in both 1986 and 1994..."
      }
    },
    {
      id: "chronological-split",
      title: "Strategy B: Early Period (1974–1990) vs Later Period (1990–2002)",
      subtitle: "Body 1: All Four Modes 1974–1990 • Body 2: All Four Modes 1990–2002",
      badge: "Alternative",
      accentColor: "#ea580c",
      body1: {
        title: "Body 1: Trends from 1974 to 1990",
        wordCount: 72,
        summary: "Covers starting values in 1974, the 1978 Water–Rail crossover, and mid-period shifts up to 1990.",
        bullets: [
          { lead: "1974 Baseline", text: "Road 70m, Rail 40m, Water 38m, Pipeline 5m." },
          { lead: "To 1990", text: "Road rose to 78m, Water climbed to 58m, Pipeline peaked at 26m, while Rail dipped to 30m (1986) then 35m." }
        ],
        excerpt:
          "In 1974, road already led with 70 million tonnes, followed by rail (40 million) and water (38 million), while pipeline carried just 5 million..."
      },
      body2: {
        title: "Body 2: Trends from 1990 to 2002",
        wordCount: 74,
        summary: "Tracks the late surges in Road (95m) and Water (65m), Rail's recovery to 41m, and Pipeline's plateau at 21m.",
        bullets: [
          { lead: "Late Growth", text: "Road climbed steeply after 1994 to 95m; Water dipped to 50m (1998) before rebounding to 65m." },
          { lead: "Stabilisation", text: "Rail recovered from 30m (1994) to 41m; Pipeline levelled off at 21m." }
        ],
        excerpt:
          "Between 1990 and 2002, road freight accelerated sharply after 1994 to reach 95 million tonnes..."
      }
    }
  ],

  body1: {
    badge: "Body 1 — Road & Water (Top Two Modes)",
    heading: "Deconstructing Body Paragraph 1: Road Leadership & Water's Climb",
    subtitle: "Trace the two largest modes cleanly across 1974–2002, anchoring the 1978 crossover and key turning points.",
    modelBadge: "Trend Flow",
    clusters: [
      {
        title: "1. Road Leadership",
        badge: "70 → 95m",
        color: "#2563eb",
        highlightLabel: "Dominant Mode",
        highlightValue: "70m (1974) · 78m (1990–94) · 95m (2002)",
        analysisLabel: "Two-Stage Climb",
        analysisText: "Notes mild early fluctuations around 70m followed by clear acceleration after 1994."
      },
      {
        title: "2. 1978 Crossover",
        badge: "40m Parity",
        color: "#ea580c",
        highlightLabel: "Intersection",
        highlightValue: "Water Caught Up With Rail in 1978 (40m)",
        analysisLabel: "Rank Change",
        analysisText: "Explains exactly when Water moved permanently into second place."
      },
      {
        title: "3. Water Surge & 1998 Dip",
        badge: "38 → 65m",
        color: "#dc2626",
        highlightLabel: "Second Mode",
        highlightValue: "58m (1986–90) → 50m (1998) → 65m (2002)",
        analysisLabel: "Turning Point",
        analysisText: "Captures the brief 1998 drop before the sharp final climb to 65m."
      }
    ],
    blueprintTitle: "3-Sentence Formal Flow for Body 1",
    sentenceBlueprint: [
      {
        step: 1,
        label: "Road's Early Stability & Late Climb",
        quote: "“Road transport carried 70 million tonnes in 1974 and, following minor fluctuations around that figure until 1986, climbed to 78 million tonnes in 1990 before rising further after 1994 to reach 95 million tonnes in 2002.”"
      },
      {
        step: 2,
        label: "Water's Crossover & Mid-Period Plateau",
        quote: "“Water began slightly below rail at 38 million tonnes, matched it at 40 million in 1978, and then rose markedly to roughly 58 million tonnes between 1986 and 1990.”"
      },
      {
        step: 3,
        label: "Water's 1998 Dip & 2002 Peak",
        quote: "“After dipping temporarily to 50 million tonnes in 1998, water freight rebounded to finish at 65 million tonnes in 2002.”"
      }
    ]
  },

  modelAnalysisHeading: "UK Goods Transported Analysis & Complete Formal Model Report",
  phrasingBankTitle: "Natural Formal Line-Graph Phrasing Bank",
  phrasingGroups: [
    {
      title: "Opening & Overview Trends",
      items: [
        "the volumes of goods carried by road, water, and pipeline all increased",
        "whereas rail fluctuated and ended close to its starting level",
        "road remained by far the most widely used method of transport"
      ]
    },
    {
      title: "Reporting Rises, Dips & Plateaus",
      items: [
        "following minor fluctuations around that figure until 1986",
        "after dipping temporarily to 50 million tonnes in 1998, water freight rebounded",
        "declined slightly after 1990 and levelled off at around 21 million tonnes"
      ]
    },
    {
      title: "Comparisons & Multipliers",
      items: [
        "matched it at 40 million in 1978, and then rose markedly",
        "although pipeline consistently carried the smallest quantity, its volume roughly quadrupled",
        "still less than a quarter of road freight's final figure"
      ]
    }
  ],

  modelAnswer: {
    wordCount: 238,
    paragraphs: [
      {
        id: "intro",
        title: "Paragraph 1 — Introduction",
        wordCount: 27,
        badges: ["Clean Paraphrase", "All 4 Modes", "Exact Unit"],
        text: "The line graph compares the quantities of freight transported in the United Kingdom by four modes—road, water, rail, and pipeline—between 1974 and 2002, measured in million tonnes."
      },
      {
        id: "overview",
        title: "Paragraph 2 — Overview",
        wordCount: 49,
        badges: ["3 Rose · Rail Flat", "Road #1 · Pipeline #4", "Zero Figures"],
        text: "Overall, the volumes of goods carried by road, water, and pipeline all increased over the twenty-eight-year period, whereas rail fluctuated and ended close to its starting level. Throughout these years, road remained by far the most widely used method of transport, while pipeline consistently accounted for the smallest quantity."
      },
      {
        id: "body1",
        title: "Paragraph 3 — Body 1 (Road & Water)",
        wordCount: 85,
        badges: ["Road 70 → 95m", "1978 Crossover", "Water 38 → 65m"],
        text: "Road transport carried 70 million tonnes in 1974 and, following minor fluctuations around that figure until 1986, climbed to 78 million tonnes in 1990 before rising further after 1994 to reach 95 million tonnes in 2002. Water began slightly below rail at 38 million tonnes, matched it at 40 million in 1978, and then rose markedly to roughly 58 million tonnes between 1986 and 1990. After dipping temporarily to 50 million tonnes in 1998, water freight rebounded to finish at 65 million tonnes in 2002."
      },
      {
        id: "body2",
        title: "Paragraph 4 — Body 2 (Rail & Pipeline)",
        wordCount: 77,
        badges: ["Rail 40 → 30 → 41m", "Pipeline 5 → 26 → 21m", "4× Contrast"],
        text: "By contrast, rail freight showed little net change over the period. Starting at 40 million tonnes in 1974, it declined to lows of 30 million in both 1986 and 1994, with a modest rise to 35 million in 1990, before recovering to 41 million tonnes in 2002. Pipeline started lowest at 5 million tonnes, rose sharply to peak at 26 million in 1990, and then levelled off at around 21 million tonnes from 1994 onwards—roughly quadrupling overall."
      }
    ]
  },

  connectorsHeading: "Formal Trend & Chronological Connectors",
  connectorsSubtitle: "Natural academic transitions for multi-series historical line graphs.",
  connectorBadgeLabel: "Trend Linker",
  connectors: [
    {
      phrase: "Overall, ... whereas ... throughout these years,",
      purpose: "Combines net direction and ranking hierarchy cleanly in the Overview.",
      example: "Overall, the volumes carried by road, water, and pipeline increased, whereas rail ended close to its starting level."
    },
    {
      phrase: "following minor fluctuations around that figure until...",
      purpose: "Condenses small early wiggles smoothly without listing every single year.",
      example: "Following minor fluctuations around that figure until 1986, road climbed to 78 million tonnes."
    },
    {
      phrase: "After dipping temporarily to..., ... rebounded to...",
      purpose: "Reports a short downturn followed by recovery in one concise sentence.",
      example: "After dipping temporarily to 50 million tonnes in 1998, water freight rebounded to 65 million in 2002."
    },
    {
      phrase: "By contrast, ... showed little net change...",
      purpose: "Pivots smoothly from growing modes (Body 1) to fluctuating Rail (Body 2).",
      example: "By contrast, rail freight showed little net change over the period."
    },
    {
      phrase: "and then levelled off at around ... from 1994 onwards",
      purpose: "Describes a flat end-of-period plateau naturally in formal English.",
      example: "Pipeline peaked at 26 million in 1990 and then levelled off at around 21 million tonnes from 1994 onwards."
    }
  ]
};
