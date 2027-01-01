import type { Task1Lesson } from "../../types/task1Universal";

export const SHIPSMOUTH_MAPS_LESSON: Task1Lesson = {
  id: "task1-shipsmouth-maps",
  title: "Urban Changes in Shipsmouth (1995 vs 2010)",
  shortTitle: "Shipsmouth (Maps)",
  questionType: "map",
  questionTypeLabel: "Town Maps",
  examSource: "IELTS Academic Writing Task 1",
  isDemonstration: false,
  unit: "urban landmarks & transport infrastructure",
  promptText:
    "The pictures illustrate the changes in Shipsmouth between 1995 and 2010.\n\nSummarize the information by selecting and reporting the main features, and make comparisons where relevant.\n\nWrite at least 150 words.",
  originalScanImageUrl: "/materials/shipsmouth-original.jpg",
  originalScanCaption:
    "Original Exam Scan • Urban Redevelopment of Shipsmouth (1995 vs 2010)",
  promptParameters: [
    { label: "Format", value: "Before / After Town Maps (No Compass · Ground-Level Anchors)" },
    { label: "Fixed Anchors", value: "City Centre · Original Railway Station · Body of Water" },
    { label: "Spatial Rule", value: "Use opposite, beside, between, facing — never N/S/E/W or above/below" },
    { label: "Major Additions", value: "2nd Station · Stadium · Shopping Centre · Skyscrapers · Airport" }
  ],

  audio: {
    heading: "Listen First: How Shipsmouth Modernised Between 1995 and 2010",
    subtitle:
      "Play the audio briefing before inspecting the two town maps. Notice how every change is described at ground level using unchanged anchor landmarks—without compass points or 'above/below'.",
    sources: [],
    clueScript:
      "The two maps illustrate the major urban changes that took place in Shipsmouth between 1995 and 2010. Because no compass is shown on the maps, every landmark is positioned at ground level using the unchanged city centre, the original railway station, and the body of water as anchor points. Overall, Shipsmouth transformed from a quiet, partly industrial town with wooded areas into a far denser, modernised city with expanded transport links, high-rise buildings, and leisure facilities. In the middle of the town, the main road running through the city centre was closed to cars and converted into a pedestrian-only zone. While the original railway station beside the city centre remained unchanged, a second railway station was constructed directly opposite it on the far side of the city centre. On the waterfront side of the town, the smoking factory situated right alongside the unchanged body of water was demolished and replaced by a shopping centre, and the cluster of trees further inland from the water was cleared to build apartment blocks. In addition, a new football stadium was erected on previously open land between the shopping centre and the original railway station. On the opposite side of the city centre, the church next to the newly built second station was replaced by a pub, the two small houses facing the end of the city centre gave way to tall twin skyscrapers, and the trees adjacent to those houses—across from the original railway station—were cleared to construct an airport."
  },

  visual: {
    kind: "map",
    title: "Shipsmouth — 1995 vs 2010",
    imageUrl: "/materials/shipsmouth-map.svg",
    imageAlt:
      "Architectural vector maps comparing Shipsmouth in 1995 and 2010 anchored around the city centre, original railway station, and unchanged body of water",
    beforeLabel: "1995",
    afterLabel: "2010",
    sourceBadge: "Vector Town Maps • Ground-Level Anchors"
  },

  featureGroups: [
    {
      id: "centre_and_waterfront",
      label: "Body 1 (1–4: Centre & Waterfront Side)",
      color: "#1d4ed8",
      bgLight: "#eff6ff",
      borderColor: "#bfdbfe"
    },
    {
      id: "opposite_side",
      label: "Body 2 (5–7: Opposite End of Centre)",
      color: "#047857",
      bgLight: "#ecfdf5",
      borderColor: "#a7f3d0"
    }
  ],

  features: [
    {
      id: "city-centre-stations",
      number: "01",
      shortTitle: "Centre & 2nd Station",
      shortSubtitle: "Pedestrianised + Opposite Station",
      title: "City Centre Pedestrianised & Second Station Built Opposite the Original Station",
      category: "Central Anchor",
      groupId: "centre_and_waterfront",
      color: "#ea580c",
      roleTag: "Anchor · Car-Free Core",
      description: "Central road became pedestrian-only; 2nd station opened directly across from original station.",
      modelSentence:
        "“In the middle of the town, the road through the city centre became pedestrian-only, while a second railway station was built directly opposite the unchanged original station on the far side of the centre.”",
      grammaticalFocus: "Ground-level anchor phrase ('directly opposite the unchanged original station on the far side of the centre').",
      examinerFocus: "Use real-world ground language ('directly opposite / across from')—never 'above' or 'north of'.",
      metrics: [
        { label: "City Centre", value: "Car Road → Pedestrian-Only" },
        { label: "Stations", value: "1 Original → 2 (Facing Each Other Across Centre)" }
      ],
      visualRef: {
        kind: "map",
        pin: { left: "50%", top: "77.5%" },
        nowPin: { left: "50%", top: "28%" },
        highlight: { x: "29.5%", y: "56.8%", w: "41%", h: "39.8%" },
        beforeHighlight: { x: "29.5%", y: "21.8%", w: "41%", h: "24.8%", label: "Car Road & Original Station" }
      }
    },
    {
      id: "inland-apartments",
      number: "02",
      shortTitle: "Behind Mall: Apartments",
      shortSubtitle: "Trees → Apartment Blocks",
      title: "Trees Further Inland from the Waterfront Cleared for Apartment Blocks",
      category: "Housing Expansion",
      groupId: "centre_and_waterfront",
      color: "#2563eb",
      roleTag: "Inland Anchor · High-Density",
      description: "Trees further back from the waterfront were cleared to build apartment blocks.",
      modelSentence:
        "“Further back from the waterfront, past the shopping centre, the cluster of trees was cleared to make way for multi-storey apartment blocks.”",
      grammaticalFocus: "Ground-level distance phrasing ('further back from the waterfront, past the shopping centre').",
      examinerFocus: "Describes real physical distance from the water—no compass points or 'above/top-left'.",
      metrics: [
        { label: "1995 (Inland)", value: "Cluster of Trees" },
        { label: "2010 (Inland)", value: "Apartment Blocks" }
      ],
      visualRef: {
        kind: "map",
        pin: { left: "12.8%", top: "64%" },
        nowPin: { left: "13%", top: "14.5%" },
        highlight: { x: "6.4%", y: "58.2%", w: "13.5%", h: "12.4%" },
        beforeHighlight: { x: "7%", y: "8.9%", w: "11.5%", h: "13%", label: "Inland Trees" }
      }
    },
    {
      id: "waterfront-shopping-centre",
      number: "03",
      shortTitle: "Waterfront: Mall",
      shortSubtitle: "Factory → Shopping Centre",
      title: "Smoking Factory Alongside the Unchanged Water Replaced by a Shopping Centre",
      category: "Deindustrialisation",
      groupId: "centre_and_waterfront",
      color: "#0284c7",
      roleTag: "Water Anchor · Commercial",
      description: "Factory right alongside the unchanged water was replaced by a shopping centre.",
      modelSentence:
        "“Right alongside the unchanged body of water, the smoking factory was demolished and replaced by a shopping centre.”",
      grammaticalFocus: "Ground-level waterfront anchor ('right alongside the unchanged body of water').",
      examinerFocus: "Use 'alongside / bordering / next to the water'—never 'above the water' (a building sits beside water, not floating in the sky).",
      metrics: [
        { label: "1995 (Waterfront)", value: "Factory" },
        { label: "2010 (Waterfront)", value: "Shopping Centre (Water Intact)" }
      ],
      visualRef: {
        kind: "map",
        pin: { left: "21.6%", top: "82.5%" },
        nowPin: { left: "21%", top: "35%" },
        highlight: { x: "16.5%", y: "77.1%", w: "10.5%", h: "13.2%" },
        beforeHighlight: { x: "14%", y: "19.7%", w: "13.5%", h: "21.3%", label: "Waterfront Factory" }
      }
    },
    {
      id: "stadium-between-anchors",
      number: "04",
      shortTitle: "New Football Stadium",
      shortSubtitle: "Between Mall & Original Station",
      title: "New Football Stadium Built Between the Shopping Centre and Original Station",
      category: "Leisure Addition",
      groupId: "centre_and_waterfront",
      color: "#16a34a",
      roleTag: "Between Two Anchors · New Build",
      description: "Football stadium built on empty land between the shopping centre and original station.",
      modelSentence:
        "“A new football stadium was erected on previously open land between the shopping centre and the original railway station.”",
      grammaticalFocus: "Dual-anchor framing ('between the shopping centre and the original railway station').",
      examinerFocus: "Gold-standard ground-level precision using two clear neighbouring landmarks.",
      metrics: [
        { label: "1995", value: "Open Land Beside Station" },
        { label: "2010", value: "Football Stadium" }
      ],
      visualRef: {
        kind: "map",
        pin: { left: "37.7%", top: "89.5%" },
        highlight: { x: "30.4%", y: "85.5%", w: "14.8%", h: "10%" }
      }
    },
    {
      id: "station-side-pub",
      number: "05",
      shortTitle: "Next to 2nd Station: Pub",
      shortSubtitle: "Church Replaced by Pub",
      title: "Church Next to the Second Station Replaced by a Pub",
      category: "Social Change",
      groupId: "opposite_side",
      color: "#b45309",
      roleTag: "Beside 2nd Station · Hospitality",
      description: "Church right next to the newly built second station was replaced by a pub.",
      modelSentence:
        "“On the opposite side of the city centre, the church situated right next to the newly built second station was demolished and replaced by a pub.”",
      grammaticalFocus: "Chained anchor phrasing ('right next to the newly built second station').",
      examinerFocus: "Chains naturally from the newly added second station at ground level.",
      metrics: [
        { label: "1995 (Beside Station Site)", value: "Church" },
        { label: "2010 (Beside 2nd Station)", value: "Pub" }
      ],
      visualRef: {
        kind: "map",
        pin: { left: "72.9%", top: "65%" },
        nowPin: { left: "74.5%", top: "15.5%" },
        highlight: { x: "67.2%", y: "60.3%", w: "11.5%", h: "11.1%" },
        beforeHighlight: { x: "68.5%", y: "8.2%", w: "12%", h: "13.2%", label: "Church" }
      }
    },
    {
      id: "far-end-skyscrapers",
      number: "06",
      shortTitle: "Facing Centre: Skyscrapers",
      shortSubtitle: "2 Houses → Twin Skyscrapers",
      title: "Two Small Houses Facing the Far End of the City Centre Replaced by Skyscrapers",
      category: "High-Rise Development",
      groupId: "opposite_side",
      color: "#7c3aed",
      roleTag: "Facing Centre · High-Rise",
      description: "Two small houses facing the far end of the city centre gave way to twin skyscrapers.",
      modelSentence:
        "“Directly facing the far end of the city centre, beside the pub, the two small houses were knocked down and gave way to tall twin skyscrapers.”",
      grammaticalFocus: "Ground-level orientation ('directly facing the far end of the city centre, beside the pub').",
      examinerFocus: "Describes real physical sightlines from the city centre without compass or 2D-page words.",
      metrics: [
        { label: "1995 (Facing Centre)", value: "Two Small Houses" },
        { label: "2010 (Facing Centre)", value: "Twin Skyscrapers" }
      ],
      visualRef: {
        kind: "map",
        pin: { left: "87.9%", top: "69%" },
        nowPin: { left: "87.8%", top: "29%" },
        highlight: { x: "82%", y: "57.1%", w: "12%", h: "25%" },
        beforeHighlight: { x: "81.4%", y: "24.5%", w: "13%", h: "9.5%", label: "2 Small Houses" }
      }
    },
    {
      id: "adjacent-airport",
      number: "07",
      shortTitle: "Next to Skyscrapers: Airport",
      shortSubtitle: "Trees → Airport & Runway",
      title: "Trees Adjacent to the Skyscrapers Cleared to Construct an Airport",
      category: "Air Transport",
      groupId: "opposite_side",
      color: "#dc2626",
      roleTag: "Beside Skyscrapers · Aviation",
      description: "Trees adjacent to the skyscrapers—across from original station—became an airport.",
      modelSentence:
        "“Finally, the trees adjacent to the skyscrapers, across from the original railway station, were cleared to construct an airport.”",
      grammaticalFocus: "Dual ground-level anchoring ('adjacent to the skyscrapers, across from the original railway station').",
      examinerFocus: "Avoid 'below the skyscrapers'—use 'adjacent to / beside' paired with 'across from the original station'.",
      metrics: [
        { label: "1995 (Beside Houses)", value: "Cluster of Trees" },
        { label: "2010 (Beside Skyscrapers)", value: "Airport & Control Tower" }
      ],
      visualRef: {
        kind: "map",
        pin: { left: "86.5%", top: "89.5%" },
        nowPin: { left: "87.9%", top: "40.5%" },
        highlight: { x: "76.2%", y: "85%", w: "17.8%", h: "11.6%" },
        beforeHighlight: { x: "82.2%", y: "35.3%", w: "11%", h: "11.3%", label: "Trees Beside Houses" }
      }
    }
  ],

  mindmap: {
    title: "Shipsmouth (1995 vs 2010) — Ground-Level Anchor Strategic Map",
    badge: "Intro → Body 2 · Real-World Space",
    branches: [
      {
        id: "branch-intro-overview",
        title: "Intro & Overview",
        badge: "Paragraphs 1–2",
        color: "#2563eb",
        borderColor: "#bfdbfe",
        bgLight: "#eff6ff",
        summary: "Paraphrase 1995–2010 changes; highlight urbanisation, removal of trees/factory, pedestrianised centre & fixed anchors.",
        correlationNote: "No compass & no 'above/below' — describe Shipsmouth at ground level around its 3 unchanged anchors.",
        pieces: [
          {
            label: "Intro",
            value: "1 Sentence",
            detail: "Compare the layout of Shipsmouth in 1995 with how it appeared in 2010.",
            band9Application: "“The two maps illustrate the major urban changes that took place in the town of Shipsmouth between 1995 and 2010.”"
          },
          {
            label: "Overview",
            value: "2 Shifts",
            detail: "Quiet town with trees & factory → denser commercial city with car-free centre, high-rises & expanded transport.",
            band9Application: "“Overall, Shipsmouth underwent substantial modernisation, losing all its trees and its factory to high-rise buildings, leisure venues, and expanded transport links.”"
          }
        ]
      },
      {
        id: "branch-body1-anchors",
        title: "Body 1: Centre & Waterfront Side",
        badge: "Paragraph 3",
        color: "#ea580c",
        borderColor: "#fed7aa",
        bgLight: "#fff7ed",
        summary: "Anchor to the city centre, original station & body of water: car-free centre, opposite 2nd station, waterfront mall, apartments & stadium.",
        correlationNote: "All 3 fixed anchors appear in Body 1 so Body 2 can chain smoothly off them.",
        pieces: [
          {
            label: "Centre & Rail",
            value: "Anchor #1 & #2",
            detail: "City centre road became pedestrian-only; 2nd station built directly opposite the unchanged original station.",
            band9Application: "“The road through the city centre became pedestrian-only, while a second railway station was built directly opposite the unchanged original station.”"
          },
          {
            label: "Water Anchor",
            value: "Anchor #3",
            detail: "Factory alongside unchanged water → shopping centre; trees further back inland → apartment blocks.",
            band9Application: "“Right alongside the unchanged body of water, the factory was replaced by a shopping centre, and the trees further inland gave way to apartment blocks.”"
          },
          {
            label: "Open Space",
            value: "Between Anchors",
            detail: "Football stadium built between the shopping centre and original station.",
            band9Application: "“A football stadium was erected on open land between the shopping centre and the original station.”"
          }
        ]
      },
      {
        id: "branch-body2-opposite",
        title: "Body 2: Opposite End of City Centre",
        badge: "Paragraph 4",
        color: "#047857",
        borderColor: "#a7f3d0",
        bgLight: "#ecfdf5",
        summary: "Chain landmark-to-landmark across the opposite side: beside 2nd station (church → pub), facing centre (houses → skyscrapers), adjacent trees → airport.",
        correlationNote: "Pure ground-level prepositions: 'beside', 'directly facing', 'adjacent to', 'across from'.",
        pieces: [
          {
            label: "Beside 2nd Station",
            value: "Church → Pub",
            detail: "Church right next to the newly built second station replaced by a pub.",
            band9Application: "“Right next to the newly built second station, the church was demolished and replaced by a pub.”"
          },
          {
            label: "Facing Centre",
            value: "Skyscrapers",
            detail: "Two small houses facing the far end of the city centre → twin skyscrapers.",
            band9Application: "“Directly facing the far end of the city centre, two small houses gave way to tall twin skyscrapers.”"
          },
          {
            label: "Beside Skyscrapers",
            value: "Airport",
            detail: "Trees adjacent to the skyscrapers, across from the original station → airport.",
            band9Application: "“Finally, the trees adjacent to the skyscrapers, across from the original station, were cleared to construct an airport.”"
          }
        ]
      }
    ]
  },

  flashcards: [
    {
      id: 1,
      category: "No-Compass & No-2D Rule",
      badgeColor: "#dc2626",
      question: "Why must we avoid BOTH compass terms (N/S/E/W) AND paper terms ('above / below') on Shipsmouth?",
      answerTitle: "No Compass Rose + Real Towns Sit on Flat Ground!",
      bulletPoints: [
        "No compass rose is printed on the map, so assuming north/south/east/west is inaccurate.",
        "A map is a flat 2D view of real ground: buildings do not float 'above' or sit 'below' each other! Use real-world anchor prepositions ('directly opposite', 'alongside', 'adjacent to', 'facing', 'further inland from', 'between X and Y')."
      ],
      band9Phrase: "“Right alongside the unchanged body of water, the factory was replaced by a shopping centre, while a second station opened directly opposite the original station.”"
    },
    {
      id: 2,
      category: "Tense Control",
      badgeColor: "#2563eb",
      question: "Which verb tense MUST you use for '1995 vs 2010' maps (and NOT Present Perfect)?",
      answerTitle: "Past Simple Passive (Both Years Are in the Past!)",
      bulletPoints: [
        "Because 2010 is a finished past year, use Past Simple Passive: 'was replaced by', 'were demolished', 'was erected', 'became'.",
        "Avoid 'has been replaced' (only use Present Perfect when the second map is 'Now / Today')."
      ],
      band9Phrase: "“Right alongside the unchanged body of water, the factory was demolished and replaced by a shopping centre.”"
    },
    {
      id: 3,
      category: "3 Fixed Anchors",
      badgeColor: "#0284c7",
      question: "Which THREE unchanged landmarks act as your anchor points across both 1995 and 2010?",
      answerTitle: "City Centre · Original Station · Body of Water",
      bulletPoints: [
        "The central city centre stays in the exact middle (only its road becomes pedestrian-only).",
        "The original railway station bordering the city centre and the body of water along the edge stay completely untouched."
      ],
      band9Phrase: "“Only the original railway station bordering the city centre and the body of water along the waterfront remained completely unchanged.”"
    },
    {
      id: 4,
      category: "Chained Ground Navigation",
      badgeColor: "#7c3aed",
      question: "How do we locate the pub, twin skyscrapers, and airport cleanly at ground level?",
      answerTitle: "Chain Off the 2nd Station, City Centre & Original Station",
      bulletPoints: [
        "Right next to the 2nd station: church → pub; directly facing the far end of the city centre: two small houses → twin skyscrapers.",
        "Adjacent to the skyscrapers and across from the original station: trees → airport."
      ],
      band9Phrase: "“Right next to the new station, the church became a pub; directly facing the end of the city centre, two houses gave way to twin skyscrapers, and the adjacent trees were cleared for an airport.”"
    }
  ],

  vocabSectionTitle: "Ground-Level Anchor & Urban Redevelopment Lexicon",
  vocabSectionSubtitle: "Real-world spatial prepositions & formal past-tense vocabulary for compass-free maps",
  vocabulary: [
    {
      word: "Directly Opposite",
      phonetic: "/daɪˈrekt.li ˈɒp.ə.zɪt/",
      meaning: "Facing straight across a central feature at ground level (never say 'above' on a flat map).",
      example: "A second railway station was constructed directly opposite the original station across the city centre."
    },
    {
      word: "Right Alongside / Bordering",
      phonetic: "/raɪt əˈlɒŋ.saɪd/",
      meaning: "Situated directly next to a fixed natural or urban anchor such as a body of water or road.",
      example: "Right alongside the unchanged body of water, the factory was replaced by a shopping centre."
    },
    {
      word: "Further Inland / Further Back From",
      phonetic: "/ˈfɜː.ðər ˈɪn.lənd/",
      meaning: "Set back from a waterfront or anchor landmark on the ground plane.",
      example: "Further inland from the waterfront, the cluster of trees was cleared to build apartment blocks."
    },
    {
      word: "Directly Facing / Adjacent To",
      phonetic: "/daɪˈrekt.li ˈfeɪ.sɪŋ/",
      meaning: "Standing right in front of or immediately beside an existing landmark.",
      example: "Directly facing the far end of the city centre, two small houses gave way to twin skyscrapers."
    },
    {
      word: "Pedestrianised",
      phonetic: "/pəˈdes.tri.ə.naɪzd/",
      meaning: "Closed to motor vehicles and reserved exclusively for people walking.",
      example: "The main road running through the city centre was pedestrianised by 2010."
    },
    {
      word: "Cleared to Make Way For",
      phonetic: "/klɪəd tə meɪk weɪ fɔːr/",
      meaning: "Removed (especially trees or woodland) so new buildings or facilities can be built.",
      example: "Both clusters of trees were cleared to make way for apartment blocks and an airport."
    },
    {
      word: "Demolished and Replaced By",
      phonetic: "/dɪˈmɒl.ɪʃt ənd rɪˈpleɪst baɪ/",
      meaning: "Pulled down completely so a different structure could occupy the exact same spot.",
      example: "The church right next to the second station site was demolished and replaced by a pub."
    },
    {
      word: "Previously Open Land",
      phonetic: "/ˈpriː.vi.əs.li ˈəʊ.pən lænd/",
      meaning: "Empty, undeveloped space on the earlier map where a brand-new building later appears.",
      example: "A football stadium was erected on previously open land between the shopping centre and the original station."
    }
  ],

  introduction: {
    sample:
      "The two maps illustrate the major urban changes that took place in the town of Shipsmouth between 1995 and 2010.",
    badge: "Crisp 1-Sentence Paraphrase · Past Time Span",
    architectureTitle: "3-Element Town Map Introduction Architecture",
    elements: [
      { num: 1, label: "Visual Type", detail: "Upgrade 'pictures' → 'The two maps illustrate...'." },
      { num: 2, label: "Subject", detail: "Paraphrase 'changes in Shipsmouth' → 'the major urban changes that took place in Shipsmouth'." },
      { num: 3, label: "Time Span", detail: "Keep exact historical dates: 'between 1995 and 2010' (sets Past Simple tense)." }
    ]
  },

  overview: {
    sample:
      "Overall, Shipsmouth underwent substantial modernisation over the fifteen-year period, transforming from a quiet, partly industrial town with wooded areas into a far denser, more commercial city. All green spaces and the local factory disappeared to make way for high-rise buildings, leisure amenities, and expanded transport links, while the city centre was closed to road traffic.",
    badge: "Urbanisation + Car-Free Centre · Zero Clutter",
    architectureTitle: "2-Pillar Past-to-Past Overview",
    pillars: [
      { num: 1, label: "Overall Character Shift", detail: "Partly industrial town with trees → denser, modern commercial city." },
      { num: 2, label: "Core Structural Changes", detail: "Trees & factory removed; high-rises, leisure venues, pedestrian centre & new transport added." }
    ]
  },

  groupingSubtitle:
    "Anchor Body 1 around the three unchanged ground-level landmarks (city centre, original station & body of water), then chain across the opposite end of the city centre in Body 2—never using compass points or 'above/below'.",
  groupingStrategies: [
    {
      id: "centre-waterfront-vs-opposite",
      title: "Strategy A: Centre & Waterfront Side (Body 1) vs Opposite End of Centre (Body 2) — Recommended",
      subtitle: "Body 1: City Centre, Opposite 2nd Station, Waterfront Mall, Inland Apartments & Stadium • Body 2: Pub, Skyscrapers & Airport",
      badge: "Band 9 Recommended",
      isRecommended: true,
      accentColor: "#16a34a",
      body1: {
        title: "Body 1: City Centre, Rail Anchors & Waterfront Side",
        wordCount: 107,
        summary: "Establishes all three unchanged anchors (city centre, original station, body of water) at ground level to position the pedestrian zone, opposite 2nd station, waterfront shopping centre, inland apartments, and football stadium.",
        bullets: [
          { lead: "Centre & Stations", text: "City centre road became pedestrian-only; 2nd station built directly opposite the unchanged original station across the centre." },
          { lead: "Waterfront & Inland", text: "Factory alongside unchanged water → shopping centre; trees further back inland → apartment blocks." },
          { lead: "Between Anchors", text: "New football stadium erected on open land between the shopping centre and original station." }
        ],
        excerpt:
          "In the middle of the town, the main road running through the city centre was closed to cars and converted into a pedestrian-only zone..."
      },
      body2: {
        title: "Body 2: Opposite End of the City Centre",
        wordCount: 76,
        summary: "Chains cleanly landmark-to-landmark across the opposite side: right next to the 2nd station (church → pub), directly facing the far end of the city centre (houses → skyscrapers), and adjacent to the skyscrapers across from the original station (trees → airport).",
        bullets: [
          { lead: "Beside 2nd Station", text: "Church demolished and replaced by a pub." },
          { lead: "Facing City Centre", text: "Two small houses replaced by tall twin skyscrapers." },
          { lead: "Adjacent to Skyscrapers", text: "Trees cleared to construct an airport across from the original station." }
        ],
        excerpt:
          "Equally notable changes occurred on the opposite side of the city centre..."
      }
    },
    {
      id: "transport-vs-buildings",
      title: "Strategy B: Transport Infrastructure (Body 1) vs Housing, Leisure & Industry (Body 2)",
      subtitle: "Body 1: Pedestrianised Centre, Opposite 2nd Station & Airport • Body 2: Apartments, Skyscrapers, Mall, Stadium & Pub",
      badge: "Alternative",
      accentColor: "#ea580c",
      body1: {
        title: "Body 1: Transport Overhaul",
        wordCount: 62,
        summary: "Groups mobility upgrades anchored to the city centre and original station: pedestrianised core, second opposite station, and airport across from the original station.",
        bullets: [
          { lead: "Core & Rail", text: "Central road pedestrianised; 2nd station added directly opposite the original station." },
          { lead: "Aviation", text: "Trees across from the original station cleared for a new airport." }
        ],
        excerpt:
          "Transport infrastructure in Shipsmouth expanded considerably between 1995 and 2010..."
      },
      body2: {
        title: "Body 2: Residential, Commercial & Leisure Changes",
        wordCount: 72,
        summary: "Groups building replacements anchored to the waterfront and city centre: apartments, skyscrapers, shopping centre, stadium, and pub.",
        bullets: [
          { lead: "High-Rise Living", text: "Inland trees → apartments; houses facing the city centre → twin skyscrapers." },
          { lead: "Commercial & Leisure", text: "Waterfront factory → shopping centre; open land → stadium; church → pub." }
        ],
        excerpt:
          "Meanwhile, residential and commercial buildings became noticeably denser..."
      }
    }
  ],

  body1: {
    badge: "Body 1 — Ground-Level Fixed Anchors",
    heading: "Deconstructing Body Paragraph 1: Centre & Waterfront Anchors",
    subtitle: "Describe Shipsmouth as a real physical place on the ground—anchor every change to the city centre, original railway station, and body of water.",
    modelBadge: "Ground-Level Flow",
    clusters: [
      {
        title: "1. Centre & Opposite Stations",
        badge: "Anchor #1 & #2",
        color: "#ea580c",
        highlightLabel: "Core Change",
        highlightValue: "Car Road → Pedestrian-Only · 2nd Station Opposite Original",
        analysisLabel: "Real-World Anchor",
        analysisText: "Positions the new station 'directly opposite the unchanged original station on the far side of the centre'."
      },
      {
        title: "2. Waterfront Mall & Inland Apts",
        badge: "Anchor #3",
        color: "#2563eb",
        highlightLabel: "Waterfront Anchor",
        highlightValue: "Factory Alongside Water → Mall · Trees Further Back → Apts",
        analysisLabel: "No 'Above/Below'",
        analysisText: "Uses 'right alongside the unchanged body of water' and 'further inland from the shopping centre'."
      },
      {
        title: "3. New Football Stadium",
        badge: "Between Two Anchors",
        color: "#16a34a",
        highlightLabel: "Leisure Addition",
        highlightValue: "Stadium Between Shopping Centre & Original Station",
        analysisLabel: "Exact Placement",
        analysisText: "Locks placement cleanly using 'between the shopping centre and the original railway station'."
      }
    ],
    blueprintTitle: "3-Sentence Ground-Level Anchor Flow for Body 1",
    sentenceBlueprint: [
      {
        step: 1,
        label: "Pedestrianised Centre & Opposite Station",
        quote: "“In the middle of the town, the main road running through the city centre was closed to cars and converted into a pedestrian-only zone, while a second railway station was built directly opposite the unchanged original station on the far side of the centre.”"
      },
      {
        step: 2,
        label: "Waterfront Shopping Centre & Inland Apartments",
        quote: "“On the waterfront side of the city centre, the factory situated right alongside the unchanged body of water was demolished and replaced by a shopping centre, and the cluster of trees further inland behind the mall was cleared to build apartment blocks.”"
      },
      {
        step: 3,
        label: "Stadium Between Two Landmarks",
        quote: "“In addition, a new football stadium was erected on previously open land between the shopping centre and the original railway station.”"
      }
    ]
  },

  modelAnalysisHeading: "Shipsmouth Maps Analysis & Ground-Level Band 9 Model Report",
  phrasingBankTitle: "Natural Ground-Level Spatial Phrasing Bank (No Compass · No Above/Below)",
  phrasingGroups: [
    {
      title: "Overview & Character Shift",
      items: [
        "underwent substantial modernisation over the fifteen-year period",
        "transforming from a quiet, partly industrial town into a denser, more commercial city",
        "all green spaces and the local factory disappeared to make way for"
      ]
    },
    {
      title: "Ground-Level Anchor Positioning",
      items: [
        "was built directly opposite the unchanged original station on the far side of the centre",
        "situated right alongside the unchanged body of water was demolished and replaced by",
        "was erected on previously open land between the shopping centre and the original railway station"
      ]
    },
    {
      title: "Chained Real-World Navigation",
      items: [
        "right next to the newly built second station, the church was demolished and replaced by a pub",
        "directly facing the far end of the city centre, the two small houses gave way to tall twin skyscrapers",
        "the remaining cluster of trees adjacent to the skyscrapers, across from the original station, was cleared"
      ]
    }
  ],

  modelAnswer: {
    wordCount: 258,
    paragraphs: [
      {
        id: "intro",
        title: "Paragraph 1 — Introduction",
        wordCount: 20,
        badges: ["Clean Paraphrase", "1995–2010", "Past Scope"],
        text: "The two maps illustrate the major urban changes that took place in the town of Shipsmouth between 1995 and 2010."
      },
      {
        id: "overview",
        title: "Paragraph 2 — Overview",
        wordCount: 55,
        badges: ["Urban Modernisation", "Trees & Factory Gone", "Car-Free Centre"],
        text: "Overall, Shipsmouth underwent substantial modernisation over the fifteen-year period, transforming from a quiet, partly industrial town with wooded areas into a far denser, more commercial city. All green spaces and the local factory disappeared to make way for high-rise buildings, leisure amenities, and expanded transport links, while the city centre was closed to road traffic."
      },
      {
        id: "body1",
        title: "Paragraph 3 — Body 1 (Fixed Anchors & Waterfront Side)",
        wordCount: 107,
        badges: ["Ground-Level Anchors", "Zero Compass", "Centre · Mall · Apts · Stadium"],
        text: "In the middle of the town, the main road running through the city centre was closed to cars and converted into a pedestrian-only zone, while a second railway station was built directly opposite the unchanged original station on the far side of the centre. On the waterfront side of the city centre, the factory situated right alongside the unchanged body of water was demolished and replaced by a shopping centre, and the cluster of trees further inland behind the mall was cleared to build apartment blocks. In addition, a new football stadium was erected on previously open land between the shopping centre and the original railway station."
      },
      {
        id: "body2",
        title: "Paragraph 4 — Body 2 (Opposite End of City Centre)",
        wordCount: 76,
        badges: ["Church → Pub", "Houses → Skyscrapers", "Trees → Airport"],
        text: "Equally notable changes occurred on the opposite side of the city centre. Right next to the newly built second station, the church was demolished and replaced by a pub. Directly facing the far end of the city centre, beside the pub, the two small houses were knocked down and gave way to tall twin skyscrapers. Finally, the remaining cluster of trees adjacent to the skyscrapers, across from the original station, was cleared to construct an airport."
      }
    ]
  },

  connectorsHeading: "Ground-Level Anchor & Past-Transformation Connectors",
  connectorsSubtitle: "Natural real-world prepositions anchored to unchanged landmarks — zero compass or 2D 'above/below' phrasing.",
  connectorBadgeLabel: "Ground Anchor",
  connectors: [
    {
      phrase: "In the middle of the town, ... directly opposite the unchanged original station",
      purpose: "Anchors the pedestrianised city centre and new second station to the unchanged original station across the centre.",
      example: "In the middle of the town, the main road became pedestrian-only, while a second station was built directly opposite the unchanged original station."
    },
    {
      phrase: "On the waterfront side of the city centre, ... right alongside the unchanged body of water",
      purpose: "Positions the waterfront shopping centre naturally at ground level next to the unchanged water.",
      example: "On the waterfront side of the city centre, the factory right alongside the unchanged body of water was replaced by a shopping centre."
    },
    {
      phrase: "Further inland behind the mall, ... / between the shopping centre and the original station",
      purpose: "Anchors both the apartment blocks and the football stadium cleanly to neighbouring landmarks.",
      example: "Further inland behind the mall, trees gave way to apartment blocks, while a stadium was built between the shopping centre and the original station."
    },
    {
      phrase: "Right next to the newly built second station, ... Directly facing the far end of the city centre,",
      purpose: "Chains the pub and twin skyscrapers cleanly off existing ground-level anchors.",
      example: "Right next to the newly built second station, the church became a pub, while directly facing the far end of the city centre, two houses gave way to twin skyscrapers."
    },
    {
      phrase: "Finally, ... adjacent to the skyscrapers, across from the original station,",
      purpose: "Closes Body 2 cleanly by locking the airport to both the skyscrapers and the original railway station.",
      example: "Finally, the remaining trees adjacent to the skyscrapers, across from the original station, were cleared to construct an airport."
    }
  ]
};
