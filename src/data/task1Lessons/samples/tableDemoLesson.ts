import type { Task1Lesson } from "../../../types/task1Universal";

export const TABLE_DEMO_LESSON: Task1Lesson = {
  id: "table-railway-networks-demo",
  title: "Major Urban Metro Networks Worldwide",
  shortTitle: "Metro Networks (Table)",
  questionType: "table",
  questionTypeLabel: "Table",
  examSource: "IELTS Smart Board Demonstration Lesson",
  isDemonstration: true,
  unit: "km / stations / million passengers per year",
  promptText:
    "The table below gives information about the underground railway systems in five major global cities, including the year opened, total route length, number of stations, and annual ridership.\n\nSummarise the information by selecting and reporting the main features, and make comparisons where relevant.\n\nWrite at least 150 words.",
  promptParameters: [
    { label: "Format", value: "Comparative Data Table (5 Cities × 4 Metrics)" },
    { label: "Age Span", value: "1863 (London) to 2009 (Dubai)" },
    { label: "Scale Leader", value: "Shanghai (831 km · 408 stations · 3,650M)" },
    { label: "Efficiency Outlier", value: "Tokyo (2,380M riders on just 195 km)" }
  ],

  audio: {
    heading: "Listen First: Comparing Five Global Underground Metro Systems",
    subtitle:
      "Play the briefing before examining the data table. Identify which city leads every scale metric despite opening in the 1990s, which system is the oldest, and which network packs extraordinary ridership onto a relatively compact track length.",
    sources: [],
    clueScript:
      "This table compares five major urban metro systems—London, Paris, Tokyo, Shanghai, and Dubai—across four variables: opening year, route length, station count, and annual ridership. Older European networks like London and Paris opened more than a century ago, yet Shanghai, which opened in 1993, leads every operational metric with over eight hundred kilometres of track, more than four hundred stations, and over three and a half billion annual journeys. Dubai is the newest and smallest network by far, while Tokyo stands out as a remarkable density outlier, carrying more than twice London's ridership on less than half the route length."
  },

  visual: {
    kind: "table",
    title: "Global Urban Metro Systems — Key Operational Metrics",
    unit: "km / stations / million riders",
    caption: "Note: Annual ridership is reported in millions of passenger journeys per year.",
    columns: [
      { id: "opened", label: "Year Opened", shortLabel: "Opened", numeric: true },
      { id: "length_km", label: "Route Length (km)", shortLabel: "Length (km)", numeric: true, unitSuffix: " km" },
      { id: "stations", label: "Stations", shortLabel: "Stations", numeric: true },
      { id: "ridership_m", label: "Annual Ridership (M)", shortLabel: "Ridership (M)", numeric: true, unitSuffix: "M" }
    ],
    rows: [
      {
        id: "london",
        label: "London Underground",
        categoryTag: "Historic Pioneer",
        cells: {
          opened: { raw: 1863, display: "1863" },
          length_km: { raw: 402, display: "402 km" },
          stations: { raw: 272, display: "272" },
          ridership_m: { raw: 1180, display: "1,180M" }
        }
      },
      {
        id: "paris",
        label: "Paris Métro",
        categoryTag: "Historic Dense",
        cells: {
          opened: { raw: 1900, display: "1900" },
          length_km: { raw: 226, display: "226 km" },
          stations: { raw: 308, display: "308" },
          ridership_m: { raw: 1410, display: "1,410M" }
        }
      },
      {
        id: "tokyo",
        label: "Tokyo Metro",
        categoryTag: "High-Density Outlier",
        cells: {
          opened: { raw: 1927, display: "1927" },
          length_km: { raw: 195, display: "195 km" },
          stations: { raw: 180, display: "180" },
          ridership_m: { raw: 2380, display: "2,380M" }
        }
      },
      {
        id: "shanghai",
        label: "Shanghai Metro",
        categoryTag: "Modern Mega-Network",
        cells: {
          opened: { raw: 1993, display: "1993" },
          length_km: { raw: 831, display: "831 km" },
          stations: { raw: 408, display: "408" },
          ridership_m: { raw: 3650, display: "3,650M" }
        }
      },
      {
        id: "dubai",
        label: "Dubai Metro",
        categoryTag: "Modern Compact",
        cells: {
          opened: { raw: 2009, display: "2009" },
          length_km: { raw: 90, display: "90 km" },
          stations: { raw: 55, display: "55" },
          ridership_m: { raw: 260, display: "260M" }
        }
      }
    ]
  },

  featureGroups: [
    { id: "asian_modern", label: "Group 1: Asian & Modern", color: "#2563eb", bgLight: "#eff6ff", borderColor: "#bfdbfe" },
    { id: "european_historic", label: "Group 2: Historic Europe", color: "#7c3aed", bgLight: "#f5f3ff", borderColor: "#ddd6fe" }
  ],

  features: [
    {
      id: "shanghai-dominance",
      number: "01",
      shortTitle: "Shanghai Mega-Scale",
      shortSubtitle: "831 km · 408 stn · 3,650M",
      title: "Shanghai Leads All Three Operational Scale Metrics",
      category: "Overall Table Leader",
      groupId: "asian_modern",
      color: "#2563eb",
      roleTag: "#1 in Length, Stations & Riders",
      description:
        "Despite opening relatively recently in 1993, Shanghai Metro dominates every operational metric in the table: 831 km of track (more than double London's 402 km), 408 stations, and 3,650 million annual passengers.",
      modelSentence:
        "“Despite opening as recently as 1993, the Shanghai Metro surpasses every other network across all operational measures, spanning 831 km with 408 stations and serving 3,650 million passengers annually.”",
      grammaticalFocus: "Concessive prepositional phrase ('Despite opening as recently as 1993') + tripartite participial summary.",
      examinerFocus: "Grouping all three Shanghai maximums into one crisp sentence prevents table-reading bloat.",
      metrics: [
        { label: "Track Length", value: "831 km (2.07× London)" },
        { label: "Annual Ridership", value: "3,650M (14× Dubai)" }
      ],
      visualRef: {
        kind: "table",
        rowIds: ["shanghai"],
        cells: [
          { rowId: "shanghai", colId: "length_km" },
          { rowId: "shanghai", colId: "stations" },
          { rowId: "shanghai", colId: "ridership_m" }
        ],
        highlightType: "highest"
      }
    },
    {
      id: "tokyo-density-outlier",
      number: "02",
      shortTitle: "Tokyo Density Outlier",
      shortSubtitle: "2,380M on just 195 km",
      title: "Tokyo’s Extraordinary Ridership-to-Length Ratio",
      category: "Analytical Outlier",
      groupId: "asian_modern",
      color: "#059669",
      roleTag: "2× London Riders on <½ Track",
      description:
        "Tokyo Metro (opened 1927) operates just 195 km of track and 180 stations—less than half of London's route length—yet carries 2,380 million passengers annually, more than double London's 1,180 million.",
      modelSentence:
        "“Tokyo Metro stands out as an exceptional density outlier: although its 195 km network is less than half the length of London’s, it carries 2,380 million passengers per year—more than twice London’s volume.”",
      grammaticalFocus: "Concessive clause ('although its 195 km network is less than half...') linking two table columns analytically.",
      examinerFocus: "Cross-column synthesis (comparing Length against Ridership) is the hallmark of Band 9 table writing.",
      metrics: [
        { label: "Route Length", value: "195 km (4th longest)" },
        { label: "Ridership Rank", value: "2,380M (#2 overall)" }
      ],
      visualRef: {
        kind: "table",
        rowIds: ["tokyo"],
        cells: [
          { rowId: "tokyo", colId: "length_km" },
          { rowId: "tokyo", colId: "ridership_m" }
        ],
        highlightType: "outlier"
      }
    },
    {
      id: "dubai-compact-newest",
      number: "03",
      shortTitle: "Dubai Compact System",
      shortSubtitle: "Opened 2009 · 90 km · 260M",
      title: "Dubai as Newest and Smallest Network Across Every Scale Metric",
      category: "Table Minimums",
      groupId: "asian_modern",
      color: "#d97706",
      roleTag: "Youngest & Smallest",
      description:
        "Opened in 2009—146 years after London—Dubai Metro is the newest and most compact system on every measure, comprising 90 km of track, 55 stations, and 260 million annual journeys (roughly one-fourteenth of Shanghai's ridership).",
      modelSentence:
        "“At the opposite extreme, Dubai Metro—the youngest network, inaugurated in 2009—records the lowest figures across every scale indicator, with 90 km of route, 55 stations, and 260 million annual journeys.”",
      grammaticalFocus: "Appositive dash clause ('—the youngest network, inaugurated in 2009—') + parallel list.",
      examinerFocus: "Explicitly contrasting the two newest systems (Shanghai 1993 vs Dubai 2009) proves that age alone does not determine network size.",
      metrics: [
        { label: "Opened / Length", value: "2009 · 90 km" },
        { label: "Stations / Riders", value: "55 stn · 260M" }
      ],
      visualRef: {
        kind: "table",
        rowIds: ["dubai"],
        cells: [
          { rowId: "dubai", colId: "opened" },
          { rowId: "dubai", colId: "length_km" },
          { rowId: "dubai", colId: "stations" },
          { rowId: "dubai", colId: "ridership_m" }
        ],
        highlightType: "lowest"
      }
    },
    {
      id: "london-oldest",
      number: "04",
      shortTitle: "London Pioneer (1863)",
      shortSubtitle: "Oldest · 402 km · 1,180M",
      title: "London Underground: Oldest System & Second-Longest Route",
      category: "Historic Benchmark",
      groupId: "european_historic",
      color: "#7c3aed",
      roleTag: "#1 Age · #2 Track Length",
      description:
        "Inaugurated in 1863, the London Underground is the oldest system in the table and still ranks second in route length (402 km), yet carries fewer passengers (1,180M) than Paris, Tokyo, or Shanghai.",
      modelSentence:
        "“London Underground is by far the oldest network, having opened in 1863, and retains the second-longest route at 402 km; nevertheless, its annual ridership of 1,180 million trails behind Paris, Tokyo, and Shanghai.”",
      grammaticalFocus: "Perfect participle ('having opened in 1863') + contrastive semicolon ('nevertheless,').",
      examinerFocus: "Contrasting London's #1 age and #2 track length against its #4 ridership demonstrates strong analytical synthesis.",
      metrics: [
        { label: "Opened", value: "1863 (#1 Oldest)" },
        { label: "Length vs Riders", value: "402 km · 1,180M" }
      ],
      visualRef: {
        kind: "table",
        rowIds: ["london"],
        cells: [
          { rowId: "london", colId: "opened" },
          { rowId: "london", colId: "length_km" }
        ],
        highlightType: "comparison"
      }
    },
    {
      id: "paris-station-density",
      number: "05",
      shortTitle: "Paris Station Density",
      shortSubtitle: "308 Stations in 226 km",
      title: "Paris Métro Packs More Stations into Shorter Track than London",
      category: "Cross-City Comparison",
      groupId: "european_historic",
      color: "#dc2626",
      roleTag: "#2 Station Count (308)",
      description:
        "Opened in 1900, the Paris Métro has a much shorter network than London (226 km vs 402 km) yet operates 36 more stations (308 vs 272) and handles 230 million more journeys annually (1,410M vs 1,180M).",
      modelSentence:
        "“By comparison, the Paris Métro (opened in 1900) operates over a shorter 226 km footprint than London, yet incorporates more stations (308 versus 272) and attracts a higher ridership of 1,410 million.”",
      grammaticalFocus: "Direct pairwise contrast ('shorter... than London, yet incorporates more stations...').",
      examinerFocus: "Comparing London and Paris side-by-side highlights the striking difference in station spacing.",
      metrics: [
        { label: "Paris vs London Stns", value: "308 vs 272 (+36)" },
        { label: "Paris vs London Riders", value: "1,410M vs 1,180M" }
      ],
      visualRef: {
        kind: "table",
        rowIds: ["paris", "london"],
        cells: [
          { rowId: "paris", colId: "stations" },
          { rowId: "paris", colId: "ridership_m" }
        ],
        highlightType: "comparison"
      }
    }
  ],

  vocabSectionTitle: "Table Synthesis & Operational Metrics Lexicon",
  vocabSectionSubtitle: "high-register nouns and verbs for comparing multi-column data tables",
  vocabulary: [
    {
      word: "Inaugurated",
      meaning: "Officially opened or put into public operation for the first time.",
      example: "The London Underground was inaugurated in 1863, predating Dubai Metro by 146 years."
    },
    {
      word: "Operational Measures",
      meaning: "Quantifiable indicators of how a system performs or is sized (length, stations, ridership).",
      example: "Shanghai leads all five cities across every operational measure in the table."
    },
    {
      word: "Density Outlier",
      meaning: "A data entry whose ratio of output to physical size differs dramatically from the norm.",
      example: "Tokyo Metro represents a notable density outlier, carrying 2,380 million riders on just 195 km."
    },
    {
      word: "Spanning",
      meaning: "Extending across a specified distance or length.",
      example: "Shanghai's network is by far the most extensive, spanning 831 kilometres."
    },
    {
      word: "Compact Footprint",
      meaning: "A relatively small physical extent or coverage area.",
      example: "Despite its compact 226 km footprint, the Paris Métro serves 308 stations."
    },
    {
      word: "No Direct Correlation",
      meaning: "No consistent cause-and-effect relationship between two columns in a table.",
      example: "The table reveals no direct correlation between a network's age and its passenger capacity."
    },
    {
      word: "Surpass",
      meaning: "To exceed or outstrip another figure or category.",
      example: "Paris surpasses London in both station count and annual passenger volume."
    },
    {
      word: "Trail Behind",
      meaning: "To rank noticeably lower than other compared entries.",
      example: "Dubai trails far behind the other four cities across all three scale metrics."
    }
  ],

  introduction: {
    sample:
      "The table compares five major urban underground railway networks—located in London, Paris, Tokyo, Shanghai, and Dubai—in terms of their inauguration year, total route length, station count, and annual passenger volume.",
    badge: "4-Column Scope Paraphrase",
    architectureTitle: "4-Element Table Introduction Architecture",
    elements: [
      { num: 1, label: "Reporting Verb", detail: "“The table compares...” immediately establishes analytical comparison." },
      { num: 2, label: "Entities Named", detail: "Lists the five global cities concisely using an appositive dash clause." },
      { num: 3, label: "Column Paraphrase", detail: "Converts raw column headers into crisp noun phrases ('inauguration year', 'annual passenger volume')." },
      { num: 4, label: "Zero Redundancy", detail: "Eliminates prompt copy-pasting and avoids 'given/provided'." }
    ]
  },

  overview: {
    sample:
      "Overall, there is no straightforward correlation between a metro system’s age and its operational scale. While Shanghai’s relatively modern network dominates every size and ridership metric, Dubai’s newest system is by far the smallest; meanwhile, older European networks are considerably less heavily used per kilometre than high-density Asian systems such as Tokyo.",
    badge: "Cross-Column Insight · Zero Numbers",
    architectureTitle: "2-Pillar Table Overview Architecture",
    pillars: [
      { num: 1, label: "Cross-Column Relationship", detail: "Points out that age does NOT predict size (Shanghai 1993 is biggest; Dubai 2009 is smallest)." },
      { num: 2, label: "Regional Operational Contrast", detail: "Contrasts high-volume Asian networks (Shanghai & Tokyo) against historic European systems (London & Paris)." }
    ]
  },

  groupingSubtitle:
    "Never read a table row-by-row from top to bottom. Group rows by analytical profile—High-Volume Asian & Modern Extremes vs Historic European Networks—so every sentence makes a meaningful comparison.",
  groupingStrategies: [
    {
      id: "regional-profile",
      title: "Strategy A: High-Volume Asian / Modern Extremes vs Historic Europe (Recommended)",
      subtitle: "Body 1: Shanghai, Tokyo & Dubai (Modern Scale & Density) • Body 2: London & Paris (Historic Pioneers)",
      badge: "Band 9 Recommended",
      isRecommended: true,
      accentColor: "#16a34a",
      body1: {
        title: "Body 1: Asian & Middle Eastern Contrasts (Shanghai, Tokyo & Dubai)",
        wordCount: 78,
        summary: "Contrasts the table's scale leader (Shanghai), density outlier (Tokyo), and compact newcomer (Dubai).",
        bullets: [
          { lead: "Shanghai #1", text: "Opened 1993; leads track (831 km), stations (408), and riders (3,650M)." },
          { lead: "Tokyo Outlier", text: "Opened 1927; carries 2,380M riders on just 195 km and 180 stations." },
          { lead: "Dubai Minimum", text: "Opened 2009; smallest on every metric (90 km, 55 stations, 260M riders)." }
        ],
        excerpt:
          "Looking first at the Asian and Middle Eastern networks, Shanghai Metro dominates every operational measure despite opening as recently as 1993..."
      },
      body2: {
        title: "Body 2: Historic European Networks (London vs Paris)",
        wordCount: 68,
        summary: "Directly compares the two oldest systems, highlighting London's longer route versus Paris's denser stations and higher ridership.",
        bullets: [
          { lead: "London Pioneer", text: "Oldest (1863) and second-longest (402 km), yet 272 stations and 1,180M riders." },
          { lead: "Paris Density", text: "Opened 1900; shorter 226 km track but 308 stations and 1,410M riders." },
          { lead: "Cross-Group Tie", text: "Both European networks carry far fewer riders than Shanghai or Tokyo." }
        ],
        excerpt:
          "Turning to the historic European systems, London Underground is by far the oldest, inaugurated in 1863, and retains the second-longest route at 402 km..."
      }
    },
    {
      id: "infrastructure-vs-usage",
      title: "Strategy B: Physical Infrastructure vs Passenger Usage",
      subtitle: "Body 1: Age, Route Length & Stations • Body 2: Annual Ridership & Density Ratios",
      badge: "Alternative",
      accentColor: "#ea580c",
      body1: {
        title: "Body 1: Historical Age & Physical Network Footprint",
        wordCount: 72,
        summary: "Compares opening years, track lengths, and station counts across all five cities.",
        bullets: [
          { lead: "Age Range", text: "Spans 146 years from London (1863) and Paris (1900) to Shanghai (1993) and Dubai (2009)." },
          { lead: "Track & Stations", text: "Shanghai (831 km, 408 stn) > London (402 km, 272 stn) vs Paris (226 km, 308 stn) > Tokyo (195 km, 180 stn) > Dubai (90 km, 55 stn)." }
        ],
        excerpt:
          "In terms of historical origin and physical footprint, London (1863) and Paris (1900) are the oldest systems, yet Shanghai (1993) boasts the longest network at 831 km..."
      },
      body2: {
        title: "Body 2: Annual Ridership & Efficiency Outliers",
        wordCount: 66,
        summary: "Focuses exclusively on passenger volume and cross-column intensity.",
        bullets: [
          { lead: "Asian Ridership Lead", text: "Shanghai (3,650M) and Tokyo (2,380M) far outstrip Paris (1,410M) and London (1,180M)." },
          { lead: "Dubai Floor", text: "Dubai carries 260M annually—roughly one-fourteenth of Shanghai." }
        ],
        excerpt:
          "Annual ridership reveals an even sharper divide, led by Shanghai (3,650 million) and high-density Tokyo (2,380 million)..."
      }
    }
  ],

  body1: {
    badge: "Body 1 — Asian & Modern Extremes (Shanghai, Tokyo & Dubai)",
    heading: "Deconstructing Body Paragraph 1: Extremes & Density Outliers",
    subtitle:
      "Watch how grouping the maximum (Shanghai), the efficiency outlier (Tokyo), and the minimum (Dubai) delivers maximum analytical impact.",
    modelBadge: "Scale & Density",
    clusters: [
      {
        title: "1. Shanghai’s All-Round Scale Lead",
        badge: "3× Maximum",
        color: "#2563eb",
        highlightLabel: "Shanghai Totals",
        highlightValue: "831 km · 408 stn · 3,650M",
        analysisLabel: "Concessive Contrast",
        analysisText: "Opening with 'Despite opening as recently as 1993' immediately connects Column 1 (Age) to Columns 2–4 (Scale)."
      },
      {
        title: "2. Tokyo’s Cross-Column Outlier Ratio",
        badge: "High Density",
        color: "#059669",
        highlightLabel: "Tokyo Efficiency",
        highlightValue: "2,380M on 195 km",
        analysisLabel: "Band 9 Insight",
        analysisText: "Contrasting Tokyo's 4th-place length (195 km) with its 2nd-place ridership (2,380M) shows deep data comprehension."
      },
      {
        title: "3. Dubai’s Compact Floor",
        badge: "3× Minimum",
        color: "#d97706",
        highlightLabel: "Dubai Totals",
        highlightValue: "2009 · 90 km · 55 stn · 260M",
        analysisLabel: "Ratio Benchmark",
        analysisText: "Framing Dubai's 260M ridership as 'roughly one-fourteenth of Shanghai's' anchors the full spread of the table."
      }
    ],
    blueprintTitle: "3-Sentence Analytical Flow for Body 1",
    sentenceBlueprint: [
      {
        step: 1,
        label: "Table Leader (Shanghai)",
        quote: "“Looking first at the Asian and Middle Eastern systems, Shanghai Metro dominates every operational metric despite opening as recently as 1993, spanning 831 km across 408 stations and serving 3,650 million passengers annually.”"
      },
      {
        step: 2,
        label: "Density Outlier (Tokyo)",
        quote: "“Tokyo Metro (1927) stands out for its extraordinary intensity: although its 195 km network and 180 stations are comparatively modest, it handles 2,380 million journeys per year—second only to Shanghai.”"
      },
      {
        step: 3,
        label: "Table Minimum (Dubai)",
        quote: "“At the opposite extreme, Dubai Metro—the youngest network, inaugurated in 2009—records the smallest figures in every column, with 90 km of track, 55 stations, and 260 million annual riders.”"
      }
    ]
  },

  modelAnalysisHeading: "Table Data Analysis & Complete Band 9 Model Report",
  phrasingBankTitle: "High-Register Data Table Phrasing Bank",
  phrasingGroups: [
    {
      title: "Extremes & Rankings",
      items: [
        "dominates every operational metric — summarises multiple column maximums at once",
        "second only to Shanghai — crisp #2 ranking marker",
        "at the opposite extreme, — sharp pivot to table minimums"
      ]
    },
    {
      title: "Cross-Column Outliers",
      items: [
        "stands out for its extraordinary intensity — flags a ratio anomaly",
        "operates over a shorter footprint than London, yet incorporates more stations — cross-column contrast",
        "no straightforward correlation between X and Y — high-level analytical overview"
      ]
    },
    {
      title: "Historic & Temporal Anchors",
      items: [
        "inaugurated in 1863 — formal synonym for 'opened'",
        "despite opening as recently as 1993 — concessive age contrast",
        "retains the second-longest route — connects past origin to present rank"
      ]
    }
  ],

  modelAnswer: {
    wordCount: 230,
    paragraphs: [
      {
        id: "intro",
        title: "Paragraph 1 — Introduction",
        wordCount: 33,
        badges: ["5 Cities Named", "4 Columns Paraphrased", "Zero 'Provided'"],
        text: "The table compares five major urban underground railway networks—located in London, Paris, Tokyo, Shanghai, and Dubai—in terms of their inauguration year, total route length, station count, and annual passenger volume."
      },
      {
        id: "overview",
        title: "Paragraph 2 — Macro Overview",
        wordCount: 51,
        badges: ["Cross-Column Insight", "Zero Numbers", "Regional Contrast"],
        text: "Overall, there is no straightforward correlation between a metro system’s age and its operational scale. While Shanghai’s relatively modern network dominates every size and ridership metric, Dubai’s newest system is by far the smallest; meanwhile, older European networks are considerably less heavily used per kilometre than high-density Asian systems such as Tokyo."
      },
      {
        id: "body1",
        title: "Paragraph 3 — Body 1 (Asian & Middle Eastern Extremes)",
        wordCount: 78,
        badges: ["Shanghai #1", "Tokyo Outlier", "Dubai Floor"],
        text: "Looking first at the Asian and Middle Eastern systems, Shanghai Metro dominates every operational metric despite opening as recently as 1993, spanning 831 km across 408 stations and serving 3,650 million passengers annually. Tokyo Metro (1927) stands out for its extraordinary intensity: although its 195 km network and 180 stations are comparatively modest, it handles 2,380 million journeys per year—second only to Shanghai. At the opposite extreme, Dubai Metro—inaugurated in 2009—records the smallest figures everywhere, with 90 km, 55 stations, and 260 million riders."
      },
      {
        id: "body2",
        title: "Paragraph 4 — Body 2 (Historic European Systems)",
        wordCount: 68,
        badges: ["London Oldest (1863)", "Paris Station Density", "2× Ridership Contrast"],
        text: "Turning to the historic European networks, London Underground is by far the oldest, having opened in 1863, and retains the second-longest track length at 402 km; nevertheless, its 272 stations and 1,180 million annual riders trail behind several peers. By comparison, the Paris Métro (opened in 1900) spans a much shorter 226 km footprint yet incorporates 308 stations and attracts 1,410 million journeys—still far below Tokyo and Shanghai."
      }
    ]
  },

  connectorsHeading: "Analytical & Cross-Column Connectors for Data Tables",
  connectorsSubtitle:
    "Use concessive and comparative connectors to link multiple columns rather than listing raw numbers cell by cell.",
  connectorBadgeLabel: "Table Linker",
  connectors: [
    {
      phrase: "Despite opening as recently as",
      purpose: "Contrasts a recent opening year against #1 operational scale.",
      example: "Despite opening as recently as 1993, Shanghai leads every size and ridership metric."
    },
    {
      phrase: "Second only to",
      purpose: "Ranks a runner-up directly against the leader without repetitive 'second highest'.",
      example: "Tokyo handles 2,380 million journeys annually, second only to Shanghai's 3,650 million."
    },
    {
      phrase: "At the opposite extreme,",
      purpose: "Transitions smoothly from table maximums to table minimums.",
      example: "At the opposite extreme, Dubai Metro records the lowest figures in every operational column."
    },
    {
      phrase: "Nevertheless,",
      purpose: "Flags a surprise drop between a network's physical size and its lower ridership.",
      example: "London retains the second-longest route at 402 km; nevertheless, its ridership trails Paris and Tokyo."
    },
    {
      phrase: "By comparison,",
      purpose: "Pairs two closely related table rows (London and Paris) for direct contrast.",
      example: "By comparison, the Paris Métro packs 308 stations into a shorter 226 km route."
    }
  ]
};
