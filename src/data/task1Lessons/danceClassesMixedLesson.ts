import type { Task1Lesson } from "../../types/task1Universal";

export const DANCE_CLASSES_MIXED_LESSON: Task1Lesson = {
  id: "task1-dance-classes-australia-mixed",
  title: "Location & Types of Dance Classes in an Australian Town",
  shortTitle: "Dance Classes (Pie + Bar)",
  questionType: "mixed_chart",
  questionTypeLabel: "Mixed Charts",
  examSource: "IELTS Academic Writing Task 1",
  isDemonstration: false,
  unit: "% of classes (Pie) & number of students (Bar)",
  promptText:
    "The charts below give information on the location and types of dance classes young people in a town in Australia are currently attending.\n\nSummarise the information by selecting and reporting the main features, and make comparisons where relevant.\n\nWrite at least 150 words.",
  originalScanImageUrl: "/materials/dance-classes-australia-smartboard.svg",
  originalScanCaption:
    "16:9 Smartboard Vector Plate • Location of Dance Classes (%) & Types of Dance Classes by Age Group (Australian Town)",
  promptParameters: [
    { label: "Format", value: "Mixed Charts (Pie Chart + Grouped Bar Chart)" },
    { label: "Panel A Metric", value: "Venue Share (% of All Classes = 100%)" },
    { label: "Panel B Metric", value: "Students Enrolled (Under 11 vs 11–16)" },
    { label: "Key Synthesis", value: "Private studios lead (48%); age reverses Ballet vs Modern" }
  ],

  audio: {
    heading: "Listen First: Dance Class Venues & Age Preferences in Australia",
    subtitle:
      "Play the audio briefing before inspecting the paired pie chart and bar chart. Listen for which venue accounts for nearly half of all classes and how dance preferences flip completely between under-11s and teenagers.",
    sources: [],
    clueScript:
      "This mixed-chart question pairs a pie chart showing where young people attend dance classes in an Australian town with a horizontal grouped bar chart comparing student numbers across ballet, tap, and modern dance for two age groups: under 11 and 11 to 16. On the pie chart, private studios overwhelmingly dominate at 48 percent—nearly half of all classes and exactly double second-placed after-school school halls at 24 percent. Community halls and other venues account for 18 percent, while college-based studios represent the smallest share at just 10 percent. Turning to dance styles, a sharp age reversal stands out: children under 11 strongly favour ballet with 600 students—double the 300 older students—whereas teenagers aged 11 to 16 clearly prefer modern dance at roughly 520 students compared with only 300 under-11s. Tap dance bridges both age brackets almost evenly, attracting 450 younger students and around 420 older students."
  },

  visual: {
    kind: "mixed_chart",
    title: "Location of Dance Classes (%) + Types by Age Group (Students)",
    layout: "stacked",
    relationshipNote:
      "Cross-Chart Smartboard Sync: Tap any pie slice, bar, or Feature Scroller item to highlight linked insights.",
    panels: [
      {
        id: "dance-location-pie",
        title: "Location of Dance Classes",
        subtitle: "Pie Chart · Total = 100%",
        config: {
          kind: "pie_chart",
          title: "Location of dance classes (%)",
          unit: "%",
          categories: [
            { id: "private_studios", label: "Private studios", shortLabel: "Private", color: "#2563eb" },
            { id: "school_halls", label: "School halls (after-school)", shortLabel: "School", color: "#0d9488" },
            { id: "community_halls", label: "Community halls & other", shortLabel: "Community", color: "#d97706" },
            { id: "college_studios", label: "College-based studios", shortLabel: "College", color: "#7c3aed" }
          ],
          charts: [
            {
              id: "venue_share",
              title: "Venue Share",
              subtitle: "4 Locations (100%)",
              slices: [
                { categoryId: "private_studios", value: 48 },
                { categoryId: "school_halls", value: 24 },
                { categoryId: "community_halls", value: 18 },
                { categoryId: "college_studios", value: 10 }
              ]
            }
          ]
        }
      },
      {
        id: "dance-types-bar",
        title: "Types of Dance Classes (by Age Group)",
        subtitle: "Grouped Horizontal Bar · Number of Students",
        config: {
          kind: "bar_chart",
          title: "Types of dance classes (by age group)",
          orientation: "horizontal",
          layout: "grouped",
          unit: "students",
          valueSuffix: "",
          yDomain: [0, 700],
          categories: [
            { id: "ballet", label: "Ballet", shortLabel: "Ballet" },
            { id: "tap", label: "Tap", shortLabel: "Tap" },
            { id: "modern", label: "Modern", shortLabel: "Modern" }
          ],
          series: [
            {
              id: "under_11",
              label: "Under 11",
              color: "#2563eb",
              values: { ballet: 600, tap: 450, modern: 300 }
            },
            {
              id: "age_11_16",
              label: "11–16",
              color: "#0f766e",
              values: { ballet: 300, tap: 420, modern: 520 }
            }
          ]
        }
      }
    ]
  },

  featureGroups: [
    {
      id: "venue_locations",
      label: "Body 1 (Chart A: Venue Locations)",
      color: "#2563eb",
      bgLight: "#eff6ff",
      borderColor: "#bfdbfe"
    },
    {
      id: "dance_styles_age",
      label: "Body 2 (Chart B: Styles by Age)",
      color: "#0f766e",
      bgLight: "#f0fdfa",
      borderColor: "#99f6e4"
    }
  ],

  features: [
    {
      id: "private-studios-lead",
      number: "01",
      shortTitle: "Private Studios Lead",
      shortSubtitle: "48% (Nearly Half · 2× School)",
      title: "Private Studios Dominate at 48% of All Dance Classes",
      category: "Pie Chart · Dominant Share",
      groupId: "venue_locations",
      color: "#2563eb",
      roleTag: "#1 Venue · Nearly Half",
      description:
        "Private studios host 48% of all classes — nearly half, and exactly double school halls (24%).",
      modelSentence:
        "“Private studios host nearly half of all classes at 48%, exactly double the 24% held in school halls.”",
      grammaticalFocus: "Fractional equivalent ('nearly half') + exact multiplier ('exactly double').",
      examinerFocus: "Pair 48% with 24% immediately to showcase an instant 2:1 ratio.",
      metrics: [
        { label: "Private Studios", value: "48% (#1)" },
        { label: "vs School Halls", value: "Exact 2× (24%)" }
      ],
      visualRef: {
        kind: "mixed_chart",
        panelRefs: [
          {
            panelId: "dance-location-pie",
            ref: { kind: "pie_chart", categoryIds: ["private_studios", "school_halls"], highlightType: "largest" }
          }
        ]
      }
    },
    {
      id: "school-community-mid",
      number: "02",
      shortTitle: "School & Community Halls",
      shortSubtitle: "24% + 18% (Combined 42%)",
      title: "School Halls (24%) & Community Halls (18%) Form Mid-Tier",
      category: "Pie Chart · Mid-Tier Pair",
      groupId: "venue_locations",
      color: "#0d9488",
      roleTag: "#2 & #3 · 42% Combined",
      description:
        "After-school school halls (24%) and community halls & other venues (18%) together make up 42%.",
      modelSentence:
        "“After-school school halls account for nearly a quarter (24%), followed by community halls at 18%.”",
      grammaticalFocus: "Clean descending pair ('nearly a quarter (24%), followed by... at 18%').",
      examinerFocus: "Notice Private (48%) + School (24%) = 72% (nearly three-quarters of all classes).",
      metrics: [
        { label: "School / Community", value: "24% · 18%" },
        { label: "Top 2 Combined", value: "72% (≈ 3/4)" }
      ],
      visualRef: {
        kind: "mixed_chart",
        panelRefs: [
          {
            panelId: "dance-location-pie",
            ref: { kind: "pie_chart", categoryIds: ["school_halls", "community_halls"], highlightType: "group" }
          }
        ]
      }
    },
    {
      id: "college-studios-lowest",
      number: "03",
      shortTitle: "College Studios Lowest",
      shortSubtitle: "10% (Smallest · ~1/5 of Private)",
      title: "College-Based Studios Hold Smallest Share at 10%",
      category: "Pie Chart · Minimum Share",
      groupId: "venue_locations",
      color: "#7c3aed",
      roleTag: "#4 Lowest · One-Tenth",
      description:
        "College-based studios account for the smallest proportion at just 10% (nearly 5× lower than private).",
      modelSentence:
        "“College-based studios represent the smallest share at just one-tenth (10%), nearly five times lower than private venues.”",
      grammaticalFocus: "Fractional noun ('one-tenth') + comparative ratio ('nearly five times lower').",
      examinerFocus: "Close Body 1 with the minimum share so all 100% of the pie is accounted for.",
      metrics: [
        { label: "College Studios", value: "10% (Lowest)" },
        { label: "vs Private", value: "~4.8× Smaller" }
      ],
      visualRef: {
        kind: "mixed_chart",
        panelRefs: [
          {
            panelId: "dance-location-pie",
            ref: { kind: "pie_chart", categoryIds: ["college_studios"], highlightType: "smallest" }
          }
        ]
      }
    },
    {
      id: "ballet-under11-peak",
      number: "04",
      shortTitle: "Ballet Peaks (Under 11)",
      shortSubtitle: "600 vs 300 (Exact 2:1 Ratio)",
      title: "Ballet Tops Under-11 Enrolments at 600 (Double 11–16's 300)",
      category: "Bar Chart · Overall Peak",
      groupId: "dance_styles_age",
      color: "#1d4ed8",
      roleTag: "600 Peak · 2× Older",
      description:
        "Ballet hits the chart's highest count at 600 under-11s — exactly double the 300 aged 11–16.",
      modelSentence:
        "“Ballet is overwhelmingly popular among under-11s at 600 students, exactly twice the 300 enrolled aged 11–16.”",
      grammaticalFocus: "Exact multiplier ('exactly twice the 300 enrolled') + present simple.",
      examinerFocus: "Use Present Simple ('are currently attending') — never past tense!",
      metrics: [
        { label: "Under 11", value: "600 (#1 Overall)" },
        { label: "11–16", value: "300 (Exact Half)" }
      ],
      visualRef: {
        kind: "mixed_chart",
        panelRefs: [
          {
            panelId: "dance-types-bar",
            ref: { kind: "bar_chart", categoryIds: ["ballet"], highlightType: "highest" }
          }
        ]
      }
    },
    {
      id: "modern-age-reversal",
      number: "05",
      shortTitle: "Modern Flips to 11–16",
      shortSubtitle: "~520 vs 300 (Mirror Reversal)",
      title: "Modern Dance Reverses the Pattern (~520 Older vs 300 Younger)",
      category: "Bar Chart · Age Reversal",
      groupId: "dance_styles_age",
      color: "#0f766e",
      roleTag: "Top 11–16 · Age Flip",
      description:
        "Modern dance flips the age gap: it is #1 for 11–16s (~520) but lowest for under-11s (300).",
      modelSentence:
        "“By contrast, modern dance reverses this pattern, attracting roughly 520 older students compared with just 300 under-11s.”",
      grammaticalFocus: "Contrast pivot ('By contrast, ... reverses this pattern,') + 'roughly 520'.",
      examinerFocus: "Contrasting Ballet (600→300) against Modern (300→~520) earns Band 9.",
      metrics: [
        { label: "11–16", value: "~520 (#1 Older)" },
        { label: "Under 11", value: "300 (Lowest U11)" }
      ],
      visualRef: {
        kind: "mixed_chart",
        panelRefs: [
          {
            panelId: "dance-types-bar",
            ref: { kind: "bar_chart", categoryIds: ["modern"], highlightType: "gap" }
          }
        ]
      }
    },
    {
      id: "tap-even-balance",
      number: "06",
      shortTitle: "Tap Bridges Both Ages",
      shortSubtitle: "450 vs ~420 (Closest Match)",
      title: "Tap Dance Attracts Nearly Equal Numbers Across Both Ages",
      category: "Bar Chart · Closest Parity",
      groupId: "dance_styles_age",
      color: "#d97706",
      roleTag: "Δ ~30 · Most Balanced",
      description:
        "Tap shows the smallest age gap, drawing 450 under-11s and roughly 420 older students.",
      modelSentence:
        "“Meanwhile, tap dance appeals almost equally to both groups, with 450 under-11s and approximately 420 aged 11–16.”",
      grammaticalFocus: "Parity phrasing ('appeals almost equally to both groups') + approximation.",
      examinerFocus: "Highlighting Tap's near-equality makes the Ballet/Modern reversal stand out sharply.",
      metrics: [
        { label: "Under 11 / 11–16", value: "450 vs ~420" },
        { label: "Age Gap", value: "Only ~30 students" }
      ],
      visualRef: {
        kind: "mixed_chart",
        panelRefs: [
          {
            panelId: "dance-types-bar",
            ref: { kind: "bar_chart", categoryIds: ["tap"], highlightType: "similarity" }
          }
        ]
      }
    }
  ],

  mindmap: {
    title: "Dance Classes (Pie + Bar) — Intro to Body 2 One-Liner Map",
    badge: "2-Chart Mixed Synthesis",
    branches: [
      {
        id: "branch-venues",
        title: "Body 1: Dance Class Locations (Pie Chart — 100%)",
        badge: "Chart A • Venue Share",
        color: "#2563eb",
        borderColor: "#bfdbfe",
        bgLight: "#eff6ff",
        summary: "Rank all four venues cleanly from Private studios (48%) down to College studios (10%).",
        correlationNote: "Private (48%) = 2× School (24%) and ~5× College (10%).",
        pieces: [
          {
            label: "Private Studios",
            value: "48% (#1)",
            detail: "Nearly half of all classes — exactly double school halls (24%).",
            band9Application: "“Private studios host nearly half of all classes at 48%, exactly double school halls.”"
          },
          {
            label: "School & Community",
            value: "24% + 18%",
            detail: "After-school school halls (24%) & community halls (18%) combine for 42%.",
            band9Application: "“School halls account for 24%, followed by community halls & other venues at 18%.”"
          },
          {
            label: "College Studios",
            value: "10% (Low)",
            detail: "Smallest venue at just one-tenth — nearly five times below private studios.",
            band9Application: "“College-based studios represent the smallest proportion at just 10%.”"
          }
        ]
      },
      {
        id: "branch-styles",
        title: "Body 2: Dance Styles by Age Group (Grouped Bar)",
        badge: "Chart B • Under 11 vs 11–16",
        color: "#0f766e",
        borderColor: "#99f6e4",
        bgLight: "#f0fdfa",
        summary: "Contrast the mirror reversal between Ballet and Modern, then close with Tap's near-parity.",
        correlationNote: "Under-11s favour Ballet (600); 11–16s favour Modern (~520); Tap is nearly equal.",
        pieces: [
          {
            label: "Ballet (U11 Peak)",
            value: "600 vs 300",
            detail: "Highest bar overall at 600 under-11s — exactly double the 300 aged 11–16.",
            band9Application: "“Ballet leads among under-11s at 600 students, twice the 300 aged 11–16.”"
          },
          {
            label: "Modern (Age Flip)",
            value: "~520 vs 300",
            detail: "Reverses Ballet: top choice for 11–16s (~520) vs lowest for under-11s (300).",
            band9Application: "“Modern reverses this pattern, drawing ~520 older students vs 300 under-11s.”"
          },
          {
            label: "Tap (Parity)",
            value: "450 vs ~420",
            detail: "Most evenly balanced style across both age brackets (gap of only ~30).",
            band9Application: "“Tap attracts almost equal numbers: 450 under-11s and roughly 420 aged 11–16.”"
          }
        ]
      }
    ]
  },

  flashcards: [
    {
      id: 1,
      category: "Verb Tense Alert",
      badgeColor: "#dc2626",
      question: "Which verb tense MUST you use throughout this Dance Classes essay—and why?",
      answerTitle: "Present Simple ('are currently attending')",
      bulletPoints: [
        "The prompt states 'young people... are currently attending' with no past year given.",
        "Use Present Simple verbs consistently: 'account for', 'host', 'attract', 'favour', 'reverses'."
      ],
      band9Phrase: "“Private studios account for nearly half of all classes at 48%, while ballet attracts 600 under-11 students.”"
    },
    {
      id: 2,
      category: "Overview Synthesis",
      badgeColor: "#2563eb",
      question: "What TWO macro takeaways must your Overview capture (with zero numbers)?",
      answerTitle: "Private Studio Dominance + Ballet-vs-Modern Age Reversal",
      bulletPoints: [
        "Pie Chart: Private studios are by far the most popular venue, whereas college-based studios are the least used.",
        "Bar Chart: Younger children strongly favour ballet while older teenagers prefer modern dance, with tap appealing almost equally to both."
      ],
      band9Phrase: "“Overall, private studios are by far the most common venue, while dance preferences reverse sharply with age...”"
    },
    {
      id: 3,
      category: "Exact Pie Ratios",
      badgeColor: "#0d9488",
      question: "What two clean ratios elevate your Pie Chart paragraph immediately?",
      answerTitle: "48% = 2× School (24%) · 48% ≈ 5× College (10%)",
      bulletPoints: [
        "Private studios (48%) are exactly double after-school school halls (24%).",
        "Private studios (48%) are nearly five times larger than college-based studios (10%)."
      ],
      band9Phrase: "“Private studios host nearly half of all classes (48%), exactly double school halls (24%) and nearly five times college studios (10%).”"
    },
    {
      id: 4,
      category: "Ballet 2:1 Peak",
      badgeColor: "#1d4ed8",
      question: "What makes Ballet the standout bar for the Under-11 group?",
      answerTitle: "Chart Peak at 600 — Exactly Double 11–16 (300)",
      bulletPoints: [
        "600 under-11 students is the single highest figure on the entire bar chart.",
        "It is exactly twice the 300 teenagers aged 11–16 taking ballet."
      ],
      band9Phrase: "“Ballet attracts the highest enrolment overall among under-11s at 600 students, double the 300 aged 11–16.”"
    },
    {
      id: 5,
      category: "Modern Reversal",
      badgeColor: "#0f766e",
      question: "How does Modern dance mirror-reverse Ballet across the two age groups?",
      answerTitle: "Top for 11–16 (~520) · Lowest for Under 11 (300)",
      bulletPoints: [
        "For 11–16s, Modern jumps to ~520 students (their #1 choice, ~220 ahead of Ballet).",
        "For Under-11s, Modern drops to 300 (exactly half of Ballet's 600)."
      ],
      band9Phrase: "“In sharp contrast, modern dance reverses this pattern, drawing roughly 520 teenagers compared with just 300 under-11s.”"
    },
    {
      id: 6,
      category: "Tap Parity",
      badgeColor: "#d97706",
      question: "Why should Tap dance be grouped separately as a contrast to Ballet and Modern?",
      answerTitle: "Closest Age Balance (450 vs ~420)",
      bulletPoints: [
        "Unlike Ballet and Modern, Tap shows almost no age gap (450 under-11s vs ~420 aged 11–16).",
        "Pointing out the sole balanced category shows crisp analytical selectivity."
      ],
      band9Phrase: "“Meanwhile, tap dance appeals almost equally to both age groups, with 450 younger and around 420 older students.”"
    }
  ],

  vocabSectionTitle: "Proportion, Enrolment & Age-Contrast Lexicon",
  vocabSectionSubtitle: "Band 8–9 present-simple vocabulary for pie shares, exact ratios, and opposite age patterns",
  vocabulary: [
    {
      word: "Account For",
      phonetic: "/əˈkaʊnt fɔːr/",
      meaning: "To represent or make up a specified percentage of a pie chart.",
      example: "Private studios account for nearly half of all dance classes at 48%."
    },
    {
      word: "Nearly Half / Nearly a Quarter",
      phonetic: "/ˈnɪə.li hɑːf/",
      meaning: "Natural fractional equivalents for 48% and 24% respectively.",
      example: "Private studios make up nearly half (48%), while school halls represent nearly a quarter (24%)."
    },
    {
      word: "Exactly Double",
      phonetic: "/ɪɡˈzækt.li ˈdʌb.əl/",
      meaning: "Precisely twice as large as a compared figure (48% vs 24%, or 600 vs 300).",
      example: "Ballet enrols 600 under-11s, exactly double the 300 students aged 11 to 16."
    },
    {
      word: "One-Tenth",
      phonetic: "/wʌn tenθ/",
      meaning: "Clean fractional equivalent for 10%.",
      example: "College-based studios hold the smallest share at just one-tenth (10%)."
    },
    {
      word: "Reverse the Pattern",
      phonetic: "/rɪˈvɜːs ðə ˈpæt.ən/",
      meaning: "To display the exact opposite ranking or lead between two groups.",
      example: "Modern dance reverses the pattern seen in ballet, leading among 11–16-year-olds."
    },
    {
      word: "Enrolment",
      phonetic: "/ɪnˈrəʊl.mənt/",
      meaning: "The number of students officially registered in a class or course.",
      example: "Ballet records the highest enrolment on the bar chart at 600 under-11 students."
    },
    {
      word: "Overwhelmingly Favour",
      phonetic: "/ˌəʊ.vəˈwel.mɪŋ.li ˈfeɪ.vər/",
      meaning: "To choose or prefer one option by a very wide margin.",
      example: "Younger children overwhelmingly favour ballet over modern dance."
    },
    {
      word: "Appeal Almost Equally",
      phonetic: "/əˈpiːl ˈɔːl.məʊst ˈiː.kwə.li/",
      meaning: "To attract very similar numbers across two compared demographics.",
      example: "Tap dance appeals almost equally to both age groups (450 vs ~420)."
    },
    {
      word: "Venue",
      phonetic: "/ˈven.juː/",
      meaning: "A formal synonym for 'location' where classes or events are held.",
      example: "Private studios are the most widely used venue for dance classes."
    },
    {
      word: "Age Bracket",
      phonetic: "/eɪdʒ ˈbræk.ɪt/",
      meaning: "A defined age range or demographic group (e.g., under 11 or 11–16).",
      example: "Dance preferences diverge sharply between the two age brackets."
    }
  ],

  introduction: {
    sample:
      "The pie chart illustrates the percentage breakdown of venues where young people currently attend dance classes in an Australian town, while the bar chart compares student enrolment across three dance styles by age group.",
    badge: "Present Simple · Dual-Chart 'While' Pivot",
    architectureTitle: "4-Element Mixed Chart Introduction Architecture",
    elements: [
      {
        num: 1,
        label: "Chart A (Pie)",
        detail: "Paraphrase 'location' → 'percentage breakdown of venues' (present simple)."
      },
      {
        num: 2,
        label: "Smooth Pivot",
        detail: "Join Pie and Bar in 1 sentence using ', while the bar chart compares...'."
      },
      {
        num: 3,
        label: "Chart B (Bar)",
        detail: "Specify 'student enrolment across three dance styles by age group'."
      },
      {
        num: 4,
        label: "Setting Anchor",
        detail: "Keep 'young people in an Australian town' + present tense ('currently attend')."
      }
    ]
  },

  overview: {
    sample:
      "Overall, private studios are by far the most common venue for dance classes, whereas college-based studios account for the smallest share. Regarding dance styles, age plays a decisive role: children under 11 overwhelmingly favour ballet, teenagers aged 11 to 16 prefer modern dance, and tap attracts nearly equal participation from both groups.",
    badge: "Both Charts Synthesised · Zero Numbers",
    architectureTitle: "2-Pillar Mixed Chart Overview",
    pillars: [
      {
        num: 1,
        label: "Venue Hierarchy (Pie)",
        detail: "Private studios dominate by far; college-based studios hold the smallest share."
      },
      {
        num: 2,
        label: "Age Reversal (Bar)",
        detail: "Under-11s favour Ballet, 11–16s prefer Modern, while Tap stays evenly balanced."
      }
    ]
  },

  groupingSubtitle:
    "Because Chart A measures venue percentages (100%) and Chart B measures student headcount by age, dedicating Body 1 to Venues and Body 2 to Dance Styles by Age keeps units 100% clear.",
  groupingStrategies: [
    {
      id: "chart-by-chart-clean",
      title: "Strategy A: Chart A (Venue Shares) + Chart B (Dance Styles & Age Flip) (Recommended)",
      subtitle: "Body 1: Private (48%) → School (24%) → Community (18%) → College (10%) • Body 2: Ballet vs Modern Flip + Tap Parity",
      badge: "Band 9 Recommended",
      isRecommended: true,
      accentColor: "#16a34a",
      body1: {
        title: "Body 1: Dance Class Locations (Pie Chart Breakdown)",
        wordCount: 67,
        summary: "Reports all four venue shares in descending order using crisp ratios (2× school, ~5× college) and combined 72% top-two share.",
        bullets: [
          { lead: "Private Studios (48%)", text: "Nearly half — exactly double school halls (24%); top two combine for 72%." },
          { lead: "Community & College", text: "Community halls & other take 18%, while college-based studios sit lowest at 10%." }
        ],
        excerpt:
          "Looking first at class locations, private studios account for nearly half of all venues at 48%, exactly double the 24% hosted in after-school school halls..."
      },
      body2: {
        title: "Body 2: Dance Styles by Age Group (Reversal + Parity)",
        wordCount: 73,
        summary: "Contrasts Ballet's 2:1 under-11 peak (600 vs 300) directly against Modern's reversal (~520 vs 300), closing with Tap's near-parity (450 vs ~420).",
        bullets: [
          { lead: "Ballet vs Modern Flip", text: "Ballet peaks at 600 under-11s (2× 11–16's 300); Modern flips to ~520 older vs 300 younger." },
          { lead: "Tap Balance", text: "Tap bridges both ages almost evenly (450 under-11s vs ~420 aged 11–16)." }
        ],
        excerpt:
          "Turning to dance styles, enrolment patterns diverge sharply by age. Ballet attracts the highest number of students overall among under-11s at 600..."
      }
    },
    {
      id: "age-group-body2-split",
      title: "Strategy B: Venues (Body 1) + Under-11 vs 11–16 Totals (Body 2)",
      subtitle: "Body 1: All 4 Venues • Body 2: Under-11 Ranking (600→450→300) vs 11–16 Ranking (~520→~420→300)",
      badge: "Alternative",
      accentColor: "#ea580c",
      body1: {
        title: "Body 1: Venue Distribution (48% → 10%)",
        wordCount: 67,
        summary: "Covers Private studios (48%), School halls (24%), Community halls (18%), and College studios (10%).",
        bullets: [
          { lead: "Leaders", text: "Private studios (48%) and school halls (24%) together host 72% of classes." },
          { lead: "Minor Venues", text: "Community halls (18%) and college studios (10%) make up the remaining 28%." }
        ],
        excerpt:
          "Looking first at class locations, private studios dominate at 48%..."
      },
      body2: {
        title: "Body 2: Comparing Age-Group Rankings Directly",
        wordCount: 76,
        summary: "Summarises Under-11s (Ballet 600, Tap 450, Modern 300) first, then contrasts 11–16s (Modern ~520, Tap ~420, Ballet 300).",
        bullets: [
          { lead: "Under 11", text: "Ballet 600 → Tap 450 → Modern 300 (steps of 150!)." },
          { lead: "Aged 11–16", text: "Modern ~520 → Tap ~420 → Ballet 300 (reverse order)." }
        ],
        excerpt:
          "Among younger children under 11, ballet leads at 600, ahead of tap (450) and modern (300)..."
      }
    }
  ],

  body1: {
    badge: "Body 1 — Dance Class Locations (Pie Chart)",
    heading: "Deconstructing Body Paragraph 1: Descending Venue Ratios",
    subtitle:
      "Turn four simple percentages into Band 9 analytical prose using fractions (nearly half, nearly a quarter, one-tenth) and exact ratios (2×, ~5×).",
    modelBadge: "Pie Chart Core",
    clusters: [
      {
        title: "1. Private Studios Dominance",
        badge: "48% (2× School)",
        color: "#2563eb",
        highlightLabel: "Top Ratio",
        highlightValue: "48% vs 24% (Exact 2:1)",
        analysisLabel: "Smartboard Strategy",
        analysisText: "Open with 'nearly half (48%)' and immediately link it as 'exactly double' school halls (24%)."
      },
      {
        title: "2. Combined Majority (Top 2)",
        badge: "72% Share",
        color: "#0d9488",
        highlightLabel: "Combined Share",
        highlightValue: "48% + 24% = 72% (Nearly 3/4)",
        analysisLabel: "Grouping Value",
        analysisText: "Summing Private + School proves almost three-quarters of classes happen in just two venues."
      },
      {
        title: "3. Community & College Tail",
        badge: "18% & 10%",
        color: "#7c3aed",
        highlightLabel: "Smallest Venue",
        highlightValue: "College 10% (One-Tenth)",
        analysisLabel: "Full 100% Coverage",
        analysisText: "Close cleanly with community halls (18%) and college-based studios lowest at 10%."
      }
    ],
    blueprintTitle: "3-Sentence Pie Chart Flow for Body 1",
    sentenceBlueprint: [
      {
        step: 1,
        label: "Leader + Exact 2× Ratio",
        quote: "“Looking first at class locations, private studios account for nearly half of all venues at 48%, exactly double the 24% hosted in after-school school halls.”"
      },
      {
        step: 2,
        label: "Combined Share + Third Place",
        quote: "“Together, these two primary locations represent almost three-quarters (72%) of all classes, while community halls and other spaces make up a further 18%.”"
      },
      {
        step: 3,
        label: "Lowest Venue + 5× Contrast",
        quote: "“By contrast, college-based studios hold the smallest proportion at just one-tenth (10%), nearly five times lower than private studios.”"
      }
    ]
  },

  modelAnalysisHeading: "Mixed Charts Analysis & Complete Band 9 Model Report",
  phrasingBankTitle: "Band 9 Fractions, Ratios & Age-Contrast Phrasing Bank",
  phrasingGroups: [
    {
      title: "Pie Chart Fractions & Multipliers",
      items: [
        "account for nearly half of all venues at 48%, exactly double the 24% hosted in...",
        "represent almost three-quarters (72%) of all classes — smart top-two grouping",
        "hold the smallest proportion at just one-tenth (10%), nearly five times lower"
      ]
    },
    {
      title: "Mirror Reversal Language (Bar)",
      items: [
        "enrolment patterns diverge sharply by age — clean Body 2 topic sentence",
        "attracts the highest number of students overall at 600, exactly twice the 300 aged 11–16",
        "reverses this pattern, drawing roughly 520 older students compared with just 300 under-11s"
      ]
    },
    {
      title: "Parity & Approximation (Bar)",
      items: [
        "appeals almost equally to both age groups — highlights Tap's balance",
        "450 under-11s and approximately 420 students aged 11 to 16 — accurate approximation",
        "a narrow gap of roughly 30 students — crisp closing comparison"
      ]
    }
  ],

  modelAnswer: {
    wordCount: 226,
    paragraphs: [
      {
        id: "intro",
        title: "Paragraph 1 — Introduction",
        wordCount: 34,
        badges: ["Present Simple", "Both Charts Named", "Clean 'While' Pivot"],
        text: "The pie chart illustrates the percentage breakdown of venues where young people currently attend dance classes in an Australian town, while the bar chart compares student enrolment across three dance styles by age group."
      },
      {
        id: "overview",
        title: "Paragraph 2 — Macro Overview",
        wordCount: 52,
        badges: ["Private Dominance", "Ballet vs Modern Flip", "Zero Numbers"],
        text: "Overall, private studios are by far the most common venue for dance classes, whereas college-based studios account for the smallest share. Regarding dance styles, age plays a decisive role: children under 11 overwhelmingly favour ballet, teenagers aged 11 to 16 prefer modern dance, and tap attracts nearly equal participation from both groups."
      },
      {
        id: "body1",
        title: "Paragraph 3 — Body 1 (Pie Chart: Dance Class Locations)",
        wordCount: 67,
        badges: ["48% = 2× 24%", "72% Combined", "100% Accounted"],
        text: "Looking first at class locations, private studios account for nearly half of all venues at 48%, exactly double the 24% hosted in after-school school halls. Together, these two primary locations represent almost three-quarters (72%) of all classes, while community halls and other spaces make up a further 18%. By contrast, college-based studios hold the smallest proportion at just one-tenth (10%), nearly five times lower than private studios."
      },
      {
        id: "body2",
        title: "Paragraph 4 — Body 2 (Bar Chart: Dance Styles by Age Group)",
        wordCount: 73,
        badges: ["600 Peak (2:1)", "Modern Reversal", "Tap Parity"],
        text: "Turning to dance styles, enrolment patterns diverge sharply by age. Ballet attracts the highest number of students overall among under-11s at 600, exactly twice the 300 teenagers aged 11 to 16. In sharp contrast, modern dance reverses this pattern, drawing roughly 520 older students compared with just 300 under-11s. Meanwhile, tap dance appeals almost equally to both age groups, with 450 younger children and approximately 420 older students—a narrow gap of roughly 30."
      }
    ]
  },

  connectorsHeading: "Proportion & Age-Comparison Connectors (Pie + Bar)",
  connectorsSubtitle:
    "Crisp present-simple transitions to connect venue shares (Pie) and opposite age preferences (Bar).",
  connectorBadgeLabel: "Mixed Chart Linker",
  connectors: [
    {
      phrase: "While the bar chart compares",
      purpose: "Unites Pie and Bar smoothly inside a single Introduction sentence.",
      example: "The pie chart illustrates venue shares, while the bar chart compares enrolment across three dance styles."
    },
    {
      phrase: "Looking first at class locations,",
      purpose: "Opens Body 1 cleanly without mechanical 'According to the pie chart,'.",
      example: "Looking first at class locations, private studios account for nearly half of all venues at 48%."
    },
    {
      phrase: "Together, these two... represent",
      purpose: "Combines top pie slices (48% + 24% = 72%) for higher Task Achievement.",
      example: "Together, these two primary locations represent almost three-quarters (72%) of all classes."
    },
    {
      phrase: "Turning to dance styles,",
      purpose: "Pivots smoothly from Chart A (%) into Chart B (student headcount).",
      example: "Turning to dance styles, enrolment patterns diverge sharply by age."
    },
    {
      phrase: "In sharp contrast, ... reverses this pattern,",
      purpose: "Highlights the mirror flip between Ballet (600→300) and Modern (300→~520).",
      example: "In sharp contrast, modern dance reverses this pattern, drawing roughly 520 older students."
    },
    {
      phrase: "Meanwhile, ... appeals almost equally to",
      purpose: "Closes Body 2 cleanly with Tap's near-parity across both age groups.",
      example: "Meanwhile, tap dance appeals almost equally to both age groups (450 vs ~420)."
    }
  ]
};
