import type { Task1Lesson } from "../../../types/task1Universal";

export const PIE_CHART_DEMO_LESSON: Task1Lesson = {
  id: "pie-chart-electricity-mix-demo",
  title: "National Electricity Generation Mix (2000 vs 2025)",
  shortTitle: "Electricity Mix (Pie)",
  questionType: "pie_chart",
  questionTypeLabel: "Pie Charts",
  examSource: "IELTS Smart Board Demonstration Lesson",
  isDemonstration: true,
  unit: "percentage (%) of total electricity generation",
  promptText:
    "The pie charts below compare the proportion of electricity generated from five energy sources in a European country in 2000 and 2025.\n\nSummarise the information by selecting and reporting the main features, and make comparisons where relevant.\n\nWrite at least 150 words.",
  promptParameters: [
    { label: "Format", value: "Two Comparative Pie Charts (2000 vs 2025)" },
    { label: "Categories", value: "5 Energy Sources (Total = 100% Each)" },
    { label: "Biggest Expansion", value: "Wind & Solar: 4% → 38% (+34 pp)" },
    { label: "Biggest Contraction", value: "Coal: 42% → 10% (-32 pp)" }
  ],

  audio: {
    heading: "Listen First: 25-Year Decarbonisation of Electricity Generation",
    subtitle:
      "Play the briefing before examining the two pie charts. Predict which source collapsed from over two-fifths to one-tenth, which renewable category surged nearly tenfold, and which three sources shifted by only two percentage points each.",
    sources: [],
    clueScript:
      "These two pie charts reveal a dramatic transformation in national electricity generation between 2000 and 2025. In 2000, fossil fuels produced exactly two-thirds of all electricity, led by coal at forty-two percent, while wind and solar contributed a tiny four percent. By 2025, that hierarchy had inverted completely: wind and solar surged by thirty-four percentage points to become the single largest source at thirty-eight percent, whereas coal shrank to ten percent—the smallest share overall. Meanwhile, natural gas, nuclear power, and hydroelectric energy remained remarkably stable, each changing by just two percentage points."
  },

  visual: {
    kind: "pie_chart",
    title: "Electricity Generation Share by Energy Source (%)",
    unit: "%",
    categories: [
      { id: "coal", label: "Coal", shortLabel: "Coal", color: "#475569", group: "fossil" },
      { id: "gas", label: "Natural Gas", shortLabel: "Natural Gas", color: "#d97706", group: "fossil" },
      { id: "nuclear", label: "Nuclear", shortLabel: "Nuclear", color: "#7c3aed", group: "low_carbon" },
      { id: "wind_solar", label: "Wind & Solar", shortLabel: "Wind & Solar", color: "#059669", group: "renewable" },
      { id: "hydro", label: "Hydroelectric", shortLabel: "Hydro", color: "#2563eb", group: "renewable" }
    ],
    charts: [
      {
        id: "y2000",
        title: "2000",
        subtitle: "Fossil-Dominated (66%)",
        slices: [
          { categoryId: "coal", value: 42 },
          { categoryId: "gas", value: 24 },
          { categoryId: "nuclear", value: 20 },
          { categoryId: "hydro", value: 10 },
          { categoryId: "wind_solar", value: 4 }
        ]
      },
      {
        id: "y2025",
        title: "2025",
        subtitle: "Renewables Reach 50%",
        slices: [
          { categoryId: "wind_solar", value: 38 },
          { categoryId: "gas", value: 22 },
          { categoryId: "nuclear", value: 18 },
          { categoryId: "hydro", value: 12 },
          { categoryId: "coal", value: 10 }
        ]
      }
    ]
  },

  featureGroups: [
    { id: "dramatic_swap", label: "Group 1: Coal vs Renewables", color: "#059669", bgLight: "#ecfdf5", borderColor: "#a7f3d0" },
    { id: "stable_core", label: "Group 2: Stable Sources", color: "#7c3aed", bgLight: "#f5f3ff", borderColor: "#ddd6fe" }
  ],

  features: [
    {
      id: "wind-solar-surge",
      number: "01",
      shortTitle: "Wind & Solar Surge",
      shortSubtitle: "4% → 38% (+34 pp · 9.5×)",
      title: "Nearly Tenfold Expansion of Wind & Solar Power",
      category: "Biggest Expansion",
      groupId: "dramatic_swap",
      color: "#059669",
      roleTag: "Smallest → #1 Leader",
      description:
        "Wind and solar rose from a negligible 4% share in 2000 (the smallest slice) to 38% in 2025 (the largest slice)—an increase of 34 percentage points and a 9.5-fold expansion.",
      modelSentence:
        "“Wind and solar power recorded the most dramatic growth, surging from a marginal 4% in 2000 to become the dominant source at 38% in 2025—a rise of 34 percentage points.”",
      grammaticalFocus: "Superlative shift + exact percentage-point precision ('percentage points', NOT 'percent increase').",
      examinerFocus: "Distinguishing '34 percentage points' from '9.5-fold' prevents a classic IELTS Task 1 mathematical inaccuracy.",
      metrics: [
        { label: "2000 → 2025", value: "4% → 38%" },
        { label: "Shift / Multiple", value: "+34 pp (9.5×)" }
      ],
      visualRef: { kind: "pie_chart", categoryIds: ["wind_solar"], highlightType: "shift" }
    },
    {
      id: "coal-collapse",
      number: "02",
      shortTitle: "Coal Collapse",
      shortSubtitle: "42% → 10% (-32 pp)",
      title: "Sharp Phase-Down of Coal Generation",
      category: "Biggest Contraction",
      groupId: "dramatic_swap",
      color: "#475569",
      roleTag: "#1 Leader → Smallest Slice",
      description:
        "Coal dropped from just over two-fifths (42%) of total generation in 2000 down to exactly one-tenth (10%) in 2025—a contraction of 32 percentage points, making it the smallest contributor.",
      modelSentence:
        "“In complete reversal, coal contracted sharply from over two-fifths of national output (42%) in 2000 to just one-tenth (10%) in 2025, becoming the smallest single source.”",
      grammaticalFocus: "Fractional equivalents ('over two-fifths', 'one-tenth') paired cleanly with exact percentages.",
      examinerFocus: "Using natural fractional approximations alongside exact percentages raises Lexical Resource to Band 9.",
      metrics: [
        { label: "2000 → 2025", value: "42% → 10%" },
        { label: "Shift", value: "-32 percentage points" }
      ],
      visualRef: { kind: "pie_chart", categoryIds: ["coal"], highlightType: "shift" }
    },
    {
      id: "combined-grouping",
      number: "03",
      shortTitle: "Fossil vs Renewable Mix",
      shortSubtitle: "Fossil 66%→32% · Clean 14%→50%",
      title: "Combined Fossil-Fuel Halving & 50% Renewable Milestone",
      category: "Grouped Proportions",
      groupId: "dramatic_swap",
      color: "#2563eb",
      roleTag: "Band 9 Synthesis",
      description:
        "Combining related slices reveals the macro transition: fossil fuels (coal + natural gas) more than halved from 66% to 32%, while total renewables (wind/solar + hydro) climbed from 14% to exactly half (50%) of all electricity.",
      modelSentence:
        "“Taken together, renewable sources rose from 14% in 2000 to account for exactly half of total electricity (50%) in 2025, while combined fossil fuels fell from two-thirds (66%) to just under one-third (32%).”",
      grammaticalFocus: "Synthesising marker ('Taken together,') combining adjacent pie categories into macro totals.",
      examinerFocus: "Summing related slices (66% → 32% and 14% → 50%) is one of the strongest Band 9 pie chart techniques.",
      metrics: [
        { label: "Fossil Fuels", value: "66% → 32% (-34 pp)" },
        { label: "Renewables", value: "14% → 50% (+36 pp)" }
      ],
      visualRef: { kind: "pie_chart", categoryIds: ["wind_solar", "hydro"], highlightType: "group" }
    },
    {
      id: "gas-nuclear-stability",
      number: "04",
      shortTitle: "Gas & Nuclear Stability",
      shortSubtitle: "Gas 24%→22% · Nuc 20%→18%",
      title: "Minimal Contraction in Natural Gas and Nuclear Shares",
      category: "Stable Mid-Tier",
      groupId: "stable_core",
      color: "#7c3aed",
      roleTag: "Both Fell by Exactly 2 pp",
      description:
        "Natural gas (24% → 22%) and nuclear power (20% → 18%) both retained their 2nd and 3rd rankings across the 25-year period, declining by an identical 2 percentage points each.",
      modelSentence:
        "“By contrast, natural gas and nuclear energy remained notably stable, each declining by exactly two percentage points—from 24% to 22% and from 20% to 18%, respectively.”",
      grammaticalFocus: "Parallel reduction structure ('each declining by exactly two percentage points... respectively').",
      examinerFocus: "Grouping Gas and Nuclear avoids spending two dull sentences on tiny 2-point shifts.",
      metrics: [
        { label: "Natural Gas", value: "24% → 22% (-2 pp)" },
        { label: "Nuclear", value: "20% → 18% (-2 pp)" }
      ],
      visualRef: { kind: "pie_chart", categoryIds: ["gas", "nuclear"], highlightType: "group" }
    },
    {
      id: "hydro-edge-up",
      number: "05",
      shortTitle: "Hydroelectric Edge-Up",
      shortSubtitle: "10% → 12% (+2 pp)",
      title: "Modest Hydroelectric Gain Surpasses Coal in 2025",
      category: "Minor Shift",
      groupId: "stable_core",
      color: "#0284c7",
      roleTag: "Moves Above Coal (12% vs 10%)",
      description:
        "Hydroelectric power edged upward modestly from 10% in 2000 to 12% in 2025 (+2 percentage points), enough to move into fourth place ahead of shrinking coal (10%).",
      modelSentence:
        "“Hydroelectric generation also changed very little, edging up by two percentage points from 10% to 12%, which was nonetheless sufficient to overtake coal in 2025.”",
      grammaticalFocus: "Non-defining relative clause ('which was nonetheless sufficient to overtake...').",
      examinerFocus: "Highlighting how a modest +2 pp rise still triggered a rank swap with coal demonstrates sharp reading.",
      metrics: [
        { label: "2000 → 2025", value: "10% → 12%" },
        { label: "2025 Rank", value: "4th (above Coal 10%)" }
      ],
      visualRef: { kind: "pie_chart", categoryIds: ["hydro"], highlightType: "smallest" }
    }
  ],

  vocabSectionTitle: "Proportional & Pie Chart Lexicon",
  vocabSectionSubtitle: "exact fractions, percentage-point precision, and grouping vocabulary",
  vocabulary: [
    {
      word: "Percentage Points",
      meaning: "The arithmetic difference between two percentages (e.g., 4% to 38% is +34 percentage points).",
      example: "Wind and solar climbed by 34 percentage points between 2000 and 2025."
    },
    {
      word: "Account For",
      meaning: "To represent or make up a specified share of a 100% total.",
      example: "By 2025, renewable sources accounted for exactly half of all national electricity."
    },
    {
      word: "Over Two-Fifths",
      meaning: "A fraction slightly above 40% (ideal for 42%).",
      example: "In 2000, coal generated over two-fifths (42%) of the nation's electricity."
    },
    {
      word: "Just Under One-Third",
      meaning: "A fraction slightly below 33.3% (ideal for 32%).",
      example: "Combined fossil fuels fell from two-thirds (66%) to just under one-third (32%)."
    },
    {
      word: "Marginal Share",
      meaning: "A very small or minor proportion of the whole.",
      example: "Wind and solar represented only a marginal 4% share at the turn of the century."
    },
    {
      word: "Complete Reversal",
      meaning: "A direct swap between the largest and smallest categories.",
      example: "Coal and wind/solar underwent a complete reversal in leadership over the 25 years."
    },
    {
      word: "Notably Stable",
      meaning: "Experiencing almost no change over the compared timeframe.",
      example: "Natural gas, nuclear, and hydro shares remained notably stable, shifting by only 2 points each."
    },
    {
      word: "Taken Together",
      meaning: "When two or more related slices are summed into a single analytical group.",
      example: "Taken together, fossil fuels dropped by 34 percentage points over the quarter-century."
    }
  ],

  introduction: {
    sample:
      "The two pie charts illustrate how electricity production in a European nation was distributed across five energy sources—coal, natural gas, nuclear, hydroelectric, and wind and solar—in 2000 and 2025.",
    badge: "100% Distribution Scope",
    architectureTitle: "4-Element Pie Chart Introduction Architecture",
    elements: [
      { num: 1, label: "Visual & Verb", detail: "“The two pie charts illustrate how... was distributed...” captures proportional share." },
      { num: 2, label: "Named Sources", detail: "Enumerating all five categories ensures total clarity." },
      { num: 3, label: "Two Snapshot Years", detail: "Uses “in 2000 and 2025” (NOT 'from 2000 to 2025', since pie charts are discrete snapshots!)." },
      { num: 4, label: "Zero Cliché", detail: "Strictly avoids 'provided' and repetitive 'percentage of electricity'." }
    ]
  },

  overview: {
    sample:
      "Overall, the nation’s electricity mix underwent a decisive shift from fossil-fuel dependence toward renewable energy. Coal and wind/solar effectively swapped positions—with wind and solar rising from the smallest contributor to the clear leader while coal shrank to last place—whereas natural gas, nuclear, and hydroelectric shares changed only marginally.",
    badge: "Zero Numbers · Swap + Stability",
    architectureTitle: "2-Pillar Comparative Pie Overview",
    pillars: [
      { num: 1, label: "Complete Leadership Swap", detail: "Highlights Coal and Wind & Solar inverting between #1 and last place." },
      { num: 2, label: "Stable Core Contrast", detail: "Groups Gas, Nuclear, and Hydro together as marginally changed." }
    ]
  },

  groupingSubtitle:
    "For paired pie charts, group by magnitude of change—Dramatic Reversals & Grouped Totals (Body 1) vs Stable Mid-Tier Sources (Body 2)—rather than describing 2000 and 2025 mechanically one after the other.",
  groupingStrategies: [
    {
      id: "change-vs-stability",
      title: "Strategy A: Dramatic Reversals vs Stable Sources (Recommended)",
      subtitle: "Body 1: Coal Collapse, Wind/Solar Surge & Combined Totals • Body 2: Gas, Nuclear & Hydro Stability",
      badge: "Band 9 Recommended",
      isRecommended: true,
      accentColor: "#16a34a",
      body1: {
        title: "Body 1: Coal–Renewable Inversion & Combined Shares",
        wordCount: 74,
        summary: "Directly contrasts Coal (42% → 10%) with Wind & Solar (4% → 38%), then sums total fossil fuels vs total renewables.",
        bullets: [
          { lead: "Coal Fall", text: "Dropped 32 percentage points from 42% (#1) to 10% (last)." },
          { lead: "Wind & Solar Rise", text: "Surged 34 percentage points (9.5×) from 4% to 38% (#1)." },
          { lead: "Grouped Totals", text: "Fossil fuels halved (66% → 32%); renewables hit 50% (from 14%)." }
        ],
        excerpt:
          "The sharpest transformations occurred in coal and wind and solar power. In 2000, coal accounted for over two-fifths (42%) of total generation..."
      },
      body2: {
        title: "Body 2: Minimal Shifts in Gas, Nuclear & Hydro",
        wordCount: 64,
        summary: "Groups the three stable sources cleanly, noting their identical 2-point shifts and Hydro's slight overtake of Coal.",
        bullets: [
          { lead: "Gas & Nuclear", text: "Natural gas (24% → 22%) and nuclear (20% → 18%) both dipped 2 pp." },
          { lead: "Hydroelectric", text: "Edged up 2 pp from 10% to 12%, finishing slightly ahead of coal (10%)." }
        ],
        excerpt:
          "By contrast, the remaining three energy sources experienced minimal fluctuation over the 25-year span..."
      }
    },
    {
      id: "year-by-year",
      title: "Strategy B: 2000 Snapshot vs 2025 Snapshot",
      subtitle: "Body 1: 2000 Fossil-Dominated Mix • Body 2: 2025 Renewable-Led Mix",
      badge: "Alternative",
      accentColor: "#ea580c",
      body1: {
        title: "Body 1: 2000 Electricity Distribution (100%)",
        wordCount: 68,
        summary: "Reports the complete 2000 hierarchy led by coal (42%) and gas (24%).",
        bullets: [
          { lead: "Fossil Two-Thirds", text: "Coal (42%) + Natural gas (24%) = 66%." },
          { lead: "Low-Carbon Third", text: "Nuclear (20%), hydro (10%), and wind/solar (4%)." }
        ],
        excerpt:
          "In 2000, fossil fuels dominated national electricity generation, contributing exactly two-thirds of supply..."
      },
      body2: {
        title: "Body 2: 2025 Electricity Distribution (100%)",
        wordCount: 66,
        summary: "Reports the inverted 2025 distribution led by wind and solar (38%).",
        bullets: [
          { lead: "Renewables Half", text: "Wind & solar (38%) + Hydro (12%) = 50%." },
          { lead: "Remaining Half", text: "Gas (22%), nuclear (18%), and coal (10%)." }
        ],
        excerpt:
          "By 2025, the composition had shifted markedly, with wind and solar alone generating 38%..."
      }
    }
  ],

  body1: {
    badge: "Body 1 — Coal–Renewable Inversion & Grouped Totals",
    heading: "Deconstructing Body Paragraph 1: Proportions, Fractions & Totals",
    subtitle:
      "See how combining exact percentages, natural fractions ('over two-fifths'), percentage-point shifts, and summed category groups produces effortless Band 9 precision.",
    modelBadge: "Proportional Shift",
    clusters: [
      {
        title: "1. Coal’s 32-Point Contraction",
        badge: "42% → 10%",
        color: "#475569",
        highlightLabel: "Fraction Upgrade",
        highlightValue: "Over two-fifths → One-tenth",
        analysisLabel: "Lexical Precision",
        analysisText: "Pairing 'over two-fifths (42%)' with 'one-tenth (10%)' varies numerical phrasing naturally."
      },
      {
        title: "2. Wind & Solar’s 9.5× Leap",
        badge: "4% → 38%",
        color: "#059669",
        highlightLabel: "Exact Delta",
        highlightValue: "+34 percentage points",
        analysisLabel: "Mathematical Accuracy",
        analysisText: "Uses 'percentage points' rather than confusing '34% increase' (which would mathematically mean 5.36%!)."
      },
      {
        title: "3. Macro Category Synthesis",
        badge: "Band 9 Bonus",
        color: "#2563eb",
        highlightLabel: "Grouped Totals",
        highlightValue: "Renewables 14%→50% · Fossil 66%→32%",
        analysisLabel: "Examiner Reward",
        analysisText: "Summing related pie slices demonstrates top-tier Task Achievement synthesis."
      }
    ],
    blueprintTitle: "3-Sentence Proportional Flow for Body 1",
    sentenceBlueprint: [
      {
        step: 1,
        label: "Coal Contraction",
        quote: "“The sharpest transformations occurred in coal and wind and solar power: coal fell by 32 percentage points from over two-fifths of generation (42%) in 2000 to just one-tenth (10%) in 2025.”"
      },
      {
        step: 2,
        label: "Wind & Solar Expansion",
        quote: "“In direct contrast, wind and solar expanded nearly tenfold—climbing 34 percentage points from a marginal 4% to become the leading source at 38%.”"
      },
      {
        step: 3,
        label: "Summed Category Synthesis",
        quote: "“Taken together, combined fossil fuels dropped from two-thirds (66%) to just under one-third (32%), while total renewables climbed from 14% to exactly half of supply (50%).”"
      }
    ]
  },

  modelAnalysisHeading: "Pie Chart Analysis & Complete Band 9 Model Report",
  phrasingBankTitle: "Band 9 Proportional & Fractional Phrasing Bank",
  phrasingGroups: [
    {
      title: "Fractions & Proportions",
      items: [
        "over two-fifths (42%) — natural fractional anchor",
        "exactly half of supply (50%) — crisp grouped renewable total",
        "two-thirds (66%) to just under one-third (32%) — balanced fossil-fuel pairing"
      ]
    },
    {
      title: "Accurate Shift Language",
      items: [
        "fell by 32 percentage points — mathematically precise pie delta",
        "expanded nearly tenfold — captures 4% → 38% (9.5×)",
        "edging up by two percentage points — describes minor 10% → 12% gain"
      ]
    },
    {
      title: "Stability & Ranking",
      items: [
        "effectively swapped positions — summarises #1 ↔ last reversal",
        "experienced minimal fluctuation — groups 3 stable slices cleanly",
        "sufficient to overtake coal — notes Hydro (12%) moving past Coal (10%)"
      ]
    }
  ],

  modelAnswer: {
    wordCount: 221,
    paragraphs: [
      {
        id: "intro",
        title: "Paragraph 1 — Introduction",
        wordCount: 33,
        badges: ["Discrete Years", "5 Sources Named", "Zero 'Provided'"],
        text: "The two pie charts illustrate how electricity production in a European nation was distributed across five energy sources—coal, natural gas, nuclear, hydroelectric, and wind and solar—in 2000 and 2025."
      },
      {
        id: "overview",
        title: "Paragraph 2 — Macro Overview",
        wordCount: 49,
        badges: ["Zero Numbers", "Leadership Swap", "Stable Core"],
        text: "Overall, the nation’s electricity mix underwent a decisive shift from fossil-fuel dependence toward renewable energy. Coal and wind/solar effectively swapped positions—with wind and solar rising from the smallest contributor to the clear leader while coal shrank to last place—whereas natural gas, nuclear, and hydroelectric shares changed only marginally."
      },
      {
        id: "body1",
        title: "Paragraph 3 — Body 1 (Coal, Wind/Solar & Grouped Totals)",
        wordCount: 75,
        badges: ["Percentage Points", "Fractions", "50% Renewables"],
        text: "The sharpest transformations occurred in coal and wind and solar power: coal fell by 32 percentage points from over two-fifths of generation (42%) in 2000 to just one-tenth (10%) in 2025. In direct contrast, wind and solar expanded nearly tenfold—climbing 34 percentage points from a marginal 4% to become the leading source at 38%. Taken together, combined fossil fuels dropped from two-thirds (66%) to just under one-third (32%), while total renewables rose from 14% to exactly half (50%)."
      },
      {
        id: "body2",
        title: "Paragraph 4 — Body 2 (Stable Mid-Tier Sources)",
        wordCount: 64,
        badges: ["Identical -2 pp Shifts", "Hydro Overtakes Coal", "Concise Grouping"],
        text: "By contrast, the remaining three energy sources experienced minimal fluctuation over the 25-year span. Natural gas and nuclear power both retained their second and third positions, each declining by exactly two percentage points—from 24% to 22% and from 20% to 18%, respectively. Hydroelectric generation moved similarly slightly, edging up from 10% to 12%, which was nonetheless sufficient to move ahead of coal in 2025."
      }
    ]
  },

  connectorsHeading: "Proportional & Contrastive Connectors for Pie Charts",
  connectorsSubtitle:
    "Connect opposing proportional shifts and summed slice groups smoothly without repeating 'The percentage of...'.",
  connectorBadgeLabel: "Proportion Linker",
  connectors: [
    {
      phrase: "In direct contrast,",
      purpose: "Links an extreme contraction (coal) directly to an extreme expansion (wind & solar).",
      example: "In direct contrast, wind and solar climbed 34 percentage points to reach 38%."
    },
    {
      phrase: "Taken together,",
      purpose: "Combines two or more slices into a higher-level category total.",
      example: "Taken together, renewable sources accounted for exactly half of electricity in 2025."
    },
    {
      phrase: "Respectively",
      purpose: "Delivers parallel percentage shifts for two stable categories in a single clause.",
      example: "Natural gas and nuclear declined from 24% to 22% and from 20% to 18%, respectively."
    },
    {
      phrase: "Which was nonetheless sufficient to",
      purpose: "Highlights a ranking change triggered by a modest percentage-point increase.",
      example: "Hydro edged up from 10% to 12%, which was nonetheless sufficient to move ahead of coal."
    },
    {
      phrase: "By contrast,",
      purpose: "Pivots from large proportional shifts (Body 1) to stable shares (Body 2).",
      example: "By contrast, the remaining three energy sources shifted by just two percentage points each."
    }
  ]
};
