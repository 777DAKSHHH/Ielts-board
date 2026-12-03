import type { Task1Lesson } from "../../types/task1Universal";
import { TASK1_DATA } from "../task1Data";

/**
 * Migrated Islip Town Centre Development Maps Lesson
 * Preserves 100% of original percentage hotspot coordinates, BEFORE/AFTER regions,
 * 7 features, mindmap branches, flashcards, vocabulary, and 254-word model report.
 */
export const ISLIP_MAPS_LESSON: Task1Lesson = {
  id: "task1-islip-town-centre-development-maps",
  title: "Centre of a Small Town Called Islip: Current Layout vs Planned Development",
  shortTitle: "Islip Town Centre Maps",
  questionType: "map",
  questionTypeLabel: "Development Maps",
  examSource: "Cambridge IELTS Academic Writing Task 1",
  isDemonstration: false,
  unit: "Urban Infrastructure, Zoning & Amenities",
  promptText: TASK1_DATA.questionText,
  originalScanImageUrl: "/materials/islip_town_centre_maps.jpg",
  originalScanCaption:
    "Official Cambridge IELTS Academic Question Diagram • Centre of a Small Town Called Islip: Now vs Planned Development",
  promptParameters: [
    { label: "Format", value: "Comparative Town Maps (Now vs Planned)" },
    { label: "Subject & Location", value: "Islip Town Centre" },
    { label: "Key Infrastructure", value: "Dual Carriageway & Pedestrianisation" },
    { label: "Bifurcation", value: "Transport & North Zone vs South Zone & Amenities" }
  ],

  audio: {
    heading: "Listen First: Islip Town Centre Redevelopment Briefing",
    subtitle:
      "Play the briefing before revealing the comparative town maps. Deduce how through-traffic is redirected, which facilities replace the northern shops, what happens to the central main road, and how the park is altered.",
    sources: [
      { src: "/materials/Redesigning_High_Streets_for_Growing_Towns.mp4", type: "audio/mp4" },
      { src: "/materials/Redesigning_High_Streets_for_Growing_Towns.m4a", type: "audio/mp4" },
      { src: "/materials/Redesigning_High_Streets_for_Growing_Towns.wav", type: "audio/wav" }
    ],
    clueScript: TASK1_DATA.audioClueText
  },

  visual: {
    kind: "map",
    title: "Development Map Visualizer",
    imageUrl: "/materials/islip_town_centre_maps.jpg",
    imageAlt:
      "Centre of a small town called Islip as it is now and plans for its development - Cambridge IELTS Task 1",
    beforeLabel: "Islip Town Centre Now",
    afterLabel: "Planned Development",
    sourceBadge: "Cambridge Official"
  },

  featureGroups: [
    {
      id: "phase-1",
      label: "Phase 1 (1–4: North)",
      color: "#2563eb",
      bgLight: "#eff6ff",
      borderColor: "#bfdbfe"
    },
    {
      id: "phase-2",
      label: "Phase 2 (5–7: South)",
      color: "#059669",
      bgLight: "#ecfdf5",
      borderColor: "#bbf7d0"
    }
  ],

  features: [
    {
      id: "ring-road",
      number: "01",
      shortTitle: "Dual Carriageway",
      shortSubtitle: "Perimeter Bypass Ring",
      title: "Perimeter Dual Carriageway (Outer Ring)",
      category: "Transport Infrastructure • Perimeter Bypass",
      groupId: "phase-1",
      color: "#2563eb",
      roleTag: "Circumscribes Town Centre • Carries Through-Traffic",
      description:
        "A newly constructed dual carriageway loops completely around the town centre, linking incoming traffic from the east and west without bisecting the settlement.",
      modelSentence:
        "“To accommodate through vehicular traffic, a newly constructed dual carriageway will completely circumscribe the central town, connecting the incoming roads from the east and west.”",
      grammaticalFocus:
        "Infinitive of purpose + transitive verb: 'To accommodate through vehicular traffic, a newly constructed dual carriageway will completely circumscribe...'",
      examinerFocus:
        "Primary infrastructural change that diverts motor vehicles away from the central retail core.",
      metrics: [
        { label: "Infrastructure Type", value: "Dual Carriageway Bypass" },
        { label: "Trajectory", value: "Full Perimeter Circumscription" },
        { label: "Through-Traffic", value: "Diverted Around Town Core" },
        { label: "Key Junctions", value: "West & East Main Roads, School, Bus & Car Park" }
      ],
      visualRef: {
        kind: "map",
        pin: { left: "10.1%", top: "79.3%" },
        nowPin: { left: "50.0%", top: "18.2%" },
        highlight: { x: "13.9%", y: "55.1%", w: "72.1%", h: "39.8%" },
        beforeHighlight: {
          x: "2.6%",
          y: "16.2%",
          w: "94.7%",
          h: "4.0%",
          label: "Main Road (Bisected Settlement)"
        }
      }
    },
    {
      id: "pedestrian-thoroughfare",
      number: "02",
      shortTitle: "Pedestrian Street",
      shortSubtitle: "Main Road Repurposed",
      title: "Central Pedestrian Thoroughfare",
      category: "Central Core • East-West Axis",
      groupId: "phase-1",
      color: "#059669",
      roleTag: "Converted from Main Road • 'Pedestrians Only'",
      description:
        "The current east-west main road bisecting the town centre is fully closed to vehicular traffic and designated as an exclusive pedestrian mall.",
      modelSentence:
        "“The existing main road running through the heart of the town will be entirely pedestrianised, prohibiting vehicular access in favour of foot traffic.”",
      grammaticalFocus:
        "Participial clause expressing consequence: 'prohibiting vehicular access in favour of foot traffic.'",
      examinerFocus:
        "Contrast between current vehicular congestion and future pedestrian-exclusive accessibility.",
      metrics: [
        { label: "Current Status", value: "Two-way Vehicular Main Road" },
        { label: "Planned Status", value: "Pedestrians Only Mall" },
        { label: "Motor Vehicles", value: "Completely Excluded" },
        { label: "Retail Frontage", value: "Flanked by Shopping Centre & Preserved Shops" }
      ],
      visualRef: {
        kind: "map",
        pin: { left: "50.0%", top: "71.9%" },
        nowPin: { left: "50.0%", top: "18.2%" },
        highlight: { x: "24.3%", y: "70.2%", w: "52.0%", h: "3.4%" },
        beforeHighlight: {
          x: "22.4%",
          y: "16.2%",
          w: "55.3%",
          h: "4.0%",
          label: "Main Road (Two-Way Traffic)"
        }
      }
    },
    {
      id: "northern-commercial",
      number: "03",
      shortTitle: "Commercial Hub",
      shortSubtitle: "Bus Station, Mall & Car Park",
      title: "Northern Commercial Hub & Transit Complex",
      category: "North Zone • Transit & Retail Hub",
      groupId: "phase-1",
      color: "#7c3aed",
      roleTag: "Bus Station + Shopping Centre + Car Park",
      description:
        "The entire northern strip of roadside shops is completely demolished to construct a tripartite commercial hub consisting of a bus station, shopping centre, and car park.",
      modelSentence:
        "“The northern row of shops will be completely demolished to make way for a comprehensive commercial and transit complex, comprising a bus station, a shopping centre, and an adjacent car park.”",
      grammaticalFocus:
        "Passive voice of demolition + tripartite prepositional phrase: 'demolished to make way for... comprising a bus station, a shopping centre, and an adjacent car park.'",
      examinerFocus:
        "Multi-facility transformation replacing single-frontage shops with coordinated transit and commercial facilities.",
      metrics: [
        { label: "Original Feature", value: "Row of Local Shops" },
        { label: "Action", value: "Complete Demolition" },
        { label: "New Facilities", value: "Bus Station, Shopping Centre, Car Park" },
        { label: "Accessibility", value: "Direct Link from Pedestrian Mall & Bypass" }
      ],
      visualRef: {
        kind: "map",
        pin: { left: "44.7%", top: "64.5%" },
        nowPin: { left: "50.0%", top: "14.1%" },
        highlight: { x: "24.3%", y: "60.0%", w: "39.5%", h: "9.0%" },
        beforeHighlight: {
          x: "22.4%",
          y: "12.5%",
          w: "55.3%",
          h: "3.2%",
          label: "Northern Shops (To Be Demolished)"
        }
      }
    },
    {
      id: "northeast-housing",
      number: "04",
      shortTitle: "NE New Housing",
      shortSubtitle: "Countryside Expansion",
      title: "North-Eastern Residential Expansion",
      category: "North-East Sector • Residential Expansion",
      groupId: "phase-1",
      color: "#d97706",
      roleTag: "Erected on Former Open Countryside",
      description:
        "A new housing development is erected in what is currently open rural countryside north-east of the town centre, connected via a dedicated branch road from the dual carriageway.",
      modelSentence:
        "“Further east in what is currently open countryside, a new residential development is planned, accessible via a branch road leading from the northern perimeter bypass.”",
      grammaticalFocus:
        "Relative locational clause + participial adjective phrase: 'in what is currently open countryside, a new residential development is planned, accessible via...'",
      examinerFocus:
        "Incursion into rural countryside indicating urbanization and population growth in Islip.",
      metrics: [
        { label: "Original Land Use", value: "Undeveloped Countryside" },
        { label: "Planned Land Use", value: "New Housing Estate" },
        { label: "Road Connection", value: "Spur off Northern Dual Carriageway" },
        { label: "Spatial Quadrant", value: "North-Eastern Sector" }
      ],
      visualRef: {
        kind: "map",
        pin: { left: "70.7%", top: "64.5%" },
        nowPin: { left: "50.0%", top: "9.5%" },
        highlight: { x: "65.1%", y: "60.0%", w: "11.2%", h: "9.0%" },
        beforeHighlight: {
          x: "23.7%",
          y: "7.5%",
          w: "52.6%",
          h: "4.0%",
          label: "Open Rural Countryside"
        }
      }
    },
    {
      id: "southern-shops-retention",
      number: "05",
      shortTitle: "Southern Shops",
      shortSubtitle: "Preserved Along Mall",
      title: "Southern Shops Retention",
      category: "South Zone • Retail Preservation",
      groupId: "phase-2",
      color: "#0284c7",
      roleTag: "Preserved Intact Along Pedestrian Precinct",
      description:
        "In sharp contrast to the demolished northern shops, the southern row of shops remains intact, now opening directly onto the quiet pedestrian street.",
      modelSentence:
        "“Unlike their northern counterparts, the shops along the southern side of the central thoroughfare will remain intact, bordering the newly pedestrianised strip.”",
      grammaticalFocus:
        "Contrastive prepositional opener: 'Unlike their northern counterparts, the shops... will remain intact, bordering...'",
      examinerFocus:
        "Critical contrast between northern demolition and southern structural preservation.",
      metrics: [
        { label: "Current Status", value: "Shops on South of Main Road" },
        { label: "Planned Status", value: "Preserved Intact (Unchanged Footprint)" },
        { label: "Contrast", value: "Northern Demolition vs Southern Retention" },
        { label: "Pedestrian Frontage", value: "Direct Access to Footpath Mall" }
      ],
      visualRef: {
        kind: "map",
        pin: { left: "50.0%", top: "75.8%" },
        nowPin: { left: "50.0%", top: "22.3%" },
        highlight: { x: "24.3%", y: "74.2%", w: "52.0%", h: "3.2%" },
        beforeHighlight: {
          x: "22.4%",
          y: "20.7%",
          w: "55.3%",
          h: "3.2%",
          label: "Southern Shops (Preserved)"
        }
      }
    },
    {
      id: "park-housing-reconfiguration",
      number: "06",
      shortTitle: "Park & Housing",
      shortSubtitle: "Park Downsized • Homes Added",
      title: "Parkland Diminution & SE Housing",
      category: "South-East Sector • Housing vs Parkland",
      groupId: "phase-2",
      color: "#dc2626",
      roleTag: "Park Substantially Reduced • New Housing Added",
      description:
        "The large recreational park in the south-east is considerably reduced in area to provide land for a second new housing development between the existing houses and the park.",
      modelSentence:
        "“In the south-eastern quadrant, the recreational park will undergo a noticeable diminution in size to accommodate an additional residential estate directly to its west.”",
      grammaticalFocus:
        "Formal nominalization: 'will undergo a noticeable diminution in size to accommodate...'",
      examinerFocus:
        "Environmental and spatial trade-off: municipal recreation area downsized to satisfy residential demand.",
      metrics: [
        { label: "Original Park", value: "Expansive Rectangular Parkland" },
        { label: "Planned Park", value: "Substantially Reduced in Area" },
        { label: "New Addition", value: "Second New Housing Estate" },
        { label: "Location", value: "East of Existing Central Housing" }
      ],
      visualRef: {
        kind: "map",
        pin: { left: "63.2%", top: "83.0%" },
        nowPin: { left: "80.0%", top: "34.8%" },
        highlight: { x: "50.7%", y: "78.5%", w: "25.7%", h: "9.0%" },
        beforeHighlight: {
          x: "70.4%",
          y: "27.5%",
          w: "19.1%",
          h: "14.5%",
          label: "Original Expansive Park"
        }
      }
    },
    {
      id: "school-access",
      number: "07",
      shortTitle: "School & Access",
      shortSubtitle: "Preserved with Bypass Link",
      title: "South-Western School & Direct Bypass Link",
      category: "South-West Sector • Educational Facility",
      groupId: "phase-2",
      color: "#0d9488",
      roleTag: "School Preserved • Linked to Dual Carriageway",
      description:
        "The school situated in the south-west is preserved, but its previous dead-end access road is modified into a direct feeder linking straight to the southern arc of the dual carriageway.",
      modelSentence:
        "“The school situated in the south-western corner will be preserved, but its access road will be reconfigured to connect directly into the southern arc of the dual carriageway.”",
      grammaticalFocus:
        "Compound passive voice with contrast coordinator: 'will be preserved, but its access road will be reconfigured to connect directly into...'",
      examinerFocus:
        "Preservation of civic educational infrastructure paired with upgraded vehicular connectivity.",
      metrics: [
        { label: "Educational Facility", value: "Town Primary / Secondary School" },
        { label: "Building Footprint", value: "Preserved in Original Location" },
        { label: "Road Infrastructure", value: "Connected to Dual Carriageway" },
        { label: "Safety Benefit", value: "School Traffic Avoids Pedestrian Core" }
      ],
      visualRef: {
        kind: "map",
        pin: { left: "27.6%", top: "93.0%" },
        nowPin: { left: "20.8%", top: "42.0%" },
        highlight: { x: "21.1%", y: "87.5%", w: "13.2%", h: "8.0%" },
        beforeHighlight: {
          x: "14.5%",
          y: "36.0%",
          w: "12.5%",
          h: "8.5%",
          label: "School via Curved Cul-de-sac"
        }
      }
    }
  ],

  mindmap: {
    title: "The 4 Bits & Pieces of Islip Development Maps",
    badge: "IELTS Academic Map Blueprint",
    branches: [
      {
        id: "parameters",
        title: "Piece 1: Introduction & Cartographic Parameters",
        badge: "Intro Anchor",
        color: "#2563eb",
        borderColor: "#bfdbfe",
        bgLight: "#eff6ff",
        summary:
          "A Band 9 introduction paraphrases the prompt parameters accurately without using the word 'provided', identifying the comparative timeframe (current layout vs planned future development) and geographic focus (Islip town centre).",
        correlationNote:
          "Captures visual format (two comparative maps), geographic location (Islip town centre), and temporal scope (current layout vs planned future redevelopment).",
        pieces: [
          {
            label: "Visual Format & Reporting Verbs",
            value: "Two Comparative Maps",
            detail:
              "Accurately introduces the cartographic visuals using high-register reporting verbs without 'provided'.",
            band9Application:
              "“The maps illustrate the current layout of the town centre of Islip alongside the proposed transformations for its future redevelopment.”"
          },
          {
            label: "Geographic Location & Settlement Type",
            value: "Islip Town Centre",
            detail:
              "Clearly specifies the small town location and sets the civic planning context.",
            band9Application: "“...the centre of a small town called Islip...”"
          },
          {
            label: "Temporal Duality",
            value: "Now vs Planned Development",
            detail:
              "Contrasts the present reality with proposed future municipal developments.",
            band9Application: "“...as it is now, and plans for its development.”"
          }
        ]
      },
      {
        id: "overview",
        title: "Piece 2: Macro Qualitative Overview (Zero Numbers)",
        badge: "Strategic Core",
        color: "#059669",
        borderColor: "#bbf7d0",
        bgLight: "#ecfdf5",
        summary:
          "A Band 9 overview synthesizes the holistic transformation from a road-bisected rural town into a pedestrianised commercial hub with an outer circumscribing bypass, noting the trade-off of open countryside and parkland for residential growth.",
        correlationNote:
          "Synthesizes macro vehicular redirection, central pedestrianisation, and suburban housing expansion.",
        pieces: [
          {
            label: "Pillar 1 — Transport & Civic Modernization",
            value: "Circumscribing Ring Road & Pedestrian Mall",
            detail:
              "Identifies the shift of through-traffic from the bisecting main road onto an outer perimeter dual carriageway.",
            band9Application:
              "“Overall, the town centre is slated to undergo extensive infrastructural modernization, transitioning from a traffic-bisected settlement into a predominantly pedestrianised commercial and residential hub.”"
          },
          {
            label: "Pillar 2 — Land-Use Trade-Offs & Expansion",
            value: "Residential Growth vs Green Space Loss",
            detail:
              "Notes commercial and housing developments expanding into former countryside and reducing municipal parkland.",
            band9Application:
              "“The most prominent changes involve the construction of a perimeter dual carriageway encircling the central core, alongside substantial residential and commercial expansion to the north and east at the expense of open countryside and recreational parkland.”"
          }
        ]
      },
      {
        id: "body1_transport_north",
        title: "Piece 3: Transport Infrastructure & Northern Zone (Body 1)",
        badge: "Body 1 Focus",
        color: "#7c3aed",
        borderColor: "#ddd6fe",
        bgLight: "#f5f3ff",
        summary:
          "Details the construction of the circumscribing dual carriageway bypass, the conversion of the main road into a pedestrian street, the demolition of northern shops for a transit/commercial hub, and the new north-east housing estate.",
        correlationNote:
          "Covers perimeter ring road, pedestrian mall, bus station, shopping centre, car park, and north-east countryside housing.",
        pieces: [
          {
            label: "Perimeter Bypass Circumscription",
            value: "Outer Dual Carriageway",
            detail: "Diverts East-West through-traffic completely around the town core.",
            band9Application:
              "“To accommodate through vehicular traffic, a new dual carriageway will be constructed to circumscribe the entire urban core, linking the western and eastern access roads.”"
          },
          {
            label: "Central Road Pedestrianisation",
            value: "Pedestrians Only Thoroughfare",
            detail: "Eliminates motor vehicles from the town centre in favor of foot traffic.",
            band9Application:
              "“...the current main road bisecting the town centre will be converted into a pedestrianised thoroughfare.”"
          },
          {
            label: "Northern Commercial Hub & Countryside Housing",
            value: "Bus Station + Mall + Car Park + Homes",
            detail:
              "Northern shops demolished; tripartite transit/retail hub and new north-eastern housing built.",
            band9Application:
              "“Furthermore, the northern row of shops will be completely demolished to make way for a newly built bus station, shopping centre, and car park. North-east of this complex, on what is currently open countryside, a new housing development will be erected with dedicated road access.”"
          }
        ]
      },
      {
        id: "body2_southern_amenities",
        title: "Piece 4: Southern Zone Amenities & Parkland Diminution (Body 2)",
        badge: "Body 2 Focus",
        color: "#ea580c",
        borderColor: "#fed7aa",
        bgLight: "#fff7ed",
        summary:
          "Analyzes the southern half: retention of southern shops and existing residential streets, introduction of a second housing estate, marked diminution of the park, and upgraded direct ring-road access for the school.",
        correlationNote:
          "Covers southern shops preservation, south-west school road reconfiguration, south-east housing addition, and park reduction.",
        pieces: [
          {
            label: "Southern Retail & Residential Retention",
            value: "Shops & Existing Housing Intact",
            detail:
              "Unlike the northern shops, southern shops remain preserved along the new pedestrian precinct.",
            band9Application:
              "“Turning to the southern zone, the existing row of shops will be preserved intact alongside the residential neighborhood immediately to its south.”"
          },
          {
            label: "South-East Housing & Park Diminution",
            value: "New Homes Added • Park Reduced",
            detail:
              "A second new housing estate is built, significantly compressing the municipal park.",
            band9Application:
              "“In contrast, the south-eastern sector will undergo noticeable reconfiguration: a second new housing estate will be built, leading to a substantial diminution of the adjacent parkland.”"
          },
          {
            label: "South-Western School Ring-Road Feeder",
            value: "Preserved with Direct Access",
            detail:
              "The school is retained, with its access road connected straight to the southern dual carriageway arc.",
            band9Application:
              "“Finally, the school in the south-west will be retained, but its existing curved access route will be connected directly to the southern arc of the dual carriageway.”"
          }
        ]
      }
    ]
  },

  flashcards: [
    {
      id: 1,
      category: "Card 1: Macro Qualitative Overview (Zero Numbers Rule)",
      badgeColor: "#059669",
      question:
        "What overarching transformations must be emphasized in a Band 9 overview for the Islip development maps?",
      answerTitle:
        "Infrastructural Modernization, Circumscribing Bypass & Expansion at Expense of Green Space",
      bulletPoints: [
        "Pillar 1 (Transport Modernization): The town shifts from a traffic-bisected rural settlement into a pedestrianised core enclosed by an outer dual carriageway bypass.",
        "Pillar 2 (Land-Use & Expansion): Substantial residential and commercial growth occurs to the north and east at the direct expense of rural countryside and municipal parkland.",
        "Golden Rule: Never report minor micro-details in the overview; synthesize systemic spatial shifts and macro civic trade-offs."
      ],
      band9Phrase:
        "“Overall, the town centre is slated to undergo extensive infrastructural modernization, transitioning from a traffic-bisected settlement into a predominantly pedestrianised commercial and residential hub. The most prominent changes involve the construction of a perimeter dual carriageway encircling the central core, alongside substantial residential and commercial expansion to the north and east at the expense of open countryside and recreational parkland.”"
    },
    {
      id: 2,
      category: "Card 2: Transport Infrastructure & Bypass Dynamics (Body 1A)",
      badgeColor: "#2563eb",
      question:
        "How do you accurately describe the perimeter dual carriageway and central pedestrianisation?",
      answerTitle: "Circumscription of Central Core & Conversion to Foot Traffic",
      bulletPoints: [
        "Bypass Function: A new dual carriageway completely circumscribes the town core, linking western and eastern roads to divert through-traffic.",
        "Pedestrianisation: The central east-west main road is closed to vehicular traffic and redesignated as 'Pedestrians only'.",
        "Key Prepositions: 'encircling the urban core', 'circumscribing the perimeter', 'bisecting the settlement', 'diverting traffic around'."
      ],
      band9Phrase:
        "“Regarding transport infrastructure and the northern sector, the current main road bisecting the town centre will be converted into a pedestrianised thoroughfare. To accommodate through vehicular traffic, a new dual carriageway will be constructed to circumscribe the entire urban core, linking the western and eastern access roads.”"
    },
    {
      id: 3,
      category: "Card 3: Northern Commercial Hub & Countryside Expansion (Body 1B)",
      badgeColor: "#7c3aed",
      question:
        "How do you frame the demolition of the northern shops and development of greenfield land?",
      answerTitle: "Complete Demolition for Tripartite Complex & Greenfield Housing",
      bulletPoints: [
        "Commercial Replacement: The existing northern row of shops is completely demolished to construct a tripartite complex: bus station, shopping centre, and car park.",
        "Greenfield Housing: Open countryside to the north-east is converted into a new housing development with a dedicated road feeder from the dual carriageway.",
        "Lexical Resource: 'completely demolished', 'make way for', 'tripartite transit and retail complex', 'erected on what is currently open countryside'."
      ],
      band9Phrase:
        "“Furthermore, the northern row of shops will be completely demolished to make way for a newly built bus station, shopping centre, and car park. North-east of this complex, on what is currently open countryside, a new housing development will be erected with dedicated road access.”"
    },
    {
      id: 4,
      category: "Card 4: Southern Retention, Park Diminution & School Access (Body 2)",
      badgeColor: "#ea580c",
      question:
        "How do you structure Body Paragraph 2 to balance retention with major south-eastern changes?",
      answerTitle:
        "Southern Retail Retention, Parkland Compression & Direct Bypass Feeder",
      bulletPoints: [
        "Structural Retention: Southern shops remain intact, now enjoying direct frontage onto the peaceful pedestrian street; existing central housing is also preserved.",
        "Park Diminution: A second new housing estate is erected east of the central houses, resulting in a marked diminution of the park.",
        "School Reconfiguration: The school in the south-west is retained, but its access road is reconnected directly to the southern arc of the dual carriageway."
      ],
      band9Phrase:
        "“Turning to the southern zone, the existing row of shops will be preserved intact alongside the residential neighborhood immediately to its south. In contrast, the south-eastern sector will undergo noticeable reconfiguration: a second new housing estate will be built, leading to a substantial diminution of the adjacent parkland. Finally, the school in the south-west will be retained, but its existing curved access route will be connected directly to the southern arc of the dual carriageway.”"
    }
  ],

  vocabSectionTitle: "Urban Planning & Map Transformation Lexicon",
  vocabSectionSubtitle: "authentic Oxford/Cambridge urban planning & cartographic collocations",
  vocabulary: TASK1_DATA.vocabList,

  introduction: {
    sample: TASK1_DATA.sampleIntro,
    badge: "Zero 'Provided'",
    architectureTitle: "4-Element Introduction Architecture for Comparative Maps",
    elements: [
      {
        num: 1,
        label: "Graphic Identifier & Reporting Verb",
        detail:
          "“The maps illustrate...” (accurately introduces cartographic visuals and avoids the mechanical banned word ‘provided’)."
      },
      {
        num: 2,
        label: "Subject & Setting",
        detail:
          "“...the town centre of Islip...” (identifies the small town settlement core)."
      },
      {
        num: 3,
        label: "Temporal Relationship",
        detail:
          "“...the current layout alongside proposed transformations...” (establishes present baseline vs future masterplan)."
      },
      {
        num: 4,
        label: "Development Scope",
        detail:
          "“...for its future redevelopment.” (captures urban regeneration and restructuring)."
      }
    ]
  },

  overview: {
    sample: TASK1_DATA.sampleOverview,
    badge: "Zero-Number Synthesis",
    architectureTitle: "Macro Overview Architecture • Qualitative Synthesis",
    pillars: [
      {
        num: 1,
        label: "Transport & Civic Modernisation",
        detail:
          "Synthesises the macro shift from a traffic-bisected rural town into a predominantly pedestrianised commercial hub encircled by a dual carriageway bypass."
      },
      {
        num: 2,
        label: "Land-Use Expansion vs Green Space Trade-Off",
        detail:
          "Captures residential and commercial expansion to the north and east occurring directly at the expense of open countryside and recreational parkland."
      }
    ]
  },

  groupingSubtitle:
    "With two comparative maps depicting complex urban transformations across transport, commerce, housing, and amenities, choosing a structured two-body paragraph strategy guarantees clarity and logical geographical flow.",
  groupingStrategies: [
    {
      id: "spatial",
      title: "Strategy A: Spatial Bifurcation (North vs South Zone — Recommended Band 9)",
      subtitle:
        "Body 1: Transport Bypass & Northern Zone • Body 2: Southern Zone Amenities & Parkland",
      badge: "Band 9 Recommended",
      isRecommended: true,
      accentColor: "#16a34a",
      body1: {
        title: "Body 1: Transport Infrastructure & Northern Zone",
        wordCount: 94,
        summary:
          "Groups all modifications along the northern sector: the encircling dual carriageway bypass, the pedestrianisation of the central main road, the demolition of northern shops for a transit and commercial complex, and new countryside housing.",
        bullets: [
          {
            lead: "1. Perimeter Dual Carriageway:",
            text: "Circumscribes the town core, connecting eastern and western entry points to divert through-traffic."
          },
          {
            lead: "2. Pedestrian Thoroughfare:",
            text: "Central main road closed to vehicular traffic and designated ‘Pedestrians only’."
          },
          {
            lead: "3. Commercial Hub & NE Housing:",
            text: "Northern shops demolished for a bus station, shopping centre, and car park; new housing erected in the countryside."
          }
        ],
        excerpt:
          "“Regarding transport infrastructure and the northern sector, the current main road bisecting the town centre will be converted into a pedestrianised thoroughfare. To accommodate through vehicular traffic, a new dual carriageway will be constructed to circumscribe the entire urban core...”"
      },
      body2: {
        title: "Body 2: Southern Sector Amenities & Parkland Diminution",
        wordCount: 77,
        summary:
          "Groups all features in the southern half: retention of the southern shop row, preservation of existing residential housing, construction of a second new housing estate, diminution of parkland, and school access reconfiguration.",
        bullets: [
          {
            lead: "1. Southern Retail Preservation:",
            text: "Southern row of shops preserved intact, fronting onto the new pedestrianised walkway."
          },
          {
            lead: "2. SE Housing & Park Reduction:",
            text: "New residential estate erected east of existing housing, substantially reducing the park in size."
          },
          {
            lead: "3. South-Western School:",
            text: "Building preserved, but access road reconfigured to connect directly into the southern loop of the dual carriageway."
          }
        ],
        excerpt:
          "“Turning to the southern zone, the existing row of shops will be preserved intact alongside the residential neighborhood immediately to its south. In contrast, the south-eastern sector will undergo noticeable reconfiguration...”"
      }
    },
    {
      id: "functional",
      title: "Strategy B: Functional Grouping (Infrastructure & Commerce vs Housing & Recreation)",
      subtitle:
        "Body 1: Dual Carriageway, Pedestrian Mall & Commercial Hub • Body 2: Housing Expansion & Park Loss",
      badge: "Alternative",
      isRecommended: false,
      accentColor: "#ea580c",
      body1: {
        title: "Body 1: Civic & Commercial Infrastructure",
        wordCount: 90,
        summary:
          "Groups all transit and commercial features together: the circumscribing dual carriageway bypass, the pedestrianisation of the main road, the new bus station, shopping centre, car park, and school feeder road.",
        bullets: [
          {
            lead: "1. Road Network Overhaul:",
            text: "Perimeter ring road, pedestrianised high street, and upgraded school feeder road."
          },
          {
            lead: "2. Retail & Transit Complex:",
            text: "Northern shop demolition replaced by integrated bus station, shopping centre, and car park while southern shops remain."
          }
        ],
        excerpt:
          "“From an infrastructural perspective, the town’s transport network and commercial facilities will be substantially modernized through a perimeter bypass and a dedicated northern retail hub...”"
      },
      body2: {
        title: "Body 2: Residential Zones & Recreational Green Space",
        wordCount: 80,
        summary:
          "Groups all housing developments and natural environments: preserved southern housing, new north-east countryside housing, new south-east park housing, and the corresponding shrinkage of parkland.",
        bullets: [
          {
            lead: "1. Residential Expansion:",
            text: "Existing central housing preserved alongside two newly constructed residential estates (north-east and south-east)."
          },
          {
            lead: "2. Natural Land-Use Reduction:",
            text: "Open northern countryside is encroached upon and the south-eastern park undergoes marked diminution."
          }
        ],
        excerpt:
          "“Turning to residential and recreational land use, housing capacity will expand markedly into both rural countryside and existing municipal parkland...”"
      }
    }
  ],

  body1: {
    badge: "Step 06 / 08 • Body 1 — Transport Infrastructure & Northern Zone",
    heading: "Deconstructing Body Paragraph 1: Transport & Northern Zone Overhaul",
    subtitle:
      "Examine the analytical progression across Body 1: opening with the conversion of the central road to a pedestrian street, introducing the circumscribing dual carriageway bypass, reporting the demolition of northern shops for a transit and commercial complex, and detailing the north-eastern housing expansion into open countryside.",
    modelBadge: "Transport & North Zone",
    clusters: [
      {
        title: "1. Central Pedestrianisation & Circumscribing Bypass",
        badge: "Core Infrastructure",
        color: "#2563eb",
        highlightLabel: "Traffic Reorganisation:",
        highlightValue: "Main Road Pedestrianised • Outer Bypass Loop",
        analysisLabel: "Analytical Role:",
        analysisText:
          "Explains how through-traffic is redirected away from the settlement center onto an encircling dual carriageway, freeing the central east-west axis for pedestrian shoppers."
      },
      {
        title: "2. Demolition of Shops for Tripartite Commercial Hub",
        badge: "Commercial Overhaul",
        color: "#7c3aed",
        analysisLabel: "Key Phrasing:",
        analysisText:
          "“...the northern row of shops will be completely demolished to make way for a newly built bus station, shopping centre, and car park.” Grouping the three adjacent civic facilities highlights integrated multi-modal urban planning."
      },
      {
        title: "3. North-Eastern Countryside Housing Expansion",
        badge: "Greenfield Growth",
        color: "#d97706",
        analysisLabel: "Spatial Precision:",
        analysisText:
          "Locates the new residential development in what is currently open countryside north-east of the town centre, connected via a dedicated spur road off the dual carriageway."
      }
    ],
    blueprintTitle: "Band 9 Comparative Architecture for Body 1",
    sentenceBlueprint: [
      {
        step: 1,
        label: "Pedestrianisation & Outer Bypass Loop",
        quote:
          "“Regarding transport infrastructure and the northern sector, the current main road bisecting the town centre will be converted into a pedestrianised thoroughfare. To accommodate through vehicular traffic, a new dual carriageway will be constructed to circumscribe the entire urban core...”"
      },
      {
        step: 2,
        label: "Demolition & Replacement of Northern Shops",
        quote:
          "“Furthermore, the northern row of shops will be completely demolished to make way for a newly built bus station, shopping centre, and car park.”"
      },
      {
        step: 3,
        label: "Greenfield Countryside Housing",
        quote:
          "“North-east of this complex, on what is currently open countryside, a new housing development will be erected with dedicated road access.”"
      }
    ]
  },

  modelAnalysisHeading: "Town Development Map Analysis & Complete Band 9 Model Report",
  phrasingBankTitle: "Authentic Cartographic Linkers & Phrasing Bank (Anti-Mechanical Toolkit)",
  phrasingGroups: TASK1_DATA.processingGroups,
  modelAnswer: {
    wordCount: TASK1_DATA.modelReport.wordCount,
    paragraphs: TASK1_DATA.modelReport.paragraphs as Task1Lesson["modelAnswer"]["paragraphs"]
  },

  connectorsHeading: "Spatial Connectors & Cohesive Flow for Islip Development Maps",
  connectorsSubtitle:
    "Master spatial prepositions, directional signposts, and transformation linkers to establish seamless logical cohesion across comparative maps.",
  connectorBadgeLabel: "Map Transition Marker",
  connectors: TASK1_DATA.connectors
};
