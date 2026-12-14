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
   STUDENT IDEA BANK: AGREE SIDE (WHY NEWSPAPERS COULD REMAIN IMPORTANT)
   ========================================================================== */
export const AGREE_IDEA_BANK: IdeaBankItem[] = [
  {
    id: "agree-1",
    badge: "Agree 01 • Editorial Credibility & Fact-Checking",
    title: "Higher Editorial Credibility and Rigorous Fact-Checking",
    mainIdea:
      "Established newspapers follow strict editorial standards and professional fact-checking, making them far more trustworthy than unverified social-media posts.",
    supportingReason:
      "In an era flooded with clickbait, deepfakes, and viral misinformation online, readers still turn to reputable broadsheets for verified investigative reporting.",
    example:
      "Respected national dailies employ dedicated fact-checkers and legal editors before printing stories, whereas rumours spread unchecked across online feeds.",
    collocations: ["editorial credibility", "rigorous fact-checking", "viral misinformation"]
  },
  {
    id: "agree-2",
    badge: "Agree 02 • Older Generations & Habitual Readers",
    title: "Deeply Rooted Reading Habits Among Older Demographics",
    mainIdea:
      "Millions of middle-aged and elderly readers prefer the tactile comfort of reading a physical newspaper over navigating small smartphone screens.",
    supportingReason:
      "Print reading avoids eye strain, pop-up advertisements, and technical barriers, sustaining steady loyalty in ageing populations worldwide.",
    example:
      "Retirees and senior citizens routinely buy morning papers with their tea or coffee and rely on familiar print layouts rather than digital apps.",
    collocations: ["tactile comfort", "habitual readership", "digital literacy gap"]
  },
  {
    id: "agree-3",
    badge: "Agree 03 • Limited Internet Access in Developing Regions",
    title: "Vital Reach in Rural and Low-Connectivity Regions",
    mainIdea:
      "In many developing countries and rural areas, affordable newspapers remain more reliable than patchy, expensive mobile data or broadband.",
    supportingReason:
      "Print papers require neither electricity nor smart devices, ensuring local communities stay informed about elections, weather, and regional policies.",
    example:
      "Regional-language dailies across South Asia and rural Africa continue to reach millions of households with limited or unstable internet connectivity.",
    collocations: ["digital divide", "regional dailies", "unstable connectivity"]
  },
  {
    id: "agree-4",
    badge: "Agree 04 • In-Depth Analysis & Fewer Distractions",
    title: "Distraction-Free Reading and Long-Form Investigative Depth",
    mainIdea:
      "Printed newspapers encourage focused, linear reading of long-form commentary without notifications, hyperlinks, or algorithmic distractions.",
    supportingReason:
      "While online browsing promotes skimming headlines, print editions expose readers to diverse national, economic, and cultural articles side by side.",
    example:
      "Weekend broadsheet editions feature comprehensive investigative essays and balanced op-eds that readers absorb thoroughly over breakfast.",
    collocations: ["distraction-free reading", "long-form journalism", "algorithmic echo chamber"]
  },
  {
    id: "agree-5",
    badge: "Agree 05 • Local Community Journalism",
    title: "Irreplaceable Coverage of Local Civic Affairs",
    mainIdea:
      "Local newspapers report neighbourhood council decisions, school updates, and regional events that global internet platforms rarely prioritise.",
    supportingReason:
      "Community print papers hold municipal authorities accountable and publish public notices vital to local residents and small businesses.",
    example:
      "Town gazettes continue to document city planning meetings, local sports leagues, and regional job openings ignored by national websites.",
    collocations: ["local civic affairs", "municipal accountability", "community journalism"]
  },
  {
    id: "agree-6",
    badge: "Agree 06 • Public Archives & Permanent Record",
    title: "Tangible Historical Record and Shared Public Access",
    mainIdea:
      "Physical newspapers serve as an unalterable historical record and are easily shared across families, cafés, libraries, and commuter spaces.",
    supportingReason:
      "Unlike online articles that can be quietly edited or paywalled overnight, a single printed copy can be read by multiple people at no extra cost.",
    example:
      "Public libraries, barbershops, and neighbourhood cafés keep daily papers on hand for dozens of patrons to browse throughout the day.",
    collocations: ["tangible record", "shared readership", "public archives"]
  }
];

/* ==========================================================================
   STUDENT IDEA BANK: DISAGREE SIDE (WHY ONLINE NEWS WILL DOMINATE — MODEL STANCE)
   ========================================================================== */
export const DISAGREE_IDEA_BANK: IdeaBankItem[] = [
  {
    id: "disagree-1",
    badge: "Disagree 01 • Real-Time Speed & Breaking Alerts",
    title: "Instantaneous Real-Time Updates vs Outdated Print Editions",
    mainIdea:
      "Online news platforms deliver breaking developments within seconds, whereas printed newspapers are already outdated by the morning they reach doorsteps.",
    supportingReason:
      "Because print editions must be typeset and distributed overnight, they cannot compete with live digital coverage during rapidly unfolding events.",
    example:
      "During international elections, extreme weather alerts, or stock-market shifts, millions rely on live online feeds rather than waiting twenty-four hours for print.",
    collocations: ["real-time updates", "breaking developments", "instantaneous coverage"]
  },
  {
    id: "disagree-2",
    badge: "Disagree 02 • Smartphone Accessibility & Low Cost",
    title: "Effortless Anytime Accessibility and Free/Low-Cost Access",
    mainIdea:
      "Smartphones allow people to read news anywhere at any time—often free of charge—eliminating the need to buy or carry bulky paper editions.",
    supportingReason:
      "Commuters, students, and busy professionals can scan headlines from multiple global outlets in minutes without paying for separate daily print subscriptions.",
    example:
      "Train and metro passengers overwhelmingly scroll through mobile news apps during their morning commute instead of unfolding broadsheet papers.",
    collocations: ["effortless accessibility", "mobile news apps", "global outlets"]
  },
  {
    id: "disagree-3",
    badge: "Disagree 03 • Generational Shift & Digital Natives",
    title: "Permanent Generational Shift Toward Digital Media Habits",
    mainIdea:
      "Younger generations who grew up with smartphones overwhelmingly consume current affairs online, steadily shrinking print newspapers' future majority.",
    supportingReason:
      "As digital-native millennials and Generation Z become the dominant demographic worldwide, habitual print-newspaper readership naturally declines each decade.",
    example:
      "University students and young professionals get daily updates from curated news apps, newsletters, and podcasts rather than subscribing to home print delivery.",
    collocations: ["generational shift", "digital natives", "curated news apps"]
  },
  {
    id: "disagree-4",
    badge: "Disagree 04 • Multimedia & Interactive Depth",
    title: "Rich Multimedia Formats and Interactive Journalism",
    mainIdea:
      "Digital platforms combine text with live video footage, podcasts, hyperlinks to primary sources, and interactive data graphics that static print cannot match.",
    supportingReason:
      "Readers can verify original speeches, explore interactive maps, and compare multiple perspectives instantly within one digital story.",
    example:
      "Modern online investigative reports embed eyewitness video clips and interactive charts that clarify complex economic or climate stories far better than newsprint.",
    collocations: ["multimedia richness", "interactive data graphics", "primary sources"]
  },
  {
    id: "disagree-5",
    badge: "Disagree 05 • Collapsing Print Circulation & Digital-Only Shifts",
    title: "Shrinking Print Viability and Publishers Migrating Online",
    mainIdea:
      "Plummeting print circulation, falling print ad revenue, and rising paper and delivery costs have forced major newspapers to downsize or go digital-only.",
    supportingReason:
      "Even prestigious legacy titles now earn most of their readership and subscription growth online, proving that the industry itself sees digital as primary.",
    example:
      "Well-known titles such as The Independent in the UK ceased daily print publication altogether to concentrate exclusively on digital audiences.",
    collocations: ["plummeting print circulation", "digital migration", "legacy publications"]
  },
  {
    id: "disagree-6",
    badge: "Disagree 06 • Environmental Sustainability",
    title: "Lower Environmental Footprint Compared with Daily Newsprint",
    mainIdea:
      "Digital news avoids the massive daily consumption of pulp, ink, and fuel required to print and transport millions of disposable newspapers.",
    supportingReason:
      "Growing environmental consciousness among modern readers further discourages purchasing single-use paper editions discarded within hours.",
    example:
      "Eco-conscious households increasingly cancel daily paper deliveries in favour of digital e-editions on tablets or smartphones.",
    collocations: ["environmental sustainability", "single-use newsprint", "digital e-editions"]
  }
];

