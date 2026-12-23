import type { Task1Lesson } from "../../types/task1Universal";

export const CENTRAL_LIBRARY_MAPS_LESSON: Task1Lesson = {
  id: "task1-central-library-maps",
  title: "Central Library Floor Plan (20 Years Ago vs Today)",
  shortTitle: "Central Library (Maps)",
  questionType: "map",
  questionTypeLabel: "Floor Plans / Maps",
  examSource: "IELTS Academic Writing Task 1",
  isDemonstration: false,
  unit: "interior rooms & public facilities",
  promptText:
    "The diagram below shows the floor plan of a public library 20 years ago and how it looks now.\n\nSummarise the information by selecting and reporting the main features, and make comparisons where relevant.\n\nWrite at least 150 words.",
  originalScanImageUrl: "/materials/central-library-original.jpg",
  originalScanCaption:
    "Original Exam Scan • Central Library Floor Plan (20 Years Ago vs Today)",
  promptParameters: [
    { label: "Format", value: "Before / After Floor Plans (20 Years Ago vs Today)" },
    { label: "Macro Shift", value: "Traditional Book & Media Hall → Modern Multi-Use Digital Hub" },
    { label: "Unchanged Anchor", value: "Southern Central Entrance (Only Fixed Feature)" },
    { label: "Key Additions", value: "Storytelling & Sofas · Computer Room · Lecture Room · Self-Service · Café" }
  ],

  audio: {
    heading: "Listen First: Transforming Central Library Over Twenty Years",
    subtitle:
      "Play the audio briefing before revealing the floor plans. Listen for what stayed unchanged, what disappeared from the centre, and how every corner room was modernised.",
    sources: [],
    clueScript:
      "The two floor plans compare the interior layout of Central Library twenty years ago with how it is organised today. Overall, apart from the entrance at the bottom centre, the entire library has been redesigned from a traditional print and media repository into a more open, technology-driven community space featuring digital services, event rooms, and a café. In the centre of the building, the two circular tables and chairs have been completely removed to create an open walkway. On the left side, the top-left room that previously housed CDs, videos, and computer games has been expanded downward into a larger space for storytelling events and children's fiction books, complete with two sofas. Directly below it, the former adult fiction section now holds all reference books, while the bottom-left reading room for newspapers and magazines has been converted into a computer room. On the right side, the top-right children's books room has been turned into a lecture room. In the middle-right area, adult non-fiction books have been replaced by relocated adult fiction books alongside a new information desk and three self-service machines. Finally, the curved enquiry desk in the bottom-right corner has been enclosed and transformed into a café."
  },

  visual: {
    kind: "map",
    title: "Central Library — 20 Years Ago vs Today",
    imageUrl: "/materials/central-library-map.svg",
    imageAlt:
      "Architectural vector floor plans comparing Central Library 20 years ago with Central Library today",
    beforeLabel: "20 Years Ago",
    afterLabel: "Today",
    sourceBadge: "Vector Floor Plans • 7 Anchors"
  },

  featureGroups: [
    {
      id: "centre_and_west",
      label: "Body 1 (1–4: Centre & West Side)",
      color: "#1d4ed8",
      bgLight: "#eff6ff",
      borderColor: "#bfdbfe"
    },
    {
      id: "east_side",
      label: "Body 2 (5–7: East Side Redesign)",
      color: "#047857",
      bgLight: "#ecfdf5",
      borderColor: "#a7f3d0"
    }
  ],

  features: [
    {
      id: "central-open-space",
      number: "01",
      shortTitle: "Centre & Entrance",
      shortSubtitle: "Tables Removed → Open Hall",
      title: "Central Tables & Chairs Removed (Southern Entrance Unchanged)",
      category: "Central Clearing",
      groupId: "centre_and_west",
      color: "#0284c7",
      roleTag: "Centre · Cleared Space",
      description: "Entrance stays fixed; both central tables & chairs cleared for open space.",
      modelSentence:
        "“While the southern entrance has remained unchanged, the central tables and chairs have been removed to leave an open hall.”",
      grammaticalFocus: "Present perfect passive ('have been removed') + contrast ('While...').",
      examinerFocus: "Anchor Body 1 on the only unchanged feature (entrance) + cleared centre.",
      metrics: [
        { label: "20 Years Ago", value: "2 Round Tables & 16 Chairs" },
        { label: "Today", value: "Cleared Open Central Space" }
      ],
      visualRef: {
        kind: "map",
        pin: { left: "50%", top: "74%" },
        nowPin: { left: "50%", top: "24%" },
        highlight: { x: "42%", y: "56.7%", w: "16%", h: "37.1%" },
        beforeHighlight: { x: "42%", y: "12.4%", w: "16%", h: "29%", label: "Tables & Chairs" }
      }
    },
    {
      id: "northwest-storytelling-room",
      number: "02",
      shortTitle: "NW Storytelling Room",
      shortSubtitle: "CDs/Games → Expanded Kids + 2 Sofas",
      title: "North-West Room Expanded for Storytelling Events, Sofas & Children's Fiction",
      category: "North-West Expansion",
      groupId: "centre_and_west",
      color: "#16a34a",
      roleTag: "North-West · Enlarged",
      description: "CDs/videos/games replaced by larger storytelling & children's fiction room with 2 sofas.",
      modelSentence:
        "“In the north-west, the CD, video, and games room has been expanded into a storytelling and children's fiction space with two sofas.”",
      grammaticalFocus: "Expansion passive ('has been expanded into') + 'complete with two sofas'.",
      examinerFocus: "Mention BOTH replacement AND that the room physically grew downward.",
      metrics: [
        { label: "20 Years Ago", value: "CDs, Videos & Computer Games" },
        { label: "Today", value: "Storytelling, Children's Fiction & 2 Sofas" }
      ],
      visualRef: {
        kind: "map",
        pin: { left: "27%", top: "64.8%" },
        nowPin: { left: "27%", top: "12.2%" },
        highlight: { x: "12%", y: "56.2%", w: "30%", h: "17.1%" },
        beforeHighlight: { x: "12%", y: "6.7%", w: "30%", h: "11%", label: "CDs, Videos, Games" }
      }
    },
    {
      id: "midwest-reference-books",
      number: "03",
      shortTitle: "Mid-West Reference",
      shortSubtitle: "Adult Fiction → All Reference Books",
      title: "Middle-West Adult Fiction Replaced by All Reference Books",
      category: "Book Collection Shift",
      groupId: "centre_and_west",
      color: "#0d9488",
      roleTag: "Middle-West · Reallocated",
      description: "Former adult fiction area now houses all reference books (slightly narrower).",
      modelSentence:
        "“Directly below this room, the former adult fiction section now houses all reference books.”",
      grammaticalFocus: "Relative link ('Directly below...') + present simple ('now houses').",
      examinerFocus: "Connect this directly to Adult Fiction relocating across to the east side.",
      metrics: [
        { label: "20 Years Ago", value: "Adult Fiction Books" },
        { label: "Today", value: "All Reference Books" }
      ],
      visualRef: {
        kind: "map",
        pin: { left: "27%", top: "78.3%" },
        nowPin: { left: "27%", top: "25.7%" },
        highlight: { x: "12%", y: "73.3%", w: "30%", h: "10%" },
        beforeHighlight: { x: "12%", y: "17.6%", w: "30%", h: "16.2%", label: "Adult Fiction Books" }
      }
    },
    {
      id: "southwest-computer-room",
      number: "04",
      shortTitle: "SW Computer Room",
      shortSubtitle: "Reading Room → Computer Room",
      title: "South-West Reading Room Converted into a Computer Room",
      category: "Digital Modernisation",
      groupId: "centre_and_west",
      color: "#2563eb",
      roleTag: "South-West · Digital Upgrade",
      description: "Newspapers & magazines reading room replaced by a modern computer room.",
      modelSentence:
        "“In the south-west corner, the reading room for newspapers and magazines has been converted into a computer room.”",
      grammaticalFocus: "Conversion passive ('has been converted into').",
      examinerFocus: "Specify 'newspapers and magazines' to show sharp print-to-digital contrast.",
      metrics: [
        { label: "20 Years Ago", value: "Reading Room (Newspapers & Magazines)" },
        { label: "Today", value: "Computer Room" }
      ],
      visualRef: {
        kind: "map",
        pin: { left: "27%", top: "88.8%" },
        nowPin: { left: "27%", top: "39.3%" },
        highlight: { x: "12%", y: "83.3%", w: "30%", h: "11%" },
        beforeHighlight: { x: "12%", y: "33.8%", w: "30%", h: "11%", label: "Reading Room" }
      }
    },
    {
      id: "northeast-lecture-room",
      number: "05",
      shortTitle: "NE Lecture Room",
      shortSubtitle: "Children's Books → Lecture Room",
      title: "North-East Children's Books Room Turned into a Lecture Room",
      category: "Event Space Conversion",
      groupId: "east_side",
      color: "#7c3aed",
      roleTag: "North-East · Events",
      description: "Old children's books room repurposed as a dedicated lecture room.",
      modelSentence:
        "“On the eastern side, the north-east room once used for children's books has been turned into a lecture room.”",
      grammaticalFocus: "Reduced relative clause ('once used for...') + 'has been turned into'.",
      examinerFocus: "Note that children's books didn't vanish—fiction shifted to the NW room.",
      metrics: [
        { label: "20 Years Ago", value: "Children's Books Room" },
        { label: "Today", value: "Lecture Room" }
      ],
      visualRef: {
        kind: "map",
        pin: { left: "73%", top: "61.7%" },
        nowPin: { left: "73%", top: "12.2%" },
        highlight: { x: "58%", y: "56.2%", w: "30%", h: "11%" },
        beforeHighlight: { x: "58%", y: "6.7%", w: "30%", h: "11%", label: "Children's Books" }
      }
    },
    {
      id: "mideast-fiction-selfservice",
      number: "06",
      shortTitle: "Mid-East Self-Service",
      shortSubtitle: "Non-Fiction → Fiction + Info + 3 Kiosks",
      title: "Adult Fiction Relocated East with Information Desk & Self-Service Machines",
      category: "Automation & Relocation",
      groupId: "east_side",
      color: "#d97706",
      roleTag: "Middle-East · Automated",
      description: "Adult non-fiction replaced by relocated adult fiction, an information desk & 3 self-service machines.",
      modelSentence:
        "“Adult fiction books have been relocated to the former non-fiction zone, alongside an information desk and self-service machines.”",
      grammaticalFocus: "Relocation passive ('have been relocated to') + 'alongside'.",
      examinerFocus: "Name all 3 new elements here: adult fiction, information desk, self-service machines.",
      metrics: [
        { label: "20 Years Ago", value: "Adult Non-Fiction Books" },
        { label: "Today", value: "Adult Fiction + Info Desk + 3 Machines" }
      ],
      visualRef: {
        kind: "map",
        pin: { left: "73%", top: "75.2%" },
        nowPin: { left: "73%", top: "25.7%" },
        highlight: { x: "58%", y: "67.1%", w: "30%", h: "16.2%" },
        beforeHighlight: { x: "58%", y: "17.6%", w: "30%", h: "16.2%", label: "Adult Non-Fiction" }
      }
    },
    {
      id: "southeast-cafe",
      number: "07",
      shortTitle: "SE Enclosed Café",
      shortSubtitle: "Curved Enquiry Desk → Café",
      title: "South-East Curved Enquiry Desk Enclosed & Replaced by a Café",
      category: "Visitor Hospitality",
      groupId: "east_side",
      color: "#ea580c",
      roleTag: "South-East · Hospitality",
      description: "Open curved enquiry desk (tickets/returns) walled off and turned into a café.",
      modelSentence:
        "“Finally, the curved enquiry desk in the south-east corner has been enclosed and replaced by a café.”",
      grammaticalFocus: "Two-step passive ('has been enclosed and replaced by').",
      examinerFocus: "Highlight how tickets/returns moved to self-service, freeing this corner for a café.",
      metrics: [
        { label: "20 Years Ago", value: "Curved Enquiry Desk (Tickets/Returns)" },
        { label: "Today", value: "Enclosed Café" }
      ],
      visualRef: {
        kind: "map",
        pin: { left: "73%", top: "88.8%" },
        nowPin: { left: "73%", top: "39.3%" },
        highlight: { x: "58%", y: "83.3%", w: "30%", h: "11%" },
        beforeHighlight: { x: "58%", y: "33.8%", w: "30%", h: "11%", label: "Enquiry Desk" }
      }
    }
  ],

  mindmap: {
    title: "Central Library Floor Plan — One-Liner Strategic Map",
    badge: "Intro → Body 2 Blueprint",
    branches: [
      {
        id: "branch-intro-overview",
        title: "Intro & Overview (Paraphrase + Macro Shift)",
        badge: "Paragraphs 1–2",
        color: "#7c3aed",
        borderColor: "#ddd6fe",
        bgLight: "#f5f3ff",
        summary: "Paraphrase the 20-year comparison and capture the shift from traditional book/media hall to modern digital hub.",
        correlationNote: "Only the southern entrance stayed unchanged — every interior zone was reconfigured.",
        pieces: [
          {
            label: "Intro",
            value: "1 Sentence",
            detail: "Compare Central Library's layout 20 years ago with its present-day floor plan.",
            band9Application: "“The two floor plans compare the layout of Central Library twenty years ago with its current design.”"
          },
          {
            label: "Overview",
            value: "2 Pillars",
            detail: "Entrance stayed fixed; traditional print/media replaced by open space, digital tools, events & café.",
            band9Application: "“Overall, apart from the entrance, the library has been modernised into an open, digital community hub.”"
          }
        ]
      },
      {
        id: "branch-body1-west",
        title: "Body 1: Centre & West Side (4 Key Changes)",
        badge: "Paragraph 3",
        color: "#1d4ed8",
        borderColor: "#bfdbfe",
        bgLight: "#eff6ff",
        summary: "Clear the central tables first, then walk top-to-bottom down the left (western) wing.",
        correlationNote: "NW room expanded downward, narrowing the mid-west book aisle.",
        pieces: [
          {
            label: "Centre",
            value: "Cleared",
            detail: "Two central tables & chairs removed; southern entrance untouched.",
            band9Application: "“The central tables and chairs have been removed to create an open space.”"
          },
          {
            label: "North-West",
            value: "Expanded",
            detail: "CDs/videos/games → enlarged storytelling & children's fiction room + 2 sofas.",
            band9Application: "“The north-west media room has been enlarged for storytelling, children's fiction, and two sofas.”"
          },
          {
            label: "Mid-West",
            value: "Swapped",
            detail: "Adult fiction moved out → replaced by all reference books.",
            band9Application: "“Directly below, the former adult fiction area now holds all reference books.”"
          },
          {
            label: "South-West",
            value: "Digitalised",
            detail: "Newspapers & magazines reading room → computer room.",
            band9Application: "“The south-west reading room has been converted into a computer room.”"
          }
        ]
      },
      {
        id: "branch-body2-east",
        title: "Body 2: East Side Redesign (3 Key Changes)",
        badge: "Paragraph 4",
        color: "#047857",
        borderColor: "#a7f3d0",
        bgLight: "#ecfdf5",
        summary: "Walk top-to-bottom down the right (eastern) wing: lecture room, relocated fiction + automation, and café.",
        correlationNote: "Enquiry desk functions moved to mid-east self-service machines, freeing SE for a café.",
        pieces: [
          {
            label: "North-East",
            value: "Repurposed",
            detail: "Old children's books room → dedicated lecture room.",
            band9Application: "“The north-east children's books room has been turned into a lecture room.”"
          },
          {
            label: "Mid-East",
            value: "Automated",
            detail: "Adult non-fiction → relocated adult fiction + information desk + 3 self-service machines.",
            band9Application: "“Adult fiction has moved east beside a new information desk and self-service machines.”"
          },
          {
            label: "South-East",
            value: "Hospitality",
            detail: "Curved enquiry desk walled off and turned into a café.",
            band9Application: "“Finally, the curved enquiry desk in the south-east has been replaced by an enclosed café.”"
          }
        ]
      }
    ]
  },

  flashcards: [
    {
      id: 1,
      category: "Tense Control",
      badgeColor: "#1d4ed8",
      question: "Which TWO verb tenses are essential for a '20 Years Ago vs Today' map?",
      answerTitle: "Past Simple + Present Perfect Passive",
      bulletPoints: [
        "Describe 20 years ago in Past Simple ('occupied', 'stood', 'housed').",
        "Describe changes up to today in Present Perfect Passive ('has been converted into', 'have been removed', 'has been relocated')."
      ],
      band9Phrase: "“...the central tables and chairs have been removed, while the reading room has been converted into a computer room.”"
    },
    {
      id: 2,
      category: "Macro Overview",
      badgeColor: "#7c3aed",
      question: "What single feature remained unchanged, and what is the big-picture transformation?",
      answerTitle: "Fixed Entrance + Print/Media → Modern Multi-Use Hub",
      bulletPoints: [
        "Only the southern central entrance stayed in the exact same spot.",
        "Outdated media (CDs, videos, newspapers) and manual enquiry desks gave way to digital spaces, self-service kiosks, events rooms, and a café."
      ],
      band9Phrase: "“Overall, apart from the entrance, Central Library has been thoroughly modernised into a more open, technology-oriented community space.”"
    },
    {
      id: 3,
      category: "North-West Shift",
      badgeColor: "#16a34a",
      question: "What TWO things happened to the north-west room (formerly CDs, videos & computer games)?",
      answerTitle: "Replaced AND Physically Enlarged Downward",
      bulletPoints: [
        "CDs, videos, and computer games were removed.",
        "The room expanded southward to house storytelling events, children's fiction books, and two L-shaped sofas."
      ],
      band9Phrase: "“...the north-west room has been enlarged to accommodate storytelling events, children's fiction books, and two sofas.”"
    },
    {
      id: 4,
      category: "Book Relocation",
      badgeColor: "#0d9488",
      question: "Where did Adult Fiction books move, and what replaced them on the west side?",
      answerTitle: "Relocated West → East; Replaced by All Reference Books",
      bulletPoints: [
        "20 years ago: Adult fiction was on the middle-left and non-fiction on the middle-right.",
        "Today: All reference books occupy the middle-left, while adult fiction shifted across to the middle-right."
      ],
      band9Phrase: "“...adult fiction books have been relocated across the hall to the former non-fiction area, while all reference books now occupy their original western space.”"
    },
    {
      id: 5,
      category: "Automation Shift",
      badgeColor: "#d97706",
      question: "What replaced the curved Enquiry Desk (tickets, book returns) and where did those services go?",
      answerTitle: "Café in SE + Information Desk & Self-Service in Mid-East",
      bulletPoints: [
        "The curved south-east enquiry desk was walled off and turned into an enclosed café.",
        "Visitor assistance and checkouts shifted northward into a new information desk and three self-service machines."
      ],
      band9Phrase: "“...replacing the former enquiry desk's manual counter with an information desk and three self-service machines, freeing the south-east corner for a café.”"
    }
  ],

  vocabSectionTitle: "Interior Redesign, Relocation & Modernisation Lexicon",
  vocabSectionSubtitle: "High-precision Band 8–9 vocabulary for past-to-present building floor plans",
  vocabulary: [
    {
      word: "Thoroughly Modernised",
      phonetic: "/ˈθʌr.ə.li ˈmɒd.ə.naɪzd/",
      meaning: "Completely updated with modern facilities, layout, and technology.",
      example: "Over the past twenty years, Central Library has been thoroughly modernised."
    },
    {
      word: "Cleared to Create",
      phonetic: "/klɪəd tə kriˈeɪt/",
      meaning: "Emptied of furniture or obstacles to open up floor space.",
      example: "The central tables and chairs have been cleared to create an open walkway."
    },
    {
      word: "Expanded Southward",
      phonetic: "/ɪkˈspæn.dɪd ˈsaʊθ.wəd/",
      meaning: "Physically enlarged downward toward the southern section of a plan.",
      example: "The north-west room has been expanded southward to hold storytelling events and sofas."
    },
    {
      word: "Converted Into",
      phonetic: "/kənˈvɜː.tɪd ˈɪn.tuː/",
      meaning: "Changed in function from one type of room to a completely different one.",
      example: "The south-west reading room has been converted into a computer room."
    },
    {
      word: "Relocated Across",
      phonetic: "/ˌriː.ləʊˈkeɪ.tɪd əˈkrɒs/",
      meaning: "Moved from one side of a building to the opposite side.",
      example: "Adult fiction books have been relocated across the hall to the middle-right area."
    },
    {
      word: "Self-Service Automation",
      phonetic: "/ˌself ˈsɜː.vɪs ˌɔː.təˈmeɪ.ʃən/",
      meaning: "Automated kiosks allowing visitors to borrow and return items independently.",
      example: "Manual checkout duties shifted to three self-service machines along the eastern side."
    },
    {
      word: "Enclosed / Partitioned",
      phonetic: "/ɪnˈkləʊzd/",
      meaning: "Surrounded by walls and a doorway where an open counter previously stood.",
      example: "The curved enquiry desk has been enclosed and transformed into a café."
    },
    {
      word: "Repurposed As",
      phonetic: "/ˌriːˈpɜː.pəst æz/",
      meaning: "Adapted to serve a brand-new community or institutional function.",
      example: "The former children's books room in the north-east has been repurposed as a lecture room."
    },
    {
      word: "Traditional Repository",
      phonetic: "/trəˈdɪʃ.ən.əl rɪˈpɒz.ɪ.tər.i/",
      meaning: "A conventional building used mainly for storing physical books and media.",
      example: "The library evolved from a traditional print repository into an interactive community hub."
    },
    {
      word: "Remained Unchanged",
      phonetic: "/rɪˈmeɪnd ʌnˈtʃeɪndʒd/",
      meaning: "Stayed in the exact same location with zero structural alteration.",
      example: "Apart from the southern entrance, which has remained unchanged, every zone was redesigned."
    }
  ],

  introduction: {
    sample:
      "The two floor plans illustrate how the interior layout of Central Library has changed over a twenty-year period, from twenty years ago to the present day.",
    badge: "Crisp 1-Sentence Paraphrase · Past → Present",
    architectureTitle: "3-Element Floor Plan Introduction Architecture",
    elements: [
      {
        num: 1,
        label: "Visual Type",
        detail: "Upgrade 'diagram below' → 'The two floor plans illustrate...'."
      },
      {
        num: 2,
        label: "Subject",
        detail: "Paraphrase 'public library' → 'the interior layout of Central Library'."
      },
      {
        num: 3,
        label: "Time Span",
        detail: "Paraphrase '20 years ago and now' → 'over a twenty-year period, to the present day'."
      }
    ]
  },

  overview: {
    sample:
      "Overall, apart from the entrance at the bottom centre, Central Library has been thoroughly modernised from a traditional book and media hall into a more open, technology-driven community space. Outdated formats such as CDs, videos, and print newspapers have been removed to make way for digital computers, self-service kiosks, dedicated event rooms, and a café.",
    badge: "Fixed Anchor + Modernisation Shift",
    architectureTitle: "2-Pillar Past-to-Present Overview",
    pillars: [
      {
        num: 1,
        label: "Fixed Anchor vs Redesign",
        detail: "Only the southern entrance stayed fixed; the entire interior was reconfigured."
      },
      {
        num: 2,
        label: "Old → Modern Theme",
        detail: "CDs, videos, print reading room & manual desk → open hall, computers, self-service, events & café."
      }
    ]
  },

  groupingSubtitle:
    "Dividing Central Library cleanly into Body 1 (Centre + Western Wing) and Body 2 (Eastern Wing) gives a crisp, symmetrical top-to-bottom walkthrough with zero repetition.",
  groupingStrategies: [
    {
      id: "centre-west-vs-east",
      title: "Strategy A: Centre & West Side (Body 1) vs East Side (Body 2) — Recommended",
      subtitle: "Body 1: Open Centre, NW Storytelling, Mid-West Reference, SW Computer Room • Body 2: NE Lecture Room, Mid-East Fiction & Kiosks, SE Café",
      badge: "Band 9 Recommended",
      isRecommended: true,
      accentColor: "#16a34a",
      body1: {
        title: "Body 1: Central Clearing & Western Wing",
        wordCount: 88,
        summary: "Starts with the unchanged entrance and removed central tables, then traces the western side cleanly from north-west down to south-west.",
        bullets: [
          { lead: "Centre & Entrance", text: "Entrance fixed; both round tables & chairs removed for open floor space." },
          { lead: "NW → Mid-West", text: "CDs/videos/games expanded into storytelling, children's fiction & 2 sofas; adult fiction replaced by all reference books." },
          { lead: "South-West", text: "Reading room (newspapers & magazines) converted into a computer room." }
        ],
        excerpt:
          "Starting from the unchanged southern entrance, the two circular tables and chairs that once occupied the centre have been completely removed to create an open hall..."
      },
      body2: {
        title: "Body 2: Eastern Wing Modernisation & Automation",
        wordCount: 74,
        summary: "Walks down the eastern wing from north-east to south-east, linking relocated adult fiction, automated checkouts, and the new café.",
        bullets: [
          { lead: "North-East", text: "Former children's books room repurposed as a lecture room." },
          { lead: "Middle-East", text: "Adult non-fiction replaced by relocated adult fiction + information desk + 3 self-service machines." },
          { lead: "South-East", text: "Curved enquiry desk walled off and turned into an enclosed café." }
        ],
        excerpt:
          "Turning to the eastern side of the library, the north-east room previously housing children's books has been repurposed as a lecture room..."
      }
    },
    {
      id: "books-vs-facilities",
      title: "Strategy B: Book & Media Zones vs Visitor Services & Events",
      subtitle: "Body 1: Book Reorganisation & Media Removal • Body 2: New Community Rooms, Automation & Café",
      badge: "Alternative",
      accentColor: "#ea580c",
      body1: {
        title: "Body 1: Book & Media Reorganisation",
        wordCount: 72,
        summary: "Tracks every book and media collection (CDs/games removed, children's fiction shifted NW, adult fiction shifted east, reference books mid-west).",
        bullets: [
          { lead: "Removed Media", text: "CDs, videos, computer games, newspapers & magazines, and adult non-fiction removed." },
          { lead: "Shifted Collections", text: "Children's fiction moved NW; adult fiction moved west → east; all reference books now mid-west." }
        ],
        excerpt:
          "Significant changes have been made to how the library's collections are arranged..."
      },
      body2: {
        title: "Body 2: Visitor Services, Digital Tools & Events",
        wordCount: 74,
        summary: "Covers the cleared central hall, storytelling area with sofas, computer room, lecture room, information desk, 3 self-service kiosks, and café.",
        bullets: [
          { lead: "Digital & Automated", text: "New computer room (SW), information desk, and 3 self-service machines (mid-east)." },
          { lead: "Social & Events", text: "Cleared central space, storytelling sofas (NW), lecture room (NE), and enclosed café (SE)." }
        ],
        excerpt:
          "Alongside these collection shifts, visitor facilities have expanded markedly..."
      }
    }
  ],

  body1: {
    badge: "Body 1 — Central Clearing & Western Side",
    heading: "Deconstructing Body Paragraph 1: Centre & West Wing",
    subtitle: "Anchor on the unchanged entrance and cleared centre first, then move smoothly north-to-south down the left wing.",
    modelBadge: "Spatial Flow",
    clusters: [
      {
        title: "1. Centre & Entrance",
        badge: "Cleared Hall",
        color: "#0284c7",
        highlightLabel: "Central Shift",
        highlightValue: "2 Tables & Chairs Removed · Entrance Fixed",
        analysisLabel: "Opening Hook",
        analysisText: "Establishes the entrance as the fixed reference point and highlights the newly opened central space."
      },
      {
        title: "2. North-West Expansion",
        badge: "Enlarged Room",
        color: "#16a34a",
        highlightLabel: "NW Conversion",
        highlightValue: "CDs/Videos/Games → Storytelling + Children's Fiction + 2 Sofas",
        analysisLabel: "Scale + Content",
        analysisText: "Captures both the physical downward enlargement and the cosy family-oriented redesign."
      },
      {
        title: "3. Mid-West & South-West",
        badge: "Reference + Digital",
        color: "#2563eb",
        highlightLabel: "West Corridor",
        highlightValue: "Adult Fiction → Reference Books · Reading Room → Computer Room",
        analysisLabel: "Print → Digital",
        analysisText: "Links the narrowed mid-west reference zone cleanly to the digital computer room in the SW corner."
      }
    ],
    blueprintTitle: "3-Sentence Spatial Flow for Body 1",
    sentenceBlueprint: [
      {
        step: 1,
        label: "Fixed Entrance & Cleared Centre",
        quote: "“Starting from the unchanged southern entrance, the two circular tables and chairs that once occupied the centre have been completely removed to create an open hall.”"
      },
      {
        step: 2,
        label: "Expanded North-West Family Room",
        quote: "“On the western side, the north-west room previously housing CDs, videos, and computer games has been expanded southward into a larger space for storytelling events and children's fiction books, fitted with two sofas.”"
      },
      {
        step: 3,
        label: "Mid-West Reference & SW Computer Room",
        quote: "“Directly below it, the former adult fiction area now holds all reference books, while the south-west reading room for newspapers and magazines has been converted into a computer room.”"
      }
    ]
  },

  modelAnalysisHeading: "Central Library Analysis & Complete Band 9 Model Report",
  phrasingBankTitle: "Band 9 Past-to-Present Map Phrasing Bank",
  phrasingGroups: [
    {
      title: "Removal & Clearing Verbs",
      items: [
        "have been completely removed to create an open hall — crisp central clearing",
        "outdated formats such as CDs, videos, and print newspapers have been removed",
        "apart from the entrance at the bottom centre, which has remained unchanged"
      ]
    },
    {
      title: "Expansion & Conversion Verbs",
      items: [
        "has been expanded southward into a larger space for... fitted with two sofas",
        "has been converted into a computer room — sharp print-to-digital upgrade",
        "has been enclosed and replaced by a café — notes new walls around former curved counter"
      ]
    },
    {
      title: "Relocation & Automation Verbs",
      items: [
        "has been repurposed as a lecture room — elevated synonym for 'changed into'",
        "adult fiction books have been relocated across the hall to the former non-fiction zone",
        "accompanied by a new information desk and three self-service machines"
      ]
    }
  ],

  modelAnswer: {
    wordCount: 243,
    paragraphs: [
      {
        id: "intro",
        title: "Paragraph 1 — Introduction",
        wordCount: 26,
        badges: ["Clean Paraphrase", "20-Year Span", "Zero 'Below'"],
        text: "The two floor plans illustrate how the interior layout of Central Library has changed over a twenty-year period, from twenty years ago to the present day."
      },
      {
        id: "overview",
        title: "Paragraph 2 — Macro Overview",
        wordCount: 55,
        badges: ["Unchanged Entrance", "Digital Modernisation", "Zero Clutter"],
        text: "Overall, apart from the entrance at the bottom centre, Central Library has been thoroughly modernised from a traditional book and media hall into a more open, technology-driven community space. Outdated formats such as CDs, videos, and print newspapers have been removed to make way for digital computers, self-service kiosks, dedicated event rooms, and a café."
      },
      {
        id: "body1",
        title: "Paragraph 3 — Body 1 (Central Clearing & Western Side)",
        wordCount: 88,
        badges: ["Open Centre", "Expanded NW Room", "SW Computer Room"],
        text: "Starting from the unchanged southern entrance, the two circular tables and chairs that once occupied the centre have been completely removed to create an open hall. On the western side, the north-west room previously housing CDs, videos, and computer games has been expanded southward into a larger space for storytelling events and children's fiction books, fitted with two sofas. Directly below it, the former adult fiction area now holds all reference books, while the south-west reading room for newspapers and magazines has been converted into a computer room."
      },
      {
        id: "body2",
        title: "Paragraph 4 — Body 2 (Eastern Side Redesign)",
        wordCount: 74,
        badges: ["NE Lecture Room", "Relocated Fiction + Kiosks", "SE Enclosed Café"],
        text: "Turning to the eastern side of the library, the north-east room once used for children's books has been repurposed as a lecture room. Immediately south of this, adult non-fiction books have been replaced by relocated adult fiction books, alongside a newly installed information desk and three self-service machines. Finally, in the south-east corner, the curved enquiry desk that originally handled tickets and book returns has been walled off and transformed into an enclosed café."
      }
    ]
  },

  connectorsHeading: "Spatial & Past-to-Present Map Connectors",
  connectorsSubtitle: "Natural compass signposts and transformation transitions to link both floor plans smoothly.",
  connectorBadgeLabel: "Spatial Linker",
  connectors: [
    {
      phrase: "Overall, apart from the entrance,",
      purpose: "Highlights the single unchanged anchor before stating the macro redesign.",
      example: "Overall, apart from the entrance at the bottom centre, Central Library has been thoroughly modernised."
    },
    {
      phrase: "Starting from the unchanged southern entrance,",
      purpose: "Orients the reader cleanly inside Body 1 before walking through the building.",
      example: "Starting from the unchanged southern entrance, the two circular tables and chairs have been removed."
    },
    {
      phrase: "Directly below it,",
      purpose: "Chains adjacent rooms north-to-south without robotic coordinate lists.",
      example: "Directly below it, the former adult fiction area now holds all reference books."
    },
    {
      phrase: "Turning to the eastern side,",
      purpose: "Signals a crisp structural pivot from Body 1 (West) to Body 2 (East).",
      example: "Turning to the eastern side of the library, the north-east room has been repurposed as a lecture room."
    },
    {
      phrase: "Immediately south of this,",
      purpose: "Connects the north-east lecture room smoothly to the middle-east fiction & kiosk zone.",
      example: "Immediately south of this, adult non-fiction books have been replaced by relocated adult fiction books."
    },
    {
      phrase: "Finally, in the south-east corner,",
      purpose: "Closes Body 2 cleanly with the enquiry desk → café hospitality conversion.",
      example: "Finally, in the south-east corner, the curved enquiry desk has been walled off and transformed into a café."
    }
  ]
};
