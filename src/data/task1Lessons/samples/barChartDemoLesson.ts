import type { Task1Lesson } from "../../../types/task1Universal";

export const BAR_CHART_DEMO_LESSON: Task1Lesson = {
  id: "bar-chart-household-spending-demo",
  title: "Monthly Household Expenditure by Age Group",
  shortTitle: "Household Spend (Bar)",
  questionType: "bar_chart",
  questionTypeLabel: "Bar Chart",
  examSource: "IELTS Smart Board Demonstration Lesson",
  isDemonstration: true,
  unit: "USD per month",
  promptText:
    "The bar chart below compares average monthly household expenditure (in US dollars) across five spending categories for three age groups: 25–34, 45–54, and 65+.\n\nSummarise the information by selecting and reporting the main features, and make comparisons where relevant.\n\nWrite at least 150 words.",
  promptParameters: [
    { label: "Format", value: "Grouped Bar Chart (5 Categories × 3 Cohorts)" },
    { label: "Measurement Unit", value: "Average Monthly Expenditure (USD)" },
    { label: "Highest Single Outlay", value: "Housing — Ages 45–54 ($1,650)" },
    { label: "Sharpest Age Reversal", value: "Healthcare: $780 (65+) vs $180 (25–34)" }
  ],

  audio: {
    heading: "Listen First: Household Spending Across Three Generations",
    subtitle:
      "Play the audio briefing before looking at the bar chart. Predict which category dominates every age bracket, which cohort spends the most overall, and which two categories reverse sharply between younger and older households.",
    sources: [],
    clueScript:
      "This grouped bar chart compares average monthly household spending across five categories for three age brackets: 25 to 34, 45 to 54, and 65 and over. Housing and utilities absorb the largest share of every group's budget, peaking among middle-aged households at one thousand six hundred and fifty dollars. Middle-aged families also lead spending on food and transport. However, two sharp generational reversals emerge: adults aged 65 and over spend more than four times as much on healthcare as young adults, whereas the 25 to 34 group outspends both older brackets on leisure and dining."
  },

  visual: {
    kind: "bar_chart",
    title: "Average Monthly Household Spending by Age Group (USD)",
    orientation: "vertical",
    layout: "grouped",
    unit: "USD per month",
    valueSuffix: "$",
    yDomain: [0, 1800],
    categories: [
      { id: "housing", label: "Housing & Utilities", shortLabel: "Housing" },
      { id: "food", label: "Food & Groceries", shortLabel: "Food" },
      { id: "transport", label: "Transport", shortLabel: "Transport" },
      { id: "healthcare", label: "Healthcare", shortLabel: "Healthcare" },
      { id: "leisure", label: "Leisure & Dining", shortLabel: "Leisure" }
    ],
    series: [
      {
        id: "age_25_34",
        label: "Ages 25–34",
        color: "#2563eb",
        values: { housing: 1500, food: 620, transport: 480, healthcare: 180, leisure: 540 }
      },
      {
        id: "age_45_54",
        label: "Ages 45–54",
        color: "#7c3aed",
        values: { housing: 1650, food: 840, transport: 620, healthcare: 360, leisure: 460 }
      },
      {
        id: "age_65_plus",
        label: "Ages 65+",
        color: "#059669",
        values: { housing: 950, food: 560, transport: 260, healthcare: 780, leisure: 340 }
      }
    ]
  },

  featureGroups: [
    { id: "essentials", label: "Group 1: Core Essentials", color: "#7c3aed", bgLight: "#f5f3ff", borderColor: "#ddd6fe" },
    { id: "reversals", label: "Group 2: Age Reversals", color: "#059669", bgLight: "#ecfdf5", borderColor: "#a7f3d0" }
  ],

  features: [
    {
      id: "housing-dominance",
      number: "01",
      shortTitle: "Housing Dominance",
      shortSubtitle: "$1,650 · $1,500 · $950",
      title: "Housing & Utilities as #1 Outlay Across All Cohorts",
      category: "Universal Leader",
      groupId: "essentials",
      color: "#7c3aed",
      roleTag: "Peak Single Bar ($1,650)",
      description:
        "Housing and utilities represent the largest monthly outlay for every age bracket, peaking at $1,650 among 45–54-year-olds and $1,500 among 25–34-year-olds, while falling significantly to $950 for households aged 65+ (a $700 gap below the peak).",
      modelSentence:
        "“Housing and utilities constituted the single largest expenditure across all three cohorts, peaking at $1,650 per month for those aged 45–54 compared with $1,500 for younger adults and a markedly lower $950 for seniors.”",
      grammaticalFocus: "Superlative nominalisation ('the single largest expenditure') + three-way comparative sequence.",
      examinerFocus: "Always highlight both the universal #1 rank AND the $700 drop among retirees.",
      metrics: [
        { label: "Highest (45–54)", value: "$1,650 / mo" },
        { label: "Senior Gap (65+)", value: "$950 (-$700)" }
      ],
      visualRef: { kind: "bar_chart", categoryIds: ["housing"], highlightType: "highest" }
    },
    {
      id: "food-transport-middle",
      number: "02",
      shortTitle: "Middle-Age Peak",
      shortSubtitle: "Food $840 · Transport $620",
      title: "Ages 45–54 Lead Both Food and Transport",
      category: "Cohort Dominance",
      groupId: "essentials",
      color: "#2563eb",
      roleTag: "Highest Overall Spenders",
      description:
        "Middle-aged households (45–54) outspent both other cohorts on Food & Groceries ($840 vs $620 for 25–34 and $560 for 65+) and on Transport ($620 vs $480 and $260), reflecting larger household sizes and commuting demands.",
      modelSentence:
        "“A similar middle-aged peak was evident in food and transport, where the 45–54 group spent $840 and $620 respectively, more than double the $260 seniors allocated to transport.”",
      grammaticalFocus: "Bundled dual-category comparison ('respectively') + proportional multiplier ('more than double').",
      examinerFocus: "Grouping Food and Transport avoids repetitive single-bar commentary.",
      metrics: [
        { label: "Food (45–54)", value: "$840 / mo" },
        { label: "Transport Ratio", value: "$620 vs $260 (2.38×)" }
      ],
      visualRef: { kind: "bar_chart", categoryIds: ["food", "transport"], seriesIds: ["age_45_54", "age_65_plus"], highlightType: "ranking" }
    },
    {
      id: "healthcare-reversal",
      number: "03",
      shortTitle: "Healthcare Reversal",
      shortSubtitle: "$780 (65+) vs $180 (25–34)",
      title: "Fourfold Senior Surge in Healthcare Spending",
      category: "Sharpest Age Reversal",
      groupId: "reversals",
      color: "#059669",
      roleTag: "4.33× Youngest Cohort",
      description:
        "Healthcare reverses the usual spending hierarchy: households aged 65+ spent $780 monthly—making it their second-largest outlay—more than double the 45–54 figure ($360) and over four times the $180 spent by 25–34-year-olds (the lowest bar on the entire chart).",
      modelSentence:
        "“Healthcare exhibited the starkest generational reversal, with seniors spending $780 per month—over four times the $180 recorded for the 25–34 bracket and more than double the $360 outlay of middle-aged households.”",
      grammaticalFocus: "Contrastive subject ('Healthcare exhibited...') + dual multiplier structure ('over four times... and more than double...').",
      examinerFocus: "Connecting the lowest bar on the chart ($180) directly to the senior outlier ($780) earns top Band 9 Task Achievement.",
      metrics: [
        { label: "65+ vs 25–34", value: "$780 vs $180 (4.33×)" },
        { label: "Absolute Gap", value: "$600 / mo" }
      ],
      visualRef: { kind: "bar_chart", categoryIds: ["healthcare"], highlightType: "gap" }
    },
    {
      id: "leisure-youth-lead",
      number: "04",
      shortTitle: "Youth Leisure Lead",
      shortSubtitle: "$540 → $460 → $340",
      title: "Consistent Age Decline in Leisure & Dining",
      category: "Inverse Age Gradient",
      groupId: "reversals",
      color: "#ea580c",
      roleTag: "Only Category Led by 25–34",
      description:
        "Leisure and dining is the sole category led by the youngest cohort: spending stepped down steadily with age from $540 (25–34) to $460 (45–54) and $340 (65+), a $200 difference between youngest and oldest.",
      modelSentence:
        "“Leisure and dining was the sole category dominated by younger adults, declining progressively with age from $540 among 25–34-year-olds to $460 for middle-aged households and $340 for seniors.”",
      grammaticalFocus: "Defining superlative ('the sole category dominated by...') + downward progression ('declining progressively with age from... to...').",
      examinerFocus: "Spotlighting the unique category where 25–34 leads proves careful comparative reading.",
      metrics: [
        { label: "Ages 25–34 Lead", value: "$540 / mo" },
        { label: "Gap vs 65+", value: "+$200 (1.59×)" }
      ],
      visualRef: { kind: "bar_chart", categoryIds: ["leisure"], highlightType: "ranking" }
    },
    {
      id: "lowest-bars",
      number: "05",
      shortTitle: "Lowest Outlays",
      shortSubtitle: "$180 Health · $260 Transport",
      title: "Smallest Category Expenditures ($180 & $260)",
      category: "Chart Minimums",
      groupId: "reversals",
      color: "#0284c7",
      roleTag: "Bottom Extremes",
      description:
        "The two smallest monthly figures on the chart belong to opposite ends of the age spectrum: young adults' $180 healthcare outlay and seniors' $260 transport expenditure.",
      modelSentence:
        "“At the lower end of the scale, the two smallest monthly figures belonged to opposite age extremes: healthcare for 25–34-year-olds ($180) and transport for those aged 65 and over ($260).”",
      grammaticalFocus: "Colon apposition summarizing paired chart minimums concisely.",
      examinerFocus: "Static bar charts reward pairing extremes across contrasting cohorts.",
      metrics: [
        { label: "Lowest Bar", value: "$180 (25–34 Health)" },
        { label: "2nd Lowest Bar", value: "$260 (65+ Transport)" }
      ],
      visualRef: { kind: "bar_chart", categoryIds: ["healthcare", "transport"], seriesIds: ["age_25_34", "age_65_plus"], highlightType: "lowest" }
    }
  ],

  vocabSectionTitle: "Static Comparison & Expenditure Lexicon",
  vocabSectionSubtitle: "Band 9 comparative expressions, spending nouns, and ratio structures",
  vocabulary: [
    {
      word: "Monthly Outlay",
      meaning: "An amount of money spent regularly on a specific category.",
      example: "Housing represented the highest monthly outlay for all three age brackets."
    },
    {
      word: "Starkest Reversal",
      meaning: "The sharpest complete flip in ranking between compared groups.",
      example: "Healthcare showed the starkest reversal, rising sharply among households aged 65+."
    },
    {
      word: "Allocate to",
      meaning: "To distribute or assign a budget amount to a particular purpose.",
      example: "Middle-aged households allocated $840 per month to food and groceries."
    },
    {
      word: "Outspend",
      meaning: "To spend more money than another group in a given category.",
      example: "Young adults outspent both older cohorts on leisure and dining."
    },
    {
      word: "Progressively Lower",
      meaning: "Decreasing step-by-step across an ordered sequence such as age brackets.",
      example: "Leisure expenditure was progressively lower in each older age bracket."
    },
    {
      word: "Markedly Lower",
      meaning: "Noticeably and substantially smaller in quantity.",
      example: "Seniors recorded a markedly lower housing cost of $950 per month."
    },
    {
      word: "Sole Category",
      meaning: "The single unique item that exhibits a particular pattern.",
      example: "Leisure and dining was the sole category in which the 25–34 cohort ranked first."
    },
    {
      word: "Generational Disparity",
      meaning: "A clear difference or gap between different age cohorts.",
      example: "The widest generational disparity appeared in housing ($700) and healthcare ($600)."
    }
  ],

  introduction: {
    sample:
      "The bar chart compares average monthly household expenditure, measured in US dollars, across five spending categories among three age cohorts: 25–34, 45–54, and 65 and over.",
    badge: "Static Comparison Scope",
    architectureTitle: "4-Element Bar Chart Introduction Architecture",
    elements: [
      { num: 1, label: "Reporting Verb", detail: "“The bar chart compares...” signals a static cross-cohort comparison." },
      { num: 2, label: "Variable & Unit", detail: "“...average monthly household expenditure, measured in US dollars...”" },
      { num: 3, label: "Categories", detail: "Specifies “across five spending categories” cleanly without bloat." },
      { num: 4, label: "Demographic Cohorts", detail: "Lists the three exact age brackets (25–34, 45–54, and 65+)." }
    ]
  },

  overview: {
    sample:
      "Overall, housing and utilities accounted for the largest monthly outlay across all three demographics, while middle-aged households (45–54) led spending in most essential categories. Notably, expenditure patterns diverged sharply by life stage in two areas: seniors spent substantially more on healthcare than younger groups, whereas 25–34-year-olds led exclusively in leisure and dining.",
    badge: "Zero Numbers · Clear Hierarchy",
    architectureTitle: "2-Pillar Static Bar Chart Overview",
    pillars: [
      { num: 1, label: "Universal #1 & Dominant Cohort", detail: "Identifies Housing as #1 everywhere and 45–54 as the biggest spender in essentials." },
      { num: 2, label: "Dual Generational Reversal", detail: "Highlights seniors leading Healthcare while young adults lead Leisure." }
    ]
  },

  groupingSubtitle:
    "Because a static bar chart has no time axis, group categories by logical spending behaviour—Core Essentials vs Generational Reversals—rather than listing left to right.",
  groupingStrategies: [
    {
      id: "essentials-vs-reversals",
      title: "Strategy A: Core Essentials vs Generational Reversals (Recommended)",
      subtitle: "Body 1: Housing, Food & Transport (45–54 Leads) • Body 2: Healthcare & Leisure (Age Reversals)",
      badge: "Band 9 Recommended",
      isRecommended: true,
      accentColor: "#16a34a",
      body1: {
        title: "Body 1: Essential Living Costs (Housing, Food & Transport)",
        wordCount: 74,
        summary: "Groups the three high-expenditure categories where middle-aged households consistently rank #1 and seniors spend least.",
        bullets: [
          { lead: "Housing Dominance", text: "$1,650 (45–54) and $1,500 (25–34) vs $950 (65+)." },
          { lead: "Food & Groceries", text: "Peaked at $840 (45–54), ahead of $620 (25–34) and $560 (65+)." },
          { lead: "Transport Spread", text: "$620 (45–54) and $480 (25–34) versus just $260 for 65+." }
        ],
        excerpt:
          "Regarding core living expenses, housing and utilities constituted the largest outlay for every demographic, peaking at $1,650 per month among 45–54-year-olds..."
      },
      body2: {
        title: "Body 2: Sharp Generational Reversals (Healthcare & Leisure)",
        wordCount: 70,
        summary: "Contrasts the two categories with opposite age gradients—Healthcare rising steeply with age and Leisure falling.",
        bullets: [
          { lead: "Healthcare Surge", text: "$780 (65+) vs $360 (45–54) and $180 (25–34, over 4× difference)." },
          { lead: "Leisure Gradient", text: "$540 (25–34) > $460 (45–54) > $340 (65+)." },
          { lead: "Chart Extremes", text: "Contrasts the two lowest outlays ($180 healthcare and $260 transport)." }
        ],
        excerpt:
          "In stark contrast, healthcare and leisure revealed opposing age gradients. Seniors spent $780 monthly on healthcare—over four times the $180 spent by 25–34-year-olds..."
      }
    },
    {
      id: "cohort-by-cohort",
      title: "Strategy B: Working-Age Cohorts vs Retirees",
      subtitle: "Body 1: Working-Age Brackets (25–34 & 45–54) • Body 2: Distinct Senior Profile (65+)",
      badge: "Alternative",
      accentColor: "#ea580c",
      body1: {
        title: "Body 1: Working-Age Households (25–34 vs 45–54)",
        wordCount: 72,
        summary: "Compares younger and middle-aged working households across all five budgets.",
        bullets: [
          { lead: "45–54 Lead", text: "Outspent 25–34 in housing ($1,650 vs $1,500), food ($840 vs $620), transport ($620 vs $480), and healthcare ($360 vs $180)." },
          { lead: "25–34 Exception", text: "Spent more only on leisure and dining ($540 vs $460)." }
        ],
        excerpt:
          "Between the two working-age brackets, 45–54-year-olds outspent younger adults in four of the five categories..."
      },
      body2: {
        title: "Body 2: Households Aged 65+ Profile",
        wordCount: 68,
        summary: "Highlights seniors' lower housing, food, transport, and leisure costs alongside their standout $780 healthcare bill.",
        bullets: [
          { lead: "Reduced Fixed Costs", text: "Lowest in housing ($950), food ($560), transport ($260), and leisure ($340)." },
          { lead: "Healthcare Priority", text: "Healthcare ($780) nearly rivalled their housing budget ($950)." }
        ],
        excerpt:
          "Households aged 65 and over displayed a markedly different budget profile, recording the lowest outlays in four categories yet spending $780 on healthcare..."
      }
    }
  ],

  body1: {
    badge: "Body 1 — Core Essentials (Housing, Food & Transport)",
    heading: "Deconstructing Body Paragraph 1: Essential Living Costs",
    subtitle:
      "See how grouping the three categories where 45–54 leads and 65+ trails creates effortless cohesion without mechanical repetition.",
    modelBadge: "Essentials Cluster",
    clusters: [
      {
        title: "1. Housing & Utilities Dominance",
        badge: "Top Category",
        color: "#7c3aed",
        highlightLabel: "Peak vs Senior Housing",
        highlightValue: "$1,650 vs $950 (-$700)",
        analysisLabel: "Comparative Framing",
        analysisText: "Establishes the chart's highest single bar ($1,650) alongside young adults ($1,500) before contrasting retirees ($950)."
      },
      {
        title: "2. Food & Groceries Hierarchy",
        badge: "2nd Essential",
        color: "#2563eb",
        highlightLabel: "45–54 vs 25–34 vs 65+",
        highlightValue: "$840 · $620 · $560",
        analysisLabel: "Synthesised Comparison",
        analysisText: "Uses 'respectively' to deliver all three cohorts cleanly in a single clause."
      },
      {
        title: "3. Transport Multiple",
        badge: "2.38× Ratio",
        color: "#0284c7",
        highlightLabel: "45–54 vs 65+",
        highlightValue: "$620 vs $260",
        analysisLabel: "Proportional Precision",
        analysisText: "Translating $620 vs $260 into 'more than double' upgrades numerical reporting from Band 7 to Band 9."
      }
    ],
    blueprintTitle: "3-Sentence Comparative Flow for Body 1",
    sentenceBlueprint: [
      {
        step: 1,
        label: "Housing Leader & Senior Drop",
        quote: "“Regarding core living expenses, housing and utilities constituted the largest outlay for every demographic, peaking at $1,650 per month among 45–54-year-olds, closely followed by 25–34-year-olds at $1,500, while dropping markedly to $950 for seniors.”"
      },
      {
        step: 2,
        label: "Food & Groceries Ranking",
        quote: "“Middle-aged households likewise led food spending at $840, ahead of younger adults ($620) and retirees ($560).”"
      },
      {
        step: 3,
        label: "Transport Proportional Contrast",
        quote: "“A similar hierarchy appeared in transport, where 45–54-year-olds spent $620 and 25–34-year-olds $480—both substantially above seniors’ modest $260 outlay.”"
      }
    ]
  },

  modelAnalysisHeading: "Bar Chart Analysis & Complete Band 9 Model Report",
  phrasingBankTitle: "Static Bar Chart Comparison Phrasing Bank",
  phrasingGroups: [
    {
      title: "Ranking & Dominance",
      items: [
        "constituted the single largest outlay — formal #1 superlative",
        "closely followed by — highlights narrow gap ($1,650 vs $1,500)",
        "led exclusively in — spotlights a unique category winner"
      ]
    },
    {
      title: "Multiples & Ratios",
      items: [
        "over four times the $180 recorded for — exact 4.33× healthcare ratio",
        "more than double the $360 outlay — crisp comparison ($780 vs $360)",
        "less than half as much as — contrasts seniors' $260 transport vs $620"
      ]
    },
    {
      title: "Age Gradients & Contrasts",
      items: [
        "exhibited the starkest generational reversal — elevates contrast framing",
        "declined progressively with age — describes monotonic step-down",
        "in stark contrast, — sharp inter-paragraph pivot"
      ]
    }
  ],

  modelAnswer: {
    wordCount: 222,
    paragraphs: [
      {
        id: "intro",
        title: "Paragraph 1 — Introduction",
        wordCount: 30,
        badges: ["Static Scope", "USD Unit Named", "3 Cohorts"],
        text: "The bar chart compares average monthly household expenditure, measured in US dollars, across five spending categories among three age cohorts: 25–34, 45–54, and 65 and over."
      },
      {
        id: "overview",
        title: "Paragraph 2 — Macro Overview",
        wordCount: 48,
        badges: ["Zero Numbers", "Universal #1", "Dual Reversal"],
        text: "Overall, housing and utilities accounted for the largest monthly outlay across all three demographics, while middle-aged households (45–54) led spending in most essential categories. Notably, expenditure patterns diverged sharply by life stage in two areas: seniors spent substantially more on healthcare than younger groups, whereas 25–34-year-olds led exclusively in leisure and dining."
      },
      {
        id: "body1",
        title: "Paragraph 3 — Body 1 (Core Essentials)",
        wordCount: 74,
        badges: ["$1,650 Peak", "Food Ranking", "Transport Ratio"],
        text: "Regarding core living expenses, housing and utilities constituted the largest outlay for every demographic, peaking at $1,650 per month among 45–54-year-olds, closely followed by 25–34-year-olds at $1,500, while dropping markedly to $950 for seniors. Middle-aged households likewise led food spending at $840, ahead of younger adults ($620) and retirees ($560). A similar hierarchy appeared in transport, where 45–54-year-olds spent $620 and 25–34-year-olds $480—both substantially above seniors’ modest $260 outlay."
      },
      {
        id: "body2",
        title: "Paragraph 4 — Body 2 (Healthcare & Leisure Reversals)",
        wordCount: 70,
        badges: ["4.3× Healthcare Gap", "Youth Leisure Lead", "Lowest Bar ($180)"],
        text: "In stark contrast, healthcare and leisure revealed opposing age gradients. Healthcare exhibited the sharpest generational reversal: seniors spent $780 per month—making it their second-biggest cost—over four times the $180 recorded for 25–34-year-olds (the lowest figure on the chart) and more than double the $360 outlay of middle-aged households. Conversely, leisure and dining was the sole category dominated by younger adults, stepping down with age from $540 to $460 and $340."
      }
    ]
  },

  connectorsHeading: "Comparative & Grouping Connectors for Bar Charts",
  connectorsSubtitle:
    "Because static bar charts lack a timeline, use precision comparative linkers instead of time connectors like 'then' or 'afterwards'.",
  connectorBadgeLabel: "Comparison Linker",
  connectors: [
    {
      phrase: "Regarding core living expenses,",
      purpose: "Opens Body 1 with a thematic grouping anchor rather than 'Firstly,'.",
      example: "Regarding core living expenses, housing dominated every cohort's monthly budget."
    },
    {
      phrase: "Closely followed by",
      purpose: "Links two near-equal bars cleanly in a single noun phrase.",
      example: "Housing peaked at $1,650 for ages 45–54, closely followed by $1,500 for ages 25–34."
    },
    {
      phrase: "In stark contrast,",
      purpose: "Pivots from consistent rankings in Body 1 to inverted age rankings in Body 2.",
      example: "In stark contrast, healthcare rose dramatically among households aged 65+."
    },
    {
      phrase: "Likewise,",
      purpose: "Signals that a second category replicates the exact ranking of the previous category.",
      example: "Middle-aged households likewise led food expenditure at $840 per month."
    },
    {
      phrase: "Whereas",
      purpose: "Balances two opposing cohorts within one Band 9 complex sentence.",
      example: "Seniors led healthcare at $780, whereas young adults led leisure at $540."
    }
  ]
};
