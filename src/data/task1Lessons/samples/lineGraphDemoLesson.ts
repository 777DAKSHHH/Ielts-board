import type { Task1Lesson } from "../../../types/task1Universal";

export const LINE_GRAPH_DEMO_LESSON: Task1Lesson = {
  id: "line-graph-commuter-demo",
  title: "Daily Commuter Transport Modes (2000–2025)",
  shortTitle: "Commuter Trends (Line)",
  questionType: "line_graph",
  questionTypeLabel: "Line Graph",
  examSource: "IELTS Smart Board Demonstration Lesson",
  isDemonstration: true,
  unit: "thousands of daily commuters",
  promptText:
    "The line graph below shows the number of daily commuters using four different modes of transport in a European city between 2000 and 2025.\n\nSummarise the information by selecting and reporting the main features, and make comparisons where relevant.\n\nWrite at least 150 words.",
  promptParameters: [
    { label: "Format", value: "Multi-Series Line Graph (4 Modes)" },
    { label: "Time Span", value: "2000 – 2025 (25 Years, 5-Year Intervals)" },
    { label: "Measurement Unit", value: "Thousands of Daily Commuters" },
    { label: "Key Crossing Point", value: "Metro overtakes Private Car in 2015 (80k)" }
  ],

  audio: {
    heading: "Listen First: European City Commuter Shift (2000–2025)",
    subtitle:
      "Play the audio briefing before inspecting the line graph. Predict which transport mode declined by more than half, when the two leading modes intersected, and which mode experienced the steepest proportional growth.",
    sources: [],
    clueScript:
      "Over twenty-five years between 2000 and 2025, daily commuting in this European city reversed dramatically. Private cars began as the dominant mode well above one hundred thousand daily journeys, yet fell steadily to nearly half that figure by 2025. Meanwhile, metro rail expanded continuously, intersecting and overtaking private car usage at eighty thousand commuters in 2015 before reaching over one hundred thousand. Cycling quadrupled from the lowest starting point to overtake cars by 2025, while city buses peaked mid-period before dipping and staging a modest recovery."
  },

  visual: {
    kind: "line_graph",
    title: "Daily Commuters by Mode (Thousands, 2000–2025)",
    xAxisLabel: "Year",
    yAxisLabel: "Commuters (Thousands)",
    unit: "thousand commuters",
    xLabels: ["2000", "2005", "2010", "2015", "2020", "2025"],
    yDomain: [0, 120],
    yTicks: [0, 20, 40, 60, 80, 100, 120],
    series: [
      { id: "car", label: "Private Car", color: "#dc2626", values: [110, 104, 94, 80, 64, 52], trendSummary: "Steep, uninterrupted decline (-58k)" },
      { id: "metro", label: "Metro Rail", color: "#2563eb", values: [44, 54, 68, 80, 96, 108], trendSummary: "Sustained climb (+64k)" },
      { id: "bus", label: "City Bus", color: "#d97706", values: [62, 66, 72, 68, 54, 58], trendSummary: "Peaked in 2010, dipped in 2020" },
      { id: "cycling", label: "Cycling", color: "#059669", values: [12, 16, 24, 34, 46, 54], trendSummary: "4.5x expansion (+42k)" }
    ],
    intersections: [
      { xIndex: 3, value: 80, label: "2015 Crossover: 80k" }
    ]
  },

  featureGroups: [
    { id: "diverging", label: "Group 1: Car vs Metro", color: "#2563eb", bgLight: "#eff6ff", borderColor: "#bfdbfe" },
    { id: "secondary", label: "Group 2: Bus & Cycling", color: "#059669", bgLight: "#ecfdf5", borderColor: "#a7f3d0" }
  ],

  features: [
    {
      id: "metro-surge",
      number: "01",
      shortTitle: "Metro Rail Surge",
      shortSubtitle: "44k → 108k (+145.5%)",
      title: "Sustained Expansion of Metro Rail Commuting",
      category: "Primary Upward Trend",
      groupId: "diverging",
      color: "#2563eb",
      roleTag: "2025 Overall Leader (108k)",
      description:
        "Metro rail experienced the largest absolute growth of all four transport modes, rising uninterruptedly from 44,000 daily commuters in 2000 to a peak of 108,000 in 2025—more than doubling over the 25-year period.",
      modelSentence:
        "“Metro rail usage rose uninterruptedly throughout the quarter-century, climbing from 44,000 daily commuters in 2000 to an all-time high of 108,000 in 2025.”",
      grammaticalFocus: "Past simple + adverb of manner ('rose uninterruptedly') paired with a participial clause ('climbing from X to Y').",
      examinerFocus: "Anchor both the starting figure (44,000) and the ending peak (108,000) to demonstrate full Task Achievement.",
      metrics: [
        { label: "2000 → 2025", value: "44k → 108k" },
        { label: "Net Growth", value: "+64k (+145.5%)" }
      ],
      visualRef: { kind: "line_graph", seriesIds: ["metro"], xIndices: [0, 5], highlightType: "peak" }
    },
    {
      id: "car-decline",
      number: "02",
      shortTitle: "Private Car Decline",
      shortSubtitle: "110k → 52k (-52.7%)",
      title: "Sharp Contraction in Private Car Usage",
      category: "Primary Downward Trend",
      groupId: "diverging",
      color: "#dc2626",
      roleTag: "Former Leader → Lowest in 2025",
      description:
        "Private cars began in 2000 as the undisputed leader at 110,000 commuters, yet fell consistently across every five-year interval, losing 58,000 daily users to finish lowest of all four modes at 52,000 in 2025.",
      modelSentence:
        "“Conversely, private car commuting contracted steadily from its initial peak of 110,000 in 2000 to just 52,000 in 2025, representing a reduction of more than half.”",
      grammaticalFocus: "Contrastive adverb ('Conversely') + proportional summary ('a reduction of more than half').",
      examinerFocus: "Highlight the complete role reversal: the #1 mode in 2000 became the least-used mode by 2025.",
      metrics: [
        { label: "2000 → 2025", value: "110k → 52k" },
        { label: "Net Decline", value: "-58k (-52.7%)" }
      ],
      visualRef: { kind: "line_graph", seriesIds: ["car"], xIndices: [0, 5], highlightType: "trough" }
    },
    {
      id: "crossover-2015",
      number: "03",
      shortTitle: "2015 Crossover (80k)",
      shortSubtitle: "Metro Overtakes Car",
      title: "2015 Parity & Leadership Crossover at 80,000",
      category: "Critical Intersection",
      groupId: "diverging",
      color: "#7c3aed",
      roleTag: "Exact Convergence Point",
      description:
        "In 2015, the rising trajectory of metro rail intersected the falling trajectory of private cars at exactly 80,000 commuters each, after which the two modes diverged rapidly to a 56,000-commuter gap by 2025.",
      modelSentence:
        "“These opposing trajectories converged in 2015, when both metro rail and private cars stood at precisely 80,000 daily commuters, before metro patronage pulled decisively ahead.”",
      grammaticalFocus: "Time-clause intersection structure ('converged in 2015, when both X and Y stood at...').",
      examinerFocus: "Examiners explicitly look for exact intersection years and values on multi-line graphs.",
      metrics: [
        { label: "Intersection Year", value: "2015" },
        { label: "Shared Value", value: "80,000 commuters" }
      ],
      visualRef: { kind: "line_graph", seriesIds: ["car", "metro"], xIndices: [3], highlightType: "intersection" }
    },
    {
      id: "bus-fluctuation",
      number: "04",
      shortTitle: "City Bus Peak & Dip",
      shortSubtitle: "Peak 72k (2010) · Trough 54k",
      title: "Mid-Period Peak and Late Recovery of City Buses",
      category: "Fluctuating Trend",
      groupId: "secondary",
      color: "#d97706",
      roleTag: "Non-Linear Trajectory",
      description:
        "Unlike the monotonic trends of cars and metro rail, city bus ridership climbed gently from 62,000 in 2000 to a peak of 72,000 in 2010, then declined to a trough of 54,000 in 2020 before edging back up to 58,000 in 2025.",
      modelSentence:
        "“City bus patronage followed a less uniform path, rising modestly from 62,000 in 2000 to peak at 72,000 in 2010 before falling to a low of 54,000 in 2020 and partially recovering to 58,000.”",
      grammaticalFocus: "Chained participial sequence ('rising... to peak at... before falling to... and partially recovering to...').",
      examinerFocus: "Distinguish fluctuating trajectories clearly from linear rises or declines.",
      metrics: [
        { label: "2010 Peak", value: "72,000" },
        { label: "2020 Trough → 2025", value: "54k → 58k" }
      ],
      visualRef: { kind: "line_graph", seriesIds: ["bus"], xIndices: [2, 4, 5], highlightType: "fluctuation" }
    },
    {
      id: "cycling-boom",
      number: "05",
      shortTitle: "Cycling 4.5× Surge",
      shortSubtitle: "12k → 54k (+350%)",
      title: "Four-and-a-Half-Fold Expansion in Cycling",
      category: "Steepest Proportional Rise",
      groupId: "secondary",
      color: "#059669",
      roleTag: "Overtakes Car in 2025",
      description:
        "Starting from the smallest base of just 12,000 commuters in 2000, cycling accelerated consistently to reach 54,000 in 2025—a 4.5-fold increase that narrowly surpassed private car commuting (52,000).",
      modelSentence:
        "“Meanwhile, cycling expanded more than fourfold from a marginal 12,000 daily riders in 2000 to 54,000 in 2025, narrowly eclipsing private car usage in the final year.”",
      grammaticalFocus: "Multiplier expression ('expanded more than fourfold') + participial comparison ('narrowly eclipsing...').",
      examinerFocus: "Comparing proportional multiples (4.5×) alongside raw figures demonstrates Band 9 lexical precision.",
      metrics: [
        { label: "2000 → 2025", value: "12k → 54k" },
        { label: "Multiplier", value: "4.5× (+350%)" }
      ],
      visualRef: { kind: "line_graph", seriesIds: ["cycling"], xIndices: [0, 5], highlightType: "trend" }
    },
    {
      id: "convergence-2025",
      number: "06",
      shortTitle: "2025 Three-Way Cluster",
      shortSubtitle: "Bus 58k · Cycle 54k · Car 52k",
      title: "Late-Period Convergence of Non-Metro Modes",
      category: "End-Point Comparison",
      groupId: "secondary",
      color: "#0284c7",
      roleTag: "6k Spread vs 108k Leader",
      description:
        "By 2025, three modes—city bus (58,000), cycling (54,000), and private cars (52,000)—clustered tightly within a narrow 6,000-commuter band, trailing far behind dominant metro rail (108,000).",
      modelSentence:
        "“By 2025, city buses (58,000), cycling (54,000), and private cars (52,000) had converged within a narrow 6,000-commuter margin, all trailing roughly fifty thousand behind metro rail.”",
      grammaticalFocus: "Past perfect convergence ('had converged within a narrow margin') + parenthetical data integration.",
      examinerFocus: "Synthesising the final-year cluster avoids repetitive sentence-by-sentence listing.",
      metrics: [
        { label: "2025 Cluster", value: "58k / 54k / 52k" },
        { label: "Gap to Metro", value: "50k – 56k behind" }
      ],
      visualRef: { kind: "line_graph", seriesIds: ["bus", "cycling", "car"], xIndices: [5], highlightType: "comparison" }
    }
  ],

  vocabSectionTitle: "Dynamic Trend & Trajectory Lexicon",
  vocabSectionSubtitle: "high-register academic trend verbs, multipliers, and intersection expressions",
  vocabulary: [
    {
      word: "Contract Steadily",
      meaning: "To decrease in size, number, or volume at a consistent pace over time.",
      example: "Private car commuting contracted steadily from 110,000 in 2000 to 52,000 in 2025."
    },
    {
      word: "Converge",
      meaning: "To move toward the same point or value until two lines meet or cluster closely.",
      example: "The trajectories of private cars and metro rail converged at exactly 80,000 commuters in 2015."
    },
    {
      word: "Eclipse / Overtake",
      meaning: "To surpass another category in quantity or rank.",
      example: "By 2025, daily cycling numbers narrowly eclipsed private car journeys."
    },
    {
      word: "Fourfold Expansion",
      meaning: "Growth to four times an original baseline quantity.",
      example: "Cycling recorded a more than fourfold expansion across the 25-year period."
    },
    {
      word: "Reach a Trough",
      meaning: "To hit the lowest point in a fluctuating sequence before recovering.",
      example: "City bus ridership reached a trough of 54,000 in 2020 before edging upward."
    },
    {
      word: "Uninterrupted Climb",
      meaning: "Continuous upward growth with no intermediate dips or plateaus.",
      example: "Metro rail maintained an uninterrupted climb from 44,000 to 108,000 commuters."
    },
    {
      word: "Diverge Sharply",
      meaning: "To move rapidly apart in opposite directions after a point of parity.",
      example: "Following their 2015 intersection, metro and car usage diverged sharply."
    },
    {
      word: "Modest Recovery",
      meaning: "A small or partial upward bounce following a decline.",
      example: "Bus patronage staged a modest recovery of 4,000 commuters between 2020 and 2025."
    }
  ],

  introduction: {
    sample:
      "The line graph compares daily commuter volumes across four modes of urban transport—private cars, metro rail, city buses, and cycling—in a European city over a 25-year period from 2000 to 2025.",
    badge: "Zero 'Provided' · Full Scope",
    architectureTitle: "4-Element Line Graph Introduction Architecture",
    elements: [
      { num: 1, label: "Reporting Verb", detail: "“The line graph compares...” replaces “shows” cleanly without mechanical fillers." },
      { num: 2, label: "Metric & Unit", detail: "“...daily commuter volumes...” paraphrases “number of daily commuters”." },
      { num: 3, label: "Named Categories", detail: "Enumerating all four transport modes signals immediate precision." },
      { num: 4, label: "Time Span", detail: "“...over a 25-year period from 2000 to 2025” converts endpoints into duration." }
    ]
  },

  overview: {
    sample:
      "Overall, commuting habits shifted decisively away from private vehicles toward rail and active travel. While metro rail and cycling recorded substantial continuous growth—with metro rail overtaking cars to become the clear leader—private car usage more than halved, and city bus ridership fluctuated mildly before ending slightly lower than its starting level.",
    badge: "Zero Numbers · 2-Sentence Synthesis",
    architectureTitle: "2-Pillar Dynamic Overview Architecture",
    pillars: [
      { num: 1, label: "Macro Directional Split", detail: "Groups rising modes (metro rail & cycling) directly against the falling mode (private cars)." },
      { num: 2, label: "Leadership Reversal & Exception", detail: "Captures metro overtaking cars as #1 and flags city buses as the sole non-linear fluctuating mode." }
    ]
  },

  groupingSubtitle:
    "Organise multi-line graphs by grouping strongly interacting or contrasting trajectories together rather than describing four lines in random isolation.",
  groupingStrategies: [
    {
      id: "trend-contrast",
      title: "Strategy A: Dominant Reversal vs Secondary Modes (Recommended)",
      subtitle: "Body 1: Private Car vs Metro Rail (+ 2015 Crossover) • Body 2: City Bus Fluctuation & Cycling Surge",
      badge: "Band 9 Recommended",
      isRecommended: true,
      accentColor: "#16a34a",
      body1: {
        title: "Body 1: Private Car Contraction & Metro Rail Ascendancy",
        wordCount: 74,
        summary: "Pairs the two highest-volume modes because they directly swap leadership at the exact 2015 crossover (80,000).",
        bullets: [
          { lead: "2000 Baseline Gap", text: "Private cars dominated at 110,000 compared with metro rail at 44,000." },
          { lead: "2015 Parity", text: "Opposing linear trends met at precisely 80,000 daily commuters." },
          { lead: "2025 Reversal", text: "Metro reached 108,000 while cars fell to 52,000—a 56,000-commuter inversion." }
        ],
        excerpt:
          "Focusing first on the two principal modes, private cars dominated in 2000 at 110,000 daily commuters—more than double metro rail’s 44,000..."
      },
      body2: {
        title: "Body 2: City Bus Fluctuations & Cycling’s 4.5× Surge",
        wordCount: 72,
        summary: "Contrasts cycling's rapid linear climb with city buses' rise-and-dip curve, closing with the 2025 three-way cluster.",
        bullets: [
          { lead: "Bus Peak & Dip", text: "Rose from 62,000 (2000) to 72,000 (2010), dipped to 54,000 (2020), recovered to 58,000." },
          { lead: "Cycling Surge", text: "Multiplied 4.5× from 12,000 in 2000 to 54,000 in 2025." },
          { lead: "Final Cluster", text: "Bus (58k), cycling (54k), and cars (52k) finished tightly grouped." }
        ],
        excerpt:
          "Turning to the remaining modes, cycling posted the steepest proportional rise, expanding four-and-a-half-fold from just 12,000 commuters in 2000 to 54,000 in 2025..."
      }
    },
    {
      id: "chronological",
      title: "Strategy B: Pre-2015 vs Post-2015 Chronological Split",
      subtitle: "Body 1: 2000–2015 Convergence Phase • Body 2: 2015–2025 Post-Crossover Divergence",
      badge: "Alternative",
      accentColor: "#ea580c",
      body1: {
        title: "Body 1: 2000–2015 (Car Dominance & Convergence)",
        wordCount: 72,
        summary: "Tracks all four modes from 2000 up to the pivotal 2015 parity milestone.",
        bullets: [
          { lead: "2000 Hierarchy", text: "Car (110k) > Bus (62k) > Metro (44k) > Cycling (12k)." },
          { lead: "2010 Bus Peak", text: "City buses peaked at 72k while metro reached 68k." },
          { lead: "2015 Milestone", text: "Car and Metro met at 80k; cycling nearly tripled to 34k." }
        ],
        excerpt:
          "During the initial fifteen years, private car usage declined gradually from 110,000 to 80,000, matching metro rail by 2015..."
      },
      body2: {
        title: "Body 2: 2015–2025 (Metro Pulls Away & Lower Modes Cluster)",
        wordCount: 70,
        summary: "Reports the sharp post-2015 divergence and final 2025 rankings.",
        bullets: [
          { lead: "Metro Dominance", text: "Climbed from 80k to 108k—nearly double every other mode." },
          { lead: "Car & Bus Contraction", text: "Cars dropped to 52k; buses dipped to 54k in 2020 before rising to 58k." },
          { lead: "Cycling Overtakes Car", text: "Cycling climbed from 34k to 54k, surpassing cars." }
        ],
        excerpt:
          "After 2015, metro rail pulled decisively ahead, climbing to 108,000 by 2025 while private car usage dropped to a low of 52,000..."
      }
    }
  ],

  body1: {
    badge: "Body 1 — Dominant Reversal (Car vs Metro)",
    heading: "Deconstructing Body Paragraph 1: The Car–Metro Reversal",
    subtitle:
      "Notice how pairing two inversely moving lines turns raw numbers into a cohesive comparative narrative centered on the 2015 intersection.",
    modelBadge: "Car vs Metro",
    clusters: [
      {
        title: "1. Opening 2000 Baseline Contrast",
        badge: "2.5× Gap",
        color: "#2563eb",
        highlightLabel: "2000 Starting Figures",
        highlightValue: "Car 110k vs Metro 44k",
        analysisLabel: "Comparative Framing",
        analysisText: "Establishes cars at exactly 2.5 times metro rail's starting volume so the subsequent reversal feels dramatic and mathematically grounded."
      },
      {
        title: "2. Exact 2015 Crossover Point",
        badge: "Parity Point",
        color: "#7c3aed",
        highlightLabel: "2015 Shared Value",
        highlightValue: "80,000 Daily Commuters",
        analysisLabel: "Examiner Trigger",
        analysisText: "Reporting the exact intersection year and value shows selective data synthesis rather than mechanical year-by-year listing."
      },
      {
        title: "3. Post-Crossover Divergence to 2025",
        badge: "56k Lead",
        color: "#dc2626",
        highlightLabel: "2025 Final Figures",
        highlightValue: "Metro 108k vs Car 52k",
        analysisLabel: "Proportional Insight",
        analysisText: "Notes that metro more than doubled (+145.5%) while private cars more than halved (-52.7%)."
      }
    ],
    blueprintTitle: "3-Sentence Comparative Flow for Body 1",
    sentenceBlueprint: [
      {
        step: 1,
        label: "Baseline Contrast (2000)",
        quote: "“Focusing first on the two principal modes, private cars dominated in 2000 at 110,000 daily commuters—two and a half times metro rail’s 44,000.”"
      },
      {
        step: 2,
        label: "Convergence & Crossover (2015)",
        quote: "“Over the next fifteen years, these trajectories moved in opposite directions, converging at precisely 80,000 commuters in 2015.”"
      },
      {
        step: 3,
        label: "Final Divergence (2025)",
        quote: "“Thereafter, metro patronage surged to a peak of 108,000 in 2025, whereas private car commuting contracted steadily to just 52,000—less than half its original figure.”"
      }
    ]
  },

  modelAnalysisHeading: "Line Graph Analysis & Complete Band 9 Model Report",
  phrasingBankTitle: "High-Register Line Graph Phrasing Bank",
  phrasingGroups: [
    {
      title: "Upward & Multiplier Phrasing",
      items: [
        "rose uninterruptedly to a peak of — sustained climb without dips",
        "expanded four-and-a-half-fold — exact proportional multiplier (12k → 54k)",
        "pulled decisively ahead — strong post-crossover leadership"
      ]
    },
    {
      title: "Decline & Reversal Phrasing",
      items: [
        "contracted steadily to — controlled, formal downward verb",
        "more than halved over the period — concise fraction summary (110k → 52k)",
        "relinquished its lead to — describes losing #1 position"
      ]
    },
    {
      title: "Intersections & Fluctuations",
      items: [
        "converged at precisely 80,000 in 2015 — pins exact crossing point",
        "followed a less uniform path — signals non-linear curve",
        "dipped to a trough of 54,000 before staging a modest recovery — full dip-and-bounce clause"
      ]
    }
  ],

  modelAnswer: {
    wordCount: 229,
    paragraphs: [
      {
        id: "intro",
        title: "Paragraph 1 — Introduction",
        wordCount: 34,
        badges: ["Zero 'Provided'", "4 Modes Named", "25-Year Scope"],
        text: "The line graph compares daily commuter volumes across four modes of urban transport—private cars, metro rail, city buses, and cycling—in a European city over a 25-year period from 2000 to 2025."
      },
      {
        id: "overview",
        title: "Paragraph 2 — Macro Overview",
        wordCount: 49,
        badges: ["Zero Numbers", "Leadership Reversal", "Fluctuation Flagged"],
        text: "Overall, commuting habits shifted decisively away from private vehicles toward rail and active travel. While metro rail and cycling recorded substantial continuous growth—with metro rail overtaking cars to become the clear leader—private car usage more than halved, and city bus ridership fluctuated mildly before ending slightly lower than its starting level."
      },
      {
        id: "body1",
        title: "Paragraph 3 — Body 1 (Private Car vs Metro Rail)",
        wordCount: 74,
        badges: ["2000 Baseline", "2015 Crossover (80k)", "2025 Divergence"],
        text: "Focusing first on the two principal modes, private cars dominated in 2000 at 110,000 daily commuters—two and a half times metro rail’s 44,000. Over the next fifteen years, these trajectories moved in opposite directions, converging at precisely 80,000 commuters in 2015. Thereafter, metro patronage surged to a peak of 108,000 in 2025, whereas private car commuting contracted steadily to just 52,000—less than half its original figure."
      },
      {
        id: "body2",
        title: "Paragraph 4 — Body 2 (Cycling Surge & City Bus Curve)",
        wordCount: 72,
        badges: ["4.5× Cycling Growth", "2010 Peak & 2020 Trough", "2025 Cluster"],
        text: "Turning to the remaining modes, cycling posted the steepest proportional rise, expanding four-and-a-half-fold from a marginal 12,000 riders in 2000 to 54,000 in 2025, narrowly eclipsing private cars in the final year. By contrast, city bus usage rose modestly from 62,000 to peak at 72,000 in 2010 before dipping to a trough of 54,000 in 2020 and recovering slightly to 58,000, clustering tightly with cycling and cars well behind metro rail."
      }
    ]
  },

  connectorsHeading: "Chronological & Trend Connectors for Line Graphs",
  connectorsSubtitle:
    "Use precise temporal signposts and contrastive linkers to weave multi-series trajectories into natural Band 9 prose.",
  connectorBadgeLabel: "Trend Linker",
  connectors: [
    {
      phrase: "Thereafter,",
      purpose: "Transitions cleanly from an exact milestone or crossover year into the subsequent period.",
      example: "Thereafter, metro patronage surged from 80,000 in 2015 to a peak of 108,000 in 2025."
    },
    {
      phrase: "Conversely,",
      purpose: "Contrasts two opposing directional trajectories across the same time span.",
      example: "Conversely, private car usage contracted steadily from 110,000 to 52,000."
    },
    {
      phrase: "Over the next fifteen years,",
      purpose: "Condenses intermediate time intervals instead of listing every x-axis tick mechanically.",
      example: "Over the next fifteen years, the gap between cars and metro rail closed completely."
    },
    {
      phrase: "By contrast,",
      purpose: "Separates a fluctuating series (city buses) from a steady linear trajectory (cycling).",
      example: "By contrast, city bus ridership peaked in 2010 before declining to a 2020 trough."
    },
    {
      phrase: "Narrowly eclipsing",
      purpose: "Participial comparison describing a small late-period overtake.",
      example: "Cycling reached 54,000 daily riders in 2025, narrowly eclipsing private cars at 52,000."
    }
  ]
};
