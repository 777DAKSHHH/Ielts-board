import type { Task1Lesson } from "../../../types/task1Universal";

export const MIXED_CHART_DEMO_LESSON: Task1Lesson = {
  id: "mixed-chart-graduate-outcomes-demo",
  title: "Graduate Starting Salaries & Degree Distribution (2025)",
  shortTitle: "Graduate Mix (Bar + Pie)",
  questionType: "mixed_chart",
  questionTypeLabel: "Mixed Charts",
  examSource: "IELTS Smart Board Demonstration Lesson",
  isDemonstration: true,
  unit: "USD thousands (Bar) & % of graduates (Pie)",
  promptText:
    "The bar chart below shows average starting salaries (in thousands of US dollars) for university graduates across four fields of study in 2025, while the pie chart illustrates the proportion of graduates in each field.\n\nSummarise the information by selecting and reporting the main features, and make comparisons where relevant.\n\nWrite at least 150 words.",
  promptParameters: [
    { label: "Format", value: "Mixed Charts (Bar Chart + Pie Chart)" },
    { label: "Panel A Metric", value: "Average Starting Salary ($k USD)" },
    { label: "Panel B Metric", value: "Graduate Share (% of Total = 100%)" },
    { label: "Key Synthesis", value: "Highest-paid field (Engineering) has smallest share (16%)" }
  ],

  audio: {
    heading: "Listen First: Linking Graduate Salaries to Degree Popularity",
    subtitle:
      "Play the audio briefing before inspecting the paired bar and pie charts. Listen for the inverse relationship between the highest starting salary and the smallest graduate cohort.",
    sources: [],
    clueScript:
      "This mixed-chart question pairs a bar chart of graduate starting salaries with a pie chart showing the percentage of university graduates across four disciplines in 2025: engineering, healthcare, business, and arts and humanities. A striking inverse pattern stands out: engineering graduates earn the highest average starting salary at seventy-two thousand dollars, yet represent the smallest proportion of all graduates at just sixteen percent. Conversely, business attracts the largest cohort at thirty-six percent—more than double engineering's share—but commands a mid-range salary of fifty-six thousand dollars. Healthcare ranks second on both charts, while arts and humanities earns the lowest salary at forty-two thousand dollars despite accounting for twenty-two percent of graduates."
  },

  visual: {
    kind: "mixed_chart",
    title: "2025 Graduate Starting Salaries vs Field Share",
    layout: "side-by-side",
    relationshipNote:
      "Cross-Chart Sync Active: Tap any field on the Bar Chart, Pie Chart, or Scroller to highlight BOTH visuals simultaneously.",
    panels: [
      {
        id: "salary-bar",
        title: "Starting Salary (Bar Chart)",
        subtitle: "USD Thousands",
        config: {
          kind: "bar_chart",
          title: "Average Starting Salary ($k USD)",
          orientation: "vertical",
          layout: "grouped",
          unit: "USD thousands",
          valueSuffix: "k",
          yDomain: [0, 80],
          categories: [
            { id: "engineering", label: "Engineering", shortLabel: "Eng" },
            { id: "healthcare", label: "Healthcare", shortLabel: "Health" },
            { id: "business", label: "Business", shortLabel: "Business" },
            { id: "arts", label: "Arts & Hum.", shortLabel: "Arts" }
          ],
          series: [
            {
              id: "salary",
              label: "Avg Starting Salary ($k)",
              color: "#2563eb",
              values: { engineering: 72, healthcare: 64, business: 56, arts: 42 }
            }
          ]
        }
      },
      {
        id: "share-pie",
        title: "Graduate Share (Pie Chart)",
        subtitle: "Total = 100%",
        config: {
          kind: "pie_chart",
          title: "Proportion of Graduates (%)",
          unit: "%",
          categories: [
            { id: "business", label: "Business", shortLabel: "Business", color: "#d97706" },
            { id: "healthcare", label: "Healthcare", shortLabel: "Healthcare", color: "#059669" },
            { id: "arts", label: "Arts & Humanities", shortLabel: "Arts", color: "#7c3aed" },
            { id: "engineering", label: "Engineering", shortLabel: "Engineering", color: "#2563eb" }
          ],
          charts: [
            {
              id: "grads_2025",
              title: "2025 Graduates",
              subtitle: "4 Fields (100%)",
              slices: [
                { categoryId: "business", value: 36 },
                { categoryId: "healthcare", value: 26 },
                { categoryId: "arts", value: 22 },
                { categoryId: "engineering", value: 16 }
              ]
            }
          ]
        }
      }
    ]
  },

  featureGroups: [
    { id: "inverse_outliers", label: "Group 1: Inverse Mismatch", color: "#2563eb", bgLight: "#eff6ff", borderColor: "#bfdbfe" },
    { id: "balanced_lower", label: "Group 2: Balanced & Lower", color: "#059669", bgLight: "#ecfdf5", borderColor: "#a7f3d0" }
  ],

  features: [
    {
      id: "engineering-mismatch",
      number: "01",
      shortTitle: "Engineering Paradox",
      shortSubtitle: "#1 Pay ($72k) · Smallest (16%)",
      title: "Engineering: Highest Pay Paired with Smallest Graduate Share",
      category: "Cross-Chart Inverse Pattern",
      groupId: "inverse_outliers",
      color: "#2563eb",
      roleTag: "#1 Salary · #4 Share",
      description:
        "Engineering exhibits the sharpest cross-chart contrast: graduates earn the highest average starting salary at $72,000, yet account for the smallest share of all graduates at just 16%.",
      modelSentence:
        "“Engineering displayed the starkest cross-chart contrast, commanding the highest starting salary at $72,000 despite representing the smallest proportion of graduates at only 16%.”",
      grammaticalFocus: "Concessive synthesis ('commanding the highest... despite representing the smallest...') uniting both charts in one clause.",
      examinerFocus: "Explicitly linking Chart A ($72k) to Chart B (16%) is what separates Band 9 mixed-chart responses from Band 6 separate summaries.",
      metrics: [
        { label: "Bar (Salary)", value: "$72,000 (#1)" },
        { label: "Pie (Share)", value: "16% (Smallest)" }
      ],
      visualRef: {
        kind: "mixed_chart",
        panelRefs: [
          { panelId: "salary-bar", ref: { kind: "bar_chart", categoryIds: ["engineering"], highlightType: "highest" } },
          { panelId: "share-pie", ref: { kind: "pie_chart", categoryIds: ["engineering"], highlightType: "smallest" } }
        ]
      }
    },
    {
      id: "business-volume",
      number: "02",
      shortTitle: "Business Dominance",
      shortSubtitle: "#1 Share (36%) · Mid Pay ($56k)",
      title: "Business Leads Graduate Share (36%) with Mid-Tier Pay ($56k)",
      category: "Volume vs Pay Contrast",
      groupId: "inverse_outliers",
      color: "#d97706",
      roleTag: "#1 Share · #3 Salary",
      description:
        "Business produces over one-third of all graduates (36%)—more than double Engineering's 16% share—yet ranks third in pay at $56,000 ($16,000 behind Engineering).",
      modelSentence:
        "“Conversely, business attracted the largest cohort at 36%—more than double engineering’s share—yet yielded a mid-tier starting salary of $56,000, lagging $16,000 behind engineering.”",
      grammaticalFocus: "Multiplier cross-reference ('more than double engineering's share') + participial pay gap ('lagging $16,000 behind').",
      examinerFocus: "Contrasting Business directly against Engineering highlights the inverse supply-and-pay dynamic.",
      metrics: [
        { label: "Pie (Share)", value: "36% (#1 Largest)" },
        { label: "Bar (Salary)", value: "$56,000 (-$16k vs Eng)" }
      ],
      visualRef: {
        kind: "mixed_chart",
        panelRefs: [
          { panelId: "salary-bar", ref: { kind: "bar_chart", categoryIds: ["business"], highlightType: "ranking" } },
          { panelId: "share-pie", ref: { kind: "pie_chart", categoryIds: ["business"], highlightType: "largest" } }
        ]
      }
    },
    {
      id: "healthcare-alignment",
      number: "03",
      shortTitle: "Healthcare Alignment",
      shortSubtitle: "#2 Pay ($64k) · #2 Share (26%)",
      title: "Healthcare Ranks Second on Both Charts ($64k & 26%)",
      category: "Consistent Alignment",
      groupId: "balanced_lower",
      color: "#059669",
      roleTag: "#2 Salary · #2 Share",
      description:
        "Unlike the inverse mismatches in Engineering and Business, Healthcare aligns consistently in second place across both visuals: 26% of graduates (just over a quarter) and $64,000 average starting pay.",
      modelSentence:
        "“Healthcare showed the closest alignment between popularity and earnings, ranking second in both graduate share (26%, or just over a quarter) and starting salary ($64,000).”",
      grammaticalFocus: "Correlative pair ('ranking second in both X and Y') highlighting visual alignment.",
      examinerFocus: "Pointing out the sole field whose rank matches on both charts shows mature analytical balance.",
      metrics: [
        { label: "Bar (Salary)", value: "$64,000 (#2)" },
        { label: "Pie (Share)", value: "26% (#2)" }
      ],
      visualRef: {
        kind: "mixed_chart",
        panelRefs: [
          { panelId: "salary-bar", ref: { kind: "bar_chart", categoryIds: ["healthcare"], highlightType: "ranking" } },
          { panelId: "share-pie", ref: { kind: "pie_chart", categoryIds: ["healthcare"], highlightType: "group" } }
        ]
      }
    },
    {
      id: "arts-lowest-pay",
      number: "04",
      shortTitle: "Arts Pay Floor",
      shortSubtitle: "Lowest Pay ($42k) · 22% Share",
      title: "Arts & Humanities: Lowest Earnings ($42k) Despite 22% Share",
      category: "Lowest Earnings",
      groupId: "balanced_lower",
      color: "#7c3aed",
      roleTag: "#4 Salary · #3 Share",
      description:
        "Arts and Humanities records the lowest starting salary at $42,000—$30,000 below Engineering—yet still accounts for 22% of graduates, noticeably exceeding Engineering's 16%.",
      modelSentence:
        "“Arts and humanities graduates earned the lowest starting salary at $42,000—$30,000 less than engineering peers—even though the field accounted for 22% of graduates, outnumbering engineering by six percentage points.”",
      grammaticalFocus: "Concessive clause ('even though...') + exact salary gap ($30,000) and share gap (6 percentage points).",
      examinerFocus: "Integrates both the $30k pay spread and the 6 pp cohort gap cleanly.",
      metrics: [
        { label: "Bar (Salary)", value: "$42,000 (-$30k vs Eng)" },
        { label: "Pie (Share)", value: "22% (+6 pp vs Eng)" }
      ],
      visualRef: {
        kind: "mixed_chart",
        panelRefs: [
          { panelId: "salary-bar", ref: { kind: "bar_chart", categoryIds: ["arts"], highlightType: "lowest" } },
          { panelId: "share-pie", ref: { kind: "pie_chart", categoryIds: ["arts"], highlightType: "group" } }
        ]
      }
    }
  ],

  vocabSectionTitle: "Cross-Chart Synthesis & Mixed Visual Lexicon",
  vocabSectionSubtitle: "high-register expressions for linking two different chart types seamlessly",
  vocabulary: [
    {
      word: "Inverse Relationship",
      meaning: "A pattern where a high rank on one chart corresponds to a low rank on the other.",
      example: "Engineering demonstrated an inverse relationship between starting pay and graduate volume."
    },
    {
      word: "Command a Salary",
      meaning: "To earn or receive a specified level of pay in the job market.",
      example: "Engineering graduates commanded the highest average starting salary at $72,000."
    },
    {
      word: "Closest Alignment",
      meaning: "The strongest match in ranking across two paired visuals.",
      example: "Healthcare showed the closest alignment, placing second in both pay and cohort share."
    },
    {
      word: "Lag Behind",
      meaning: "To fall noticeably below another category in earnings or quantity.",
      example: "Business graduates lagged $16,000 behind engineering in starting pay."
    },
    {
      word: "Outnumber",
      meaning: "To make up a larger share or count of people than another group.",
      example: "Arts graduates (22%) outnumbered engineering graduates (16%) by six percentage points."
    },
    {
      word: "Mid-Tier Earnings",
      meaning: "Salaries sitting near the middle of the compared distribution.",
      example: "Despite leading in graduate share, business yielded mid-tier earnings of $56,000."
    },
    {
      word: "Just Over a Quarter",
      meaning: "A natural fractional equivalent for 26%.",
      example: "Healthcare represented just over a quarter (26%) of all 2025 graduates."
    },
    {
      word: "Combined Majority",
      meaning: "Two categories that together exceed 50% of a pie chart.",
      example: "Business (36%) and healthcare (26%) formed a combined majority of 62% of graduates."
    }
  ],

  introduction: {
    sample:
      "The bar chart compares average starting salaries, in thousands of US dollars, across four university disciplines in 2025, while the pie chart breaks down the percentage share of graduates in each field.",
    badge: "Dual-Chart Scope · Zero 'Provided'",
    architectureTitle: "4-Element Mixed Chart Introduction Architecture",
    elements: [
      { num: 1, label: "Chart A Intro", detail: "Names the bar chart, its metric ('average starting salaries'), and unit ('thousands of US dollars')." },
      { num: 2, label: "Smooth Pivot ('while')", detail: "Joins both visuals in one seamless complex sentence instead of two choppy sentences." },
      { num: 3, label: "Chart B Intro", detail: "Names the pie chart and its proportional variable ('percentage share of graduates')." },
      { num: 4, label: "Shared Anchor", detail: "Links both visuals clearly through the shared four disciplines and year (2025)." }
    ]
  },

  overview: {
    sample:
      "Overall, graduate popularity did not mirror earning potential. Engineering offered the highest starting pay despite producing the smallest share of graduates, whereas business attracted by far the largest cohort for mid-range salaries; healthcare ranked consistently second on both measures, while arts and humanities recorded the lowest earnings.",
    badge: "Cross-Chart Synthesis · Zero Numbers",
    architectureTitle: "2-Pillar Mixed Chart Overview",
    pillars: [
      { num: 1, label: "Cross-Chart Relationship", detail: "Explicitly synthesises the inverse mismatch between Engineering (top pay, smallest cohort) and Business (top cohort, mid pay)." },
      { num: 2, label: "Full Visual Coverage", detail: "Captures both charts cleanly without inserting premature numbers." }
    ]
  },

  groupingSubtitle:
    "In Mixed Charts, you may either dedicate Body 1 to Chart A and Body 2 to Chart B (with cross-references!) OR synthesise by thematic clusters across both charts.",
  groupingStrategies: [
    {
      id: "chart-by-chart-linked",
      title: "Strategy A: Chart A (Salaries) + Chart B (Shares with Cross-Links) (Recommended)",
      subtitle: "Body 1: Salary Hierarchy ($72k → $42k) • Body 2: Graduate Shares (36% → 16%) Linked Back to Pay",
      badge: "Band 9 Recommended",
      isRecommended: true,
      accentColor: "#16a34a",
      body1: {
        title: "Body 1: Starting Salary Hierarchy Across the Four Fields",
        wordCount: 68,
        summary: "Reports the complete Bar Chart ranking clearly with exact pay gaps ($30k spread from $72k to $42k).",
        bullets: [
          { lead: "Top Earners", text: "Engineering ($72,000) led Healthcare ($64,000) by $8,000." },
          { lead: "Mid & Floor", text: "Business earned $56,000, while Arts trailed lowest at $42,000 ($30,000 below Engineering)." }
        ],
        excerpt:
          "Turning first to starting remuneration, engineering graduates commanded the highest average pay at $72,000, exceeding healthcare ($64,000) by $8,000..."
      },
      body2: {
        title: "Body 2: Graduate Distribution & Cross-Chart Contrasts",
        wordCount: 74,
        summary: "Reports the Pie Chart shares (100% total) while explicitly contrasting each field's volume against its salary rank.",
        bullets: [
          { lead: "Business + Health Majority", text: "Business (36%) and Healthcare (26%) together made up 62% of graduates." },
          { lead: "Arts vs Engineering Paradox", text: "Arts (22%) outnumbered top-paying Engineering (16%) by 6 percentage points." }
        ],
        excerpt:
          "By contrast, the pie chart reveals a markedly different distribution of graduates. Business accounted for the largest share at 36%—more than double engineering’s 16%..."
      }
    },
    {
      id: "field-by-field",
      title: "Strategy B: Thematic Synthesis (Inverse Mismatches vs Aligned/Lower Fields)",
      subtitle: "Body 1: Engineering & Business (Inverse) • Body 2: Healthcare & Arts",
      badge: "Alternative",
      accentColor: "#ea580c",
      body1: {
        title: "Body 1: The Engineering–Business Mismatch",
        wordCount: 70,
        summary: "Directly juxtaposes #1 salary / #4 share (Engineering) against #1 share / #3 salary (Business).",
        bullets: [
          { lead: "Engineering", text: "$72,000 salary (highest) vs 16% share (smallest)." },
          { lead: "Business", text: "36% share (largest) vs $56,000 salary ($16k below Engineering)." }
        ],
        excerpt:
          "The sharpest mismatch between earnings and volume appeared in engineering and business..."
      },
      body2: {
        title: "Body 2: Healthcare Alignment & Arts Pay Floor",
        wordCount: 66,
        summary: "Pairs Healthcare (#2 on both charts) with Arts (lowest pay despite 22% share).",
        bullets: [
          { lead: "Healthcare", text: "Ranked #2 on both visuals ($64,000 and 26%)." },
          { lead: "Arts & Humanities", text: "Lowest pay ($42,000) yet 22% of all graduates." }
        ],
        excerpt:
          "Meanwhile, healthcare aligned closely in second place on both visuals at $64,000 and 26%..."
      }
    }
  ],

  body1: {
    badge: "Body 1 — Starting Salary Hierarchy (Bar Chart)",
    heading: "Deconstructing Body Paragraph 1: Salaries & Spread Analysis",
    subtitle:
      "Deliver the complete Bar Chart hierarchy crisply in Body 1 so Body 2 can link the Pie Chart shares directly back to these salary benchmarks.",
    modelBadge: "Bar Chart Core",
    clusters: [
      {
        title: "1. Top Two Technical/Clinical Fields",
        badge: "$72k & $64k",
        color: "#2563eb",
        highlightLabel: "Top Pay Gap",
        highlightValue: "Engineering $72k · Healthcare $64k",
        analysisLabel: "Stepwise Comparison",
        analysisText: "Notes the exact $8,000 margin separating #1 Engineering from #2 Healthcare."
      },
      {
        title: "2. Business Mid-Range Anchor",
        badge: "$56k (#3)",
        color: "#d97706",
        highlightLabel: "Gap Below Peak",
        highlightValue: "$56k (-$16k vs Eng)",
        analysisLabel: "Consistent Spacing",
        analysisText: "Business sits exactly $8,000 below Healthcare, creating a neat $8k step across the top three fields."
      },
      {
        title: "3. Arts & Humanities Floor",
        badge: "$42k (-$30k)",
        color: "#7c3aed",
        highlightLabel: "Full Salary Spread",
        highlightValue: "$42,000 (58% of Eng pay)",
        analysisLabel: "Range Summary",
        analysisText: "Closing with the $30,000 overall spread frames the entire bar chart cleanly."
      }
    ],
    blueprintTitle: "3-Sentence Bar Chart Flow for Body 1",
    sentenceBlueprint: [
      {
        step: 1,
        label: "Top Two Earners",
        quote: "“Turning first to starting remuneration, engineering graduates commanded the highest average pay at $72,000, outearning healthcare graduates ($64,000) by $8,000.”"
      },
      {
        step: 2,
        label: "Mid-Tier Business",
        quote: "“Business occupied third place at $56,000—a further $8,000 lower and $16,000 behind engineering.”"
      },
      {
        step: 3,
        label: "Lowest Earner & Spread",
        quote: "“At the bottom of the pay scale, arts and humanities graduates received an average of $42,000, creating an overall $30,000 gap between the highest- and lowest-paid disciplines.”"
      }
    ]
  },

  modelAnalysisHeading: "Mixed Charts Analysis & Complete Band 9 Model Report",
  phrasingBankTitle: "Band 9 Cross-Chart Synthesis Phrasing Bank",
  phrasingGroups: [
    {
      title: "Linking Two Visuals",
      items: [
        "graduate popularity did not mirror earning potential — crisp overview synthesis",
        "despite commanding the highest starting pay — links Pie back to Bar",
        "showed the closest alignment between popularity and earnings — highlights #2/#2 match"
      ]
    },
    {
      title: "Salary & Spread Precision",
      items: [
        "commanded the highest average pay at $72,000 — formal remuneration verb",
        "outearning healthcare graduates by $8,000 — exact delta verb",
        "creating an overall $30,000 gap — summarises full chart range"
      ]
    },
    {
      title: "Pie Share & Grouping",
      items: [
        "formed a combined majority of 62% — sums Business (36%) + Healthcare (26%)",
        "more than double engineering's 16% share — exact 2.25× ratio",
        "outnumbering engineering by six percentage points — exact 22% vs 16% gap"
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
        badges: ["Both Charts Named", "Units Specified", "Zero 'Provided'"],
        text: "The bar chart compares average starting salaries, in thousands of US dollars, across four university disciplines in 2025, while the pie chart breaks down the percentage share of graduates in each field."
      },
      {
        id: "overview",
        title: "Paragraph 2 — Macro Overview",
        wordCount: 46,
        badges: ["Cross-Chart Link", "Zero Numbers", "All 4 Fields Covered"],
        text: "Overall, graduate popularity did not mirror earning potential. Engineering offered the highest starting pay despite producing the smallest share of graduates, whereas business attracted by far the largest cohort for mid-range salaries; healthcare ranked consistently second on both measures, while arts and humanities recorded the lowest earnings."
      },
      {
        id: "body1",
        title: "Paragraph 3 — Body 1 (Bar Chart: Starting Salaries)",
        wordCount: 66,
        badges: ["$72k Leader", "$8k Steps", "$30k Spread"],
        text: "Turning first to starting remuneration, engineering graduates commanded the highest average pay at $72,000, outearning healthcare graduates ($64,000) by $8,000. Business occupied third place at $56,000—a further $8,000 lower and $16,000 behind engineering. At the bottom of the pay scale, arts and humanities graduates received an average of $42,000, creating an overall $30,000 gap between the highest- and lowest-paid disciplines."
      },
      {
        id: "body2",
        title: "Paragraph 4 — Body 2 (Pie Chart: Graduate Shares & Cross-Links)",
        wordCount: 76,
        badges: ["62% Combined Majority", "Cross-Chart Paradox", "100% Accounted"],
        text: "By contrast, the pie chart reveals a markedly different distribution of graduates. Business accounted for the largest share at 36%—more than double engineering’s 16%—and combined with second-placed healthcare (26%, aligning closely with its second-place salary) to form a 62% majority of all graduates. Notably, arts and humanities represented 22% of the cohort, outnumbering top-earning engineering (16%) by six percentage points despite offering the lowest starting salary."
      }
    ]
  },

  connectorsHeading: "Cross-Chart Connectors for Mixed Visual Questions",
  connectorsSubtitle:
    "Use explicit cross-referencing linkers so your Body 2 connects Chart B directly back to Chart A's rankings.",
  connectorBadgeLabel: "Cross-Chart Linker",
  connectors: [
    {
      phrase: "While the pie chart breaks down",
      purpose: "Combines both visuals seamlessly inside a single Introduction sentence.",
      example: "The bar chart compares starting salaries, while the pie chart breaks down graduate shares."
    },
    {
      phrase: "Turning first to",
      purpose: "Opens Body 1 cleanly with Chart A without using 'According to the first chart,'.",
      example: "Turning first to starting remuneration, engineering commanded the highest pay at $72,000."
    },
    {
      phrase: "By contrast, the pie chart reveals",
      purpose: "Pivots smoothly to Chart B while signalling an inverse pattern.",
      example: "By contrast, the pie chart reveals that business produced the largest cohort at 36%."
    },
    {
      phrase: "Aligning closely with",
      purpose: "Explicitly highlights when a category holds the same rank on both charts.",
      example: "Healthcare accounted for 26% of graduates, aligning closely with its second-place salary."
    },
    {
      phrase: "Despite offering the lowest",
      purpose: "Closes Body 2 by linking Pie Chart volume directly back to Bar Chart pay.",
      example: "Arts accounted for 22% of graduates despite offering the lowest starting salary ($42,000)."
    }
  ]
};