/* Backward-compatible aliases */
export const CAUSES_IDEA_BANK = AGREE_IDEA_BANK;
export const EFFECTS_IDEA_BANK = DISAGREE_IDEA_BANK;
export const ADVANTAGES_IDEA_BANK = AGREE_IDEA_BANK;
export const DISADVANTAGES_IDEA_BANK = DISAGREE_IDEA_BANK;

/* ==========================================================================
   FACULTY DEEPER PERSPECTIVES
   ========================================================================== */
export const FACULTY_DEEPER_PROBLEMS: FacultyDeeperItem[] = [
  {
    name: "Editorial Gatekeeping vs Algorithmic Feeds",
    development:
      "Print broadsheets curate a balanced daily hierarchy of civic issues, whereas social algorithms often prioritise sensational outrage over public-interest journalism."
  },
  {
    name: "Trust Premium in an Era of AI & Disinformation",
    development:
      "As synthetic media and clickbait proliferate online, verifiable print mastheads retain symbolic authority—especially among older voters and institutional readers."
  },
  {
    name: "Cognitive Depth of Tactile Reading",
    development:
      "Educational psychology studies suggest physical print supports deeper comprehension and retention than fragmented screen skimming interrupted by push alerts."
  },
  {
    name: "Global Unevenness in Broadband Access",
    development:
      "In regions with low smartphone penetration or costly mobile data, vernacular print newspapers remain a critical democratic lifeline."
  },
  {
    name: "Shared Civic Agenda (Serendipitous Discovery)",
    development:
      "Flipping physical pages exposes readers to international diplomacy or arts coverage they would never click on inside personalised online filter bubbles."
  },
  {
    name: "Niche Longevity vs Majority Dominance",
    development:
      "A sharp Band 9 distinction: newspapers may survive as a respected niche medium, yet survival does not mean remaining the primary source for 'the majority of people'."
  }
];

export const FACULTY_DEEPER_SOLUTIONS: FacultyDeeperItem[] = [
  {
    name: "Structural Economics of Digital Migration",
    development:
      "Print advertising migrated permanently to search and social platforms, compelling legacy newspapers to pivot toward digital subscriptions, podcasts, and apps."
  },
  {
    name: "Reputable Journalism Has Moved Online (False Dichotomy)",
    development:
      "Band 9 insight: reading online no longer means sacrificing credibility—top broadsheets (BBC, Reuters, FT, The Guardian) publish their verified journalism digitally first."
  },
  {
    name: "Zero-Latency News Cycle",
    development:
      "Modern economic, political, and public-safety events unfold minute by minute; a 24-hour print cycle is structurally incompatible with real-time information needs."
  },
  {
    name: "Demographic Replacement Curve",
    development:
      "Every successive cohort enters adulthood consuming news primarily on mobile devices, making a return to majority print readership demographically implausible."
  },
  {
    name: "Multimodal Information Literacy",
    development:
      "Interactive charts, live transcripts, embedded clips, and instant cross-checking across multiple international outlets give digital readers superior context."
  },
  {
    name: "Environmental & Logistical Efficiency",
    development:
      "Eliminating daily newsprint production, trucking, and paper waste aligns digital delivery with modern sustainability expectations and publisher cost realities."
  }
];

/* ==========================================================================
   CAUSAL CHAINS (LOGICAL ARGUMENT DEVELOPMENT PATHS)
   ========================================================================== */
export const CAUSE_AND_EFFECT_CHAINS: CauseAndEffectChain[] = [
  {
    id: "chain-a",
    title: "Body 1 Chain: Real-Time Speed & Mobile Access → Digital Dominance",
    subtitle: "Disagree Reason 1 • Speed & Convenience",
    steps: [
      "Printed newspapers are compiled overnight and delivered once every 24 hours",
      "Headlines are already outdated during rapidly unfolding events",
      "Online portals & mobile alerts deliver live updates free or cheaply anywhere",
      "Majority of readers rely on instant digital feeds rather than print editions"
    ]
  },
  {
    id: "chain-b",
    title: "Body 2 Chain: Generational Shift & Multimedia → Shrinking Print Viability",
    subtitle: "Disagree Reason 2 • Demographics & Industry Migration",
    steps: [
      "Younger digital-native audiences consume news via apps, videos & podcasts",
      "Static newsprint cannot match interactive multimedia or hyperlinked depth",
      "Print circulation plummets while paper & distribution costs climb",
      "Legacy publishers pivot online (e.g., The Independent), sealing digital dominance"
    ]
  }
];

/* ==========================================================================
   FUNCTIONAL DISCOURSE LINKERS (OPINION ESSAY BANK)
   ========================================================================== */
