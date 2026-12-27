import type {
  BodyParaStructure,
  BrainstormCard,
  CauseAndEffectChain,
  ClassroomChallengeData,
  ConsequenceItem,
  EvaluationArgument,
  FacultyAngle,
  FacultyDeeperItem,
  FluidVocabItem,
  FunctionalLinkerCategory,
  IdeaBankItem,
  PowerExpression,
  StrategicLinkerGroup,
  Task2Data,
  VocabItem
} from "../types";

export type {
  BodyParaStructure,
  BrainstormCard,
  CauseAndEffectChain,
  ClassroomChallengeData,
  ConsequenceItem,
  EvaluationArgument,
  FacultyAngle,
  FacultyDeeperItem,
  FluidVocabItem,
  FunctionalLinkerCategory,
  IdeaBankItem,
  PowerExpression,
  StrategicLinkerGroup,
  Task2Data,
  VocabItem
};

/* ==========================================================================
   STUDENT IDEA BANK: AGREE POINTS — WATCHING ON TV OR COMPUTER SCREEN
   ========================================================================== */
export const ADVANTAGES_IDEA_BANK: IdeaBankItem[] = [
  {
    id: "agree-1",
    badge: "Agree • 01 · Comfort and Practical Convenience",
    title: "Enjoying Performances From Home Without Travel or Crowds",
    mainIdea:
      "Watching concerts or theatre shows on television or a computer screen allows viewers to enjoy performances comfortably at home without travelling long distances or dealing with large crowds.",
    supportingReason:
      "Audiences avoid traffic delays, long queues, and unpredictable weather while retaining complete control over their seating, refreshments, and viewing environment.",
    example:
      "Working adults with busy schedules can watch an evening symphony broadcast online immediately after dinner without spending two hours commuting to a city-centre venue.",
    collocations: ["practical convenience", "viewing environment", "avoid traffic delays"]
  },
  {
    id: "agree-2",
    badge: "Agree • 02 · Lower Financial Cost",
    title: "Significant Savings on Tickets, Travel, and Refreshments",
    mainIdea:
      "Digital broadcasts and televised performances are far more affordable than attending major live events in person.",
    supportingReason:
      "High ticket prices, booking fees, transport fares, and overpriced venue refreshments often place live concerts beyond the budget of students and lower-income families.",
    example:
      "A family can watch a major international music festival through an inexpensive streaming subscription rather than spending hundreds of pounds on stadium tickets.",
    collocations: ["high ticket prices", "modest cost", "streaming subscription"]
  },
  {
    id: "agree-3",
    badge: "Agree • 03 · Clear Visual Angles and Sound Quality",
    title: "High-Definition Close-Ups and Balanced Audio",
    mainIdea:
      "Modern television broadcasts and online streams use multiple high-definition cameras and engineered audio feeds to deliver an unobstructed view of performers.",
    supportingReason:
      "In large stadiums or upper theatre balconies, live spectators frequently sit far from the stage and end up watching giant venue screens anyway.",
    example:
      "During a televised opera or classical recital, close-up camera shots reveal subtle facial expressions and instrumental techniques that distant seat-holders cannot see.",
    collocations: ["high-definition broadcasts", "unobstructed view", "close-up camera shots"]
  },
  {
    id: "agree-4",
    badge: "Agree • 04 · Global Accessibility and Inclusion",
    title: "Opening Cultural Events to Distant or Mobility-Limited Viewers",
    mainIdea:
      "Television and online platforms make world-class performances accessible to people who live far from major cultural centres or face physical mobility barriers.",
    supportingReason:
      "Geographic isolation, age, illness, or disability no longer prevent enthusiastic audiences from experiencing international concerts, ballets, and stage plays.",
    example:
      "Elderly residents or fans living in rural towns can watch live streams from London or Vienna that would otherwise be impossible to attend in person.",
    collocations: ["broader accessibility", "mobility limitations", "major cultural centres"]
  },
  {
    id: "agree-5",
    badge: "Agree • 05 · Flexible Timing and Replay Options",
    title: "Pausing, Rewinding, and Watching on Demand",
    mainIdea:
      "Watching performances on a computer or smart television allows viewers to pause, replay favourite segments, or watch at a convenient hour.",
    supportingReason:
      "Unlike live shows locked to a fixed evening schedule, recorded and streamed performances fit easily around shift work, childcare, and family commitments.",
    example:
      "Music students frequently replay recorded concert performances online to study complex solo passages and staging details closely.",
    collocations: ["convenient replay options", "fixed schedule", "watch on demand"]
  },
  {
    id: "agree-6",
    badge: "Agree • 06 · Personal Safety and Comfort",
    title: "Avoiding Overcrowding and Noise Fatigue",
    mainIdea:
      "Viewing performances at home eliminates concerns about venue overcrowding, late-night travel safety, and excessive volume levels.",
    supportingReason:
      "Some audiences—particularly parents with young children or individuals sensitive to loud environments—feel much more relaxed controlling volume in a private space.",
    example:
      "Listeners with hearing sensitivity can adjust headphone or speaker levels at home rather than enduring damaging sound levels inside crowded arenas.",
    collocations: ["venue overcrowding", "late-night travel", "private space"]
  }
];

/* ==========================================================================
   STUDENT IDEA BANK: DISAGREE POINTS — WHY LIVE ATTENDANCE IS IRREPLACEABLE
   ========================================================================== */
export const DISAGREE_POINTS_BANK: IdeaBankItem[] = [
  {
    id: "disagree-1",
    badge: "Disagree • 01 · Irreplaceable Live Atmosphere",
    title: "Shared Emotional Energy and Sensory Immersion",
    mainIdea:
      "Attending a live performance offers a shared emotional atmosphere and acoustic richness that no television or computer screen can replicate.",
    supportingReason:
      "Being physically present allows audiences to feel the natural resonance of live instruments and the immediate exchange of energy between performers and spectators.",
    example:
      "At a live orchestra performance or music concert, the collective reaction of the audience and the physical sound of the instruments create lasting memories that home broadcasts rarely match.",
    collocations: ["shared emotional atmosphere", "natural resonance", "collective reaction"]
  },
  {
    id: "disagree-2",
    badge: "Disagree • 02 · Sustaining Artists and Local Venues",
    title: "Vital Financial Support for Performers and Cultural Spaces",
    mainIdea:
      "In-person attendance provides essential income that sustains musicians, actors, stage technicians, and independent cultural venues.",
    supportingReason:
      "Online streaming platforms typically pay minimal royalties to performers, meaning ticket sales remain the primary revenue stream funding live tours and new productions.",
    example:
      "Independent music venues and regional theatres rely primarily on ticket-buying audiences to keep their doors open and nurture emerging talent.",
    collocations: ["ticket sales", "emerging talent", "independent music venues"]
  },
  {
    id: "disagree-3",
    badge: "Disagree • 03 · Genuine Social Connection",
    title: "Bringing Communities, Friends, and Families Together",
    mainIdea:
      "Going out to live events encourages meaningful social interaction and turns entertainment into a memorable shared outing rather than a solitary screen habit.",
    supportingReason:
      "Meeting friends before a show, applauding together, and discussing the performance afterwards strengthens friendships and local community life.",
    example:
      "Attending an outdoor summer concert or local theatre evening with friends creates shared cultural memories far richer than watching alone on a laptop.",
    collocations: ["shared cultural experiences", "meaningful social interaction", "solitary viewing"]
  },
  {
    id: "disagree-4",
    badge: "Disagree • 04 · Live Spontaneity and Uniqueness",
    title: "Unscripted Moments That Only Happen Once",
    mainIdea:
      "Every live performance is a unique, unrepeatable event shaped by real-time interaction between artists and the audience in the room.",
    supportingReason:
      "Improvised solos, direct remarks to the crowd, and unexpected encores make attending in person feel vivid and authentic in a way edited broadcasts lose.",
    example:
      "Jazz musicians and stand-up performers regularly adapt their timing and material directly in response to audience laughter and applause.",
    collocations: ["unrepeatable event", "real-time interaction", "authentic performance"]
  },
  {
    id: "disagree-5",
    badge: "Disagree • 05 · Undivided Attention Free From Distractions",
    title: "Full Focus Away From Household Interruptions and Notifications",
    mainIdea:
      "Stepping into a darkened theatre or concert hall encourages deep, uninterrupted concentration on the art itself.",
    supportingReason:
      "At home, viewers are constantly tempted to check messages, browse other tabs, or attend to household chores, fragmenting their appreciation of the performance.",
    example:
      "Audiences inside a quiet concert hall typically listen attentively from start to finish, whereas online viewers frequently pause or lose focus midway through a broadcast.",
    collocations: ["undivided attention", "household interruptions", "deep appreciation"]
  },
  {
    id: "disagree-6",
    badge: "Disagree • 06 · Supporting Local Hospitality Economies",
    title: "Generating Wider Economic Activity Around Cultural Districts",
    mainIdea:
      "Live events stimulate local restaurants, cafés, public transport, and hospitality businesses situated around theatres and concert halls.",
    supportingReason:
      "When residents go out for an evening show, spending extends beyond tickets into nearby dining and local services, keeping city centres lively at night.",
    example:
      "Theatre districts in major cities depend heavily on pre-show diners and concertgoers to sustain hundreds of nearby family-owned cafés and restaurants.",
    collocations: ["local hospitality", "cultural districts", "evening economy"]
  }
];

