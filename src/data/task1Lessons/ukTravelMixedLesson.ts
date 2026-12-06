import type { Task1Lesson } from "../../types/task1Universal";

export const UK_TRAVEL_MIXED_LESSON: Task1Lesson = {
  id: "task1-uk-travel-1979-1999-mixed",
  title: "UK Travel Trends (1979–1999) & Top Destinations (1999)",
  shortTitle: "UK Travel (Line + Bar)",
  questionType: "mixed_chart",
  questionTypeLabel: "Mixed Charts",
  examSource: "IELTS Academic Writing Task 1",
  isDemonstration: false,
  unit: "millions of visits",
  promptText:
    "The charts below give information about travel to and from the UK, and about the most popular countries for UK residents to visit.\n\nSummarize the information by selecting and reporting the main features, and make relevant comparisons.\n\nWrite at least 150 words.",
  originalScanImageUrl: "/materials/uk-travel-1979-1999-smartboard.svg",
  originalScanCaption:
    "16:9 Smartboard Vector Plate • Visits to and from the UK (1979–1999) & Most Popular Countries Visited by UK Residents (1999)",
  promptParameters: [
    { label: "Format", value: "Mixed Charts (Line Graph + Horizontal Bar Chart)" },
    { label: "Panel A Scope", value: "Visits to & from the UK (1979–1999, millions)" },
    { label: "Panel B Scope", value: "Top 5 Countries Visited by UK Residents (1999)" },
    { label: "Key Synthesis", value: "France + Spain (~20.8M) ≈ 39% of all ~53M UK trips" }
  ],

  audio: {
    heading: "Listen First: Twenty Years of UK Travel & Top 1999 Destinations",
    subtitle:
      "Play the audio briefing before inspecting the paired line graph and bar chart. Listen for the widening gap between outbound and inbound travel and the sharp split between the top two European destinations and the remaining three countries.",
    sources: [],
    clueScript:
      "This mixed-chart question pairs a twenty-year line graph tracking visits to and from the United Kingdom between 1979 and 1999 with a horizontal bar chart ranking the five most popular countries visited by UK residents in 1999. On the line graph, both categories rose significantly, yet visits abroad by UK residents consistently exceeded overseas arrivals and grew far more steeply. Starting close together in 1979 at roughly 13 million outbound trips and 10 million inbound visits, UK travel abroad surged after 1984 to reach approximately 53 million by 1999—more than quadrupling—while overseas visits to the UK nearly tripled to roughly 27 million, widening the gap from 3 million to 26 million. Turning to 1999 destinations, France led with just over 11 million UK visitors and Spain followed closely at around 9.6 million, together representing almost two-fifths of all outbound trips, whereas the USA at 3.5 million, Greece at 2.7 million, and Turkey at nearly 2 million attracted far fewer visitors."
  },

  visual: {
    kind: "mixed_chart",
    title: "Visits to & from the UK (1979–1999) + Top 5 UK Destinations (1999)",
    layout: "stacked",
    relationshipNote:
      "Cross-Chart Smartboard Sync: Tap any year, line, bar, or Feature Scroller item to highlight linked insights across both charts.",
    panels: [
      {
        id: "uk-travel-line",
        title: "Visits to and from the UK (1979–1999)",
        subtitle: "Line Graph · Millions of Visits",
        config: {
          kind: "line_graph",
          title: "Visits to and from the UK",
          xAxisLabel: "Year (1979–1999)",
          yAxisLabel: "Visits (millions)",
          unit: "million",
          xLabels: ["1979", "1984", "1989", "1994", "1999"],
          yDomain: [0, 60],
          yTicks: [0, 10, 20, 30, 40, 50, 60],
          series: [
            {
              id: "uk-abroad",
              label: "Visits abroad by UK residents",
              color: "#1d4ed8",
              values: [13, 19, 33, 44, 53],
              trendSummary: "More than quadrupled (~13M → ~53M), accelerating sharply after 1984"
            },
            {
              id: "overseas-to-uk",
              label: "Visits to the UK by overseas residents",
              color: "#0f766e",
              values: [10, 13, 19, 23, 27],
              trendSummary: "Nearly tripled steadily (~10M → ~27M), staying consistently below outbound trips"
            }
          ],
          intersections: [
            { xIndex: 0, value: 11.5, label: "Narrowest Gap: ~3M (1979)" },
            { xIndex: 4, value: 40, label: "Widest Gap: ~26M (1999)" }
          ]
        }
      },
      {
        id: "uk-destinations-bar",
        title: "Most Popular Countries Visited by UK Residents (1999)",
        subtitle: "Horizontal Bar Chart · Millions of UK Visitors",
        config: {
          kind: "bar_chart",
          title: "Most popular countries visited by UK residents 1999",
          orientation: "horizontal",
          layout: "grouped",
          unit: "millions of UK visitors",
          valueSuffix: "M",
          yDomain: [0, 15],
          categories: [
            { id: "turkey", label: "Turkey", shortLabel: "Turkey" },
            { id: "greece", label: "Greece", shortLabel: "Greece" },
            { id: "usa", label: "USA", shortLabel: "USA" },
            { id: "spain", label: "Spain", shortLabel: "Spain" },
            { id: "france", label: "France", shortLabel: "France" }
          ],
          series: [
            {
              id: "uk-visitors-1999",
              label: "1999 Visits",
              color: "#2563eb",
              values: {
                turkey: 1.9,
                greece: 2.7,
                usa: 3.5,
                spain: 9.6,
                france: 11.2
              }
            }
          ]
        }
      }
    ]
  },

  featureGroups: [
    {
      id: "line_trends",
      label: "Body 1 (Chart A: 1979–1999 Trends)",
      color: "#1d4ed8",
      bgLight: "#eff6ff",
      borderColor: "#bfdbfe"
    },
    {
      id: "bar_destinations",
      label: "Body 2 (Chart B: 1999 Destinations)",
      color: "#047857",
      bgLight: "#ecfdf5",
      borderColor: "#a7f3d0"
    }
  ],

  features: [
    {
      id: "baseline-1979",
      number: "01",
      shortTitle: "1979 Baseline",
      shortSubtitle: "~13M vs ~10M (Narrow ~3M Gap)",
      title: "Close 1979 Starting Point (~13M Outbound vs ~10M Inbound)",
      category: "Line Graph · Starting Anchor",
      groupId: "line_trends",
      color: "#1d4ed8",
      roleTag: "1979 · Narrowest Gap",
      description:
        "In 1979, both lines started remarkably close together: UK residents made roughly 13 million trips abroad compared with around 10 million visits to the UK by overseas residents—a modest gap of just 3 million.",
      modelSentence:
        "“Turning first to longitudinal trends, outbound and inbound travel started close together in 1979 at roughly 13 million and 10 million visits respectively.”",
      grammaticalFocus: "Paired baseline reporting using 'respectively' + natural approximation ('roughly', 'around').",
      examinerFocus: "Always anchor a line graph with its opening values and note how narrow the initial gap was before contrasting it with 1999.",
      metrics: [
        { label: "UK Abroad (1979)", value: "~13 million" },
        { label: "Overseas to UK", value: "~10 million (Δ ~3M)" }
      ],
      visualRef: {
        kind: "mixed_chart",
        panelRefs: [
          {
            panelId: "uk-travel-line",
            ref: {
              kind: "line_graph",
              seriesIds: ["uk-abroad", "overseas-to-uk"],
              xIndices: [0],
              highlightType: "comparison"
            }
          }
        ]
      }
    },
    {
      id: "uk-outbound-surge",
      number: "02",
      shortTitle: "UK Outbound Surge",
      shortSubtitle: "~13M → ~53M (4× Quadrupled)",
      title: "Steep Post-1984 Surge in Visits Abroad by UK Residents",
      category: "Line Graph · Dominant Trend",
      groupId: "line_trends",
      color: "#2563eb",
      roleTag: "+40M · More Than 4×",
      description:
        "After a mild climb to roughly 19 million in 1984, outbound UK travel accelerated sharply—jumping to around 33 million by 1989 and peaking at approximately 53 million in 1999, more than quadrupling over two decades.",
      modelSentence:
        "“Following modest growth until 1984 (around 19 million), trips abroad by UK residents surged sharply to approximately 33 million in 1989 and 53 million by 1999—more than quadrupling overall.”",
      grammaticalFocus: "Two-phase time narration ('Following modest growth until 1984... surged sharply...') + multiplier summary ('more than quadrupling').",
      examinerFocus: "Catching the mid-1980s inflection point (slower growth 1979–84 vs steep jump 1984–99) demonstrates Band 9 visual precision.",
      metrics: [
        { label: "1979 → 1999", value: "~13M → ~53M (+40M)" },
        { label: "Growth Multiple", value: "> 4× (Quadrupled)" }
      ],
      visualRef: {
        kind: "mixed_chart",
        panelRefs: [
          {
            panelId: "uk-travel-line",
            ref: {
              kind: "line_graph",
              seriesIds: ["uk-abroad"],
              xIndices: [1, 2, 4],
              highlightType: "trend"
            }
          }
        ]
      }
    },
    {
      id: "overseas-steady-growth",
      number: "03",
      shortTitle: "Overseas Inbound Rise",
      shortSubtitle: "~10M → ~27M (~2.7× Steady)",
      title: "Moderate, Steady Growth in Overseas Visits to the UK",
      category: "Line Graph · Secondary Trend",
      groupId: "line_trends",
      color: "#0f766e",
      roleTag: "+17M · Nearly Tripled",
      description:
        "Overseas visits to the UK climbed smoothly without sharp spikes, rising from about 10 million in 1979 to ~13 million in 1984, ~19 million in 1989, ~23 million in 1994, and roughly 27 million by 1999—nearly tripling.",
      modelSentence:
        "“Meanwhile, overseas visits to the UK increased more steadily, nearly tripling from approximately 10 million in 1979 to roughly 27 million by 1999.”",
      grammaticalFocus: "Comparative adverb ('increased more steadily') + participial ratio ('nearly tripling').",
      examinerFocus: "Contrast the smoother slope of inbound visits against the steeper climb of outbound UK travel rather than listing every intermediate year mechanically.",
      metrics: [
        { label: "1979 → 1999", value: "~10M → ~27M (+17M)" },
        { label: "Growth Multiple", value: "~2.7× (Nearly Tripled)" }
      ],
      visualRef: {
        kind: "mixed_chart",
        panelRefs: [
          {
            panelId: "uk-travel-line",
            ref: {
              kind: "line_graph",
              seriesIds: ["overseas-to-uk"],
              xIndices: [0, 2, 4],
              highlightType: "trend"
            }
          }
        ]
      }
    },
    {
      id: "widening-1999-gap",
      number: "04",
      shortTitle: "Widening 1999 Gap",
      shortSubtitle: "~3M → ~26M (Outbound ≈ 2×)",
      title: "Diverging Gap Reaching ~26 Million in 1999 (Nearly Double)",
      category: "Line Graph · Cross-Series Contrast",
      groupId: "line_trends",
      color: "#dc2626",
      roleTag: "1999 · ~26M Spread",
      description:
        "Because UK outbound travel expanded far faster than overseas arrivals, the gap between the two lines expanded nearly ninefold—from ~3 million in 1979 to ~26 million in 1999, when UK trips abroad stood at nearly double the level of inbound visits.",
      modelSentence:
        "“As a result, the disparity between outbound and inbound travel widened from about 3 million in 1979 to approximately 26 million by 1999, when British visits abroad stood at nearly double the figure for overseas arrivals.”",
      grammaticalFocus: "Cause-and-effect transition ('As a result,') + quantitative range ('widened from about 3 million... to approximately 26 million').",
      examinerFocus: "Reporting the widening gap synthesises both lines into one high-value comparative statement.",
      metrics: [
        { label: "1979 Gap", value: "~3 million" },
        { label: "1999 Gap", value: "~26 million (≈ 2× ratio)" }
      ],
      visualRef: {
        kind: "mixed_chart",
        panelRefs: [
          {
            panelId: "uk-travel-line",
            ref: {
              kind: "line_graph",
              seriesIds: ["uk-abroad", "overseas-to-uk"],
              xIndices: [4],
              highlightType: "comparison"
            }
          },
          {
            panelId: "uk-destinations-bar",
            ref: {
              kind: "bar_chart",
              categoryIds: ["france", "spain"],
              highlightType: "highest"
            }
          }
        ]
      }
    },
    {
      id: "france-spain-dominance",
      number: "05",
      shortTitle: "France & Spain Lead",
      shortSubtitle: "~11.2M & ~9.6M (≈ 39% Share)",
      title: "France (~11.2M) & Spain (~9.6M) Dominate 1999 UK Visits",
      category: "Bar Chart · Top-Tier Leaders",
      groupId: "bar_destinations",
      color: "#047857",
      roleTag: "#1 & #2 · Top Two Tier",
      description:
        "France led all destinations in 1999 with just over 11 million UK visitors (~11.2M), closely trailed by Spain at roughly 9.6 million. Together, these two European neighbours accounted for ~20.8 million visits—nearly two-fifths (39%) of all ~53 million UK outbound trips!",
      modelSentence:
        "“Regarding the five leading destinations in 1999, France ranked first with just over 11 million UK visitors, closely followed by Spain at approximately 9.6 million; combined, these two European neighbours accounted for nearly two-fifths of all 53 million outbound trips.”",
      grammaticalFocus: "Participial ranking ('closely followed by...') + explicit cross-chart synthesis ('accounted for nearly two-fifths of all 53 million outbound trips').",
      examinerFocus: "Connecting France + Spain (~20.8M) back to the 1999 total on Chart A (~53M) is the hallmark of a Band 9 Mixed Chart essay!",
      metrics: [
        { label: "France / Spain", value: "~11.2M (#1) · ~9.6M (#2)" },
        { label: "Combined Share", value: "~20.8M (≈ 39% of 53M)" }
      ],
      visualRef: {
        kind: "mixed_chart",
        panelRefs: [
          {
            panelId: "uk-travel-line",
            ref: {
              kind: "line_graph",
              seriesIds: ["uk-abroad"],
              xIndices: [4],
              highlightType: "peak"
            }
          },
          {
            panelId: "uk-destinations-bar",
            ref: {
              kind: "bar_chart",
              categoryIds: ["france", "spain"],
              highlightType: "highest"
            }
          }
        ]
      }
    },
    {
      id: "lower-three-cluster",
      number: "06",
      shortTitle: "USA, Greece & Turkey",
      shortSubtitle: "~3.5M · ~2.7M · ~1.9M (< 4M)",
      title: "Distant Lower Tier: USA (~3.5M), Greece (~2.7M) & Turkey (~1.9M)",
      category: "Bar Chart · Lower-Tier Cluster",
      groupId: "bar_destinations",
      color: "#64748b",
      roleTag: "#3, #4 & #5 · Steep Drop",
      description:
        "A steep drop separated Spain (~9.6M) from third-placed USA (~3.5M—less than a third of France's total). Greece followed at ~2.7 million, while Turkey recorded the fewest UK visitors of the five at just under 2 million (~1.9M, almost six times lower than France).",
      modelSentence:
        "“By contrast, the remaining three countries attracted far fewer British travellers: the USA placed a distant third at roughly 3.5 million, ahead of Greece (around 2.7 million) and Turkey, the lowest at nearly 2 million.”",
      grammaticalFocus: "Colon-led descending cluster ('attracted far fewer...: the USA placed a distant third..., ahead of... and Turkey, the lowest at...').",
      examinerFocus: "Grouping USA, Greece, and Turkey into one crisp descending sentence avoids repetitive bar-by-bar listing.",
      metrics: [
        { label: "USA / Greece", value: "~3.5M (#3) · ~2.7M (#4)" },
        { label: "Turkey (#5 Low)", value: "~1.9M (~1/6 of France)" }
      ],
      visualRef: {
        kind: "mixed_chart",
        panelRefs: [
          {
            panelId: "uk-destinations-bar",
            ref: {
              kind: "bar_chart",
              categoryIds: ["usa", "greece", "turkey"],
              highlightType: "lowest"
            }
          }
        ]
      }
    }
  ],

  mindmap: {
    title: "UK Travel (1979–1999) & Top 1999 Destinations — Strategic Bifurcation Map",
    badge: "2-Chart Mixed Synthesis",
    branches: [
      {
        id: "branch-line",
        title: "Body 1: Visits to & from the UK (1979–1999)",
        badge: "Chart A • Longitudinal Line Graph",
        color: "#1d4ed8",
        borderColor: "#bfdbfe",
        bgLight: "#eff6ff",
        summary:
          "Track both upward trajectories cleanly from their narrow 1979 baseline (~3M gap) to their dramatic 1999 divergence (~26M gap).",
        correlationNote:
          "Key Comparison: UK outbound travel grew >4× (~13M → ~53M), reaching nearly double the ~27M inbound visits from overseas.",
        pieces: [
          {
            label: "1979 Opening Baseline",
            value: "~13M vs ~10M",
            detail: "Outbound UK trips began only ~3 million higher than overseas visits to the UK.",
            band9Application: "“...started close together in 1979 at roughly 13 million and 10 million visits respectively.”"
          },
          {
            label: "Post-1984 Outbound Surge",
            value: "~19M → ~53M",
            detail: "After modest growth to 1984, UK visits abroad rose steeply to ~33M (1989), ~44M (1994), and ~53M (1999).",
            band9Application: "“...surged sharply to approximately 33 million in 1989 and 53 million by 1999—more than quadrupling overall.”"
          },
          {
            label: "Steady Inbound Growth",
            value: "~10M → ~27M",
            detail: "Overseas visits to the UK climbed smoothly without sharp surges, nearly tripling over 20 years.",
            band9Application: "“Meanwhile, overseas visits to the UK increased more steadily, nearly tripling to roughly 27 million.”"
          },
          {
            label: "Widening Disparity (1999)",
            value: "Δ ~26M (≈ 2×)",
            detail: "The outbound lead expanded almost ninefold from ~3M in 1979 to ~26M in 1999.",
            band9Application: "“As a result, the gap widened from about 3 million in 1979 to approximately 26 million by 1999.”"
          }
        ]
      },
      {
        id: "branch-bar",
        title: "Body 2: Top 5 Countries Visited by UK Residents (1999)",
        badge: "Chart B • Horizontal Bar Chart + Cross-Link",
        color: "#047857",
        borderColor: "#a7f3d0",
        bgLight: "#ecfdf5",
        summary:
          "Split the five countries into two clear visual tiers: the dominant top two (France & Spain) versus the distant lower three (USA, Greece, Turkey).",
        correlationNote:
          "Cross-Chart Link: France (~11.2M) + Spain (~9.6M) = ~20.8M visitors, accounting for nearly two-fifths (~39%) of the ~53M total UK outbound trips in 1999!",
        pieces: [
          {
            label: "Top Two Leaders",
            value: "France ~11.2M · Spain ~9.6M",
            detail: "France led just above 11M, closely followed by Spain just below 10M—towering over all other nations.",
            band9Application: "“France ranked first with just over 11 million UK visitors, closely followed by Spain at approximately 9.6 million...”"
          },
          {
            label: "Cross-Chart Share Calculation",
            value: "~20.8M / ~53M (≈ 39%)",
            detail: "Linking the bar chart's top two directly back to the 1999 line-graph peak (~53M) boosts Task Achievement.",
            band9Application: "“...combined, these two European neighbours accounted for nearly two-fifths of all 53 million outbound trips.”"
          },
          {
            label: "Distant Third & Fourth",
            value: "USA ~3.5M · Greece ~2.7M",
            detail: "The USA drew less than a third of France's visitors, sitting slightly ahead of Greece.",
            band9Application: "“...the USA placed a distant third at roughly 3.5 million, ahead of Greece (around 2.7 million)...”"
          },
          {
            label: "Lowest of the Five",
            value: "Turkey ~1.9M",
            detail: "Turkey attracted just under 2 million UK residents—nearly six times fewer than France.",
            band9Application: "“...and Turkey, the lowest at nearly 2 million.”"
          }
        ]
      }
    ]
  },

  flashcards: [
    {
      id: 1,
      category: "Overview Synthesis",
      badgeColor: "#1d4ed8",
      question: "What are the TWO mandatory macro takeaways your Overview must capture (with ZERO numbers)?",
      answerTitle: "Widening Outbound Lead + France/Spain Dominance",
      bulletPoints: [
        "Line Graph: Both inbound and outbound UK travel rose substantially, but UK visits abroad consistently exceeded overseas arrivals and grew far faster, widening the gap.",
        "Bar Chart: France and Spain overwhelmingly dominated UK outbound destinations in 1999, far ahead of the USA, Greece, and Turkey."
      ],
      band9Phrase: "“Overall, both inbound and outbound travel grew substantially, yet UK visits abroad consistently outpaced overseas arrivals...”"
    },
    {
      id: 2,
      category: "Approximation Accuracy",
      badgeColor: "#0284c7",
      question: "Why must you use approximation modifiers ('roughly', 'approximately', 'just over') for this exam question?",
      answerTitle: "Unlabelled Gridlines Require Band 9 Approximation",
      bulletPoints: [
        "Neither the line graph nor the bar chart prints exact numerical data labels on the bars or curves.",
        "Writing 'approximately 53 million', 'just over 11 million', or 'nearly 2 million' shows precise visual reading without fabricating false decimals."
      ],
      band9Phrase: "“...just over 11 million UK visitors, closely followed by Spain at approximately 9.6 million...”"
    },
    {
      id: 3,
      category: "Line Graph Inflection",
      badgeColor: "#2563eb",
      question: "How did the growth pace of UK visits abroad change around 1984–1986?",
      answerTitle: "Modest Early Rise → Steep Post-1984 Acceleration",
      bulletPoints: [
        "1979 to 1984: Gradual increase from ~13M to ~19M (+6M over 5 years).",
        "1984 to 1999: Sharp acceleration from ~19M to ~33M (1989) and ~53M (1999)—more than quadrupling across the 20-year span."
      ],
      band9Phrase: "“Following modest growth until 1984, trips abroad by UK residents surged sharply... more than quadrupling overall.”"
    },
    {
      id: 4,
      category: "Widening Disparity",
      badgeColor: "#dc2626",
      question: "How much did the gap between UK outbound travel and overseas inbound travel widen from 1979 to 1999?",
      answerTitle: "Expanded Almost Ninefold (~3M → ~26M)",
      bulletPoints: [
        "1979: ~13M outbound vs ~10M inbound → narrow ~3M gap.",
        "1999: ~53M outbound vs ~27M inbound → huge ~26M gap (outbound nearly double inbound)."
      ],
      band9Phrase: "“As a result, the gap widened from about 3 million in 1979 to approximately 26 million by 1999.”"
    },
    {
      id: 5,
      category: "Cross-Chart Band 9 Link",
      badgeColor: "#047857",
      question: "What high-scoring link connects the 1999 Bar Chart directly back to the 1999 Line Graph peak?",
      answerTitle: "France + Spain ≈ Nearly Two-Fifths of All Outbound Trips",
      bulletPoints: [
        "France (~11.2M) + Spain (~9.6M) = ~20.8 million UK visits in 1999.",
        "Compared against the ~53M total UK visits abroad in 1999 (Chart A), those two countries alone accounted for ~39% (nearly two-fifths) of all trips!"
      ],
      band9Phrase: "“...combined, these two European neighbours accounted for nearly two-fifths of all 53 million outbound trips.”"
    },
    {
      id: 6,
      category: "Grouping Lower Bars",
      badgeColor: "#64748b",
      question: "How should you group USA (~3.5M), Greece (~2.7M), and Turkey (~1.9M) without sounding repetitive?",
      answerTitle: "One Crisp Descending Cluster After a Contrast Pivot",
      bulletPoints: [
        "Contrast sharply against Spain (~9.6M): all three remaining countries sat below 4 million.",
        "Chain them cleanly in one sentence: USA a distant third (~3.5M), ahead of Greece (~2.7M) and Turkey, the lowest (~1.9M)."
      ],
      band9Phrase: "“...the USA placed a distant third at roughly 3.5 million, ahead of Greece (around 2.7 million) and Turkey, the lowest at nearly 2 million.”"
    }
  ],

  vocabSectionTitle: "Travel Trends, Divergence & Ranking Lexicon",
  vocabSectionSubtitle: "Band 8–9 vocabulary for describing longitudinal growth, widening gaps, and cross-chart proportions",
  vocabulary: [
    {
      word: "Outbound / Inbound Travel",
      phonetic: "/ˈaʊt.baʊnd/ · /ˈɪn.baʊnd/",
      meaning: "Outbound refers to residents travelling abroad; inbound refers to overseas visitors arriving in the country.",
      example: "Outbound travel by UK residents consistently exceeded inbound visits from overseas."
    },
    {
      word: "More Than Quadruple",
      phonetic: "/kwɒˈdruː.pəl/",
      meaning: "To increase to more than four times the original value.",
      example: "Visits abroad by UK residents more than quadrupled from roughly 13 million to 53 million."
    },
    {
      word: "Nearly Triple",
      phonetic: "/ˈtrɪp.əl/",
      meaning: "To grow to almost three times the starting figure.",
      example: "Overseas visits to the UK nearly tripled over the twenty-year period, reaching around 27 million."
    },
    {
      word: "Outpace",
      phonetic: "/ˌaʊtˈpeɪs/",
      meaning: "To grow or rise at a noticeably faster rate than another trend.",
      example: "UK outbound trips consistently outpaced overseas arrivals throughout the 1980s and 1990s."
    },
    {
      word: "Widen the Gap / Disparity",
      phonetic: "/dɪˈspær.ə.ti/",
      meaning: "To increase the numerical difference between two diverging lines.",
      example: "The disparity between outbound and inbound travel widened from about 3 million to 26 million."
    },
    {
      word: "Surge Sharply",
      phonetic: "/sɜːdʒ ˈʃɑːp.li/",
      meaning: "To rise suddenly and steeply after a period of slower change.",
      example: "After 1984, British travel abroad surged sharply, passing 30 million before the end of the decade."
    },
    {
      word: "Overwhelmingly Dominate",
      phonetic: "/ˌəʊ.vəˈwel.mɪŋ.li ˈdɒm.ɪ.neɪt/",
      meaning: "To stand far ahead of every other category in a ranking.",
      example: "France and Spain overwhelmingly dominated UK holiday destinations in 1999."
    },
    {
      word: "Distant Third",
      phonetic: "/ˈdɪs.tənt θɜːd/",
      meaning: "Ranked third, yet trailing far behind first and second place.",
      example: "The USA placed a distant third at roughly 3.5 million, well behind Spain's 9.6 million."
    },
    {
      word: "Nearly Two-Fifths",
      phonetic: "/tuː fɪfθs/",
      meaning: "A concise fractional equivalent for approximately 39%–40%.",
      example: "Combined, France and Spain accounted for nearly two-fifths of all 53 million UK trips abroad."
    },
    {
      word: "Longitudinal Trajectory",
      phonetic: "/trəˈdʒek.tər.i/",
      meaning: "The directional path of a figure tracked over an extended span of years.",
      example: "Overseas arrivals followed a smoother upward trajectory than outbound British travel."
    }
  ],

  introduction: {
    sample:
      "The line graph tracks the volume of visits made abroad by UK residents and to the UK by overseas visitors between 1979 and 1999, while the bar chart compares the five most popular destinations for UK travellers in 1999.",
    badge: "Dual-Chart Scope · Clean 'While' Pivot",
    architectureTitle: "4-Element Mixed Chart Introduction Architecture",
    elements: [
      {
        num: 1,
        label: "Chart A Paraphrase",
        detail: "Names 'The line graph' and replaces 'give information about travel to and from the UK' with 'tracks the volume of visits made abroad by UK residents and to the UK by overseas visitors'."
      },
      {
        num: 2,
        label: "Exact Time Span",
        detail: "Explicitly specifies the twenty-year window 'between 1979 and 1999' from the X-axis (omitted in the prompt text!)."
      },
      {
        num: 3,
        label: "Seamless Pivot ('while')",
        detail: "Connects both charts in one balanced complex sentence instead of writing two short, choppy sentences."
      },
      {
        num: 4,
        label: "Chart B Paraphrase",
        detail: "Names 'the bar chart' and specifies 'the five most popular destinations for UK travellers in 1999'."
      }
    ]
  },

  overview: {
    sample:
      "Overall, both inbound and outbound travel grew substantially over the twenty-year period, yet UK visits abroad consistently outpaced overseas arrivals and rose far more steeply, widening the gap considerably. In 1999, France and Spain overwhelmingly dominated UK outbound travel, drawing substantially more British visitors than the USA, Greece, or Turkey.",
    badge: "Both Charts Covered · Zero Numbers",
    architectureTitle: "2-Pillar Mixed Chart Overview",
    pillars: [
      {
        num: 1,
        label: "Line Graph Macro Trend",
        detail: "Captures BOTH shared upward growth AND the widening divergence (UK outbound consistently higher + steeper slope)."
      },
      {
        num: 2,
        label: "Bar Chart Macro Hierarchy",
        detail: "Identifies the clear two-tier split in 1999: France and Spain dominating far ahead of the USA, Greece, and Turkey."
      }
    ]
  },

  groupingSubtitle:
    "For Mixed Charts showing different dimensions (a 20-year Line Graph + a single-year Bar Chart), dedicating Body 1 to Chart A and Body 2 to Chart B—with an explicit cross-chart link—is the cleanest Band 9 structure.",
  groupingStrategies: [
    {
      id: "chart-by-chart-linked",
      title: "Strategy A: Chart A (Line Graph Trends) + Chart B (1999 Bar Chart & Cross-Link) (Recommended)",
      subtitle: "Body 1: 1979–1999 Inbound vs Outbound Growth • Body 2: Top 2 vs Lower 3 Destinations (Linked to 53M Total)",
      badge: "Band 9 Recommended",
      isRecommended: true,
      accentColor: "#16a34a",
      body1: {
        title: "Body 1: Longitudinal Trends — Outbound Surge vs Steady Inbound Rise (1979–1999)",
        wordCount: 85,
        summary: "Reports the close 1979 baseline (~13M vs ~10M), the post-1984 outbound surge (>4× to ~53M), the smoother inbound rise (~2.7× to ~27M), and the widening gap (~3M → ~26M).",
        bullets: [
          { lead: "1979 Baseline", text: "~13M UK outbound vs ~10M overseas inbound (narrow ~3M gap)." },
          { lead: "Outbound Acceleration", text: "Modest climb to ~19M (1984), then steep jump to ~33M (1989) and ~53M (1999) — more than quadrupling." },
          { lead: "Inbound & Widening Gap", text: "Overseas visits rose steadily to ~27M (nearly tripling), widening the gap to ~26M." }
        ],
        excerpt:
          "Turning first to longitudinal trends, outbound and inbound travel started close together in 1979 at roughly 13 million and 10 million visits respectively..."
      },
      body2: {
        title: "Body 2: 1999 Destination Tiers & Cross-Chart Synthesis",
        wordCount: 75,
        summary: "Groups France (~11.2M) and Spain (~9.6M) as the dominant top tier (~39% of all 53M outbound trips), then clusters USA (~3.5M), Greece (~2.7M), and Turkey (~1.9M) cleanly.",
        bullets: [
          { lead: "Dominant European Pair", text: "France (just over 11M) & Spain (~9.6M) together formed ~20.8M — nearly two-fifths of all ~53M UK trips!" },
          { lead: "Distant Lower Three", text: "USA (~3.5M, distant 3rd), Greece (~2.7M), and Turkey (lowest at nearly 2M)." }
        ],
        excerpt:
          "Regarding the five leading destinations in 1999, France ranked first with just over 11 million UK visitors, closely followed by Spain at approximately 9.6 million..."
      }
    },
    {
      id: "uk-outbound-vs-inbound-split",
      title: "Strategy B: UK Outbound Story (Line + Bar Combined) vs Overseas Inbound Comparison",
      subtitle: "Body 1: UK Residents' Growth + Top 1999 Destinations • Body 2: Overseas Inbound Trend & Widening Gap",
      badge: "Alternative",
      accentColor: "#ea580c",
      body1: {
        title: "Body 1: UK Outbound Boom (1979–1999) & Where They Travelled in 1999",
        wordCount: 85,
        summary: "Links the 4× surge in UK trips abroad (~13M → ~53M) directly into the five 1999 destination totals.",
        bullets: [
          { lead: "20-Year Outbound Boom", text: "Rose from ~13M (1979) to ~19M (1984), ~33M (1989), and ~53M (1999)." },
          { lead: "1999 Breakdown", text: "France (~11.2M) and Spain (~9.6M) led far ahead of USA (~3.5M), Greece (~2.7M), and Turkey (~1.9M)." }
        ],
        excerpt:
          "Travel abroad by UK residents expanded dramatically over the twenty-year span, climbing from roughly 13 million in 1979 to 53 million by 1999..."
      },
      body2: {
        title: "Body 2: Overseas Visits to the UK & The Expanding Travel Deficit",
        wordCount: 62,
        summary: "Contrasts inbound overseas travel (~10M → ~27M) against outbound UK travel across the 20-year window.",
        bullets: [
          { lead: "Steady Inbound Growth", text: "Rose smoothly from ~10M (1979) to ~19M (1989) and ~27M (1999)." },
          { lead: "Divergence Ratio", text: "Gap grew from ~3M to ~26M; inbound stayed roughly half of outbound in 1999." }
        ],
        excerpt:
          "By comparison, visits to the UK by overseas residents rose at a noticeably slower pace, nearly tripling from around 10 million to roughly 27 million..."
      }
    }
  ],

  body1: {
    badge: "Body 1 — Longitudinal Line Graph (1979–1999)",
    heading: "Deconstructing Body Paragraph 1: Baseline, Inflection & Widening Gap",
    subtitle:
      "Report the entire 20-year line graph in four crisp analytical moves—never list every year mechanically one by one.",
    modelBadge: "Line Graph Core",
    clusters: [
      {
        title: "1. Close 1979 Baseline",
        badge: "~13M vs ~10M",
        color: "#1d4ed8",
        highlightLabel: "Opening Gap",
        highlightValue: "Only ~3 million apart",
        analysisLabel: "Smartboard Strategy",
        analysisText: "Anchor both series together in Sentence 1 using 'respectively' so the later divergence feels dramatic."
      },
      {
        title: "2. Post-1984 Outbound Surge",
        badge: "> 4× Growth",
        color: "#2563eb",
        highlightLabel: "Inflection & Peak",
        highlightValue: "~19M (1984) → ~33M (1989) → ~53M (1999)",
        analysisLabel: "Two-Phase Trend",
        analysisText: "Distinguish gradual early growth (1979–84) from rapid post-1984 acceleration and close with 'more than quadrupling'."
      },
      {
        title: "3. Steady Inbound Rise & ~26M Gap",
        badge: "~2.7× · Δ ~26M",
        color: "#0f766e",
        highlightLabel: "Final Divergence",
        highlightValue: "~10M → ~27M (Outbound ≈ 2× Inbound)",
        analysisLabel: "High-Band Synthesis",
        analysisText: "Pair inbound's smoother climb with the final ~26M gap so both lines are directly compared."
      }
    ],
    blueprintTitle: "4-Sentence Line Graph Flow for Body 1",
    sentenceBlueprint: [
      {
        step: 1,
        label: "1979 Paired Baseline",
        quote: "“Turning first to longitudinal trends, outbound and inbound travel started close together in 1979 at roughly 13 million and 10 million visits respectively.”"
      },
      {
        step: 2,
        label: "Outbound Inflection & 4× Surge",
        quote: "“Following modest growth until 1984 (around 19 million), trips abroad by UK residents surged sharply to approximately 33 million in 1989 and 53 million by 1999—more than quadrupling overall.”"
      },
      {
        step: 3,
        label: "Steady Inbound Contrast",
        quote: "“Meanwhile, overseas visits to the UK increased more steadily, nearly tripling to roughly 27 million.”"
      },
      {
        step: 4,
        label: "Widening Gap Synthesis",
        quote: "“As a result, the gap widened from about 3 million in 1979 to approximately 26 million by 1999.”"
      }
    ]
  },

  modelAnalysisHeading: "Mixed Charts Analysis & Complete Band 9 Model Report",
  phrasingBankTitle: "Band 9 UK Travel & Cross-Chart Phrasing Bank",
  phrasingGroups: [
    {
      title: "Approximation & Longitudinal Verbs",
      items: [
        "started close together in 1979 at roughly 13 million and 10 million visits respectively",
        "surged sharply... more than quadrupling overall — crisp post-1984 acceleration",
        "increased more steadily, nearly tripling to roughly 27 million — smooth contrast"
      ]
    },
    {
      title: "Divergence & Gap Language",
      items: [
        "consistently outpaced overseas arrivals and rose far more steeply — Band 9 overview phrase",
        "the gap widened from about 3 million in 1979 to approximately 26 million by 1999",
        "stood at nearly double the figure for overseas arrivals — clean 1999 ratio"
      ]
    },
    {
      title: "Bar Ranking & Cross-Chart Link",
      items: [
        "ranked first with just over 11 million UK visitors, closely followed by Spain at approximately 9.6 million",
        "combined, these two European neighbours accounted for nearly two-fifths of all 53 million outbound trips",
        "placed a distant third at roughly 3.5 million, ahead of Greece (around 2.7 million) and Turkey, the lowest at nearly 2 million"
      ]
    }
  ],

  modelAnswer: {
    wordCount: 249,
    paragraphs: [
      {
        id: "intro",
        title: "Paragraph 1 — Introduction",
        wordCount: 39,
        badges: ["Both Charts Named", "1979–1999 Included", "Clean 'While' Pivot"],
        text: "The line graph tracks the volume of visits made abroad by UK residents and to the UK by overseas visitors between 1979 and 1999, while the bar chart compares the five most popular destinations for UK travellers in 1999."
      },
      {
        id: "overview",
        title: "Paragraph 2 — Macro Overview",
        wordCount: 50,
        badges: ["Widening Gap", "France & Spain Tier", "Zero Numbers"],
        text: "Overall, both inbound and outbound travel grew substantially over the twenty-year period, yet UK visits abroad consistently outpaced overseas arrivals and rose far more steeply, widening the gap considerably. In 1999, France and Spain overwhelmingly dominated UK outbound travel, drawing substantially more British visitors than the USA, Greece, or Turkey."
      },
      {
        id: "body1",
        title: "Paragraph 3 — Body 1 (Line Graph: 1979–1999 Trends)",
        wordCount: 85,
        badges: ["1979 Baseline", "Post-1984 4× Surge", "~26M Final Gap"],
        text: "Turning first to longitudinal trends, outbound and inbound travel started close together in 1979 at roughly 13 million and 10 million visits respectively. Following modest growth until 1984 (around 19 million), trips abroad by UK residents surged sharply to approximately 33 million in 1989 and 53 million by 1999—more than quadrupling overall. Meanwhile, overseas visits to the UK increased more steadily, nearly tripling to roughly 27 million. As a result, the gap widened from about 3 million in 1979 to approximately 26 million by 1999."
      },
      {
        id: "body2",
        title: "Paragraph 4 — Body 2 (Bar Chart: 1999 Top Destinations & Cross-Link)",
        wordCount: 75,
        badges: ["France & Spain ≈ 39%", "Cross-Chart Link", "3-Country Cluster"],
        text: "Regarding the five leading destinations in 1999, France ranked first with just over 11 million UK visitors, closely followed by Spain at approximately 9.6 million; combined, these two European neighbours accounted for nearly two-fifths of all 53 million outbound trips. By contrast, the remaining three countries attracted far fewer British travellers: the USA placed a distant third at roughly 3.5 million, ahead of Greece (around 2.7 million) and Turkey, the lowest at nearly 2 million."
      }
    ]
  },

  connectorsHeading: "Longitudinal & Cross-Chart Connectors (Line + Bar)",
  connectorsSubtitle:
    "High-band signposting expressions to transition smoothly from 20-year trends (Chart A) into 1999 destination rankings (Chart B).",
  connectorBadgeLabel: "Mixed Chart Linker",
  connectors: [
    {
      phrase: "While the bar chart compares",
      purpose: "Unites the line graph and bar chart cleanly inside a single Introduction sentence.",
      example: "The line graph tracks visits to and from the UK, while the bar chart compares the five most popular destinations in 1999."
    },
    {
      phrase: "Turning first to longitudinal trends,",
      purpose: "Opens Body 1 with crisp academic focus on Chart A without saying 'According to the first graph,'.",
      example: "Turning first to longitudinal trends, outbound and inbound travel started close together in 1979."
    },
    {
      phrase: "Following modest growth until",
      purpose: "Highlights a slope inflection cleanly when a line accelerates after a slower period.",
      example: "Following modest growth until 1984, trips abroad by UK residents surged sharply to 53 million by 1999."
    },
    {
      phrase: "As a result, the gap widened from",
      purpose: "Synthesises two diverging lines into a single high-scoring comparative takeaway.",
      example: "As a result, the gap widened from about 3 million in 1979 to approximately 26 million by 1999."
    },
    {
      phrase: "Regarding the five leading destinations in 1999,",
      purpose: "Transitions smoothly from Chart A's 20-year trend into Chart B's 1999 snapshot.",
      example: "Regarding the five leading destinations in 1999, France ranked first with just over 11 million UK visitors."
    },
    {
      phrase: "Combined, these two... accounted for",
      purpose: "Creates a Band 9 cross-chart calculation linking Bar Chart leaders back to the Line Graph total.",
      example: "Combined, these two European neighbours accounted for nearly two-fifths of all 53 million outbound trips."
    }
  ]
};