export const USEFUL_LINKERS_BY_FUNCTION: FunctionalLinkerCategory[] = [
  {
    purpose: "Stating Your Extent of Agreement/Disagreement",
    expressions: [
      "I strongly disagree with this view, as…",
      "While print journalism may retain a loyal niche audience, I firmly believe that…",
      "In my opinion, the internet has decisively overtaken newspapers because…"
    ]
  },
  {
    purpose: "Introducing Main Reason 1 & Main Reason 2",
    expressions: [
      "One compelling reason newspapers will not remain the leading news source is that…",
      "Furthermore, generational media habits and interactive multimedia formats have…",
      "Equally decisive is the rapid decline in print circulation…"
    ]
  },
  {
    purpose: "Contrasting Print Newspapers with Online News",
    expressions: [
      "By contrast, online news portals and reputable broadcasters deliver…",
      "Unlike static newsprint, digital platforms combine text with…",
      "Rather than waiting twenty-four hours for a printed edition, millions now…"
    ]
  },
  {
    purpose: "Developing Logical Cause & Consequence",
    expressions: [
      "Because printed editions are compiled the night before publication,…",
      "Simultaneously, plummeting print circulation and rising paper costs have forced…",
      "Consequently, physical newspapers have become both scarcer and…"
    ]
  },
  {
    purpose: "Anchoring with Real-World Examples",
    expressions: [
      "During fast-moving global events such as…, for instance, millions rely on…",
      "Legacy publications such as The Independent in the UK, for example, ceased…",
      "This clearly illustrates how decisively mainstream readership has migrated…"
    ]
  },
  {
    purpose: "Nuanced Concession (Band 9 Precision)",
    expressions: [
      "Although printed newspapers have historically served as the cornerstone of…",
      "While print journalism may retain a loyal niche audience,…",
      "Even though older demographics still value tangible editions,…"
    ]
  },
  {
    purpose: "Concluding & Restating Opinion",
    expressions: [
      "In conclusion, I firmly disagree that newspapers will remain the principal news source…",
      "To sum up, the superior speed, convenience, and multimedia richness of online platforms ensure…",
      "Ultimately, the internet will continue to dominate how the majority stay informed."
    ]
  }
];

/* ==========================================================================
   MASTER TASK 2 DATA OBJECT — NEWSPAPERS VS INTERNET NEWS (OPINION ESSAY)
   ========================================================================== */