/* Export under canonical names + backward-compatible aliases */
export const DISADVANTAGES_IDEA_BANK = DISAGREE_POINTS_BANK;
export const AGREE_IDEA_BANK = ADVANTAGES_IDEA_BANK;
export const DISAGREE_IDEA_BANK = DISAGREE_POINTS_BANK;
export const CAUSES_IDEA_BANK = ADVANTAGES_IDEA_BANK;
export const EFFECTS_IDEA_BANK = DISAGREE_POINTS_BANK;

/* ==========================================================================
   FACULTY DEEPER PERSPECTIVES — AGREE VS DISAGREE
   ========================================================================== */
export const FACULTY_DEEPER_PROBLEMS: FacultyDeeperItem[] = [
  {
    name: "Democratising Elite Cultural Institutions",
    development:
      "Live cinema and online broadcasts from major opera houses and national theatres remove geographic and financial barriers that historically excluded working-class audiences."
  },
  {
    name: "Visual Precision vs Physical Distance",
    development:
      "In vast modern arenas, multi-camera television direction often provides a clearer visual perspective of performers than affordable rear-tier seats."
  },
  {
    name: "Inclusive Access for Disabled and Elderly Audiences",
    development:
      "Subtitles, adjustable audio, and comfortable home access allow elderly or mobility-impaired citizens to participate in major cultural moments."
  },
  {
    name: "Reducing Travel Emissions for Distant Fans",
    development:
      "Streaming international events eliminates the carbon footprint associated with long-distance flights or heavy car congestion around major venues."
  },
  {
    name: "Educational Value of Recorded Broadcasts",
    development:
      "Music and drama students benefit greatly from replaying high-resolution performances to study staging, acoustics, and technique."
  },
  {
    name: "Concession Role in Body 3",
    development:
      "In our 5-paragraph model essay, acknowledging affordability and global accessibility cleanly in Body 3 demonstrates balanced Band 9 judgement without contradicting our disagreement."
  }
];

export const FACULTY_DEEPER_SOLUTIONS: FacultyDeeperItem[] = [
  {
    name: "Collective Effervescence and Shared Emotion",
    development:
      "Sociologists note that sharing live music or theatre in a crowd produces a collective emotional intensity that solitary screen viewing cannot recreate."
  },
  {
    name: "The Economics of the Performing Arts",
    development:
      "Because digital streaming generates tiny per-play payouts, live ticket sales remain the economic backbone enabling touring bands, orchestras, and local theatres to survive."
  },
  {
    name: "Acoustic Depth and Full Sensory Presence",
    development:
      "Compressed digital audio played through laptop or television speakers flattens the natural dynamic range and physical resonance experienced inside a live hall."
  },
  {
    name: "Spontaneous Artist–Audience Feedback Loop",
    development:
      "Performers feed directly off live applause, silence, and audience energy—making each concert a genuinely living artistic exchange rather than passive consumption."
  },
  {
    name: "Countering Screen Fatigue and Social Isolation",
    development:
      "With modern work and communication already dominated by screens, attending live cultural events offers vital real-world social connection."
  },
  {
    name: "Formal Framing Note (Bodies 1 & 2)",
    development:
      "Keep the essay calm, natural, and strictly formal: avoid exaggerated phrases like 'screens kill art'—use measured academic phrasing such as 'no screen can replicate' and 'rely primarily on in-person attendance'."
  }
];

/* ==========================================================================
   CAUSAL CHAINS (LOGICAL ARGUMENT DEVELOPMENT PATHS)
   ========================================================================== */
export const CAUSE_AND_EFFECT_CHAINS: CauseAndEffectChain[] = [
  {
    id: "chain-a",
    title: "Body 1 Chain (Opinion — Disagree #1): Physical Presence → Live Atmosphere, Acoustics & Lasting Memories",
    subtitle: "Body 1 • Experiential Value",
    steps: [
      "Audiences attend a concert hall or theatre in person rather than viewing on a screen",
      "Spectators experience live acoustics, unscripted moments & genuine artist–audience energy",
      "Collective reactions among the crowd create an emotional intensity screens cannot replicate",
      "Live attendance produces memorable cultural experiences far richer than home broadcasts"
    ]
  },
  {
    id: "chain-b",
    title: "Body 2 Chain (Opinion — Disagree #2): In-Person Attendance → Social Connection & Sustaining the Arts",
    subtitle: "Body 2 • Social & Economic Value",
    steps: [
      "Attending live shows encourages people to share cultural outings with friends and communities",
      "Ticket sales generate essential revenue that online streaming royalties rarely replace",
      "Musicians, stage technicians & independent venues remain financially viable",
      "Regional theatres and music halls continue funding new productions & emerging talent"
    ]
  }
];

/* ==========================================================================
   FUNCTIONAL DISCOURSE LINKERS (FORMAL AGREE/DISAGREE 5-PARA BANK)
   ========================================================================== */
