import type { Task1Lesson } from "../../types/task1Universal";

export const EIFFEL_TOWER_MAPS_LESSON: Task1Lesson = {
  id: "task1-eiffel-tower-underground-project",
  title: "Eiffel Tower & Proposed Underground Extension",
  shortTitle: "Eiffel Tower (Diagram)",
  questionType: "map",
  questionTypeLabel: "Map & Architectural Diagram",
  examSource: "IELTS Academic Writing Task 1",
  isDemonstration: false,
  unit: "metres, tonnes, steps & 5 underground levels",
  promptText:
    "The diagrams below show the Eiffel Tower in Paris and an outline project to extend it underground.\n\nSummarize the information by selecting and reporting the main features and make relevant comparisons.\n\nWrite at least 150 words.",
  originalScanImageUrl: "/materials/eiffel-tower-underground-project.jpg",
  originalScanCaption:
    "IELTS Academic Task 1 Diagram • The Eiffel Tower in Paris & Outline Project to Extend It Underground",
  promptParameters: [
    { label: "Format", value: "Location Map + Architectural Cross-Section" },
    { label: "Above Ground", value: "324m · 10,100 Tonnes · 1,665 Steps · 2 Platforms" },
    { label: "Underground Plan", value: "5 Subterranean Levels · Glass Ceiling · Lifts" },
    { label: "Bifurcation", value: "Location & Existing Tower vs 5-Level Underground Plan" }
  ],

  audio: {
    heading: "Listen First: The Eiffel Tower & Its 5-Level Underground Proposal",
    subtitle:
      "Play the audio briefing before revealing the diagrams. Listen for the monument’s Parisian setting, its four core engineering figures, and how the five planned underground storeys are organised from top to bottom.",
    sources: [],
    clueScript:
      "The diagrams depict two complementary views of the Eiffel Tower in Paris: its existing urban location and physical specifications above ground, alongside an outline proposal to excavate five subterranean levels directly beneath its foundations. On the Paris map, the tower stands on the south bank of the River Seine beside the Ecole Militaire, west of the Hotel des Invalides, the Musee d'Orsay, and the Louvre across the river. Above ground, the iron tower rises 324 metres, weighs 10,100 tonnes, and features viewing platforms at 57 and 115 metres accessed via 1,665 steps. Beneath a new glass ceiling between the tower's foundations, vertical lifts would serve five underground levels: a ticket office and tower access on the first level, shops and restaurants on the second, a cinema and museum on the third, and parking across both the fourth and fifth levels."
  },

  visual: {
    kind: "map",
    title: "Eiffel Tower Location Map & Underground Extension Cross-Section",
    imageUrl: "/materials/eiffel-tower-underground-project.jpg",
    imageAlt: "IELTS Academic Task 1 diagrams showing the Eiffel Tower in Paris and a five-level underground extension project",
    beforeLabel: "Existing Tower & Location",
    afterLabel: "Proposed Underground Plan",
    sourceBadge: "Map + Cross-Section • 7 Anchors"
  },

  featureGroups: [
    {
      id: "above-ground",
      label: "Body 1 (1–3: Location & Tower)",
      color: "#2563eb",
      bgLight: "#eff6ff",
      borderColor: "#bfdbfe"
    },
    {
      id: "underground-plan",
      label: "Body 2 (4–7: Underground Plan)",
      color: "#059669",
      bgLight: "#ecfdf5",
      borderColor: "#a7f3d0"
    }
  ],

  features: [
    {
      id: "paris-location",
      number: "01",
      shortTitle: "Paris Location Map",
      shortSubtitle: "South Bank of the Seine",
      title: "Geographical Setting Along the River Seine",
      category: "Location & Landmarks",
      groupId: "above-ground",
      color: "#2563eb",
      roleTag: "Western Paris • Left Bank",
      description:
        "Positioned in western Paris on the south (left) bank of the River Seine, directly adjacent to the Ecole Militaire, and west of the Hotel des Invalides, Musee d'Orsay, and Jardin du Luxembourg; across the Seine to the north stand the Place de la Concorde, Madeleine, Opera, and Musee du Louvre.",
      modelSentence:
        "“The Eiffel Tower is situated in western Paris on the south bank of the River Seine, immediately adjacent to the Ecole Militaire and west of the Hotel des Invalides, the Musee d’Orsay, and the Musee du Louvre across the river.”",
      grammaticalFocus: "Static spatial location passive ('is situated in...') + directional prepositional chain ('adjacent to...', 'west of...', 'across the river').",
      examinerFocus: "Group landmarks by river bank (south bank vs north bank) instead of listing random Parisian street names.",
      metrics: [
        { label: "River Position", value: "South Bank of the Seine" },
        { label: "Nearest Neighbour", value: "Ecole Militaire (SE)" }
      ],
      visualRef: {
        kind: "map",
        pin: { left: "18%", top: "33%" },
        highlight: { x: "9%", y: "21%", w: "58%", h: "30%" }
      }
    },
    {
      id: "tower-specs",
      number: "02",
      shortTitle: "Tower Dimensions",
      shortSubtitle: "324m • 10,100 Tonnes",
      title: "Core Structural Dimensions & Platform Heights",
      category: "Engineering Data Box",
      groupId: "above-ground",
      color: "#0284c7",
      roleTag: "4 Exact Quantitative Facts",
      description:
        "The specification box records an overall height of 324 metres, a metal structure weighing 10,100 tonnes, a first viewing platform at 57 metres, and a second viewing platform at 115 metres (just over double the height of the first).",
      modelSentence:
        "“Structurally, the monument stands 324 metres tall and has a metal framework weighing 10,100 tonnes, with its first and second platforms positioned at 57 metres and 115 metres respectively.”",
      grammaticalFocus: "Concise dimension adjectives ('324 metres tall') + participial specification ('weighing 10,100 tonnes') + 'respectively'.",
      examinerFocus: "Integrate all four figures from the specification box accurately; notice that 115m is roughly twice 57m (a crisp built-in comparison!).",
      metrics: [
        { label: "Height / Weight", value: "324m · 10,100 tonnes" },
        { label: "Platforms 1 & 2", value: "57m & 115m (~2×)" }
      ],
      visualRef: {
        kind: "map",
        pin: { left: "25%", top: "82%" },
        highlight: { x: "9%", y: "81%", w: "33%", h: "17%" }
      }
    },
    {
      id: "viewing-platforms",
      number: "03",
      shortTitle: "Viewing Platforms",
      shortSubtitle: "1,665 Steps Ascent",
      title: "Elevated Viewing Platforms & 1,665-Step Ascent",
      category: "Above-Ground Visitor Access",
      groupId: "above-ground",
      color: "#7c3aed",
      roleTag: "57m & 115m Levels",
      description:
        "Two labelled viewing platforms sit within the lower and middle latticework (at 57m and 115m), accessible via a total of 1,665 steps.",
      modelSentence:
        "“Visitors can ascend 1,665 steps to reach the tower’s viewing platforms, located at elevations of 57 metres and 115 metres.”",
      grammaticalFocus: "Active visitor clause paired with a reduced passive location phrase ('located at elevations of...').",
      examinerFocus: "Connect the 'Viewing platforms (1,665 steps)' label on the tower directly with the 57m and 115m figures in the bottom-left box.",
      metrics: [
        { label: "Stairway Count", value: "1,665 steps" },
        { label: "Platform Heights", value: "57m (1st) & 115m (2nd)" }
      ],
      visualRef: {
        kind: "map",
        pin: { left: "75%", top: "61%" },
        highlight: { x: "50%", y: "55%", w: "38%", h: "15%" }
      }
    },
    {
      id: "foundations-glass-ceiling",
      number: "04",
      shortTitle: "Foundations & Glass Ceiling",
      shortSubtitle: "Excavated Subterranean Shaft",
      title: "Tower Foundations & Proposed Glass Ceiling",
      category: "Structural Interface",
      groupId: "underground-plan",
      color: "#059669",
      roleTag: "Above-to-Below Bridge",
      description:
        "The planned underground extension is excavated directly between and beneath the existing foundations of the tower, enclosed at ground level by a broad glass ceiling over the upper subterranean atrium.",
      modelSentence:
        "“Directly beneath the tower’s foundations, the proposed five-storey extension would be capped by a glass ceiling spanning the central underground atrium.”",
      grammaticalFocus: "Tentative proposal passive ('would be capped by...') + spatial preposition ('Directly beneath...').",
      examinerFocus: "Use conditional/future passive ('would be constructed / is planned to be capped') because the prompt specifies an 'outline project'.",
      metrics: [
        { label: "Anchor Zone", value: "Beneath tower foundations" },
        { label: "Top Feature", value: "Glass ceiling atrium" }
      ],
      visualRef: {
        kind: "map",
        pin: { left: "75%", top: "75%" },
        highlight: { x: "62%", y: "71%", w: "28%", h: "9%" }
      }
    },
    {
      id: "level1-ticket-lifts",
      number: "05",
      shortTitle: "Level 1: Tickets & Lifts",
      shortSubtitle: "Entry Hub + Vertical Lifts",
      title: "First Underground Level: Ticket Office, Tower Access & Lifts",
      category: "Subterranean Entry",
      groupId: "underground-plan",
      color: "#0f766e",
      roleTag: "Top Underground Floor",
      description:
        "Sitting immediately underneath the glass ceiling, the spacious first level houses the ticket office and provides direct visitor access to the tower, while vertical lift shafts run down the sides to link all five subterranean floors.",
      modelSentence:
        "“Immediately beneath the glass ceiling, the first level would house the ticket office and provide direct access to the tower, with vertical lifts along the sides connecting all five underground storeys.”",
      grammaticalFocus: "Spatial progression ('Immediately beneath...') + 'with + noun + participle' clause ('with vertical lifts... connecting...').",
      examinerFocus: "Mentioning the lifts explicitly shows attention to circulation across the entire cross-section.",
      metrics: [
        { label: "First Level Use", value: "Ticket office & tower access" },
        { label: "Circulation", value: "Vertical side lift shafts" }
      ],
      visualRef: {
        kind: "map",
        pin: { left: "83%", top: "81.5%" },
        highlight: { x: "46%", y: "78%", w: "48%", h: "7%" }
      }
    },
    {
      id: "levels2-3-commercial-cultural",
      number: "06",
      shortTitle: "Levels 2–3: Retail & Culture",
      shortSubtitle: "Shops/Dining + Cinema/Museum",
      title: "Middle Levels: Shops, Restaurants, Cinema & Museum",
      category: "Commercial & Cultural Core",
      groupId: "underground-plan",
      color: "#d97706",
      roleTag: "Visitor Amenities (L2 & L3)",
      description:
        "The two middle subterranean storeys serve leisure and cultural functions: the second level is allocated to shops and restaurants, while the third level contains a cinema and a museum.",
      modelSentence:
        "“Below the entry hall, the second level is designated for shops and restaurants, whereas the third level would accommodate a cinema and museum.”",
      grammaticalFocus: "Contrastive subordination ('whereas') pairing two consecutive floor allocations smoothly in one sentence.",
      examinerFocus: "Grouping Levels 2 and 3 as 'commercial and cultural amenities' demonstrates strong Band 9 categorisation.",
      metrics: [
        { label: "Second Level", value: "Shops and restaurants" },
        { label: "Third Level", value: "Cinema and museum" }
      ],
      visualRef: {
        kind: "map",
        pin: { left: "75%", top: "89%" },
        highlight: { x: "44%", y: "85%", w: "46%", h: "8%" }
      }
    },
    {
      id: "levels4-5-parking",
      number: "07",
      shortTitle: "Levels 4–5: Parking",
      shortSubtitle: "Deepest Two Storeys",
      title: "Fourth & Fifth Levels: Dual Underground Parking Decks",
      category: "Deepest Subterranean Zone",
      groupId: "underground-plan",
      color: "#dc2626",
      roleTag: "40% of Subterranean Floors",
      description:
        "The two deepest levels of the entire underground structure—both the fourth and fifth storeys—are reserved exclusively for vehicle parking, accounting for two of the five planned floors.",
      modelSentence:
        "“Finally, the fourth and fifth levels—occupying the deepest section of the project—would both be dedicated exclusively to parking.”",
      grammaticalFocus: "Merged plural subject ('the fourth and fifth levels... would both be dedicated') eliminating repetitive floor-by-floor listing.",
      examinerFocus: "Combining Levels 4 and 5 into one concise clause (and noting they represent two of the five floors) earns high Coherence & Cohesion marks.",
      metrics: [
        { label: "Fourth & Fifth Levels", value: "Parking (Both Floors)" },
        { label: "Share of Extension", value: "2 of 5 storeys (40%)" }
      ],
      visualRef: {
        kind: "map",
        pin: { left: "75%", top: "95.5%" },
        highlight: { x: "52%", y: "92.5%", w: "38%", h: "6%" }
      }
    }
  ],

  mindmap: {
    title: "The 4 Bits & Pieces of the Eiffel Tower Underground Diagram",
    badge: "Map + Cross-Section Blueprint",
    branches: [
      {
        id: "intro-scope",
        title: "Piece 1: Dual-Diagram Introduction Scope",
        badge: "Intro Anchor",
        color: "#2563eb",
        borderColor: "#bfdbfe",
        bgLight: "#eff6ff",
        summary:
          "Combines both visual elements cleanly: the existing Eiffel Tower (location + specifications) and the outline proposal to build five underground levels beneath it.",
        correlationNote: "Covers Paris map, specification box, tower elevation, and subterranean plan without copying the prompt.",
        pieces: [
          {
            label: "Dual Subject Paraphrase",
            value: "Existing + Proposed",
            detail: "Refers to 'geographical location and principal physical dimensions' alongside 'a proposed five-level underground extension'.",
            band9Application:
              "“The diagrams illustrate the geographical location and principal physical dimensions of the Eiffel Tower in Paris, alongside a proposed five-level underground extension beneath its base.”"
          },
          {
            label: "Proposal Tense Discipline",
            value: "Present vs Would + Be",
            detail: "Uses present simple for current Paris geography/dimensions and 'would + passive' for the outline underground project.",
            band9Application:
              "“...stands 324 metres tall...” vs “...five subterranean storeys would be built...”"
          }
        ]
      },
      {
        id: "macro-overview",
        title: "Piece 2: Zero-Number Macro Overview",
        badge: "Strategic Core",
        color: "#059669",
        borderColor: "#bbf7d0",
        bgLight: "#ecfdf5",
        summary:
          "Synthesises the monument's riverbank setting and functional vertical layering underground: entry at the top, retail/culture in the middle, parking at the bottom.",
        correlationNote: "Avoids premature numbers (324m / 10,100 tonnes) while capturing the complete architectural logic.",
        pieces: [
          {
            label: "Pillar 1 — Setting & Existing Form",
            value: "South Bank of Seine",
            detail: "Anchors the tower on the south bank of the Seine near major landmarks, rising from heavy foundations to viewing platforms.",
            band9Application:
              "“Overall, the monument stands on the southern bank of the River Seine close to several major Parisian landmarks, rising from heavy ground-level foundations to elevated viewing platforms.”"
          },
          {
            label: "Pillar 2 — Vertical Functional Zoning",
            value: "Entry → Leisure → Parking",
            detail: "Summarises the five subterranean levels into three logical zones capped by a glass ceiling and linked by lifts.",
            band9Application:
              "“Under the proposed redevelopment, a multi-storey subterranean complex—capped by a glass ceiling and linked vertically by lifts—would be constructed directly beneath the tower, arranging visitor entry at the top, commercial and cultural amenities in the middle, and parking across the deepest levels.”"
          }
        ]
      },
      {
        id: "body1-existing",
        title: "Piece 3: Paris Map & Above-Ground Structure (Body 1)",
        badge: "Body 1 Focus",
        color: "#7c3aed",
        borderColor: "#ddd6fe",
        bgLight: "#f5f3ff",
        summary:
          "Groups the Paris map landmarks by river bank and integrates all five above-ground figures (324m, 10,100 tonnes, 1,665 steps, 57m, 115m).",
        correlationNote: "Covers Features 01–03 seamlessly in present simple.",
        pieces: [
          {
            label: "River Seine Orientation",
            value: "South vs North Bank",
            detail: "South bank: Eiffel Tower, Ecole Militaire, Hotel des Invalides, Musee d'Orsay, Jardin du Luxembourg. North bank: Place de la Concorde, Madeleine, Opera, Musee du Louvre.",
            band9Application:
              "“...situated in western Paris on the south bank of the Seine, immediately next to the Ecole Militaire and west of the Hotel des Invalides, the Musee d’Orsay, and the Jardin du Luxembourg; across the river to the north lie the Place de la Concorde, Madeleine, the Opera, and the Musee du Louvre.”"
          },
          {
            label: "Five Key Engineering Figures",
            value: "324m • 10,100t • 1,665 steps",
            detail: "Integrates height (324m), metal weight (10,100 tonnes), steps (1,665), and both viewing platforms (57m and 115m).",
            band9Application:
              "“Structurally, the iron monument stands 324 metres tall and has a metal structure weighing 10,100 tonnes. Visitors can ascend 1,665 steps to reach its viewing platforms, with the first platform positioned at 57 metres and the second at 115 metres.”"
          }
        ]
      },
      {
        id: "body2-underground",
        title: "Piece 4: Five-Level Underground Extension (Body 2)",
        badge: "Body 2 Focus",
        color: "#ea580c",
        borderColor: "#fed7aa",
        bgLight: "#fff7ed",
        summary:
          "Follows a crisp top-to-bottom spatial flow from the foundations and glass ceiling down through Level 1, Levels 2–3, and Levels 4–5.",
        correlationNote: "Covers Features 04–07 using conditional passive voice.",
        pieces: [
          {
            label: "Atrium, Glass Ceiling & Level 1",
            value: "Tickets + Tower Access + Lifts",
            detail: "Placed between the tower's foundations under a glass ceiling, linked downward by side lifts.",
            band9Application:
              "“Directly beneath the glass ceiling, the first level would house the ticket office and provide direct access to the tower.”"
          },
          {
            label: "Levels 2–5 Functional Descent",
            value: "Retail → Culture → Dual Parking",
            detail: "Level 2 (shops & restaurants), Level 3 (cinema & museum), Levels 4 & 5 (both parking).",
            band9Application:
              "“Below this, the second level is designated for shops and restaurants, while the third level would accommodate a cinema and museum. Finally, the fourth and fifth levels—occupying the deepest section of the extension—would both be dedicated exclusively to parking.”"
          }
        ]
      }
    ]
  },

  flashcards: [
    {
      id: 1,
      category: "Card 1: Grammar Tense Shift (Present vs Proposal)",
      badgeColor: "#2563eb",
      question: "Which two grammatical tenses must be contrasted across Body 1 and Body 2 of this Eiffel Tower diagram?",
      answerTitle: "Present Simple (Existing Tower & Map) vs Conditional/Future Passive (Outline Project)",
      bulletPoints: [
        "Body 1 describes existing permanent facts: 'is situated', 'stands 324 metres tall', 'weighing 10,100 tonnes', 'can ascend 1,665 steps'.",
        "Body 2 describes an 'outline project' (unbuilt proposal): 'would be built', 'would house', 'is designated for', 'would accommodate', 'would both be dedicated'.",
        "Mixing past tense or treating unbuilt underground floors as already finished lowers Grammatical Range & Accuracy."
      ],
      band9Phrase:
        "“Structurally, the iron monument stands 324 metres tall... Turning to the planned underground project, five subterranean storeys would be built beneath the tower’s foundations.”"
    },
    {
      id: 2,
      category: "Card 2: Grouping Landmarks on the Paris Map",
      badgeColor: "#059669",
      question: "How can you report the Paris map landmarks cleanly without writing a dull list?",
      answerTitle: "Anchor Everything to the River Seine (South Bank vs North Bank)",
      bulletPoints: [
        "Place the Eiffel Tower in western Paris on the south (left) bank of the Seine right next to Ecole Militaire.",
        "Group eastbound south-bank landmarks together: Hotel des Invalides, Musee d'Orsay, and Jardin du Luxembourg.",
        "Pivot 'across the river to the north' for Place de la Concorde, Madeleine, Opera, and Musee du Louvre."
      ],
      band9Phrase:
        "“...immediately next to the Ecole Militaire and west of the Hotel des Invalides, the Musee d’Orsay, and the Jardin du Luxembourg; across the river to the north lie the Place de la Concorde, Madeleine, the Opera, and the Musee du Louvre.”"
    },
    {
      id: 3,
      category: "Card 3: Reporting All 5 Above-Ground Figures",
      badgeColor: "#7c3aed",
      question: "What five exact numbers appear for the above-ground Eiffel Tower, and what natural comparison links two of them?",
      answerTitle: "324m, 10,100 Tonnes, 1,665 Steps, 57m & 115m (Second Platform ≈ 2× First)",
      bulletPoints: [
        "Height: 324m; Weight of metal structure: 10,100 tonnes.",
        "Stairway: 1,665 steps leading to the viewing platforms.",
        "Platform comparison: First platform at 57m vs Second platform at 115m (just over double the first platform's height, and just over a third of the tower's 324m total height)."
      ],
      band9Phrase:
        "“Visitors can ascend 1,665 steps to reach its viewing platforms, with the first platform positioned at 57 metres and the second at 115 metres—roughly double the height of the first.”"
    },
    {
      id: 4,
      category: "Card 4: Organising the 5 Underground Levels",
      badgeColor: "#ea580c",
      question: "How do you avoid repetitive 'On the first level... On the second level... On the third level...' phrasing?",
      answerTitle: "Top-to-Bottom Spatial Descent + Merging Levels 4 & 5",
      bulletPoints: [
        "Start at the structural roof: glass ceiling between the tower's foundations, with vertical side lifts.",
        "Pair Level 1 (ticket office & tower access) directly beneath the glass ceiling.",
        "Contrast Level 2 (shops & restaurants) against Level 3 (cinema & museum) using 'while / whereas'.",
        "Merge Levels 4 & 5 ('the fourth and fifth levels would both be dedicated exclusively to parking') to avoid repetition."
      ],
      band9Phrase:
        "“Below this, the second level is designated for shops and restaurants, while the third level would accommodate a cinema and museum. Finally, the fourth and fifth levels—occupying the deepest section of the extension—would both be dedicated exclusively to parking.”"
    }
  ],

  vocabSectionTitle: "Architectural, Spatial & Subterranean Lexicon",
  vocabSectionSubtitle: "high-register architectural, spatial, and proposal collocations for Band 8–9 diagram reports",
  vocabulary: [
    {
      word: "Subterranean",
      meaning: "Situated, constructed, or operating beneath the surface of the earth.",
      example: "The outline project proposes five subterranean levels directly below the Eiffel Tower."
    },
    {
      word: "Excavated",
      meaning: "Dug out systematically from the ground to create space for an underground structure.",
      example: "A five-storey complex would be excavated between and beneath the tower's foundations."
    },
    {
      word: "Capped by",
      meaning: "Covered or enclosed at the very top by a specified structural feature.",
      example: "The upper underground atrium is capped by a glass ceiling positioned between the tower's foundations."
    },
    {
      word: "Foundations",
      meaning: "The load-bearing base structure anchored into the ground to support a building or tower.",
      example: "The proposed extension sits directly beneath the heavy foundations of the Eiffel Tower."
    },
    {
      word: "Adjacent to",
      meaning: "Located immediately next to or bordering another landmark or structure.",
      example: "On the Paris map, the Eiffel Tower stands immediately adjacent to the Ecole Militaire."
    },
    {
      word: "Designated for",
      meaning: "Officially allocated or set aside for a specific public or commercial function.",
      example: "The second underground level is designated for shops and restaurants."
    },
    {
      word: "Accommodate",
      meaning: "To provide space for or house a particular facility or group of amenities.",
      example: "The third subterranean storey would accommodate both a cinema and a museum."
    },
    {
      word: "Dedicated Exclusively to",
      meaning: "Reserved solely for one purpose, with no other facilities sharing the space.",
      example: "The fourth and fifth levels would both be dedicated exclusively to parking."
    },
    {
      word: "Ascend",
      meaning: "To climb or move upward along stairs or an elevated structure.",
      example: "Visitors can ascend 1,665 steps to reach the viewing platforms at 57m and 115m."
    },
    {
      word: "Multi-Storey Complex",
      meaning: "An integrated architectural development consisting of several stacked levels.",
      example: "Vertical lifts along the shaft walls would link every floor of the multi-storey complex."
    }
  ],

  introduction: {
    sample:
      "The diagrams illustrate the geographical location and principal physical dimensions of the Eiffel Tower in Paris, alongside a proposed five-level underground extension beneath its base.",
    badge: "Dual-Diagram Scope • Zero 'Provided'",
    architectureTitle: "4-Element Architectural Diagram Introduction",
    elements: [
      { num: 1, label: "Visual Identifier", detail: "“The diagrams illustrate...” accurately reflects the combined map and architectural cross-section without using 'provided'." },
      { num: 2, label: "Existing Monument Scope", detail: "“...the geographical location and principal physical dimensions of the Eiffel Tower in Paris...” captures both the map and spec box." },
      { num: 3, label: "Seamless Bridge", detail: "“...alongside...” links the existing monument smoothly to the planned subterranean project." },
      { num: 4, label: "Proposal Paraphrase", detail: "“...a proposed five-level underground extension beneath its base” paraphrases 'an outline project to extend it underground'." }
    ]
  },

  overview: {
    sample:
      "Overall, the monument stands on the southern bank of the River Seine near several major Parisian landmarks, rising from heavy foundations to two viewing platforms. Under the proposed redevelopment, five subterranean levels—capped by a glass ceiling and linked by lifts—would be excavated beneath its base, placing visitor entry at the top, commercial and cultural facilities in the middle, and parking at the deepest levels.",
    badge: "Zero Numbers • Functional Zoning",
    architectureTitle: "2-Pillar Overview Architecture (Existing + Proposed)",
    pillars: [
      { num: 1, label: "Pillar 1 — Setting & Vertical Form", detail: "Synthesises the monument's south-bank Seine location near major landmarks and its elevated viewing platforms." },
      { num: 2, label: "Pillar 2 — Three-Zone Subterranean Logic", detail: "Summarises the five underground storeys cleanly without listing numbers: entry at the top, retail/culture in the middle, and parking at the deepest levels, under a glass ceiling with lifts." }
    ]
  },

  groupingSubtitle:
    "Because the question pairs existing facts (Paris map + tower dimensions) with an unbuilt proposal (5-level underground complex), splitting Body 1 (Above Ground) and Body 2 (Underground) creates natural grammatical and spatial separation.",
  groupingStrategies: [
    {
      id: "above-vs-below",
      title: "Strategy A: Above Ground vs Underground Proposal (Recommended Band 9)",
      subtitle: "Body 1: Paris Map & Tower Specifications (Present Simple) • Body 2: 5-Level Subterranean Plan (Conditional Passive)",
      badge: "Band 9 Recommended",
      isRecommended: true,
      accentColor: "#16a34a",
      body1: {
        title: "Body 1: Parisian Setting & Above-Ground Dimensions",
        wordCount: 91,
        summary: "Groups the map landmarks by river bank (south vs north of the Seine) and integrates all five engineering figures (324m, 10,100 tonnes, 1,665 steps, 57m, 115m).",
        bullets: [
          { lead: "South Bank Setting", text: "Western Paris on the south bank of the Seine, beside Ecole Militaire; west of Hotel des Invalides, Musee d'Orsay, and Jardin du Luxembourg." },
          { lead: "North Bank Landmarks", text: "Across the Seine lie Place de la Concorde, Madeleine, Opera, and Musee du Louvre." },
          { lead: "Engineering Specs", text: "324m tall, 10,100-tonne metal structure, 1,665 steps to viewing platforms at 57m and 115m." }
        ],
        excerpt:
          "Regarding its setting and above-ground architecture, the Eiffel Tower is situated in western Paris on the south bank of the Seine, immediately next to the Ecole Militaire..."
      },
      body2: {
        title: "Body 2: Five-Level Subterranean Extension (Top-to-Bottom)",
        wordCount: 81,
        summary: "Descends smoothly from the foundations and glass ceiling down through Level 1 (tickets/access + lifts), Levels 2–3 (commercial/cultural), and Levels 4–5 (dual parking).",
        bullets: [
          { lead: "Structural Shell", text: "5 levels excavated below the tower's foundations, topped by a glass ceiling and linked by vertical side lifts." },
          { lead: "Levels 1–3 Amenities", text: "Level 1: ticket office & tower access; Level 2: shops & restaurants; Level 3: cinema & museum." },
          { lead: "Levels 4–5 Parking", text: "Both deepest storeys dedicated exclusively to parking (two of the five floors)." }
        ],
        excerpt:
          "Turning to the planned underground project, five subterranean storeys would be built between and below the tower’s foundations, enclosed at the top by a glass ceiling..."
      }
    },
    {
      id: "spatial-vs-functional",
      title: "Strategy B: Geography & Structural Shell vs Visitor Facilities",
      subtitle: "Body 1: Map Context, Dimensions, Foundations & Lifts • Body 2: Platforms & 5-Level Floor Functions",
      badge: "Alternative",
      accentColor: "#ea580c",
      body1: {
        title: "Body 1: Urban Context & Core Structural Shell",
        wordCount: 84,
        summary: "Combines the Paris map, tower height/weight (324m, 10,100 tonnes), and the subterranean shell (foundations, glass ceiling, vertical lifts).",
        bullets: [
          { lead: "Parisian Context", text: "South bank of the Seine near Ecole Militaire and opposite Place de la Concorde and the Louvre." },
          { lead: "Engineering Frame", text: "324m high, 10,100 tonnes, anchored by foundations over a glass-roofed, lift-served shaft." }
        ],
        excerpt:
          "From a geographical and structural standpoint, the 324-metre, 10,100-tonne Eiffel Tower stands on the south bank of the Seine..."
      },
      body2: {
        title: "Body 2: Above-Ground & Underground Visitor Zoning",
        wordCount: 88,
        summary: "Contrasts public viewing platforms above ground (1,665 steps; 57m & 115m) with the five functional underground levels below.",
        bullets: [
          { lead: "Viewing Levels", text: "First platform (57m) and second platform (115m) reached via 1,665 steps." },
          { lead: "Subterranean Zoning", text: "Ticket office/access (L1), shops/restaurants (L2), cinema/museum (L3), and double-deck parking (L4–L5)." }
        ],
        excerpt:
          "In terms of visitor amenities, above-ground access centres on two viewing platforms at 57m and 115m, whereas the five underground levels distribute entry, leisure, and parking..."
      }
    }
  ],

  body1: {
    badge: "Body 1 — Parisian Setting & Above-Ground Dimensions",
    heading: "Deconstructing Body Paragraph 1: Location & Engineering Precision",
    subtitle:
      "See how anchoring the Paris map to the River Seine and combining all five numerical specifications produces compact, high-register Band 9 reporting.",
    modelBadge: "Location & Specs",
    clusters: [
      {
        title: "1. South-Bank River Anchor",
        badge: "Map Cluster A",
        color: "#2563eb",
        highlightLabel: "Primary Position",
        highlightValue: "South Bank of Seine • Next to Ecole Militaire",
        analysisLabel: "Spatial Grouping",
        analysisText: "Positions the Eiffel Tower clearly in western Paris before sweeping eastward along the south bank (Hotel des Invalides, Musee d'Orsay, Jardin du Luxembourg)."
      },
      {
        title: "2. North-Bank Landmarks Across the Seine",
        badge: "Map Cluster B",
        color: "#0284c7",
        highlightLabel: "Opposite Bank",
        highlightValue: "Place de la Concorde • Madeleine • Opera • Louvre",
        analysisLabel: "Cohesive Pivot",
        analysisText: "A single semicolon + 'across the river to the north lie...' integrates all four northern landmarks cleanly."
      },
      {
        title: "3. Five Above-Ground Specifications",
        badge: "Exact Figures",
        color: "#7c3aed",
        highlightLabel: "Data Box + Tower",
        highlightValue: "324m • 10,100t • 1,665 steps • 57m & 115m",
        analysisLabel: "Built-In Comparison",
        analysisText: "Noting that the second platform (115m) sits roughly double the height of the first (57m) satisfies 'make relevant comparisons' effortlessly."
      }
    ],
    blueprintTitle: "3-Sentence Architectural Flow for Body 1",
    sentenceBlueprint: [
      {
        step: 1,
        label: "Parisian River-Bank Context",
        quote: "“Regarding its setting and above-ground architecture, the Eiffel Tower is situated in western Paris on the south bank of the Seine, immediately next to the Ecole Militaire and west of the Hotel des Invalides, the Musee d’Orsay, and the Jardin du Luxembourg; across the river to the north lie the Place de la Concorde, Madeleine, the Opera, and the Musee du Louvre.”"
      },
      {
        step: 2,
        label: "Height & Metal Weight",
        quote: "“Structurally, the iron monument stands 324 metres tall and has a metal structure weighing 10,100 tonnes.”"
      },
      {
        step: 3,
        label: "Steps & Platform Comparison",
        quote: "“Visitors can ascend 1,665 steps to reach its viewing platforms, with the first platform positioned at 57 metres and the second at 115 metres—roughly double the height of the first.”"
      }
    ]
  },

  modelAnalysisHeading: "Eiffel Tower Diagram Analysis & Complete Band 9 Model Report",
  phrasingBankTitle: "Band 9 Architectural & Spatial Phrasing Bank",
  phrasingGroups: [
    {
      title: "Map & Landmark Orientation",
      items: [
        "on the south bank of the Seine — natural geographical anchor",
        "immediately next to the Ecole Militaire — exact local adjacency",
        "across the river to the north lie — inverted Band 9 spatial clause"
      ]
    },
    {
      title: "Dimensions & Comparisons",
      items: [
        "stands 324 metres tall — crisp architectural height phrasing",
        "has a metal structure weighing 10,100 tonnes — accurate participle phrase",
        "at 57 metres and 115 metres—roughly double the height — turns raw specs into comparison"
      ]
    },
    {
      title: "Proposal & Vertical Descent",
      items: [
        "would be built between and below the tower’s foundations — accurate proposal passive",
        "enclosed at the top by a glass ceiling — visual precision",
        "would both be dedicated exclusively to parking — merges Levels 4 & 5 cleanly"
      ]
    }
  ],

  modelAnswer: {
    wordCount: 261,
    paragraphs: [
      {
        id: "intro",
        title: "Paragraph 1 — Introduction",
        wordCount: 25,
        badges: ["Dual Scope", "Zero 'Provided'", "Proposal Framed"],
        text: "The diagrams illustrate the geographical location and principal physical dimensions of the Eiffel Tower in Paris, alongside a proposed five-level underground extension beneath its base."
      },
      {
        id: "overview",
        title: "Paragraph 2 — Macro Overview",
        wordCount: 64,
        badges: ["Zero Numbers", "3-Zone Underground Logic", "Glass Ceiling & Lifts"],
        text: "Overall, the monument stands on the southern bank of the River Seine near several major Parisian landmarks, rising from heavy foundations to two viewing platforms. Under the proposed redevelopment, five subterranean levels—capped by a glass ceiling and linked by lifts—would be excavated beneath its base, placing visitor entry at the top, commercial and cultural facilities in the middle, and parking at the deepest levels."
      },
      {
        id: "body1",
        title: "Paragraph 3 — Body 1 (Paris Location & Existing Tower)",
        wordCount: 91,
        badges: ["All 9 Map Landmarks", "324m & 10,100t", "1,665 Steps • 57m vs 115m"],
        text: "Situated in western Paris on the south bank of the Seine, the Eiffel Tower stands beside the Ecole Militaire and west of the Hotel des Invalides, the Musee d’Orsay, and the Jardin du Luxembourg; across the river to the north lie the Place de la Concorde, Madeleine, the Opera, and the Musee du Louvre. Structurally, the monument reaches 324 metres in height and has a metal framework weighing 10,100 tonnes. Visitors can ascend 1,665 steps to its viewing platforms, located at 57 metres and 115 metres—roughly double the first platform’s height."
      },
      {
        id: "body2",
        title: "Paragraph 4 — Body 2 (Proposed 5-Level Underground Extension)",
        wordCount: 81,
        badges: ["Conditional Passive", "Top-to-Bottom Flow", "Levels 4 & 5 Merged"],
        text: "Turning to the outline project, five subterranean storeys would be built beneath the tower’s foundations, enclosed by a glass ceiling and served by vertical side lifts. Immediately under the glass ceiling, the first level would house the ticket office and provide direct access to the tower. Below this, the second level is designated for shops and restaurants, while the third level would accommodate a cinema and museum. Finally, both the fourth and fifth levels—the deepest storeys—would be dedicated exclusively to parking."
      }
    ]
  },

  connectorsHeading: "Spatial & Vertical Sequencing Connectors for Architectural Diagrams",
  connectorsSubtitle:
    "Use directional and vertical signposts to guide the examiner effortlessly from the Paris riverbank down through all five underground levels.",
  connectorBadgeLabel: "Spatial Linker",
  connectors: [
    {
      phrase: "Regarding its setting and above-ground architecture,",
      purpose: "Opens Body 1 with a clear thematic frame separating existing facts from the underground plan.",
      example: "Regarding its setting and above-ground architecture, the Eiffel Tower is situated on the south bank of the Seine."
    },
    {
      phrase: "Across the river to the north lie",
      purpose: "Uses Band 9 locative inversion to transition cleanly from south-bank to north-bank landmarks.",
      example: "Across the river to the north lie the Place de la Concorde, Madeleine, the Opera, and the Musee du Louvre."
    },
    {
      phrase: "Structurally,",
      purpose: "Shifts smoothly from map geography to engineering dimensions within Body 1.",
      example: "Structurally, the iron monument stands 324 metres tall and has a metal structure weighing 10,100 tonnes."
    },
    {
      phrase: "Turning to the planned underground project,",
      purpose: "Signals both a spatial shift (below ground) and a tense shift (present simple → conditional passive).",
      example: "Turning to the planned underground project, five subterranean storeys would be built beneath the tower's foundations."
    },
    {
      phrase: "Directly beneath",
      purpose: "Links consecutive vertical levels smoothly without repeating 'On the next floor'.",
      example: "Directly beneath the glass ceiling, the first level would house the ticket office and tower access."
    },
    {
      phrase: "Below this, ... while",
      purpose: "Descends down the cross-section while pairing Levels 2 and 3 inside one balanced complex sentence.",
      example: "Below this, the second level is designated for shops and restaurants, while the third level would accommodate a cinema and museum."
    }
  ]
};