export const TASK2_DATA: Task2Data = {
  id: "newspapers-vs-internet-news-opinion",
  taskType: "Opinion Essay (To What Extent Do You Agree or Disagree?)",
  title: "Newspapers vs Online News: Which Will Remain the Primary Source?",
  questionText:
    "Newspaper is the most important news source. Although more and more people read news on the internet, the newspaper will remain the most important source of news for the majority of the people.\n\nTo what extent do you agree or disagree?",
  audioUrl: "",
  timingSeconds: 180,

  sampleIntro:
    "Although printed newspapers have historically served as the cornerstone of public journalism, some argue that they will continue to be the primary source of news for most people despite rising online readership. I strongly disagree with this view, as the unmatched speed, accessibility, and multimedia depth of digital news—combined with declining print circulation and younger generations' media habits—make the internet the dominant news medium for the majority.",

  sampleConclusion:
    "In conclusion, I firmly disagree that newspapers will remain the principal news source for most people. While print journalism may retain a loyal niche audience, the superior speed, convenience, multimedia richness, and generational reach of online platforms ensure that the internet will continue to dominate how the majority stay informed.",

  recommendedPosition:
    "Strongly Disagree (with a brief Band 9 nod to print's niche readership): online news platforms have already overtaken print and will dominate for the majority due to real-time speed, smartphone convenience, multimedia depth, and generational shift.",

  strongestArgument:
    "Body 1 proves why online speed, real-time alerts, and smartphone convenience make 24-hour print cycles obsolete; Body 2 proves how digital-native demographics, multimedia formats, and publishers migrating online seal digital dominance.",

  introPlanningPoints: [
    "Sentence 1: Paraphrase the prompt neutrally ('Although printed newspapers have historically served as the cornerstone of public journalism, some argue they will continue to be the primary source of news for most people despite rising online readership.').",
    "Sentence 2: Declare your exact extent of disagreement immediately ('I strongly disagree with this view...') and preview both body paragraph pillars (speed/accessibility + generational/multimedia shift)."
  ],

  conclusionPlanningPoints: [
    "Sentence 1: Restate your firm disagreement clearly ('In conclusion, I firmly disagree that newspapers will remain the principal news source for most people.').",
    "Sentence 2: Sum up all main reasons cleanly (speed, convenience, multimedia richness, generational reach) while briefly acknowledging print's loyal niche audience."
  ],

  classroomDiscussion: {
    question:
      "Notice the prompt says 'for the majority of people': can newspapers still be trusted by some readers while losing their place as the main source for the majority?",
    followUps: [
      "Where did you read or hear your very last breaking news story—in a printed newspaper or on a phone?",
      "If major newspapers like BBC, Reuters, or The Guardian publish verified articles online, does the internet still lack credibility?",
      "What happens to daily print circulation as younger smartphone-native generations become the majority?"
    ],
    pedagogicalInsight:
      "Sharpening students' focus on the key qualifier 'for the majority of people' unlocks Band 9 Task Response!"
  },

  workbookTopSix: [
    "Instantaneous Real-Time Updates vs 24-Hour Print Lag",
    "Anytime Smartphone Accessibility & Free/Low-Cost Reach",
    "Generational Shift Toward Digital-Native News Habits",
    "Interactive Multimedia Formats (Video, Podcasts, Data Graphics)",
    "Plummeting Print Circulation & Legacy Digital Migration",
    "Nuanced Concession: Print's Editorial Credibility & Niche Loyalty"
  ],

  modelSentences: {
    positive:
      "One compelling reason newspapers will not remain the leading news source is that digital platforms offer instantaneous updates and effortless global accessibility that print media simply cannot match.",
    balanced:
      "While print journalism may retain a loyal niche audience, the superior speed, convenience, multimedia richness, and generational reach of online platforms ensure that the internet will continue to dominate how the majority stay informed."
  },

  fiveMinutePlanningMap: {
    causes: [
      {
        id: "agree-1",
        label: "Editorial credibility & fact-checking",
        note: "Trusted broadsheets counter online misinformation and clickbait."
      },
      {
        id: "agree-2",
        label: "Older demographics & tactile comfort",
        note: "Habitual print readers prefer paper without eye strain."
      },
      {
        id: "agree-3",
        label: "Developing & rural connectivity gaps",
        note: "Affordable print still reaches low-internet regions reliably."
      },
      {
        id: "agree-4",
        label: "Distraction-free long-form depth",
        note: "Focused reading without notifications or filter bubbles."
      }
    ],
    solutions: [
      {
        id: "disagree-1",
        label: "Real-time speed & breaking alerts",
        note: "Print is outdated by morning; online updates within seconds."
      },
      {
        id: "disagree-2",
        label: "Smartphone convenience & low cost",
        note: "Instant global access anywhere, often free of charge."
      },
      {
        id: "disagree-3",
        label: "Generational shift & multimedia",
        note: "Digital natives prefer news apps, videos, podcasts & graphics."
      },
      {
        id: "disagree-4",
        label: "Declining circulation & digital-only",
        note: "Legacy titles like The Independent dropped print altogether."
      }
    ],
    teachingRecommendation:
      "Master the crisp 4-Paragraph Opinion Essay Architecture: INTRO (Paraphrase + Clear Opinion), BODY 1 (1 Main reason + Supporting reasons + Example), BODY 2 (1 Main reason + Supporting reasons + Example), CON (Sum-up all main reasons + Restate opinion)."
  },

  causesIdeaBank: AGREE_IDEA_BANK,
  solutionsIdeaBank: DISAGREE_IDEA_BANK,

  /* ==========================================================================
     MANDATORY 4-PARAGRAPH OPINION ARCHITECTURE:
     - INTRO: Paraphrase the question + opinion
     - BODY 1: 1 main reason + supporting reasons + example
     - BODY 2: 1 main reason + supporting reasons + example
     - CON: Sum-up all main reasons + restate opinion
     ========================================================================== */
  bodyParagraphs: [
    {
      paraNumber: 1,
      side: "strong_opinion",
      title: "Body 1 (Main Reason 1): Real-Time Speed & Effortless Global Accessibility",
      theme: "Instant Updates, Smartphone Convenience & Free/Affordable Access",
      mainReason:
        "One compelling reason newspapers will not remain the leading news source is that digital platforms offer instantaneous updates and effortless global accessibility that print media simply cannot match.",
      supportingReasons:
        "Because printed editions are compiled the night before publication, their headlines are often outdated by the time readers pick them up the next morning. By contrast, online news portals, mobile alerts, and reputable broadcasters deliver breaking developments within seconds—often free of charge or through affordable digital subscriptions accessible anywhere via smartphone.",
      example:
        "During fast-moving global events such as international elections, extreme weather warnings, or financial market shifts, for instance, millions rely on live digital feeds rather than waiting twenty-four hours for a printed edition.",
      band9Snippet:
        "“One compelling reason newspapers will not remain the leading news source is that digital platforms offer instantaneous updates and effortless global accessibility that print media simply cannot match.”"
    },
    {
      paraNumber: 2,
      side: "strong_opinion",
      title: "Body 2 (Main Reason 2): Generational Shift, Multimedia Depth & Print Decline",
      theme: "Digital-Native Habits, Interactive Formats & Publishers Migrating Online",
      mainReason:
        "Furthermore, generational media habits and interactive multimedia formats have permanently shifted the majority of readers away from physical newspapers.",
      supportingReasons:
        "Younger demographics who grew up with smartphones overwhelmingly consume current affairs through curated news apps, podcasts, short explainer videos, and interactive data graphics—rich formats that static newsprint cannot replicate. Simultaneously, plummeting print circulation and rising paper and distribution costs have forced major publishers to downsize print runs or move exclusively online, making newspapers both scarcer and less environmentally sustainable.",
      example:
        "Legacy publications such as The Independent in the UK, for example, ceased daily print production altogether to focus on digital audiences, illustrating how decisively mainstream readership has migrated to the internet.",
      band9Snippet:
        "“Simultaneously, plummeting print circulation and rising paper and distribution costs have forced major publishers to downsize print runs or move exclusively online...”"
    }
  ],

  // 18 High-Band Vocabulary Items for Newspapers vs Internet News
  vocabList: [
    {
      word: "Real-Time Updates",
      definition: "Immediate, live reporting of breaking news as events unfold minute by minute.",
      phonetic: "/ˌrɪəl ˈtaɪm ˈʌp.deɪts/",
      term: "Real-Time Updates",
      meaning: "Instant news updates delivered within seconds of an event happening.",
      example: "Online portals deliver real-time updates that overnight print editions cannot match.",
      sampleSentence: "Online portals deliver real-time updates that overnight print editions cannot match.",
      collocations: ["deliver real-time updates", "live real-time feeds", "instantaneous updates"]
    },
    {
      word: "Print Circulation",
      definition: "The total number of physical newspaper copies distributed and sold regularly.",
      phonetic: "/prɪnt ˌsɜː.kjəˈleɪ.ʃən/",
      term: "Print Circulation",
      meaning: "How many physical copies of a newspaper are printed and bought.",
      example: "Plummeting print circulation has forced many historic dailies to pivot online.",
      sampleSentence: "Plummeting print circulation has forced many historic dailies to pivot online.",
      collocations: ["plummeting print circulation", "declining circulation", "daily print runs"]
    },
    {
      word: "Editorial Credibility",
      definition: "Trustworthiness earned through verified journalism, rigorous fact-checking, and accountability.",
      phonetic: "/ˌed.ɪˈtɔː.ri.əl ˌkred.əˈbɪl.ə.ti/",
      term: "Editorial Credibility",
      meaning: "Public trust in a news outlet's accuracy and professional reporting standards.",
      example: "Reputable newspapers retain editorial credibility, yet now publish their verified work online too.",
      sampleSentence: "Reputable newspapers retain editorial credibility, yet now publish their verified work online too.",
      collocations: ["editorial credibility", "rigorous fact-checking", "verified journalism"]
    },
    {
      word: "Digital Migration",
      definition: "The large-scale shift of readers, advertisers, and publishers from print to online platforms.",
      phonetic: "/ˈdɪdʒ.ɪ.təl maɪˈɡreɪ.ʃən/",
      term: "Digital Migration",
      meaning: "The move of audiences and news businesses from physical paper to the internet.",
      example: "The rapid digital migration of mainstream readers has reshaped global journalism.",
      sampleSentence: "The rapid digital migration of mainstream readers has reshaped global journalism.",
      collocations: ["rapid digital migration", "migrate online", "digital-first strategy"]
    },
    {
      word: "Legacy Publications",
      definition: "Long-established traditional newspapers and magazines founded before the internet era.",
      phonetic: "/ˈleɡ.ə.si ˌpʌb.lɪˈkeɪ.ʃənz/",
      term: "Legacy Publications",
      meaning: "Historic print newspapers that have existed for decades.",
      example: "Legacy publications such as The Independent ceased daily print editions to focus online.",
      sampleSentence: "Legacy publications such as The Independent ceased daily print editions to focus online.",
      collocations: ["legacy publications", "traditional broadsheets", "established dailies"]
    },
    {
      word: "Multimedia Richness",
      definition: "Combining written reporting with video clips, audio podcasts, and interactive graphics.",
      phonetic: "/ˌmʌl.tiˈmiː.di.ə ˈrɪtʃ.nəs/",
      term: "Multimedia Richness",
      meaning: "Using video, audio, and visuals together to explain news stories clearly.",
      example: "The multimedia richness of online news engages younger readers far more than static text.",
      sampleSentence: "The multimedia richness of online news engages younger readers far more than static text.",
      collocations: ["multimedia richness", "interactive data graphics", "explainer videos"]
    },
    {
      word: "Digital Natives",
      definition: "Generations born and raised in the age of smartphones, broadband, and social platforms.",
      phonetic: "/ˈdɪdʒ.ɪ.təl ˈneɪ.tɪvz/",
      term: "Digital Natives",
      meaning: "Younger people who naturally rely on digital devices for daily information.",
      example: "Digital natives overwhelmingly follow current affairs through mobile apps rather than newsprint.",
      sampleSentence: "Digital natives overwhelmingly follow current affairs through mobile apps rather than newsprint.",
      collocations: ["digital natives", "younger demographics", "generational shift"]
    },
    {
      word: "Breaking Developments",
      definition: "Urgent, newly emerging news events that require immediate public reporting.",
      phonetic: "/ˈbreɪ.kɪŋ dɪˈvel.əp.mənts/",
      term: "Breaking Developments",
      meaning: "Fresh, fast-moving news stories happening right now.",
      example: "Mobile alerts notify citizens about breaking developments within seconds.",
      sampleSentence: "Mobile alerts notify citizens about breaking developments within seconds.",
      collocations: ["breaking developments", "fast-moving global events", "live news feeds"]
    },
    {
      word: "Static Newsprint",
      definition: "Unchanging printed newspaper pages that cannot incorporate live updates or video.",
      phonetic: "/ˈstæt.ɪk ˈnjuːz.prɪnt/",
      term: "Static Newsprint",
      meaning: "Fixed physical paper pages that cannot update once printed.",
      example: "Interactive online charts convey complex economic trends far better than static newsprint.",
      sampleSentence: "Interactive online charts convey complex economic trends far better than static newsprint.",
      collocations: ["static newsprint", "printed editions", "physical broadsheets"]
    },
    {
      word: "Curated News Apps",
      definition: "Mobile applications that organise personalised, up-to-date headlines from trusted outlets.",
      phonetic: "/kjʊəˈreɪ.tɪd njuːz æps/",
      term: "Curated News Apps",
      meaning: "Smartphone apps that collect and organise daily news cleanly in one place.",
      example: "Busy commuters prefer scanning curated news apps on their phones each morning.",
      sampleSentence: "Busy commuters prefer scanning curated news apps on their phones each morning.",
      collocations: ["curated news apps", "digital subscriptions", "mobile alerts"]
    },
    {
      word: "Viral Misinformation",
      definition: "False or misleading claims that spread rapidly across social networks without verification.",
      phonetic: "/ˈvaɪə.rəl ˌmɪs.ɪn.fəˈmeɪ.ʃən/",
      term: "Viral Misinformation",
      meaning: "Fake or unverified news spreading quickly online.",
      example: "Supporters of print argue that verified dailies help counter viral misinformation.",
      sampleSentence: "Supporters of print argue that verified dailies help counter viral misinformation.",
      collocations: ["viral misinformation", "unverified rumours", "clickbait headlines"]
    },
    {
      word: "Cornerstone",
      definition: "A foundational, indispensable pillar upon which a system has historically rested.",
      phonetic: "/ˈkɔː.nə.stəʊn/",
      term: "Cornerstone",
      meaning: "A central historic foundation of something important.",
      example: "Printed newspapers historically served as the cornerstone of public journalism.",
      sampleSentence: "Printed newspapers historically served as the cornerstone of public journalism.",
      collocations: ["cornerstone of journalism", "historical cornerstone", "civic cornerstone"]
    },
    {
      word: "Outdated",
      definition: "No longer current or accurate because newer developments have already occurred.",
      phonetic: "/ˌaʊtˈdeɪ.tɪd/",
      term: "Outdated",
      meaning: "Behind the latest events and no longer up to date.",
      example: "Morning print headlines are frequently outdated before readers finish breakfast.",
      sampleSentence: "Morning print headlines are frequently outdated before readers finish breakfast.",
      collocations: ["already outdated", "quickly outdated", "rapidly obsolete"]
    },
    {
      word: "Niche Audience",
      definition: "A smaller, specialised segment of readers rather than the general majority.",
      phonetic: "/niːʃ ˈɔː.di.əns/",
      term: "Niche Audience",
      meaning: "A loyal but relatively small group of dedicated readers.",
      example: "While print newspapers will keep a loyal niche audience, digital news serves the majority.",
      sampleSentence: "While print newspapers will keep a loyal niche audience, digital news serves the majority.",
      collocations: ["loyal niche audience", "niche readership", "mainstream majority"]
    },
    {
      word: "Environmentally Sustainable",
      definition: "Causing minimal ecological harm or resource depletion over the long term.",
      phonetic: "/ɪnˌvaɪ.rənˈmen.təl.i səˈsteɪ.nə.bəl/",
      term: "Environmentally Sustainable",
      meaning: "Eco-friendly and avoiding needless paper and transport waste.",
      example: "Digital e-editions are significantly more environmentally sustainable than daily paper runs.",
      sampleSentence: "Digital e-editions are significantly more environmentally sustainable than daily paper runs.",
      collocations: ["environmentally sustainable", "paper and distribution costs", "ecological footprint"]
    },
    {
      word: "Tactile Comfort",
      definition: "The physical pleasure of holding and turning real paper pages while reading.",
      phonetic: "/ˈtæk.taɪl ˈkʌm.fət/",
      term: "Tactile Comfort",
      meaning: "The familiar physical feel of reading an actual paper newspaper.",
      example: "Many older readers still value the tactile comfort of turning physical newspaper pages.",
      sampleSentence: "Many older readers still value the tactile comfort of turning physical newspaper pages.",
      collocations: ["tactile comfort", "habitual reading", "distraction-free reading"]
    },
    {
      word: "Digital Divide",
      definition: "The gap between regions or groups with reliable internet access and those without.",
      phonetic: "/ˈdɪdʒ.ɪ.təl dɪˈvaɪd/",
      term: "Digital Divide",
      meaning: "Unequal access to smartphones and broadband across different areas or ages.",
      example: "In rural areas affected by the digital divide, local newspapers remain vital.",
      sampleSentence: "In rural areas affected by the digital divide, local newspapers remain vital.",
      collocations: ["digital divide", "low-connectivity regions", "internet penetration"]
    },
    {
      word: "Principal News Source",
      definition: "The single most relied-upon channel through which citizens follow current events.",
      phonetic: "/ˈprɪn.sə.pəl njuːz sɔːs/",
      term: "Principal News Source",
      meaning: "The main or most important place where people get their daily news.",
      example: "I firmly disagree that newspapers will remain the principal news source for most people.",
      sampleSentence: "I firmly disagree that newspapers will remain the principal news source for most people.",
      collocations: ["principal news source", "dominant news medium", "primary source of news"]
    }
  ],

  vocabHunt: [
    "real-time updates",
    "print circulation",
    "editorial credibility",
    "digital migration",
    "legacy publications",
    "multimedia richness",
    "digital natives",
    "breaking developments",
    "static newsprint",
    "curated news apps",
    "viral misinformation",
    "cornerstone",
    "outdated",
    "niche audience",
    "environmentally sustainable",
    "tactile comfort",
    "digital divide",
    "principal news source"
  ],

  connectorsTier: {
    sTier: [
      "I strongly disagree with this view, as the unmatched speed, accessibility, and multimedia depth of digital news…",
      "One compelling reason newspapers will not remain the leading news source is that…",
      "Furthermore, generational media habits and interactive multimedia formats have permanently shifted…",
      "While print journalism may retain a loyal niche audience, the superior speed…"
    ],
    aTier: [
      "Because printed editions are compiled the night before publication, their headlines are often outdated…",
      "By contrast, online news portals, mobile alerts, and reputable broadcasters deliver…",
      "Simultaneously, plummeting print circulation and rising paper and distribution costs have forced…",
      "In conclusion, I firmly disagree that newspapers will remain the principal news source for most people."
    ],
    bTier: [
      "During fast-moving global events such as international elections, for instance, millions rely on…",
      "Legacy publications such as The Independent in the UK, for example, ceased daily print production…",
      "…illustrating how decisively mainstream readership has migrated to the internet."
    ]
  },

  strategicLinkers: [
    {
      zone: "Zone 1: Introduction — Paraphrase & Clear Extent of Disagreement",
      badge: "Opening Stance",
      placementRule: "Paraphrase the newspaper-vs-internet debate neutrally in Sentence 1 and state your exact extent of disagreement in Sentence 2.",
      items: [
        {
          phrase: "Although printed newspapers have historically served as the cornerstone of public journalism,…",
          functionDesc: "Concessive academic paraphrase acknowledging newspapers' historical importance before introducing the debate.",
          example: "Although printed newspapers have historically served as the cornerstone of public journalism, some argue that they will continue to be the primary source of news for most people despite rising online readership."
        },
        {
          phrase: "I strongly disagree with this view, as the unmatched speed, accessibility, and multimedia depth…",
          functionDesc: "Direct, unmistakable extent-of-opinion thesis previewing both body paragraph reasons.",
          example: "I strongly disagree with this view, as the unmatched speed, accessibility, and multimedia depth of digital news—combined with declining print circulation and younger generations' media habits—make the internet the dominant news medium for the majority."
        }
      ]
    },
    {
      zone: "Zone 2: Body 1 — Main Reason 1 (Speed & Accessibility) + Contrast",
      badge: "Opinion Pillar 1",
      placementRule: "Open Body 1 with your strongest reason (real-time speed & smartphone access), contrast overnight print lag against instant online alerts, and anchor with a live-news example.",
      items: [
        {
          phrase: "One compelling reason newspapers will not remain the leading news source is that…",
          functionDesc: "Sharp topic sentence introducing Main Reason 1 directly aligned with the prompt.",
          example: "One compelling reason newspapers will not remain the leading news source is that digital platforms offer instantaneous updates and effortless global accessibility that print media simply cannot match."
        },
        {
          phrase: "By contrast, online news portals, mobile alerts, and reputable broadcasters deliver…",
          functionDesc: "Highlights the sharp speed and cost contrast between print lag and digital immediacy.",
          example: "By contrast, online news portals, mobile alerts, and reputable broadcasters deliver breaking developments within seconds—often free of charge."
        }
      ]
    },
    {
      zone: "Zone 3: Body 2 — Main Reason 2 (Demographics, Multimedia & Print Decline)",
      badge: "Opinion Pillar 2",
      placementRule: "Introduce your second distinct reason (generational shift + multimedia formats + shrinking print viability) and prove it with a real legacy publisher example.",
      items: [
        {
          phrase: "Furthermore, generational media habits and interactive multimedia formats have…",
          functionDesc: "Smooth additive transition introducing Main Reason 2.",
          example: "Furthermore, generational media habits and interactive multimedia formats have permanently shifted the majority of readers away from physical newspapers."
        },
        {
          phrase: "Simultaneously, plummeting print circulation and rising paper and distribution costs have forced…",
          functionDesc: "Adds economic and environmental reinforcement showing why print cannot stay dominant.",
          example: "Simultaneously, plummeting print circulation and rising paper and distribution costs have forced major publishers to downsize print runs or move exclusively online."
        }
      ]
    },
    {
      zone: "Zone 4: Specific Real-World Exemplification",
      badge: "Evidence Anchor",
      placementRule: "Anchor both Body 1 and Body 2 with concrete, real-world illustrations rather than vague hypotheticals.",
      items: [
        {
          phrase: "During fast-moving global events such as…, for instance, millions rely on…",
          functionDesc: "Grounds Body 1's speed argument in realistic global breaking-news moments.",
          example: "During fast-moving global events such as international elections, extreme weather warnings, or financial market shifts, for instance, millions rely on live digital feeds rather than waiting twenty-four hours for a printed edition."
        },
        {
          phrase: "Legacy publications such as The Independent in the UK, for example, ceased…",
          functionDesc: "Authentic industry proof demonstrating mainstream digital migration.",
          example: "Legacy publications such as The Independent in the UK, for example, ceased daily print production altogether to focus on digital audiences, illustrating how decisively mainstream readership has migrated to the internet."
        }
      ]
    },
    {
      zone: "Zone 5: Conclusion — Sum-Up All Main Reasons + Restate Opinion",
      badge: "Final Verdict",
      placementRule: "Restate your strong disagreement in Sentence 1 and sum up all core reasons cleanly in Sentence 2 (briefly nodding to print's niche audience).",
      items: [
        {
          phrase: "In conclusion, I firmly disagree that newspapers will remain the principal news source…",
          functionDesc: "Crisp restatement of extent of disagreement matching the Introduction 100%.",
          example: "In conclusion, I firmly disagree that newspapers will remain the principal news source for most people."
        },
        {
          phrase: "While print journalism may retain a loyal niche audience, the superior speed…",
          functionDesc: "Balanced Band 9 synthesis wrapping up every main reason in fresh wording.",
          example: "While print journalism may retain a loyal niche audience, the superior speed, convenience, multimedia richness, and generational reach of online platforms ensure that the internet will continue to dominate how the majority stay informed."
        }
      ]
    }
  ],

  // 14 High-Utility Academic Collocations
  powerExpressions: [
    {
      expression: "Cornerstone of public journalism",
      meaning: "Historic foundational pillar of civic news reporting.",
      example: "Printed broadsheets long served as the cornerstone of public journalism."
    },
    {
      expression: "Instantaneous updates",
      meaning: "Live news reports published within seconds of an event.",
      example: "Online platforms provide instantaneous updates during breaking global crises."
    },
    {
      expression: "Effortless global accessibility",
      meaning: "Ability to read news from anywhere in the world via smartphone.",
      example: "Digital apps offer effortless global accessibility that local print stands cannot equal."
    },
    {
      expression: "Compiled the night before",
      meaning: "Assembled and finalised hours prior to morning print distribution.",
      example: "Because newspapers are compiled the night before, morning stories often lag behind events."
    },
    {
      expression: "Breaking developments",
      meaning: "Urgent, newly occurring news events unfolding in real time.",
      example: "Readers turn to mobile news alerts for breaking developments throughout the day."
    },
    {
      expression: "Curated news apps",
      meaning: "Mobile platforms organising verified headlines cleanly for subscribers.",
      example: "Younger professionals rely on curated news apps and morning podcasts."
    },
    {
      expression: "Interactive data graphics",
      meaning: "Clickable charts and maps that clarify complex stories visually.",
      example: "Online newsrooms enrich investigative pieces with interactive data graphics."
    },
    {
      expression: "Static newsprint",
      meaning: "Fixed physical newspaper pages unable to update or host video.",
      example: "Rich multimedia formats offer context that static newsprint cannot replicate."
    },
    {
      expression: "Plummeting print circulation",
      meaning: "Steep, sustained decline in physical newspaper copies sold.",
      example: "Plummeting print circulation has reshaped the business model of daily journalism."
    },
    {
      expression: "Legacy publications",
      meaning: "Historic, long-standing newspaper brands founded in the print era.",
      example: "Many legacy publications now earn most of their readership through digital subscriptions."
    },
    {
      expression: "Digital migration",
      meaning: "The structural movement of audiences and publishers to online platforms.",
      example: "The shift to digital-only editions highlights the scale of global digital migration."
    },
    {
      expression: "Loyal niche audience",
      meaning: "A dedicated smaller segment of readers, distinct from the general majority.",
      example: "Printed weekend editions may survive for a loyal niche audience."
    },
    {
      expression: "Editorial credibility",
      meaning: "High public trust earned through professional verification and fact-checking.",
      example: "Top news brands bring their editorial credibility directly onto their websites and apps."
    },
    {
      expression: "Dominant news medium",
      meaning: "The primary channel used by most citizens to stay informed.",
      example: "The internet has decisively become the dominant news medium for the majority."
    }
  ],

  // 4 Guided Brainstorm Cards
  brainstormCards: [
    {
      id: "card-1",
      stepNum: 1,
      badge: "Disagree 01 • Speed & Convenience",
      title: "Why Does Online News Outperform Print Daily?",
      question:
        "Why do millions of people check their smartphones for news instead of waiting for the morning newspaper?",
      thinkingLens:
        "Compare a 24-hour overnight print cycle against live breaking alerts, free access, and anytime smartphone portability.",
      selfCheck:
        "Did you connect instantaneous updates, outdated morning headlines, and effortless mobile accessibility?",
      idea:
        "Digital platforms deliver instantaneous real-time updates anywhere via smartphone—often free—whereas printed editions compiled overnight are already outdated by morning.",
      promptInsight:
        "This forms a rock-solid Body Paragraph 1 (Main Reason 1) anchored with breaking-news examples like elections or severe weather.",
      collocations: [
        "instantaneous updates",
        "breaking developments",
        "effortless accessibility"
      ],
      example:
        "Millions checking live digital feeds during elections, severe weather alerts, or financial market shifts instead of waiting 24 hours."
    },
    {
      id: "card-2",
      stepNum: 2,
      badge: "Disagree 02 • Generations & Multimedia",
      title: "Why Won't Newspapers Remain #1 for the Majority?",
      question:
        "How are younger generations' habits and modern multimedia formats reshaping the future of newspapers?",
      thinkingLens:
        "Think about how under-40 audiences consume news (apps, videos, podcasts, interactive charts) AND why major publishers are cutting print runs.",
      selfCheck:
        "Did you link digital-native habits, multimedia richness, plummeting print circulation, and publishers going digital-only?",
      idea:
        "Younger digital-native generations prefer interactive multimedia formats on apps, while falling circulation and rising print costs are pushing legacy publishers online.",
      promptInsight:
        "This forms a crisp Body Paragraph 2 (Main Reason 2), backed by real industry proof such as The Independent going digital-only.",
      collocations: [
        "generational shift",
        "multimedia richness",
        "plummeting print circulation"
      ],
      example:
        "Legacy titles like The Independent ceasing daily print runs to focus exclusively on digital audiences."
    },
    {
      id: "card-3",
      stepNum: 3,
      badge: "Agree Perspective • Print's Remaining Value",
      title: "Why Do Some Readers Still Defend Newspapers?",
      question:
        "What genuine strengths do physical newspapers still hold over random internet content?",
      thinkingLens:
        "Consider editorial fact-checking vs social-media rumours, older readers' tactile habits, and low-internet rural areas.",
      selfCheck:
        "Did you mention editorial credibility, older habitual readers, distraction-free depth, or rural connectivity gaps?",
      idea:
        "Established newspapers retain strong editorial credibility, tactile comfort for older readers, and reach in low-connectivity areas—though this represents a niche rather than the majority.",
      promptInsight:
        "Understanding this side lets you write a mature Band 9 nuance ('While print may retain a loyal niche audience...') without weakening your disagreement!",
      collocations: [
        "editorial credibility",
        "tactile comfort",
        "loyal niche audience"
      ],
      example:
        "Older habitual readers enjoying distraction-free weekend broadsheets or rural households with patchy broadband."
    },
    {
      id: "card-4",
      stepNum: 4,
      badge: "Exam Strategy • 'Majority of People'",
      title: "How Do We Answer 'To What Extent' Decisively?",
      question:
        "Why is focusing on the phrase 'for the majority of people' the secret to a Band 9 stance on this prompt?",
      thinkingLens:
        "Ask yourself: does disagreeing mean newspapers will go 100% extinct—or simply that they will NOT remain the #1 source for MOST people?",
      selfCheck:
        "Did you confirm that acknowledging print's niche survival while firmly disagreeing about majority dominance keeps your stance 100% logical?",
      idea:
        "Newspapers may survive for a loyal niche, yet because reputable broadsheets publish digitally and most people rely on fast mobile news, the internet decisively holds the majority.",
      promptInsight:
        "Never contradict yourself—state 'I strongly disagree' in Intro, prove it across Body 1 & Body 2, and reaffirm it cleanly in Conclusion.",
      collocations: [
        "principal news source",
        "dominant news medium",
        "niche readership"
      ],
      example:
        "Trusted outlets like BBC, Reuters, and The Guardian delivering verified journalism digitally to global audiences."
    }
  ],

  fluidVocab: [
    {
      word: "Real-time updates",
      pos: "noun phrase",
      meaning: "Live news reports published instantaneously as events happen.",
      naturalCollocation: "deliver real-time updates",
      organicExample: "Online news portals deliver real-time updates within seconds during breaking global events.",
      mechanicalPitfall: "Avoid clunky phrasing like 'giving very fast news at the same time'; use 'real-time updates'.",
      examinerInsight: "Core Body 1 expression contrasting digital speed cleanly against overnight print lag."
    },
    {
      word: "Print circulation",
      pos: "noun phrase",
      meaning: "The volume of physical newspaper copies printed, distributed, and sold.",
      naturalCollocation: "plummeting print circulation",
      organicExample: "Plummeting print circulation and rising paper costs have forced legacy publishers to downsize print runs.",
      mechanicalPitfall: "Avoid informal wording like 'fewer paper newspapers being sold'; 'plummeting print circulation' is Band 9.",
      examinerInsight: "Precise journalism-industry collocation that elevates Body 2 immediately."
    },
    {
      word: "Editorial credibility",
      pos: "noun phrase",
      meaning: "Public trust earned through fact-checked, accountable professional reporting.",
      naturalCollocation: "retain editorial credibility",
      organicExample: "Although broadsheets retain editorial credibility, readers increasingly access their verified reporting online.",
      mechanicalPitfall: "Avoid vague phrasing like 'newspapers are more believable'; use 'editorial credibility'.",
      examinerInsight: "Ideal for nuanced Band 9 concessions without oversimplifying online news as all fake."
    },
    {
      word: "Digital migration",
      pos: "noun phrase",
      meaning: "The sustained shift of readers and media organisations from print to online channels.",
      naturalCollocation: "decisive digital migration",
      organicExample: "Major publishers discontinuing print editions reflect how decisive mainstream digital migration has become.",
      mechanicalPitfall: "Avoid wordy phrasing like 'everyone moving from paper to computers'; 'digital migration' is crisp and academic.",
      examinerInsight: "Powerful summarising noun phrase for Body 2 and Conclusion."
    }
  ],

  consequences: [
    {
      type: "positive",
      title: "Disagree Pillar 1: Real-Time Speed & Smartphone Convenience",
      category: "standard",
      desc: "Digital news delivers live breaking updates anywhere at low or zero cost, making overnight print lag obsolete.",
      example: "Millions tracking live election results or severe weather alerts on mobile apps.",
      level: "Body 1 (Model Stance)",
      simpleTakeaway: "Speed and anytime phone access decisively beat a 24-hour print cycle.",
      collocation: "real-time updates"
    },
    {
      type: "positive",
      title: "Disagree Pillar 2: Digital Natives, Multimedia & Print Decline",
      category: "standard",
      desc: "Younger readers prefer interactive videos, podcasts, and news apps while falling circulation pushes legacy publishers online.",
      example: "The Independent ending daily print runs to serve exclusively digital audiences.",
      level: "Body 2 (Model Stance)",
      simpleTakeaway: "Demographics, rich formats, and publishing economics seal online dominance.",
      collocation: "plummeting print circulation"
    },
    {
      type: "negative",
      title: "Agree Angle 1: Editorial Credibility vs Online Misinformation",
      category: "standard",
      desc: "Traditional newspapers apply strict fact-checking that contrasts with unverified social-media rumours.",
      example: "Older readers trusting verified national broadsheets over viral clickbait.",
      level: "Agree Side / Niche Nuance",
      simpleTakeaway: "Credibility matters—yet trusted newspapers now publish verified reporting online too.",
      collocation: "editorial credibility"
    },
    {
      type: "negative",
      title: "Agree Angle 2: Older Habitual Readers & Rural Connectivity Gaps",
      category: "standard",
      desc: "Retirees value tactile print comfort, and low-internet regions still rely on affordable local dailies.",
      example: "Regional-language newspapers serving rural areas with patchy broadband.",
      level: "Agree Side / Niche Nuance",
      simpleTakeaway: "Print survives in specific niches, yet no longer leads for the majority.",
      collocation: "loyal niche audience"
    }
  ],

  evaluationArguments: [
    {
      type: "argument",
      title: "Instantaneous Updates & Anytime Accessibility",
      reason: "Printed papers compiled overnight are outdated during fast-moving events.",
      development:
        "Online portals and reputable broadcasters deliver verified breaking developments within seconds—often free or via affordable subscriptions on smartphones.",
      example: "Live digital feeds during elections, extreme weather warnings, or market shifts.",
      level: "Body 1 (Main Reason 1)",
      simpleTakeaway: "Real-time speed and convenience make online news unbeatable for daily use.",
      collocation: "real-time updates"
    },
    {
      type: "argument",
      title: "Generational Shift, Multimedia Depth & Shrinking Print Runs",
      reason: "Digital natives consume news through apps, videos, podcasts, and interactive graphics.",
      development:
        "Falling print circulation and rising paper/distribution costs have compelled legacy publishers to downsize print or move exclusively online.",
      example: "The Independent in the UK ceasing daily print production to focus on digital audiences.",
      level: "Body 2 (Main Reason 2)",
      simpleTakeaway: "Demographics and industry economics ensure the majority stay online.",
      collocation: "digital migration"
    },
    {
      type: "counterpoint",
      title: "Print's Remaining Credibility & Niche Readership",
      reason: "Established broadsheets still enjoy trust and loyal older or rural readers.",
      development:
        "While print journalism will retain a loyal niche audience, the fact that respected newspapers themselves publish online removes print's old monopoly on credibility.",
      example: "Weekend broadsheet subscribers alongside millions reading the same brand's digital app.",
      level: "Nuanced Conclusion Concession",
      simpleTakeaway: "Niche survival does not equal remaining #1 for the majority.",
      collocation: "loyal niche audience"
    }
  ],

  facultyAngles: [
    {
      type: "positive",
      title: "Breaking the False Dichotomy: 'Online' Includes Trusted Broadsheets",
      development:
        "Weak essays assume 'online news = fake social media'. A Band 9 essay notes that reputable broadcasters and broadsheets publish their fact-checked journalism digitally first."
    },
    {
      type: "negative",
      title: "Precision Around the Prompt's Qualifier: 'For the Majority of People'",
      development:
        "Conceding that print newspapers will survive for a loyal niche while proving they will NOT remain the primary source for the majority shows crisp Band 9 Task Response."
    }
  ],

  causeAndEffectChains: CAUSE_AND_EFFECT_CHAINS,
  facultyDeeperProblems: FACULTY_DEEPER_PROBLEMS,
  facultyDeeperSolutions: FACULTY_DEEPER_SOLUTIONS,
  usefulLinkersByFunction: USEFUL_LINKERS_BY_FUNCTION,

  smartboardBrainstormMap: {
    title: "Will Newspapers Remain the Most Important News Source for the Majority?",
    problems: [
      "Strict editorial fact-checking vs viral online rumours",
      "Tactile reading comfort for older habitual readers",
      "Vital reach in rural & low-connectivity regions",
      "Distraction-free long-form investigative depth",
      "Local municipal & community coverage",
      "Shared public copies in libraries & cafés"
    ],
    solutions: [
      "Instant real-time updates vs 24-hour print lag",
      "Anytime smartphone accessibility & free/low cost",
      "Permanent generational shift of digital natives",
      "Rich multimedia (video, podcasts, interactive charts)",
      "Plummeting print circulation & digital-only pivots",
      "Greater environmental sustainability than paper"
    ],
    centralMessage:
      "I strongly disagree: while newspapers retain a loyal niche audience, the real-time speed, smartphone convenience, multimedia richness, and generational reach of online platforms ensure the internet will dominate for the majority."
  },

  fiveMinuteClassroomChallenge: {
    questions: [
      "Where did you read your last three breaking news stories—in a printed newspaper or on your phone?",
      "If reputable newspapers publish the exact same fact-checked articles on their apps, why would most people pay for paper?",
      "Which groups of people still prefer physical newspapers today, and are they the majority or a niche?",
      "Can you name a real newspaper that shrank its print edition or moved entirely online?"
    ],
    discussionQuestion:
      "Even if printed newspapers remain respected for editorial quality, why is it unrealistic to expect them to stay the primary news source for the majority of people?",
    discussionContext:
      "Trains students to commit clearly to a strong Opinion stance ('Strongly Disagree') backed by 2 distinct, concrete body paragraphs and a brief Band 9 niche concession."
  },

  teachingRecommendation: {
    bestProblems: "Body 1: Instantaneous real-time updates & smartphone convenience vs overnight print lag",
    bestSolutions: "Body 2: Generational shift, multimedia richness & plummeting print circulation (e.g., The Independent)",
    recyclingVsReducingDistinction:
      "Focus directly on 'for the majority of people': concede print's loyal niche briefly in the Conclusion without softening your strong disagreement."
  }
};