export const USEFUL_LINKERS_BY_FUNCTION: FunctionalLinkerCategory[] = [
  {
    purpose: "Rephrasing the Prompt & Stating Your Opinion (Intro)",
    expressions: [
      "Some people argue that attending live performances is no longer necessary because…",
      "Although watching events on television or a computer screen offers undeniable convenience, I largely disagree with this view.",
      "I strongly disagree with the claim that digital viewing provides a better overall experience than attending live performances."
    ]
  },
  {
    purpose: "Introducing Body 1 (Opinion — Main Reason 1)",
    expressions: [
      "The primary reason why live performances remain irreplaceable is the shared atmosphere and sensory immersion they provide.",
      "Being physically present in a concert hall or theatre allows audiences to experience…",
      "At a live orchestra performance or music concert, for example,…"
    ]
  },
  {
    purpose: "Bridging Smoothly to Body 2 (Opinion — Main Reason 2)",
    expressions: [
      "Beyond the immediate viewing experience, attending live events also plays a vital social and economic role.",
      "Concerts, plays, and recitals encourage people to… and financially support…",
      "Independent music venues and regional theatres, for instance, rely primarily on…"
    ]
  },
  {
    purpose: "Introducing Body 3 (Non-Opinion Side — Balanced Concession)",
    expressions: [
      "Admittedly, watching performances on television or a computer screen offers clear practical advantages in terms of cost and accessibility.",
      "Viewers can enjoy world-class productions from home without…",
      "For elderly residents, people with mobility limitations, or fans living far from major cultural centres,…"
    ]
  },
  {
    purpose: "Developing Clear Formal Explanations",
    expressions: [
      "…that watching a broadcast at home rarely matches.",
      "…that depend heavily on ticket sales rather than online streaming royalties.",
      "…while high-definition broadcasts provide clear close-up angles and convenient replay options."
    ]
  },
  {
    purpose: "Weighing Both Sides Naturally (Band 9 Nuance)",
    expressions: [
      "Although television and digital screens make performances more affordable and accessible from home, I largely disagree that…",
      "While digital broadcasts serve as a valuable supplement, they cannot fully substitute for…",
      "…ensures that attending performances in person remains deeply valuable."
    ]
  },
  {
    purpose: "Concluding & Restating Your Opinion",
    expressions: [
      "In conclusion, although television and digital screens make performances more affordable and accessible from home, I largely disagree that live attendance is no longer necessary.",
      "The irreplaceable atmosphere of being present, together with the vital social and financial support live audiences provide to artists, ensures that…",
      "Ultimately, screens can broaden access to the arts, yet they cannot replace the value of experiencing live performances in person."
    ]
  }
];

/* ==========================================================================
   MASTER TASK 2 DATA OBJECT — LIVE PERFORMANCES VS TV/COMPUTER SCREENS
   ========================================================================== */
