import type { Task1Lesson } from "../../types/task1Universal";

export const UNIVERSITY_SPORTS_CENTRE_LESSON: Task1Lesson = {
  id: "task1-university-sports-centre-maps",
  title: "University Sports Centre Redevelopment (Present vs Future Plans)",
  shortTitle: "Sports Centre (Plans)",
  questionType: "map",
  questionTypeLabel: "Floor Plans / Maps",
  examSource: "IELTS Academic Writing Task 1",
  isDemonstration: false,
  unit: "spatial layout & indoor facilities",
  promptText:
    "The plans below show the layout of a university sports centre now, and how it will look after redevelopment.\n\nSummarize the information by selecting and reporting the main features and make relevant comparisons.\n\nWrite at least 150 words.",
  originalScanImageUrl: "/materials/university-sports-centre-smartboard.svg",
  originalScanCaption:
    "16:9 Smartboard Vector Plate • University Sports Centre (Present Layout vs Proposed Redevelopment)",
  promptParameters: [
    { label: "Format", value: "Before / After Floor Plans (Present vs Future)" },
    { label: "Macro Shift", value: "Outdoor Courts Enclosed → Unified Indoor Complex" },
    { label: "Preserved Core", value: "25m Pool · Seating · Original Changing Room · Reception" },
    { label: "New Additions", value: "Leisure Pool · Sports Hall · 2 Studios · Shop · Café · +2 Changing Rooms" }
  ],

  audio: {
    heading: "Listen First: Transforming a Compact Sports Centre into a Unified Indoor Complex",
    subtitle:
      "Play the audio briefing before revealing the floor plans. Listen for which central facilities stay completely unchanged, how both outdoor courts disappear, and which new amenities frame the southern entrance.",
    sources: [],
    clueScript:
      "The two floor plans compare the current layout of a university sports centre with proposed redevelopment plans. At present, the centre consists of a compact central building—containing a 25-metre pool, seating to its east, a changing room to its west, a gym at the north end, and a curved reception desk facing the southern entrance—flanked on both the west and east sides by standalone outdoor courts. Under the future plans, both outdoor courts will be removed and incorporated into a single, much larger enclosed indoor complex. Crucially, the central core—the 25-metre pool, seating, original changing room, and reception—will remain intact. On the west side, the outdoor courts will give way to a large freeform leisure pool, accompanied by a new changing room in the south-west corner and a sports shop next to reception. To the north, the gym will be significantly expanded eastward. On the east side, the former outdoor courts will be replaced by a spacious indoor sports hall, two dance studios along the eastern edge, a café to the east of reception, and a third changing room in the south-east corner."
  },

  visual: {
    kind: "map",
    title: "University Sports Centre — Present vs Future Plans",
    imageUrl: "/materials/university-sports-centre-map.svg",
    imageAlt:
      "Architectural vector floor plans comparing the present layout of a university sports centre with its future redevelopment plans",
    beforeLabel: "Present Layout",
    afterLabel: "Future Plans",
    sourceBadge: "Vector Floor Plans • 7 Anchors"
  },

  featureGroups: [
    {
      id: "core_and_west",
      label: "Body 1 (1–3: Central Core & West Wing)",
      color: "#1d4ed8",
      bgLight: "#eff6ff",
      borderColor: "#bfdbfe"
    },
    {
      id: "north_and_east",
      label: "Body 2 (4–7: Gym & East Wing)",
      color: "#047857",
      bgLight: "#ecfdf5",
      borderColor: "#a7f3d0"
    }
  ],

  features: [
    {
      id: "unchanged-central-core",
      number: "01",
      shortTitle: "Unchanged Central Core",
      shortSubtitle: "25m Pool · Seating · Reception",
      title: "Preserved Central Core (25m Pool, Seating, Original Changing Room & Reception)",
      category: "Retained Infrastructure",
      groupId: "core_and_west",
      color: "#0284c7",
      roleTag: "Centre · Remains Intact",
      description:
        "25m pool, east seating, west changing room & south reception stay untouched.",
      modelSentence:
        "“The central 25m pool, seating, original changing room, and reception will remain completely unchanged.”",
      grammaticalFocus: "Future retention ('will remain unchanged') + compass pairs.",
      examinerFocus: "Group all 4 unchanged core rooms into 1 opening anchor sentence.",
      metrics: [
        { label: "Status", value: "100% Preserved" },
        { label: "Core Features", value: "25m Pool · Seating · Changing · Reception" }
      ],
      visualRef: {
        kind: "map",
        pin: { left: "45.5%", top: "73.5%" },
        nowPin: { left: "45.5%", top: "24%" },
        highlight: { x: "31%", y: "62.5%", w: "29%", h: "22%" },
        beforeHighlight: { x: "31%", y: "13.3%", w: "29%", h: "22%", label: "Original Central Core" }
      }
    },
    {
      id: "west-leisure-pool",
      number: "02",
      shortTitle: "West Leisure Pool",
      shortSubtitle: "Outdoor Courts → Leisure Pool",
      title: "Western Outdoor Courts Replaced by Large Indoor Leisure Pool",
      category: "West Wing Conversion",
      groupId: "core_and_west",
      color: "#0d9488",
      roleTag: "West Wing · Indoor Extension",
      description:
        "West outdoor courts demolished and enclosed as a large indoor leisure pool.",
      modelSentence:
        "“The western outdoor courts will be demolished and enclosed to make way for an indoor leisure pool.”",
      grammaticalFocus: "Future passive conversion ('will be demolished... to make way for').",
      examinerFocus: "Name BOTH what disappears (outdoor courts) and what replaces it (leisure pool).",
      metrics: [
        { label: "Present (West)", value: "Standalone Outdoor Courts" },
        { label: "Future (West)", value: "Enclosed Indoor Leisure Pool" }
      ],
      visualRef: {
        kind: "map",
        pin: { left: "19.5%", top: "70%" },
        nowPin: { left: "18.5%", top: "25%" },
        highlight: { x: "8%", y: "56.2%", w: "23%", h: "28.3%" },
        beforeHighlight: { x: "9%", y: "12.4%", w: "19%", h: "25.2%", label: "West Outdoor Courts" }
      }
    },
    {
      id: "southwest-changing-shop",
      number: "03",
      shortTitle: "SW Changing & Shop",
      shortSubtitle: "New Changing Room + Sports Shop",
      title: "New South-West Changing Room & Sports Shop Beside Reception",
      category: "South-West Amenities",
      groupId: "core_and_west",
      color: "#d97706",
      roleTag: "South-West · New Additions",
      description:
        "New 2nd changing room in SW corner + new sports shop just west of reception.",
      modelSentence:
        "“South of the pool, a second changing room and a sports shop will be added west of reception.”",
      grammaticalFocus: "Relative location chain ('South of...', 'west of reception').",
      examinerFocus: "Pair the SW changing room and sports shop in one crisp sentence.",
      metrics: [
        { label: "SW Corner", value: "New Changing Room (#2)" },
        { label: "West of Reception", value: "New Sports Shop" }
      ],
      visualRef: {
        kind: "map",
        pin: { left: "20.5%", top: "89%" },
        highlight: { x: "8%", y: "84.5%", w: "25%", h: "9%" }
      }
    },
    {
      id: "north-expanded-gym",
      number: "04",
      shortTitle: "Expanded North Gym",
      shortSubtitle: "Doubled Eastward Across Hall",
      title: "Northern Gym Roughly Doubled in Width Toward the East",
      category: "Northern Expansion",
      groupId: "north_and_east",
      color: "#2563eb",
      roleTag: "North · Extended Eastward",
      description:
        "Northern gym stays on the north wall and roughly doubles eastward above the sports hall.",
      modelSentence:
        "“Along the northern wall, the gym will be extended eastward, roughly doubling in size.”",
      grammaticalFocus: "Expansion passive ('will be extended eastward') + 'doubling in size'.",
      examinerFocus: "Never say 'moved' — it expands eastward from its existing north position.",
      metrics: [
        { label: "Direction", value: "Extended Eastward (North Wall)" },
        { label: "Scale Change", value: "Roughly Doubled in Width" }
      ],
      visualRef: {
        kind: "map",
        pin: { left: "58%", top: "59.5%" },
        nowPin: { left: "48%", top: "10%" },
        highlight: { x: "36.5%", y: "56.2%", w: "40.5%", h: "6.5%" },
        beforeHighlight: { x: "36.5%", y: "6.7%", w: "23.5%", h: "6.7%", label: "Original Compact Gym" }
      }
    },
    {
      id: "east-sports-hall",
      number: "05",
      shortTitle: "East Sports Hall",
      shortSubtitle: "Outdoor Courts → Sports Hall",
      title: "Eastern Outdoor Courts Replaced by Spacious Indoor Sports Hall",
      category: "East Wing Conversion",
      groupId: "north_and_east",
      color: "#059669",
      roleTag: "East Wing · Indoor Hall",
      description:
        "East outdoor courts replaced by an indoor sports hall directly east of seating.",
      modelSentence:
        "“The eastern outdoor courts will give way to a spacious indoor sports hall east of seating.”",
      grammaticalFocus: "Synonym swap ('will give way to') + compass anchor.",
      examinerFocus: "Locate the hall east of seating and south of the expanded gym.",
      metrics: [
        { label: "Present (East)", value: "Standalone Outdoor Courts" },
        { label: "Future (East)", value: "Indoor Sports Hall" }
      ],
      visualRef: {
        kind: "map",
        pin: { left: "68.5%", top: "73.5%" },
        nowPin: { left: "72.5%", top: "25%" },
        highlight: { x: "60%", y: "62.6%", w: "17%", h: "22%" },
        beforeHighlight: { x: "63%", y: "12.4%", w: "19%", h: "25.2%", label: "East Outdoor Courts" }
      }
    },
    {
      id: "far-east-dance-studios",
      number: "06",
      shortTitle: "Two Dance Studios",
      shortSubtitle: "Far-East Wall (Stacked Pair)",
      title: "Two New Dance Studios Built Along the Far Eastern Wall",
      category: "Far-East Addition",
      groupId: "north_and_east",
      color: "#7c3aed",
      roleTag: "Far East · 2 Dance Studios",
      description:
        "Two stacked dance studios built along the far eastern perimeter wall.",
      modelSentence:
        "“Adjacent to the sports hall, two new dance studios will line the far eastern wall.”",
      grammaticalFocus: "Exact count ('two new...') + 'along the far eastern wall'.",
      examinerFocus: "Always state the exact count: TWO dance studios, not one.",
      metrics: [
        { label: "Quantity", value: "2 Dance Studios" },
        { label: "Position", value: "Far Eastern Edge (East of Hall)" }
      ],
      visualRef: {
        kind: "map",
        pin: { left: "80.5%", top: "70.5%" },
        nowPin: { left: "78%", top: "25%" },
        highlight: { x: "77%", y: "56.2%", w: "7%", h: "28.4%" },
        beforeHighlight: { x: "63%", y: "12.4%", w: "19%", h: "25.2%", label: "East Outdoor Courts" }
      }
    },
    {
      id: "southeast-cafe-changing",
      number: "07",
      shortTitle: "SE Café & Changing",
      shortSubtitle: "New Café + 3rd Changing Room",
      title: "New Café & Third Changing Room in the South-East Section",
      category: "South-East Amenities",
      groupId: "north_and_east",
      color: "#db2777",
      roleTag: "South-East · Symmetrical Pair",
      description:
        "New café east of reception + 3rd changing room in SE corner (mirrors SW).",
      modelSentence:
        "“Mirroring the west, a café and a third changing room will occupy the south-east frontage.”",
      grammaticalFocus: "Symmetry participle ('Mirroring the west,') + count ('third').",
      examinerFocus: "Note the symmetry (Shop ↔ Café) and changing rooms tripling (1 → 3).",
      metrics: [
        { label: "East of Reception", value: "New Café" },
        { label: "SE Corner", value: "3rd Changing Room (1 → 3 Total)" }
      ],
      visualRef: {
        kind: "map",
        pin: { left: "71%", top: "89%" },
        highlight: { x: "58%", y: "84.5%", w: "26%", h: "9%" }
      }
    }
  ],

  mindmap: {
    title: "University Sports Centre Redevelopment — Strategic Spatial Map",
    badge: "Before → After Floor Plans",
    branches: [
      {
        id: "branch-core-west",
        title: "Body 1: Unchanged Central Core & West Wing Expansion",
        badge: "Core + Western Side",
        color: "#1d4ed8",
        borderColor: "#bfdbfe",
        bgLight: "#eff6ff",
        summary:
          "Anchor the reader by noting the preserved central pool core first, then trace the enclosure of the western outdoor courts into a leisure pool and south-west visitor amenities.",
        correlationNote:
          "Spatial Anchor: The 25m pool, seating, original changing room, and reception stay fixed so every new room can be positioned cleanly relative to them.",
        pieces: [
          {
            label: "Central Core",
            value: "4 Retained",
            detail: "25m pool, east seating, west changing room & south reception stay intact.",
            band9Application: "“The central 25m pool, seating, original changing room, and reception will remain unchanged.”"
          },
          {
            label: "West Courts → Pool",
            value: "Enclosed",
            detail: "West outdoor courts demolished and enclosed as a large indoor leisure pool.",
            band9Application: "“The western outdoor courts will be demolished to make way for an indoor leisure pool.”"
          },
          {
            label: "SW Frontage",
            value: "+2 Rooms",
            detail: "New 2nd changing room (SW corner) + sports shop (west of reception).",
            band9Application: "“South of the pool, a second changing room and sports shop will sit west of reception.”"
          }
        ]
      },
      {
        id: "branch-north-east",
        title: "Body 2: Expanded Northern Gym & East Wing Facilities",
        badge: "North + Eastern Side",
        color: "#047857",
        borderColor: "#a7f3d0",
        bgLight: "#ecfdf5",
        summary:
          "Trace the doubled northern gym across the east wing's sports hall, two dance studios, café, and third changing room.",
        correlationNote:
          "Symmetry: Changing rooms triple (1 → 3) and Shop (W) mirrors Café (E).",
        pieces: [
          {
            label: "North Gym",
            value: "~2× Wider",
            detail: "Extended eastward above the sports hall — roughly doubles in width.",
            band9Application: "“The northern gym will be extended eastward, roughly doubling in size.”"
          },
          {
            label: "East Courts → Hall",
            value: "East Wing",
            detail: "East outdoor courts replaced by an indoor sports hall east of seating.",
            band9Application: "“The eastern outdoor courts will give way to an indoor sports hall east of seating.”"
          },
          {
            label: "Far-East Wall",
            value: "2 Studios",
            detail: "Two stacked dance studios built along the far eastern perimeter.",
            band9Application: "“Two new dance studios will be constructed along the far eastern wall.”"
          },
          {
            label: "SE Symmetry",
            value: "1 → 3 Changing",
            detail: "New café (east of reception) + 3rd changing room (SE corner) — mirrors SW.",
            band9Application: "“Mirroring the west, a café and third changing room will occupy the south-east.”"
          }
        ]
      }
    ]
  },

  flashcards: [
    {
      id: 1,
      category: "Macro Overview",
      badgeColor: "#1d4ed8",
      question: "What are the TWO overarching changes your Overview must capture for these floor plans?",
      answerTitle: "Full Indoor Enclosure + Preserved Central Core",
      bulletPoints: [
        "Both outdoor courts (west & east) will be completely removed and enclosed into a single, far larger indoor sports complex.",
        "While the central 25m pool, seating, original changing room, and reception stay intact, the centre gains major new indoor sport and visitor facilities (leisure pool, sports hall, 2 dance studios, shop, café, and 2 extra changing rooms)."
      ],
      band9Phrase: "“Overall, the sports centre is set to undergo major expansion, replacing both outdoor courts to become a much larger, fully enclosed indoor complex...”"
    },
    {
      id: 2,
      category: "Future Passive Tense",
      badgeColor: "#0284c7",
      question: "Which verb tenses should you use for 'Present vs Future Plans' map questions?",
      answerTitle: "Present Simple (Now) + Future Passive (Planned)",
      bulletPoints: [
        "Describe current layout in Present Simple: 'At present, the centre consists of... flanked by outdoor courts.'",
        "Describe planned redevelopment in Future Passive / Planned structures: 'will be demolished', 'is set to be expanded', 'will give way to', 'will remain unchanged'."
      ],
      band9Phrase: "“...the existing gym will be significantly extended eastward, roughly doubling in size...”"
    },
    {
      id: 3,
      category: "Unchanged Features",
      badgeColor: "#0d9488",
      question: "Which FOUR facilities remain in their exact original locations after redevelopment?",
      answerTitle: "25m Pool, Seating, Original Changing Room & Reception",
      bulletPoints: [
        "The 25m pool stays dead centre.",
        "Seating remains immediately to its east, the original changing room stays to its west, and the curved reception still faces the southern entrance."
      ],
      band9Phrase: "“...the central 25-metre pool, adjacent seating, original changing room, and curved reception desk will all remain completely intact.”"
    },
    {
      id: 4,
      category: "West Wing Shift",
      badgeColor: "#2563eb",
      question: "What replaces the western outdoor courts and the south-west frontage?",
      answerTitle: "Leisure Pool + SW Changing Room + Sports Shop",
      bulletPoints: [
        "Most of the western outdoor court area becomes a large indoor leisure pool.",
        "Along the south-west frontage, a second changing room sits in the SW corner next to a new sports shop just west of reception."
      ],
      band9Phrase: "“...the western outdoor courts will be enclosed to create a large leisure pool, bordered to the south by a new changing room and a sports shop.”"
    },
    {
      id: 5,
      category: "East Wing & Gym",
      badgeColor: "#059669",
      question: "How do the northern gym and eastern outdoor courts change in the future plans?",
      answerTitle: "Doubled Gym + Sports Hall + Two Dance Studios",
      bulletPoints: [
        "The northern gym expands eastward to roughly double its original width.",
        "The eastern outdoor courts give way to an indoor sports hall directly east of the seating and two stacked dance studios along the far eastern wall."
      ],
      band9Phrase: "“...the eastern outdoor courts will give way to a spacious sports hall, with two new dance studios positioned along the far eastern wall.”"
    },
    {
      id: 6,
      category: "Symmetry Synthesis",
      badgeColor: "#db2777",
      question: "What clever spatial symmetry on the southern frontage makes your Body 2 read like Band 9?",
      answerTitle: "Mirrored Frontage + Tripled Changing Rooms (1 → 3)",
      bulletPoints: [
        "West of reception: Sports shop + SW changing room.",
        "East of reception: Café + SE changing room—bringing total changing rooms from 1 to 3!"
      ],
      band9Phrase: "“Mirroring the western frontage, a new café will be added east of reception alongside a third changing room in the south-east corner.”"
    }
  ],

  vocabSectionTitle: "Redevelopment, Expansion & Spatial Orientation Lexicon",
  vocabSectionSubtitle: "Band 8–9 architectural verbs and compass expressions for before-and-after floor plans",
  vocabulary: [
    {
      word: "Undergo Redevelopment",
      phonetic: "/ˌʌn.dəˈɡəʊ ˌriː.dɪˈvel.əp.mənt/",
      meaning: "To experience major structural renovation, expansion, or redesign.",
      example: "The university sports centre is set to undergo extensive redevelopment into a unified indoor complex."
    },
    {
      word: "Fully Enclosed Complex",
      phonetic: "/ɪnˈkləʊzd ˈkɒm.pleks/",
      meaning: "A single connected indoor building bringing previously outdoor areas under one roof.",
      example: "Replacing both outdoor courts will transform the site into a fully enclosed indoor complex."
    },
    {
      word: "Remain Intact / Unchanged",
      phonetic: "/rɪˈmeɪn ɪnˈtækt/",
      meaning: "To stay completely unaltered in original position and structure.",
      example: "The central 25-metre pool, seating, and curved reception desk will remain intact."
    },
    {
      word: "Give Way To",
      phonetic: "/ɡɪv weɪ tuː/",
      meaning: "To be removed or demolished so a new facility can be built in its place.",
      example: "The western outdoor courts will give way to a large indoor leisure pool."
    },
    {
      word: "Extend Eastward",
      phonetic: "/ɪkˈstend ˈiːst.wəd/",
      meaning: "To enlarge an existing room or wing toward the eastern side of the plan.",
      example: "Along the northern wall, the existing gym will be extended eastward, roughly doubling in width."
    },
    {
      word: "Flanked By",
      phonetic: "/flæŋkt baɪ/",
      meaning: "Positioned directly between two features located on opposite sides (west and east).",
      example: "At present, the central building is flanked on both the west and east by outdoor courts."
    },
    {
      word: "Adjacent To",
      phonetic: "/əˈdʒeɪ.sənt tuː/",
      meaning: "Directly next to or sharing a wall with another room or facility.",
      example: "Two new dance studios will be built adjacent to the sports hall along the eastern perimeter."
    },
    {
      word: "Mirroring the Frontage",
      phonetic: "/ˈmɪr.ər.ɪŋ ðə ˈfrʌn.tɪdʒ/",
      meaning: "Echoing the symmetrical layout on the opposite side of the building's entrance.",
      example: "Mirroring the western frontage, a café and a third changing room will occupy the south-east section."
    },
    {
      word: "Accommodate",
      phonetic: "/əˈkɒm.ə.deɪt/",
      meaning: "To provide physical space for a newly introduced facility or service.",
      example: "The eastern outdoor courts will be removed to accommodate a spacious indoor sports hall."
    },
    {
      word: "Eastern Perimeter",
      phonetic: "/ˈiː.stən pəˈrɪm.ɪ.tər/",
      meaning: "The outer boundary wall running along the far east edge of a floor plan.",
      example: "Two rectangular dance studios will line the far eastern perimeter of the redeveloped building."
    }
  ],

  introduction: {
    sample:
      "The two floor plans compare the current layout of a university sports centre with its proposed design following future redevelopment.",
    badge: "Crisp 1-Sentence Paraphrase · Zero 'Provided'",
    architectureTitle: "3-Element Floor Plan Introduction Architecture",
    elements: [
      {
        num: 1,
        label: "Visual Type",
        detail: "Use 'The two floor plans compare...' (skip 'below')."
      },
      {
        num: 2,
        label: "Present Anchor",
        detail: "Paraphrase 'now' → 'the current layout of a university sports centre'."
      },
      {
        num: 3,
        label: "Future Scope",
        detail: "Paraphrase 'after redevelopment' → 'its proposed design following redevelopment'."
      }
    ]
  },

  overview: {
    sample:
      "Overall, the sports centre is set to undergo substantial expansion, replacing both outdoor courts to become a much larger, fully enclosed indoor complex. While the central swimming pool area and southern reception will remain intact, the redeveloped facility will incorporate a wider range of leisure, sporting, and visitor amenities, including a leisure pool, a sports hall, dance studios, a café, a shop, and additional changing rooms.",
    badge: "Macro Shift + Preserved Core · Zero Clutter",
    architectureTitle: "2-Pillar Floor Plan Overview",
    pillars: [
      {
        num: 1,
        label: "Macro Shift",
        detail: "Both outdoor courts removed → much larger, fully enclosed indoor complex."
      },
      {
        num: 2,
        label: "Core vs Additions",
        detail: "25m pool & reception stay intact; gains leisure pool, hall, 2 studios, shop, café & +2 changing rooms."
      }
    ]
  },

  groupingSubtitle:
    "For symmetrical Before/After floor plans, dividing Body 1 (Preserved Central Core + West Wing) and Body 2 (Expanded Northern Gym + East Wing) lets the examiner trace the building cleanly left-to-right.",
  groupingStrategies: [
    {
      id: "core-west-vs-north-east",
      title: "Strategy A: Central Core & West Wing vs Northern Gym & East Wing (Recommended)",
      subtitle: "Body 1: Unchanged Core + West Leisure Pool & SW Shop/Changing • Body 2: Expanded Gym + East Hall, 2 Studios & SE Café/Changing",
      badge: "Band 9 Recommended",
      isRecommended: true,
      accentColor: "#16a34a",
      body1: {
        title: "Body 1: Preserved Central Core & Western Expansion",
        wordCount: 93,
        summary: "Anchors the unchanged central building (25m pool, seating, original changing room, reception) before detailing the west wing's conversion into a leisure pool, SW changing room, and sports shop.",
        bullets: [
          { lead: "Unchanged Core", text: "25m pool, eastern seating, western changing room, and south reception stay intact." },
          { lead: "West Outdoor Courts → Leisure Pool", text: "Demolished and enclosed as a large indoor leisure pool." },
          { lead: "South-West Frontage", text: "New 2nd changing room in SW corner + sports shop immediately west of reception." }
        ],
        excerpt:
          "At the heart of the complex, the central 25-metre pool, the seating to its east, the original changing room to its west, and the curved reception desk at the southern entrance will all remain completely unchanged..."
      },
      body2: {
        title: "Body 2: Northern Gym Extension & Eastern Wing Facilities",
        wordCount: 89,
        summary: "Traces the eastward doubling of the northern gym, then reports the east wing's sports hall, two dance studios, café, and third changing room.",
        bullets: [
          { lead: "Northern Gym", text: "Extended eastward to roughly double its width above the new sports hall." },
          { lead: "East Outdoor Courts → Hall & Studios", text: "Replaced by an indoor sports hall (east of seating) + 2 dance studios on the far eastern wall." },
          { lead: "South-East Symmetry", text: "New café east of reception + 3rd changing room in SE corner, mirroring the SW frontage." }
        ],
        excerpt:
          "To the north and east, the existing gym will be significantly extended eastward, roughly doubling in size to span above both the 25-metre pool and a newly constructed indoor sports hall..."
      }
    },
    {
      id: "present-vs-future-chronological",
      title: "Strategy B: Present Baseline (Body 1) vs Future Additions (Body 2)",
      subtitle: "Body 1: Full Present Layout • Body 2: All Future Expansions & Conversions",
      badge: "Alternative",
      accentColor: "#ea580c",
      body1: {
        title: "Body 1: Current Sports Centre Layout (Present)",
        wordCount: 68,
        summary: "Describes the compact central building (25m pool, seating, changing room, northern gym, south reception) flanked on west and east by outdoor courts.",
        bullets: [
          { lead: "Central Building", text: "25m pool surrounded by gym (N), seating (E), changing room (W), reception (S)." },
          { lead: "Exterior Grounds", text: "Two separate outdoor court areas on the western and eastern flanks." }
        ],
        excerpt:
          "At present, the sports centre comprises a compact central building flanked on both its western and eastern sides by standalone outdoor courts..."
      },
      body2: {
        title: "Body 2: Proposed Indoor Redevelopment (Future Plans)",
        wordCount: 92,
        summary: "Walks systematically through every future addition while confirming the central core stays fixed.",
        bullets: [
          { lead: "West & North", text: "Leisure pool + SW changing room & sports shop; northern gym extended eastward." },
          { lead: "East & South-East", text: "Sports hall + 2 dance studios on far east wall + café & 3rd changing room in SE." }
        ],
        excerpt:
          "Under the proposed redevelopment, both sets of outdoor courts will be demolished and brought under a single roof..."
      }
    }
  ],

  body1: {
    badge: "Body 1 — Preserved Central Core & West Wing",
    heading: "Deconstructing Body Paragraph 1: Core Continuity & Western Expansion",
    subtitle:
      "Lock the reader's mental compass onto the unchanged central 25m pool core first, then move smoothly into the new western indoor wing.",
    modelBadge: "Spatial Anchor Flow",
    clusters: [
      {
        title: "1. Preserved Central Core",
        badge: "4 Retained Rooms",
        color: "#0284c7",
        highlightLabel: "Zero Structural Change",
        highlightValue: "25m Pool · Seating · Changing Room · Reception",
        analysisLabel: "Compass Anchor",
        analysisText: "Grouping all four retained features in Sentence 1 frees up space to highlight the major western expansion."
      },
      {
        title: "2. West Outdoor Courts → Leisure Pool",
        badge: "Indoor Conversion",
        color: "#0d9488",
        highlightLabel: "West Wing Shift",
        highlightValue: "Outdoor Courts → Freeform Leisure Pool",
        analysisLabel: "Before → After Verb",
        analysisText: "Uses 'will be demolished and enclosed... to make way for' to capture both removal and indoor roofing."
      },
      {
        title: "3. South-West Entrance Amenities",
        badge: "Shop + Changing #2",
        color: "#d97706",
        highlightLabel: "SW Frontage",
        highlightValue: "SW Changing Room + Sports Shop (W of Reception)",
        analysisLabel: "Relative Positioning",
        analysisText: "Positions both additions relative to the leisure pool (south) and reception (west) cleanly."
      }
    ],
    blueprintTitle: "3-Sentence Spatial Flow for Body 1",
    sentenceBlueprint: [
      {
        step: 1,
        label: "Anchor Unchanged Core",
        quote: "“At the heart of the complex, the central 25-metre pool, the seating to its east, the original changing room to its west, and the curved reception desk at the southern entrance will all remain completely unchanged.”"
      },
      {
        step: 2,
        label: "West Outdoor Courts → Leisure Pool",
        quote: "“However, on the western side, the existing outdoor courts will be demolished and enclosed within the expanded building to make way for a large indoor leisure pool.”"
      },
      {
        step: 3,
        label: "South-West Changing Room & Shop",
        quote: "“Directly south of this pool, a second changing room is set to be built in the south-west corner, alongside a new sports shop positioned immediately to the west of reception.”"
      }
    ]
  },

  modelAnalysisHeading: "Floor Plans Analysis & Complete Band 9 Model Report",
  phrasingBankTitle: "Band 9 Architectural & Compass Phrasing Bank",
  phrasingGroups: [
    {
      title: "Macro Enclosure & Retention",
      items: [
        "is set to undergo substantial expansion, replacing both outdoor courts — Band 9 overview opener",
        "become a much larger, fully enclosed indoor complex — captures roofed integration",
        "will all remain completely unchanged / intact — crisp retention phrasing"
      ]
    },
    {
      title: "Expansion & Conversion Verbs",
      items: [
        "will be demolished and enclosed... to make way for — exact two-step conversion",
        "will be significantly extended eastward, roughly doubling in size — precise northern gym verb",
        "will give way to a spacious indoor sports hall — varied synonym for 'be replaced by'"
      ]
    },
    {
      title: "Compass & Symmetry Precision",
      items: [
        "adjacent to the sports hall along the far eastern wall — locates both dance studios",
        "mirroring the western frontage, a new café will be added directly east of reception",
        "accompanied by a third changing room in the south-east corner — highlights 1 → 3 growth"
      ]
    }
  ],

  modelAnswer: {
    wordCount: 268,
    paragraphs: [
      {
        id: "intro",
        title: "Paragraph 1 — Introduction",
        wordCount: 20,
        badges: ["Clean Paraphrase", "Present vs Future", "Zero 'Provided'"],
        text: "The two floor plans compare the current layout of a university sports centre with its proposed design following future redevelopment."
      },
      {
        id: "overview",
        title: "Paragraph 2 — Macro Overview",
        wordCount: 66,
        badges: ["Fully Enclosed Complex", "Preserved Core", "All New Facilities"],
        text: "Overall, the sports centre is set to undergo substantial expansion, replacing both outdoor courts to become a much larger, fully enclosed indoor complex. While the central swimming pool area and southern reception will remain intact, the redeveloped facility will incorporate a wider range of leisure, sporting, and visitor amenities, including a leisure pool, a sports hall, dance studios, a café, a shop, and additional changing rooms."
      },
      {
        id: "body1",
        title: "Paragraph 3 — Body 1 (Preserved Central Core & West Wing)",
        wordCount: 93,
        badges: ["4 Retained Features", "West Leisure Pool", "SW Shop & Changing"],
        text: "At the heart of the complex, the central 25-metre pool, the seating to its east, the original changing room to its west, and the curved reception desk at the southern entrance will all remain completely unchanged. However, on the western side, the existing outdoor courts will be demolished and enclosed within the expanded building to make way for a large indoor leisure pool. Directly south of this pool, a second changing room is set to be built in the south-west corner, alongside a new sports shop positioned immediately to the west of reception."
      },
      {
        id: "body2",
        title: "Paragraph 4 — Body 2 (Expanded Gym & East Wing Facilities)",
        wordCount: 89,
        badges: ["2× Northern Gym", "Sports Hall + 2 Studios", "SE Café & 3rd Changing"],
        text: "To the north and east, the existing gym will be significantly extended eastward, roughly doubling in size to span above both the 25-metre pool and a newly constructed indoor sports hall that will replace the eastern outdoor courts directly east of the seating area. Adjacent to the sports hall and expanded gym, two new dance studios will be built along the far eastern wall. Finally, mirroring the western frontage, a new café will be added directly east of reception, accompanied by a third changing room in the south-east corner."
      }
    ]
  },

  connectorsHeading: "Spatial Orientation & Future Redevelopment Connectors",
  connectorsSubtitle:
    "Natural compass signposts and future-plan transition structures to guide the examiner effortlessly across both floor plans.",
  connectorBadgeLabel: "Spatial Linker",
  connectors: [
    {
      phrase: "At the heart of the complex,",
      purpose: "Anchors Body 1 on the unchanged central 25m pool core before radiating outward.",
      example: "At the heart of the complex, the 25-metre pool, seating, original changing room, and reception will remain completely unchanged."
    },
    {
      phrase: "On the western side, ... to make way for",
      purpose: "Pivots smoothly from unchanged core to demolition and indoor conversion.",
      example: "On the western side, the existing outdoor courts will be demolished and enclosed to make way for a large indoor leisure pool."
    },
    {
      phrase: "Directly south of this pool,",
      purpose: "Chains neighbouring rooms together spatially instead of listing isolated coordinates.",
      example: "Directly south of this pool, a second changing room is set to be built in the south-west corner."
    },
    {
      phrase: "To the north and east,",
      purpose: "Opens Body 2 cleanly by shifting compass focus to the enlarged gym and east wing.",
      example: "To the north and east, the existing gym will be significantly extended eastward, roughly doubling in size."
    },
    {
      phrase: "Adjacent to the sports hall,",
      purpose: "Links the two far-east dance studios directly to the new sports hall.",
      example: "Adjacent to the sports hall and expanded gym, two new dance studios will be built along the far eastern wall."
    },
    {
      phrase: "Finally, mirroring the western frontage,",
      purpose: "Closes Body 2 with a Band 9 symmetry comparison linking SW shop/changing to SE café/changing.",
      example: "Finally, mirroring the western frontage, a new café will be added east of reception, accompanied by a third changing room."
    }
  ]
};