export const TASK2_DATA: Task2Data = {
  id: "live-performances-vs-television-computer-screen-agree-disagree",
  taskType: "Opinion Essay (To What Extent Do You Agree or Disagree?)",
  title: "Live Performances vs Watching on Television or Computer Screens",
  questionText:
    "There is no longer any need to attend live performances, such as concerts or shows, as watching them on television or a computer screen offers a better experience.\n\nTo what extent do you agree or disagree?",
  audioUrl: "",
  timingSeconds: 180,

  sampleIntro:
    "Some people argue that attending live performances, such as concerts or theatre shows, is no longer necessary because watching them on television or a computer screen offers a superior experience. Although digital viewing provides clear practical convenience, I largely disagree with this view, as live attendance offers an irreplaceable atmosphere and provides vital social and financial support for the performing arts.",

  sampleConclusion:
    "In conclusion, although television and digital screens make performances more affordable and accessible from home, I largely disagree that live attendance is no longer necessary. The irreplaceable atmosphere of being present, together with the vital social and financial support live audiences provide to artists, ensures that attending performances in person remains deeply valuable.",

  recommendedPosition:
    "Follow the 5-Paragraph Opinion Architecture clearly: state that you largely disagree in the Introduction, devote Body 1 to irreplaceable live atmosphere & acoustics, devote Body 2 to social connection & financial support for artists/venues, concede cost & accessibility cleanly in Body 3 (Non-Opinion), and summarise all three pillars in the Conclusion.",

  strongestArgument:
    "Body 1 (Opinion — Disagree #1): Irreplaceable shared atmosphere, live acoustics & audience energy; Body 2 (Opinion — Disagree #2): Social bonding & vital ticket revenue sustaining performers and local venues; Body 3 (Non-Opinion — Agree): Clear convenience, affordability & global accessibility via screens.",

  introPlanningPoints: [
    "Sentence 1: Rephrase the refined prompt naturally in formal English ('Some people argue that attending live performances, such as concerts or theatre shows, is no longer necessary because watching them on television or a computer screen offers a superior experience.').",
    "Sentence 2: Declare your exact extent clearly ('Although digital viewing provides clear practical convenience, I largely disagree with this view, as live attendance offers an irreplaceable atmosphere and provides vital social and financial support for the performing arts.')."
  ],

  conclusionPlanningPoints: [
    "Sentence 1: Acknowledge Body 3's non-opinion point concisely ('although television and digital screens make performances more affordable and accessible from home') and restate your opinion clearly ('I largely disagree that live attendance is no longer necessary.').",
    "Sentence 2: Sum up Body 1 (irreplaceable atmosphere) and Body 2 (vital social and financial support for artists) cleanly with zero new ideas."
  ],

  classroomDiscussion: {
    question:
      "Notice the extreme wording in the prompt ('There is NO LONGER ANY NEED to attend live performances'): why does saying 'I largely disagree'—proving two strong reasons in Bodies 1–2 while conceding accessibility in Body 3—create a far stronger Band 9 essay?",
    followUps: [
      "What happens to the feeling of a concert or theatre show when you watch it alone on a laptop compared to sitting inside a live venue?",
      "If everyone stopped buying tickets and only watched streams, how would musicians, stage crews, and local theatres survive?",
      "Who genuinely benefits most from televised or online performances (for example, elderly viewers or rural residents)?"
    ],
    pedagogicalInsight:
      "In a 5-paragraph 'To what extent do you agree or disagree?' essay, keep Body 1 and Body 2 firmly on your opinion side (Disagree), place a fair, controlled concession in Body 3 (Agree), and sum up all main reasons in the Conclusion."
  },

  workbookTopSix: [
    "Shared Emotional Atmosphere & Live Acoustics",
    "Real-Time Energy Between Performers and Audience",
    "Shared Cultural Outings & Social Connection",
    "Ticket Revenue Sustaining Artists & Independent Venues",
    "Affordability & Practical Convenience of Screens (Non-Opinion)",
    "Global Accessibility for Elderly & Distant Viewers (Non-Opinion)"
  ],

  modelSentences: {
    positive:
      "Admittedly, watching performances on television or a computer screen provides clear practical advantages in terms of cost and accessibility.",
    balanced:
      "Although digital viewing provides clear practical convenience, I largely disagree with this view, as live attendance offers an irreplaceable atmosphere and provides vital social and financial support for the performing arts."
  },

  fiveMinutePlanningMap: {
    causes: [
      {
        id: "agree-1",
        label: "Comfort without travel or crowds",
        note: "Enjoy shows at home with zero commute or queues."
      },
      {
        id: "agree-2",
        label: "Much lower financial cost",
        note: "Avoid expensive tickets, booking fees & transport."
      },
      {
        id: "agree-3",
        label: "Clear close-ups & replay options",
        note: "High-definition angles & pause/rewind flexibility."
      },
      {
        id: "agree-4",
        label: "Wider global accessibility",
        note: "Reaches elderly, rural & mobility-limited audiences."
      }
    ],
    solutions: [
      {
        id: "disagree-1",
        label: "Irreplaceable live atmosphere",
        note: "Live acoustics, collective emotion & real-time energy."
      },
      {
        id: "disagree-2",
        label: "Sustaining artists & local venues",
        note: "Ticket sales fund musicians, crews & regional theatres."
      },
      {
        id: "disagree-3",
        label: "Shared social & cultural outings",
        note: "Strengthens friendships & community life beyond screens."
      },
      {
        id: "disagree-4",
        label: "Spontaneity & undivided focus",
        note: "Unique unscripted moments free from home distractions."
      }
    ],
    teachingRecommendation:
      "Follow the exact 5-Paragraph Opinion Format: INTRO (Rephrase + Opinion), BODY 1 (Opinion side: 1 main reason + support + example), BODY 2 (Opinion side: 1 main reason + support + example), BODY 3 (Non-opinion side: 1 main reason + support + example), CON (Sum-up all main reasons + restate opinion)."
  },

  causesIdeaBank: ADVANTAGES_IDEA_BANK,
  solutionsIdeaBank: DISAGREE_POINTS_BANK,

  /* ==========================================================================
     5-PARAGRAPH MANDATORY OPINION ARCHITECTURE (TO WHAT EXTENT AGREE/DISAGREE):
     - INTRO: Rephrase the question + opinion
     - BODY 1: On opinion side (1 main reason + supporting reasons + example)
     - BODY 2: On opinion side (1 main reason + supporting reasons + example)
     - BODY 3: Non-opinion side (1 main reason + supporting reasons + example)
     - CON: Sum-up all the main reasons + restate opinion
     ========================================================================== */
  bodyParagraphs: [
    {
      paraNumber: 1,
      side: "strong_opinion",
      title: "Body 1 (Opinion — Disagree #1): Irreplaceable Atmosphere & Sensory Immersion",
      theme: "Live Acoustics, Audience Energy & Shared Emotional Experience",
      mainReason:
        "The primary reason why attending live performances remains irreplaceable is the shared emotional atmosphere and sensory immersion that no screen can replicate.",
      supportingReasons:
        "Being physically present in a concert hall or theatre allows audiences to experience natural acoustics, spontaneous unscripted moments, and the immediate exchange of energy between performers and spectators.",
      example:
        "At a live orchestra performance or music concert, for example, the collective reaction of the audience and the physical resonance of the instruments create lasting memories that watching a broadcast at home rarely matches.",
      band9Snippet:
        "“Being physically present in a concert hall or theatre allows audiences to experience natural acoustics, spontaneous unscripted moments, and the immediate exchange of energy between performers and spectators.”"
    },
    {
      paraNumber: 2,
      side: "strong_opinion",
      title: "Body 2 (Opinion — Disagree #2): Social Connection & Sustaining the Performing Arts",
      theme: "Community Outings, Ticket Revenue & Emerging Talent",
      mainReason:
        "Beyond the experience itself, going out to live events plays an essential social and economic role by bringing communities together and sustaining the performing arts.",
      supportingReasons:
        "Concerts, plays, and recitals encourage people to step away from screens, share cultural outings with friends or family, and financially support musicians, stage technicians, and venues that depend heavily on ticket sales rather than modest streaming royalties.",
      example:
        "Independent music venues and regional theatres, for instance, rely primarily on in-person attendance to fund new productions and nurture emerging talent.",
      band9Snippet:
        "“Independent music venues and regional theatres, for instance, rely primarily on in-person attendance to fund new productions and nurture emerging talent.”"
    },
    {
      paraNumber: 3,
      side: "non_opinion",
      title: "Body 3 (Non-Opinion — Agree Side): Affordability, Convenience & Global Accessibility",
      theme: "Home Comfort, High-Definition Angles & Inclusive Access",
      mainReason:
        "Admittedly, watching performances on television or a computer screen provides clear practical advantages in terms of affordability and accessibility.",
      supportingReasons:
        "Viewers can enjoy major productions from home without paying high ticket prices or enduring crowded travel, while high-definition broadcasts offer unobstructed close-up angles and convenient replay options.",
      example:
        "For elderly residents, people with mobility limitations, or enthusiasts living far from major cultural centres, online livestreams make international concerts accessible at a modest cost.",
      band9Snippet:
        "“For elderly residents, people with mobility limitations, or enthusiasts living far from major cultural centres, online livestreams make international concerts accessible at a modest cost.”"
    }
  ],

  // 18 Natural, Formal Band 9 Vocabulary Items for Live Performances & Media
  vocabList: [
    {
      word: "Live Performances",
      definition: "Concerts, plays, recitals, or shows presented in person before a physical audience.",
      phonetic: "/laɪv pəˈfɔː.mən.sɪz/",
      term: "Live Performances",
      meaning: "Music concerts, stage plays, or shows performed directly in front of an audience.",
      example: "Some people argue that attending live performances is no longer necessary.",
      sampleSentence: "Some people argue that attending live performances is no longer necessary.",
      collocations: ["attend live performances", "performing arts", "in-person attendance"]
    },
    {
      word: "Superior Experience",
      definition: "A noticeably higher-quality or more enjoyable encounter than an alternative.",
      phonetic: "/suːˈpɪə.ri.ər ɪkˈspɪə.ri.əns/",
      term: "Superior Experience",
      meaning: "A better overall experience compared with another option.",
      example: "Critics claim that watching shows on a screen offers a superior experience.",
      sampleSentence: "Critics claim that watching shows on a screen offers a superior experience.",
      collocations: ["offer a superior experience", "viewing experience", "cultural experience"]
    },
    {
      word: "Shared Emotional Atmosphere",
      definition: "The collective excitement and emotional connection felt by spectators gathered together.",
      phonetic: "/ʃeəd ɪˈməʊ.ʃən.əl ˈæt.mə.sfɪər/",
      term: "Shared Emotional Atmosphere",
      meaning: "The special feeling of excitement shared by a whole crowd in one room.",
      example: "Live concerts provide a shared emotional atmosphere that no screen can replicate.",
      sampleSentence: "Live concerts provide a shared emotional atmosphere that no screen can replicate.",
      collocations: ["shared emotional atmosphere", "collective reaction", "irreplaceable atmosphere"]
    },
    {
      word: "Sensory Immersion",
      definition: "Being fully surrounded by the live sights, sounds, and physical presence of a performance.",
      phonetic: "/ˈsen.sər.i ɪˈmɜː.ʃən/",
      term: "Sensory Immersion",
      meaning: "Feeling completely absorbed in the sound, sight, and energy around you.",
      example: "Live theatre offers a level of sensory immersion that television cannot match.",
      sampleSentence: "Live theatre offers a level of sensory immersion that television cannot match.",
      collocations: ["sensory immersion", "physically present", "natural acoustics"]
    },
    {
      word: "Natural Acoustics",
      definition: "The authentic, unedited sound quality produced by instruments and voices inside a live venue.",
      phonetic: "/ˈnætʃ.ər.əl əˈkuː.stɪks/",
      term: "Natural Acoustics",
      meaning: "The real, live sound quality of voices and instruments inside a hall.",
      example: "Concert halls allow audiences to appreciate natural acoustics and subtle instrumental detail.",
      sampleSentence: "Concert halls allow audiences to appreciate natural acoustics and subtle instrumental detail.",
      collocations: ["natural acoustics", "physical resonance", "concert hall"]
    },
    {
      word: "Spontaneous Unscripted Moments",
      definition: "Unplanned interactions, improvisations, or reactions that happen naturally during a live show.",
      phonetic: "/spɒnˈteɪ.ni.əs ʌnˈskrɪp.tɪd ˈməʊ.mənts/",
      term: "Spontaneous Unscripted Moments",
      meaning: "Unexpected, genuine moments that happen naturally only during a live event.",
      example: "Live audiences enjoy spontaneous unscripted moments that edited recordings often lose.",
      sampleSentence: "Live audiences enjoy spontaneous unscripted moments that edited recordings often lose.",
      collocations: ["spontaneous unscripted moments", "exchange of energy", "unrepeatable event"]
    },
    {
      word: "Collective Reaction",
      definition: "The unified emotional response—such as applause, laughter, or hush—of a live crowd.",
      phonetic: "/kəˈlek.tɪv riˈæk.ʃən/",
      term: "Collective Reaction",
      meaning: "The shared response of everyone in the audience reacting together.",
      example: "The collective reaction of the audience makes a live concert deeply memorable.",
      sampleSentence: "The collective reaction of the audience makes a live concert deeply memorable.",
      collocations: ["collective reaction", "audience engagement", "lasting memories"]
    },
    {
      word: "Physical Resonance",
      definition: "The tangible vibration and depth of live sound felt inside a music venue.",
      phonetic: "/ˈfɪz.ɪ.kəl ˈrez.ə.nəns/",
      term: "Physical Resonance",
      meaning: "The deep vibration of live music that you can physically feel in the air.",
      example: "Home speakers rarely capture the physical resonance of a live orchestra.",
      sampleSentence: "Home speakers rarely capture the physical resonance of a live orchestra.",
      collocations: ["physical resonance", "live orchestra", "acoustic richness"]
    },
    {
      word: "Sustaining the Performing Arts",
      definition: "Providing ongoing financial and cultural support so music, theatre, and dance can thrive.",
      phonetic: "/səˈsteɪ.nɪŋ ðə pəˈfɔː.mɪŋ ɑːts/",
      term: "Sustaining the Performing Arts",
      meaning: "Keeping musicians, theatres, and live arts financially alive and active.",
      example: "Going out to live events plays an essential role in sustaining the performing arts.",
      sampleSentence: "Going out to live events plays an essential role in sustaining the performing arts.",
      collocations: ["sustaining the performing arts", "vital financial support", "cultural vitality"]
    },
    {
      word: "Shared Cultural Outings",
      definition: "Social trips taken with friends or family to attend artistic or musical events.",
      phonetic: "/ʃeəd ˈkʌl.tʃər.əl ˈaʊ.tɪŋz/",
      term: "Shared Cultural Outings",
      meaning: "Going out together with friends or family to enjoy concerts or theatre.",
      example: "Concerts and plays encourage people to enjoy shared cultural outings away from screens.",
      sampleSentence: "Concerts and plays encourage people to enjoy shared cultural outings away from screens.",
      collocations: ["shared cultural outings", "step away from screens", "social connection"]
    },
    {
      word: "Streaming Royalties",
      definition: "Small financial payments artists receive when their work is played on digital platforms.",
      phonetic: "/ˈstriː.mɪŋ ˈrɔɪ.əl.tiz/",
      term: "Streaming Royalties",
      meaning: "The modest money performers earn from online views or digital streams.",
      example: "Many musicians depend heavily on ticket sales rather than modest streaming royalties.",
      sampleSentence: "Many musicians depend heavily on ticket sales rather than modest streaming royalties.",
      collocations: ["modest streaming royalties", "depend heavily on ticket sales", "primary revenue"]
    },
    {
      word: "Independent Music Venues",
      definition: "Locally operated concert halls and clubs not owned by multinational entertainment groups.",
      phonetic: "/ˌɪn.dɪˈpen.dənt ˈmjuː.zɪk ˈven.juːz/",
      term: "Independent Music Venues",
      meaning: "Smaller local music halls and theatres run independently in a community.",
      example: "Independent music venues rely primarily on in-person attendance to stay open.",
      sampleSentence: "Independent music venues rely primarily on in-person attendance to stay open.",
      collocations: ["independent music venues", "regional theatres", "in-person attendance"]
    },
    {
      word: "Nurture Emerging Talent",
      definition: "To provide new artists with the stage experience and income needed to develop their careers.",
      phonetic: "/ˈnɜː.tʃər ɪˈmɜː.dʒɪŋ ˈtæl.ənt/",
      term: "Nurture Emerging Talent",
      meaning: "Support young or newly starting musicians and actors as they grow.",
      example: "Regional theatres rely on ticket buyers to fund new productions and nurture emerging talent.",
      sampleSentence: "Regional theatres rely on ticket buyers to fund new productions and nurture emerging talent.",
      collocations: ["nurture emerging talent", "fund new productions", "live performers"]
    },
    {
      word: "High-Definition Broadcasts",
      definition: "Sharp, detailed television or internet transmissions filmed with multiple professional cameras.",
      phonetic: "/haɪ ˌdef.ɪˈnɪʃ.ən ˈbrɔːd.kɑːsts/",
      term: "High-Definition Broadcasts",
      meaning: "Very clear, detailed TV or online video streams of live shows.",
      example: "High-definition broadcasts offer unobstructed close-up angles of performers on stage.",
      sampleSentence: "High-definition broadcasts offer unobstructed close-up angles of performers on stage.",
      collocations: ["high-definition broadcasts", "unobstructed close-up angles", "online livestreams"]
    },
    {
      word: "Unobstructed Close-Up Angles",
      definition: "Clear, zoomed-in camera views of performers without anyone blocking the line of sight.",
      phonetic: "/ˌʌn.əbˈstrʌk.tɪd ˈkləʊs ʌp ˈæŋ.ɡəlz/",
      term: "Unobstructed Close-Up Angles",
      meaning: "Clear, close camera views of artists on stage with nothing in the way.",
      example: "Digital broadcasts provide unobstructed close-up angles and convenient replay options.",
      sampleSentence: "Digital broadcasts provide unobstructed close-up angles and convenient replay options.",
      collocations: ["unobstructed close-up angles", "convenient replay options", "camera perspective"]
    },
    {
      word: "Mobility Limitations",
      definition: "Physical health or age-related difficulties that make travelling to venues challenging.",
      phonetic: "/məʊˈbɪl.ə.ti ˌlɪm.ɪˈteɪ.ʃənz/",
      term: "Mobility Limitations",
      meaning: "Physical difficulties that make it hard for someone to travel or sit in crowded venues.",
      example: "Online streams help people with mobility limitations enjoy international concerts from home.",
      sampleSentence: "Online streams help people with mobility limitations enjoy international concerts from home.",
      collocations: ["people with mobility limitations", "elderly residents", "accessible from home"]
    },
    {
      word: "Major Cultural Centres",
      definition: "Large cities hosting prominent symphony halls, theatres, and international concert tours.",
      phonetic: "/ˈmeɪ.dʒər ˈkʌl.tʃər.əl ˈsen.təz/",
      term: "Major Cultural Centres",
      meaning: "Big cities where major concerts, operas, and stage shows usually take place.",
      example: "Fans living far from major cultural centres benefit greatly from online livestreams.",
      sampleSentence: "Fans living far from major cultural centres benefit greatly from online livestreams.",
      collocations: ["far from major cultural centres", "international concerts", "broader accessibility"]
    },
    {
      word: "Modest Cost",
      definition: "A reasonable, affordable price accessible to ordinary households.",
      phonetic: "/ˈmɒd.ɪst kɒst/",
      term: "Modest Cost",
      meaning: "A low, affordable price that most people can comfortably pay.",
      example: "Online livestreams make international performances accessible at a modest cost.",
      sampleSentence: "Online livestreams make international performances accessible at a modest cost.",
      collocations: ["at a modest cost", "high ticket prices", "affordable access"]
    }
  ],

  vocabHunt: [
    "live performances",
    "superior experience",
    "shared emotional atmosphere",
    "sensory immersion",
    "natural acoustics",
    "spontaneous unscripted moments",
    "collective reaction",
    "physical resonance",
    "sustaining the performing arts",
    "shared cultural outings",
    "streaming royalties",
    "independent music venues",
    "nurture emerging talent",
    "high-definition broadcasts",
    "unobstructed close-up angles",
    "mobility limitations",
    "major cultural centres",
    "modest cost"
  ],

  connectorsTier: {
    sTier: [
      "Although digital viewing provides clear practical convenience, I largely disagree with this view, as…",
      "The primary reason why attending live performances remains irreplaceable is…",
      "Beyond the experience itself, going out to live events plays an essential social and economic role…",
      "Admittedly, watching performances on television or a computer screen provides clear practical advantages…"
    ],
    aTier: [
      "Being physically present in a concert hall or theatre allows audiences to experience…",
      "In conclusion, although television and digital screens make performances more affordable and accessible from home, I largely disagree that…",
      "The irreplaceable atmosphere of being present, together with the vital social and financial support…",
      "…create lasting memories that watching a broadcast at home rarely matches."
    ],
    bTier: [
      "At a live orchestra performance or music concert, for example,…",
      "Independent music venues and regional theatres, for instance, rely primarily on…",
      "For elderly residents, people with mobility limitations, or enthusiasts living far from major cultural centres,…"
    ]
  },

  strategicLinkers: [
    {
      zone: "Zone 1: Introduction — Rephrase Question + Clear Opinion",
      badge: "Opening Stance",
      placementRule:
        "Rephrase the prompt naturally in Sentence 1, then state your exact extent ('I largely disagree') and preview BOTH opinion reasons in Sentence 2.",
      items: [
        {
          phrase: "Some people argue that attending live performances… is no longer necessary because…",
          functionDesc: "Clean, formal paraphrase establishing the claim without copying prompt wording.",
          example:
            "Some people argue that attending live performances, such as concerts or theatre shows, is no longer necessary because watching them on television or a computer screen offers a superior experience."
        },
        {
          phrase: "Although digital viewing provides…, I largely disagree with this view, as…",
          functionDesc: "Clear Band 9 opinion statement answering 'To what extent?' with measured balance.",
          example:
            "Although digital viewing provides clear practical convenience, I largely disagree with this view, as live attendance offers an irreplaceable atmosphere and provides vital social and financial support for the performing arts."
        }
      ]
    },
    {
      zone: "Zone 2: Body 1 — Opinion Side (#1: Irreplaceable Atmosphere)",
      badge: "Opinion Pillar 1",
      placementRule:
        "Focus Body 1 strictly on the experiential advantage of being physically present—live acoustics, unscripted moments, and shared audience energy.",
      items: [
        {
          phrase: "The primary reason why attending live performances remains irreplaceable is…",
          functionDesc: "Direct, authoritative topic sentence opening Body Paragraph 1.",
          example:
            "The primary reason why attending live performances remains irreplaceable is the shared emotional atmosphere and sensory immersion that no screen can replicate."
        },
        {
          phrase: "At a live orchestra performance or music concert, for example,…",
          functionDesc: "Natural, formal real-world example illustrating acoustic resonance and collective emotion.",
          example:
            "At a live orchestra performance or music concert, for example, the collective reaction of the audience and the physical resonance of the instruments create lasting memories that watching a broadcast at home rarely matches."
        }
      ]
    },
    {
      zone: "Zone 3: Body 2 — Opinion Side (#2: Social & Economic Role)",
      badge: "Opinion Pillar 2",
      placementRule:
        "Bridge cleanly from Body 1 ('Beyond the experience itself,') into social outings and the financial survival of performers and local venues.",
      items: [
        {
          phrase: "Beyond the experience itself, going out to live events plays an essential social and economic role…",
          functionDesc: "Cohesive transition moving from audience emotion to community & artistic sustainability.",
          example:
            "Beyond the experience itself, going out to live events plays an essential social and economic role by bringing communities together and sustaining the performing arts."
        },
        {
          phrase: "Independent music venues and regional theatres, for instance, rely primarily on…",
          functionDesc: "Concrete institutional example showing why ticket buyers matter.",
          example:
            "Independent music venues and regional theatres, for instance, rely primarily on in-person attendance to fund new productions and nurture emerging talent."
        }
      ]
    },
    {
      zone: "Zone 4: Body 3 — Non-Opinion Side (Balanced Concession)",
      badge: "Non-Opinion Concession",
      placementRule:
        "Open Body 3 with 'Admittedly,' to present the opposing view fairly (cost, comfort, close-up angles, accessibility) without undermining your main stance.",
      items: [
        {
          phrase: "Admittedly, watching performances on television or a computer screen provides clear practical advantages…",
          functionDesc: "Textbook formal concession marker signalling Body 3 cleanly.",
          example:
            "Admittedly, watching performances on television or a computer screen provides clear practical advantages in terms of affordability and accessibility."
        },
        {
          phrase: "For elderly residents, people with mobility limitations, or enthusiasts living far from…",
          functionDesc: "Inclusive, realistic example proving genuine understanding of the opposing view.",
          example:
            "For elderly residents, people with mobility limitations, or enthusiasts living far from major cultural centres, online livestreams make international concerts accessible at a modest cost."
        }
      ]
    },
    {
      zone: "Zone 5: Conclusion — Sum-Up All Main Reasons + Restate Opinion",
      badge: "Final Verdict",
      placementRule:
        "Summarise Body 3's accessibility briefly, restate 'I largely disagree', and unite Body 1 and Body 2 in one polished closing sentence.",
      items: [
        {
          phrase: "In conclusion, although television and digital screens make…, I largely disagree that…",
          functionDesc: "Mirrors your Introduction stance smoothly in fresh formal phrasing.",
          example:
            "In conclusion, although television and digital screens make performances more affordable and accessible from home, I largely disagree that live attendance is no longer necessary."
        },
        {
          phrase: "The irreplaceable atmosphere of being present, together with…, ensures that…",
          functionDesc: "Crisp final synthesis uniting all main reasons cleanly without new ideas.",
          example:
            "The irreplaceable atmosphere of being present, together with the vital social and financial support live audiences provide to artists, ensures that attending performances in person remains deeply valuable."
        }
      ]
    }
  ],

  // 14 Natural Formal Academic Collocations
  powerExpressions: [
    {
      expression: "Offers a superior experience",
      meaning: "Formal academic paraphrase of 'is better to see'.",
      example: "Some contend that digital viewing offers a superior experience to attending in person."
    },
    {
      expression: "Shared emotional atmosphere",
      meaning: "The collective feeling and energy shared by people present at a live venue.",
      example: "Live concerts offer a shared emotional atmosphere that no screen can replicate."
    },
    {
      expression: "Natural acoustics",
      meaning: "Authentic live sound produced by voices and instruments inside a hall.",
      example: "Concert halls allow listeners to experience natural acoustics first-hand."
    },
    {
      expression: "Exchange of energy",
      meaning: "Two-way live responsiveness between stage performers and their audience.",
      example: "Live shows thrive on the immediate exchange of energy between performers and spectators."
    },
    {
      expression: "Collective reaction",
      meaning: "Unified emotional response of a crowd applauding or reacting together.",
      example: "The collective reaction of the audience makes live attendance uniquely memorable."
    },
    {
      expression: "Physical resonance",
      meaning: "Tangible acoustic depth felt directly from live musical instruments.",
      example: "Broadcast speakers rarely capture the physical resonance of a live orchestra."
    },
    {
      expression: "Sustaining the performing arts",
      meaning: "Keeping live music, theatre, and cultural institutions financially viable.",
      example: "Ticket-buying audiences play a vital role in sustaining the performing arts."
    },
    {
      expression: "Shared cultural outings",
      meaning: "Social visits to concerts or theatres enjoyed with friends or family.",
      example: "Live events encourage people to step away from screens for shared cultural outings."
    },
    {
      expression: "Modest streaming royalties",
      meaning: "Small per-view revenues generated from online broadcasts or streaming services.",
      example: "Many performers rely on live ticket sales rather than modest streaming royalties."
    },
    {
      expression: "Nurture emerging talent",
      meaning: "Help new artists gain stage experience and grow their careers.",
      example: "Regional theatres rely on live audiences to nurture emerging talent."
    },
    {
      expression: "High-definition broadcasts",
      meaning: "Sharp multi-camera television or online transmissions of performances.",
      example: "High-definition broadcasts offer unobstructed close-up angles of performers."
    },
    {
      expression: "Convenient replay options",
      meaning: "Ability to pause, rewind, or re-watch a performance on demand.",
      example: "Digital platforms provide clear audio and convenient replay options."
    },
    {
      expression: "Mobility limitations",
      meaning: "Physical conditions making travel to crowded venues difficult.",
      example: "Livestreams widen access for elderly viewers and people with mobility limitations."
    },
    {
      expression: "At a modest cost",
      meaning: "For an affordable, reasonable fee accessible to most households.",
      example: "Online streams bring international concerts into homes at a modest cost."
    }
  ],

  // 4 Guided Brainstorm Cards
  brainstormCards: [
    {
      id: "card-1",
      stepNum: 1,
      badge: "Body 1 • Opinion Side (Disagree #1)",
      title: "What Does a Live Concert or Show Offer That a Screen Cannot Match?",
      question:
        "Why do audiences still pay to sit in a concert hall or theatre even when high-definition videos are available at home?",
      thinkingLens:
        "Think about sensory and emotional factors: natural acoustics, physical resonance of instruments, unscripted moments, and the shared reaction of a live crowd.",
      selfCheck:
        "Did you use natural formal phrases such as 'shared emotional atmosphere', 'natural acoustics', and 'collective reaction'?",
      idea:
        "Being physically present in a concert hall or theatre offers natural acoustics, spontaneous unscripted moments, and a shared emotional atmosphere between performers and spectators that home broadcasts rarely match.",
      promptInsight:
        "Powers Body Paragraph 1 (Opinion — Main Reason 1) cleanly in formal IELTS English.",
      collocations: ["shared emotional atmosphere", "natural acoustics", "physical resonance"],
      example:
        "A live orchestra performance or concert where crowd energy and acoustic depth create lasting memories."
    },
    {
      id: "card-2",
      stepNum: 2,
      badge: "Body 2 • Opinion Side (Disagree #2)",
      title: "How Does Attending Live Events Support Communities and Performers?",
      question:
        "Beyond personal enjoyment, what social and economic value would be lost if everyone watched shows only on screens?",
      thinkingLens:
        "Connect TWO linked effects: (1) shared social outings away from screens; (2) ticket sales sustaining musicians, stage technicians, and independent venues.",
      selfCheck:
        "Did you contrast live ticket sales with modest streaming royalties and mention local venues nurturing emerging talent?",
      idea:
        "Going out to live shows encourages shared cultural outings and provides essential ticket revenue that independent music venues and regional theatres need to fund productions and nurture emerging talent.",
      promptInsight:
        "Powers Body Paragraph 2 (Opinion — Main Reason 2), lifting your argument beyond purely personal preference.",
      collocations: ["sustaining the performing arts", "streaming royalties", "nurture emerging talent"],
      example:
        "Independent music venues and regional theatres relying primarily on in-person attendance to survive."
    },
    {
      id: "card-3",
      stepNum: 3,
      badge: "Body 3 • Non-Opinion Side (Agree Concession)",
      title: "When Is Watching on Television or a Computer Screen Genuinely Better?",
      question:
        "What valid practical reasons explain why many viewers prefer watching performances on television or online?",
      thinkingLens:
        "Think about affordability (avoiding high ticket prices & travel), high-definition close-up angles, replay options, and accessibility for elderly, rural, or mobility-limited audiences.",
      selfCheck:
        "Did you introduce this paragraph clearly with 'Admittedly,' so it stays a controlled concession rather than contradicting your stance?",
      idea:
        "Watching on television or a computer screen saves money and travel effort, provides clear close-up camera angles and replay options, and makes international concerts accessible to elderly, rural, or mobility-limited viewers.",
      promptInsight:
        "Forms Body Paragraph 3 (Non-Opinion Side) for mature Band 9 balance.",
      collocations: ["high-definition broadcasts", "mobility limitations", "modest cost"],
      example:
        "Online livestreams allowing fans far from major cultural centres to watch international concerts affordably."
    },
    {
      id: "card-4",
      stepNum: 4,
      badge: "Exam Strategy • 'To What Extent' Nuance",
      title: "Why Does 'I Largely Disagree' Beat 'I Completely Disagree' Here?",
      question:
        "How does our 5-paragraph structure answer 'To what extent do you agree or disagree?' cleanly and persuasively?",
      thinkingLens:
        "Notice the prompt claims there is 'no longer any need' to go out—an absolute claim. Saying 'I largely disagree' lets you prove 2 strong reasons for live attendance (Bodies 1–2) while fairly conceding screen accessibility (Body 3).",
      selfCheck:
        "Did you verify Intro + Body 1 + Body 2 + Body 3 + Conclusion all align 100% with 'I largely disagree'?",
      idea:
        "State 'I largely disagree' in the Introduction, devote Body 1 and Body 2 to why live attendance remains irreplaceable, concede affordability and access fairly in Body 3, and restate your view cleanly in the Conclusion.",
      promptInsight:
        "Matches the exact 5-paragraph mandatory essay structure with Band 9 consistency.",
      collocations: ["I largely disagree", "admittedly", "remains deeply valuable"],
      example:
        "Screens broaden access to the arts, yet they cannot replace the atmosphere or economic support of live audiences."
    }
  ],

  fluidVocab: [
    {
      word: "Shared emotional atmosphere",
      pos: "noun phrase",
      meaning: "The collective sense of excitement and connection felt among people attending a live event together.",
      naturalCollocation: "the shared emotional atmosphere that no screen can replicate",
      organicExample:
        "The primary reason why attending live performances remains irreplaceable is the shared emotional atmosphere and sensory immersion that no screen can replicate.",
      mechanicalPitfall:
        "Avoid informal expressions like 'amazing vibes in the room'; 'shared emotional atmosphere' is completely natural and formal.",
      examinerInsight: "Establishes Band 9 academic tone right from the first sentence of Body 1."
    },
    {
      word: "Physical resonance",
      pos: "noun phrase",
      meaning: "The full, tangible vibration and acoustic richness of live musical instruments inside a hall.",
      naturalCollocation: "the physical resonance of the instruments",
      organicExample:
        "At a live orchestra performance, the collective reaction of the audience and the physical resonance of the instruments create lasting memories.",
      mechanicalPitfall:
        "Avoid casual wording like 'loud booming sound you feel in your chest'; 'physical resonance' is crisp and precise.",
      examinerInsight: "Gives Body 1 concrete sensory precision without sounding forced."
    },
    {
      word: "Sustaining the performing arts",
      pos: "gerund phrase",
      meaning: "Providing the steady audience support and ticket income required for live arts to survive and grow.",
      naturalCollocation: "plays an essential social and economic role by sustaining the performing arts",
      organicExample:
        "Going out to live events plays an essential social and economic role by bringing communities together and sustaining the performing arts.",
      mechanicalPitfall:
        "Avoid exaggerated phrases like 'saving musicians from going broke'; 'sustaining the performing arts' is calm and authoritative.",
      examinerInsight: "Broadens Body 2 smoothly from personal enjoyment to cultural economics."
    },
    {
      word: "Mobility limitations",
      pos: "noun phrase",
      meaning: "Age-related or physical conditions that make travelling to or navigating crowded venues difficult.",
      naturalCollocation: "people with mobility limitations",
      organicExample:
        "For elderly residents, people with mobility limitations, or enthusiasts living far from major cultural centres, online livestreams make international concerts accessible.",
      mechanicalPitfall:
        "Avoid blunt or clumsy phrasing like 'people who cannot walk easily'; 'people with mobility limitations' is respectful formal IELTS English.",
      examinerInsight: "Elevates Body 3's concession with authentic academic register."
    }
  ],

  consequences: [
    {
      type: "positive",
      title: "Body 1 (Opinion — Disagree #1): Irreplaceable Live Atmosphere",
      category: "standard",
      desc: "Being physically present offers natural acoustics, unscripted moments, and live artist–audience energy no screen can replicate.",
      example: "Collective audience reactions and instrument resonance at a live orchestra performance or concert.",
      level: "Body 1 (On Opinion Side)",
      simpleTakeaway: "Screens transmit images and sound, but cannot recreate shared live presence.",
      collocation: "shared emotional atmosphere"
    },
    {
      type: "positive",
      title: "Body 2 (Opinion — Disagree #2): Social & Financial Support for the Arts",
      category: "standard",
      desc: "Live attendance builds real-world social connection and supplies vital ticket revenue sustaining performers and venues.",
      example: "Independent music venues and regional theatres relying on ticket buyers to nurture emerging talent.",
      level: "Body 2 (On Opinion Side)",
      simpleTakeaway: "In-person audiences keep cultural venues open and emerging artists funded.",
      collocation: "sustaining the performing arts"
    },
    {
      type: "negative",
      title: "Body 3 (Non-Opinion — Agree): Affordability, Comfort & Accessibility",
      category: "standard",
      desc: "Television and computer screens save money and travel while offering close-up camera angles and global home access.",
      example: "Online livestreams enabling elderly, rural, or mobility-limited fans to watch international shows affordably.",
      level: "Body 3 (Non-Opinion Side)",
      simpleTakeaway: "Digital viewing is a valuable supplement, though it does not replace live attendance.",
      collocation: "mobility limitations"
    }
  ],

  evaluationArguments: [
    {
      type: "argument",
      title: "Shared Emotional Atmosphere and Live Acoustics",
      reason: "Physical attendance immerses spectators in live sound, spontaneity, and crowd energy.",
      development:
        "Even sharp television broadcasts flatten live resonance and separate viewers from the collective excitement inside a venue.",
      example: "Live orchestra performances and music concerts creating lasting shared memories.",
      level: "Body 1 (On Opinion Side)",
      simpleTakeaway: "Live presence delivers an emotional depth that screens rarely match.",
      collocation: "natural acoustics"
    },
    {
      type: "argument",
      title: "Community Life and Financial Survival of Live Venues",
      reason: "Performers, stage crews, and independent venues rely primarily on ticket sales rather than modest streaming royalties.",
      development:
        "Going out for live shows also encourages genuine social outings with friends and family away from daily screens.",
      example: "Independent music venues and regional theatres funding new productions through ticket buyers.",
      level: "Body 2 (On Opinion Side)",
      simpleTakeaway: "Live attendance keeps both communities connected and the arts financially viable.",
      collocation: "nurture emerging talent"
    },
    {
      type: "counterpoint",
      title: "Concession: Cost Savings, Close-Ups & Inclusive Accessibility",
      reason: "Home viewing removes high ticket costs, long travel, and physical or geographic barriers.",
      development:
        "High-definition broadcasts also offer unobstructed camera views and flexible replay options for viewers worldwide.",
      example: "Elderly, mobility-limited, or rural enthusiasts watching international livestreams at a modest cost.",
      level: "Body 3 (Non-Opinion Side)",
      simpleTakeaway: "A fair concession that proves balanced judgement while preserving a clear disagreement.",
      collocation: "high-definition broadcasts"
    }
  ],

  facultyAngles: [
    {
      type: "positive",
      title: "Refining the Prompt's Tone Without Changing Its Meaning",
      development:
        "Notice how polishing 'no need to go out to see live performance(concert)' to 'There is no longer any need to attend live performances, such as concerts or shows, as watching them on television or a computer screen offers a better experience' preserves 100% of the exam meaning in authentic Cambridge phrasing."
    },
    {
      type: "negative",
      title: "5-Paragraph Balance: Two Opinion Bodies + One Fair Concession",
      development:
        "Devoting Body 1 and Body 2 to your main stance ('largely disagree') while giving Body 3 ('Admittedly,...') to the opposing side shows examiners both a clear position and nuanced critical evaluation."
    }
  ],

  causeAndEffectChains: CAUSE_AND_EFFECT_CHAINS,
  facultyDeeperProblems: FACULTY_DEEPER_PROBLEMS,
  facultyDeeperSolutions: FACULTY_DEEPER_SOLUTIONS,
  usefulLinkersByFunction: USEFUL_LINKERS_BY_FUNCTION,

  smartboardBrainstormMap: {
    title: "Live Performances vs TV / Computer Screens: Agree vs Disagree Points",
    problems: [
      "Comfort of watching from home without travel or crowds",
      "Lower cost — avoids high ticket prices & venue fees",
      "High-definition close-ups & unobstructed camera angles",
      "Broader access for elderly, rural & mobility-limited viewers",
      "Flexible timing with pause, rewind & replay options",
      "Personal safety & volume control in a private space"
    ],
    solutions: [
      "Irreplaceable shared atmosphere & live crowd energy",
      "Natural acoustics, physical resonance & spontaneity",
      "Vital ticket revenue sustaining artists & local venues",
      "Encourages shared cultural outings away from screens",
      "Undivided attention free from home interruptions",
      "Supports cafés, restaurants & local cultural districts"
    ],
    centralMessage:
      "5-Paragraph Plan: Choose your stance (Model Essay: Largely Disagree) → Body 1 & Body 2 on Opinion side (Atmosphere + Supporting Arts/Communities) → Body 3 on Non-Opinion side (Cost & Accessibility) → Conclusion."
  },

  fiveMinuteClassroomChallenge: {
    questions: [
      "Why does the prompt's extreme phrase 'no longer any need' make 'I largely disagree' a very effective Band 9 position?",
      "What specific qualities of a live concert or theatre show cannot be replicated by a television or computer screen?",
      "How would musicians, stage technicians, and independent venues be affected if audiences only watched online streams?",
      "Which groups of people genuinely benefit from televised or livestreamed performances—ideal for our Body 3 non-opinion paragraph?"
    ],
    discussionQuestion:
      "Although television and computer screens make performances more affordable and accessible, can they ever truly replace the experience and cultural role of attending live shows in person?",
    discussionContext:
      "Trains students to execute the exact 5-paragraph opinion structure in natural, formal IELTS academic English."
  },

  teachingRecommendation: {
    bestProblems:
      "Agree Points (Body 3 Non-Opinion Concession): Affordability, home comfort, high-definition close-up angles, and accessibility for elderly, rural, or mobility-limited audiences",
    bestSolutions:
      "Disagree Points (Body 1 & Body 2 — Opinion Side): Body 1 = Irreplaceable shared atmosphere, natural acoustics & live energy; Body 2 = Shared cultural outings & vital ticket revenue sustaining performers and regional venues",
    recyclingVsReducingDistinction:
      "Keep vocabulary natural, calm, and strictly formal across all 5 paragraphs—state your opinion clearly in Intro, prove it in Bodies 1–2, concede fairly in Body 3, and sum up cleanly in Conclusion."
  }
};
