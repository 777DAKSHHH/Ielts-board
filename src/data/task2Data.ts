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
   STUDENT IDEA BANK: CAUSES (WHY ARE CRIME SHOWS & MOVIES SO POPULAR?)
   ========================================================================== */
export const CAUSES_IDEA_BANK: IdeaBankItem[] = [
  {
    id: "cause-1",
    badge: "Cause 01 • Safe Suspense & Taboo Curiosity",
    title: "Psychological Suspense and Safe Exploration of Dark Behaviour",
    mainIdea:
      "Crime programmes satisfy natural human curiosity about danger, moral boundaries, and taboo behaviour within the complete safety of home.",
    supportingReason:
      "Audiences experience an adrenaline rush and vicarious thrill without facing real-world harm, making crime mysteries uniquely gripping compared with ordinary drama.",
    example:
      "Viewers eagerly follow tense detective series and true-crime docuseries late at night to experience suspense while remaining physically secure on their sofa.",
    collocations: ["vicarious thrill", "taboo behaviour", "psychological suspense"]
  },
  {
    id: "cause-2",
    badge: "Cause 02 • Forensics & Justice Fascination",
    title: "Intellectual Curiosity About Criminal Psychology and Forensics",
    mainIdea:
      "Many viewers are fascinated by how investigators analyse clues, profile offenders, and use modern forensic science to solve complex cases.",
    supportingReason:
      "Following an investigation turns passive watching into an interactive mental puzzle where audiences test their own deductions alongside detectives.",
    example:
      "Procedural dramas and courtroom documentaries attract millions who enjoy piecing together DNA evidence, alibis, and motives before the final reveal.",
    collocations: ["forensic investigation", "criminal psychology", "mental puzzle"]
  },
  {
    id: "cause-3",
    badge: "Cause 03 • Streaming Platforms & Binge Culture",
    title: "On-Demand Streaming Algorithms and High-Budget Production",
    mainIdea:
      "Global streaming services invest heavily in glossy crime series and use cliffhanger pacing and recommendation algorithms to drive binge-watching.",
    supportingReason:
      "Instant access to entire seasons removes weekly waiting periods and continually surfaces similar true-crime titles right after viewers finish a show.",
    example:
      "Major platforms routinely top global viewing charts with limited true-crime documentaries promoted directly on subscribers' home screens.",
    collocations: ["on-demand streaming", "binge-watching", "cliffhanger pacing"]
  },
  {
    id: "cause-4",
    badge: "Cause 04 • Emotional Catharsis & Moral Closure",
    title: "Desire for Moral Order and Justice Prevailing",
    mainIdea:
      "Crime fiction provides comforting emotional closure because chaos is usually resolved and wrongdoers are held accountable by the end of the story.",
    supportingReason:
      "In an unpredictable world where real injustices often go unresolved, watching offenders get caught restores a reassuring sense of fairness.",
    example:
      "Classic police procedurals remain perennial favourites largely because each episode reliably moves from disorder to arrest and justice.",
    collocations: ["emotional closure", "held accountable", "sense of justice"]
  },
  {
    id: "cause-5",
    badge: "Cause 05 • Social Media & Collective Sleuthing",
    title: "Online Communities, Podcasts, and Armchair Detecting",
    mainIdea:
      "Social media forums and companion podcasts turn crime viewing into a shared social event where fans debate theories and evidence together.",
    supportingReason:
      "Discussing suspects and plot twists online boosts word-of-mouth buzz, drawing even casual viewers into trending crime releases.",
    example:
      "Viral true-crime series spark massive online discussion threads where viewers dissect timelines and share hypotheses within hours of release.",
    collocations: ["armchair detecting", "word-of-mouth buzz", "shared viewing"]
  },
  {
    id: "cause-6",
    badge: "Cause 06 • Survival Instinct & Risk Learning",
    title: "Evolutionary Survival Instinct to Learn About Threats",
    mainIdea:
      "Psychologists note that humans instinctively pay close attention to stories of danger so they can recognise red flags and protect themselves.",
    supportingReason:
      "Observing how scams, abductions, or deceptions unfold gives audiences a perceived mental rehearsal for avoiding similar real-life hazards.",
    example:
      "Documentaries about identity theft and romance scams attract wide audiences eager to learn how fraudsters manipulate unsuspecting victims.",
    collocations: ["survival instinct", "recognise warning signs", "personal vigilance"]
  }
];

/* ==========================================================================
   STUDENT IDEA BANK: SOCIETAL EFFECTS (NEGATIVE & POSITIVE IMPACTS)
   ========================================================================== */
export const EFFECTS_IDEA_BANK: IdeaBankItem[] = [
  {
    id: "effect-1",
    badge: "Effect 01 (Negative) • Distorted Fear & Distrust",
    title: "Exaggerated Anxiety and Eroded Social Trust ('Mean World Syndrome')",
    mainIdea:
      "Constant exposure to dramatised violence and rare extreme offences distorts public perception of actual crime rates, fuelling unnecessary fear.",
    supportingReason:
      "Heavy viewers frequently assume society is far more dangerous than statistics confirm, leading to suspicion of strangers and weakened community cohesion.",
    example:
      "Suburban residents who binge true-crime series often avoid walking alone at dusk or demand harsher policing even in cities where violent crime has fallen.",
    collocations: ["distorted perception", "erode social trust", "exaggerated anxiety"]
  },
  {
    id: "effect-2",
    badge: "Effect 02 (Positive) • Safety & Scam Awareness",
    title: "Greater Personal Vigilance and Public Safety Education",
    mainIdea:
      "Crime documentaries and dramas educate everyday citizens about common fraud tactics, digital scams, and practical personal safety precautions.",
    supportingReason:
      "Seeing realistic portrayals of deception helps audiences spot red flags early and adopt safer habits online and in public spaces.",
    example:
      "High-profile docuseries on cyber-fraud and phishing schemes have prompted viewers to tighten banking security and warn elderly relatives.",
    collocations: ["personal safety precautions", "civic vigilance", "spot warning signs"]
  },
  {
    id: "effect-3",
    badge: "Effect 03 (Positive) • Justice Scrutiny & Reform",
    title: "Increased Civic Scrutiny of Wrongful Convictions and Police Conduct",
    mainIdea:
      "Investigative crime programmes illuminate flaws in legal procedures, encouraging citizens to demand transparency and fair trials.",
    supportingReason:
      "Public attention on poorly handled evidence or coerced confessions puts constructive pressure on authorities to review questionable verdicts.",
    example:
      "Acclaimed investigative docuseries have renewed public interest in cold cases and directly contributed to formal appeals and legal reforms.",
    collocations: ["miscarriages of justice", "civic scrutiny", "legal accountability"]
  },
  {
    id: "effect-4",
    badge: "Effect 04 (Negative) • Desensitisation & Glamorisation",
    title: "Emotional Desensitisation to Violence and Romanticising Offenders",
    mainIdea:
      "Repeated consumption of graphic crime entertainment can blunt viewers' empathy for victims while inadvertently glamorising charismatic criminals.",
    supportingReason:
      "When real tragedies are packaged with slick soundtracks and anti-hero framing, vulnerable audiences may view criminal lifestyles as exciting rather than destructive.",
    example:
      "Stylish gangster films and dramatised serial-killer biopics often attract online fan followings that overshadow the suffering of real victims' families.",
    collocations: ["emotional desensitisation", "glamorise offenders", "blunt empathy"]
  },
  {
    id: "effect-5",
    badge: "Effect 05 (Negative) • Copycat Risks & Forensic Misconceptions",
    title: "Unrealistic Expectations of Policing ('CSI Effect') and Copycat Behaviour",
    mainIdea:
      "Sensationalised shows can either give impressionable individuals harmful criminal ideas or create unrealistic public expectations of forensic proof.",
    supportingReason:
      "Jurors conditioned by fast-paced dramas sometimes expect instant DNA results in every case, while rare vulnerable viewers may imitate depicted methods.",
    example:
      "Legal experts note that real-life jurors occasionally question solid witness testimony simply because a case lacks flashy laboratory evidence seen on television.",
    collocations: ["unrealistic expectations", "copycat behaviour", "forensic misconceptions"]
  },
  {
    id: "effect-6",
    badge: "Effect 06 (Positive) • Career Inspiration in Law & Forensics",
    title: "Growing Interest in Criminology, Law, and Forensic Science Careers",
    mainIdea:
      "Engaging portrayals of investigators, prosecutors, and forensic analysts inspire young people to pursue careers in criminal justice and law enforcement.",
    supportingReason:
      "Seeing science and analytical reasoning used to protect communities motivates students to enrol in criminology, law, and forensic chemistry programmes.",
    example:
      "Universities across Europe and North America have reported sustained rises in criminology and forensic science applications following hit investigative shows.",
    collocations: ["forensic science", "criminal justice careers", "analytical reasoning"]
  }
];

/* Backward-compatible aliases */
export const ADVANTAGES_IDEA_BANK = CAUSES_IDEA_BANK;
export const DISADVANTAGES_IDEA_BANK = EFFECTS_IDEA_BANK;

/* ==========================================================================
   FACULTY DEEPER PERSPECTIVES
   ========================================================================== */
export const FACULTY_DEEPER_PROBLEMS: FacultyDeeperItem[] = [
  {
    name: "Benign Masochism & Safe Adrenaline",
    development:
      "Psychologists call the enjoyment of controlled fear 'benign masochism': viewers enjoy the physiological thrill of suspense precisely because their brain knows the screen guarantees safety."
  },
  {
    name: "Algorithmic Reinforcement & True-Crime Boom",
    development:
      "Modern streaming platforms lower production costs with documentary formats while using autoplay cliffhangers and recommendation engines to keep crime audiences locked in."
  },
  {
    name: "Puzzle-Solving & Cognitive Engagement",
    development:
      "Unlike passive melodrama, crime mysteries engage working memory—inviting audiences to evaluate clues, detect contradictions, and predict motives like amateur investigators."
  },
  {
    name: "Moral Contrast & Symbolic Order",
    development:
      "Crime narratives draw sharp lines between right and wrong, offering audiences psychological reassurance that social norms can be defended when offenders face justice."
  },
  {
    name: "Vicarious Threat Rehearsal",
    development:
      "Evolutionary psychology suggests audiences—especially people concerned about personal vulnerability—consume crime stories to mentally rehearse spotting danger and deception."
  },
  {
    name: "Participatory Digital Culture",
    development:
      "True-crime podcasts, Reddit threads, and short-form video breakdowns extend a 50-minute episode into a week-long communal debate, supercharging popularity."
  }
];

export const FACULTY_DEEPER_SOLUTIONS: FacultyDeeperItem[] = [
  {
    name: "Cultivation Theory & 'Mean World Syndrome'",
    development:
      "Media scholars observe that heavy crime-media consumers internalise a distorted worldview, overestimating violent crime even when official national statistics show long-term declines."
  },
  {
    name: "Civic Accountability & Innocence Reviews",
    development:
      "On the constructive side, investigative docuseries shine public light on flawed interrogations and cold cases, occasionally mobilising legal teams and justice reforms."
  },
  {
    name: "Victim Commodification & Empathy Fatigue",
    development:
      "Turning real-life tragedies into slick entertainment risks re-traumatising surviving families and numbing audiences to human suffering through repeated graphic depictions."
  },
  {
    name: "The 'CSI Effect' on Courts & Policing",
    development:
      "Dramatised forensic breakthroughs can inflate jurors' expectations of scientific certainty, complicating prosecutions where solid circumstantial evidence lacks flashy lab visuals."
  },
  {
    name: "Practical Scam Literacy & Self-Protection",
    development:
      "Well-researched crime documentaries equip ordinary citizens with concrete awareness of financial fraud, online grooming, and coercive control."
  },
  {
    name: "Balanced Media Literacy as the Key Variable",
    development:
      "Ultimately, whether crime media harms or helps society depends on critical viewing: treating fictionalised drama as entertainment while using factual journalism to build informed vigilance."
  }
];

/* ==========================================================================
   CAUSAL CHAINS (PAIRED CAUSE → SOCIETAL EFFECT ARCHITECTURE)
   ========================================================================== */
export const CAUSE_AND_EFFECT_CHAINS: CauseAndEffectChain[] = [
  {
    id: "chain-a",
    title: "Body 1 Chain: Safe Suspense & Streaming → Distorted Fear",
    subtitle: "Cause 1 → Negative Societal Effect → Example",
    steps: [
      "Human curiosity about suspense & taboo behaviour + streaming algorithms",
      "Heavy binge-watching of dramatised violence and extreme true-crime cases",
      "Distorted perception of real crime rates ('mean world syndrome')",
      "Eroded community trust & unwarranted fear even in safe neighbourhoods"
    ]
  },
  {
    id: "chain-b",
    title: "Body 2 Chain: Forensic Curiosity → Vigilance & Accountability",
    subtitle: "Cause 2 → Positive Societal Effect → Example",
    steps: [
      "Public fascination with criminal psychology, forensics & courtroom justice",
      "Wider viewing of investigative documentaries & legal dramas",
      "Greater citizen awareness of scams, red flags & legal procedures",
      "Stronger personal safety habits & public scrutiny of wrongful convictions"
    ]
  }
];

/* ==========================================================================
   FUNCTIONAL DISCOURSE LINKERS (CAUSE & EFFECT ESSAY BANK)
   ========================================================================== */
export const USEFUL_LINKERS_BY_FUNCTION: FunctionalLinkerCategory[] = [
  {
    purpose: "Introducing the Main Cause (Why?)",
    expressions: [
      "One major reason crime-themed programmes have become so popular is that…",
      "Another compelling driver behind the rise of crime media is…",
      "This growing appeal stems primarily from…"
    ]
  },
  {
    purpose: "Linking Directly From Cause to Societal Effect",
    expressions: [
      "However, this constant exposure to dramatised violence can negatively affect society by…",
      "Encouragingly, this curiosity can produce positive societal effects by…",
      "As a direct consequence, heavy viewers often…"
    ]
  },
  {
    purpose: "Explaining Psychological & Social Mechanisms",
    expressions: [
      "When viewers repeatedly watch graphic criminal narratives,…",
      "Because streaming platforms promote cliffhanger binge-watching,…",
      "Informed audiences are better equipped to…"
    ]
  },
  {
    purpose: "Giving Concrete Real-World Examples",
    expressions: [
      "For example, binge-watching true-crime docuseries frequently leads…",
      "For instance, high-profile investigative documentaries and courtroom series have…",
      "A clear illustration of this is…"
    ]
  },
  {
    purpose: "Contrasting Negative vs Positive Societal Effects",
    expressions: [
      "While excessive consumption can fuel exaggerated fear,…",
      "On the constructive side, crime journalism strengthens…",
      "Despite these social drawbacks, such programming also…"
    ]
  },
  {
    purpose: "Academic Cause-and-Effect Verbs",
    expressions: [
      "fuel exaggerated anxiety / erode social trust",
      "distort public perceptions / foster civic vigilance",
      "prompt authorities to review wrongful convictions"
    ]
  },
  {
    purpose: "Summing Up in the Conclusion",
    expressions: [
      "In conclusion, the growing appeal of crime shows and films stems primarily from…",
      "To sum up, although heavy viewing can distort perceptions of safety,…",
      "Overall, crime entertainment reflects both… and produces mixed effects on society."
    ]
  }
];

/* ==========================================================================
   MASTER TASK 2 DATA OBJECT — CRIME TV SHOWS & MOVIES (CAUSE & EFFECT)
   ========================================================================== */
export const TASK2_DATA: Task2Data = {
  id: "crime-shows-movies-cause-effect",
  taskType: "Two-Part Essay (Cause & Effect)",
  title: "Popularity of Crime TV Shows & Movies: Causes and Societal Effects",
  questionText:
    "Watching TV shows and movies about crime is becoming more and more popular these days.\n\nWhy? What effect does it have on society?",
  audioUrl: "",
  timingSeconds: 180,

  sampleIntro:
    "In recent years, television dramas, documentaries, and films centred on crime have attracted a rapidly growing global audience. This essay will examine the key psychological and technological factors driving this surge in popularity before analysing its mixed social effects—namely, heightened public anxiety alongside greater civic awareness of safety and justice.",

  sampleConclusion:
    "In conclusion, the growing appeal of crime shows and films stems primarily from viewers' desire for safe psychological suspense and genuine curiosity about forensic justice. While excessive consumption can fuel exaggerated fear and distrust, such programming also strengthens public safety awareness and civic scrutiny across society.",

  recommendedPosition:
    "Balanced Two-Part Thesis: Pair 1 major cause directly with its societal effect and a concrete example in Body 1 (negative effect: fear/distrust) and Body 2 (positive effect: vigilance/justice scrutiny).",

  strongestArgument:
    "Body 1 pairs safe psychological suspense & streaming culture with distorted fear ('mean world syndrome'); Body 2 pairs fascination with forensics & justice with practical safety awareness and scrutiny of wrongful convictions.",

  introPlanningPoints: [
    "Sentence 1: Paraphrase 'Watching TV shows and movies about crime is becoming more and more popular these days' using formal phrasing ('television dramas, documentaries, and films centred on crime have attracted a rapidly growing global audience').",
    "Sentence 2: Write a clear Thesis previewing BOTH the causes (psychological & technological drivers) and the mixed societal effects (heightened anxiety vs greater civic awareness)."
  ],

  conclusionPlanningPoints: [
    "Sentence 1: Sum-up both main causes (safe psychological suspense + curiosity about forensic justice).",
    "Sentence 2: Sum-up both societal effects cleanly (exaggerated fear/distrust alongside stronger safety awareness and civic scrutiny) with zero new arguments."
  ],

  classroomDiscussion: {
    question:
      "If crime shows can make people feel more anxious about everyday safety, why do millions still binge-watch them—and can they actually benefit society?",
    followUps: [
      "What makes watching a crime mystery different from experiencing real danger?",
      "Have you or someone you know become more cautious—or more fearful—after watching a true-crime series?",
      "Can investigative documentaries genuinely improve police accountability and public awareness of scams?"
    ],
    pedagogicalInsight:
      "Helps students connect each Cause directly to its matching Societal Effect so Body 1 and Body 2 flow as tight, Band 9 paired arguments."
  },

  workbookTopSix: [
    "Psychological Suspense & Safe Exploration of Taboo Behaviour",
    "Fascination with Criminal Psychology & Forensic Investigation",
    "On-Demand Streaming Algorithms & Binge-Watch Culture",
    "Distorted Fear & Eroded Social Trust ('Mean World Syndrome')",
    "Greater Personal Safety Vigilance & Scam Awareness",
    "Civic Scrutiny of Wrongful Convictions & Legal Accountability"
  ],

  modelSentences: {
    positive:
      "Encouragingly, public fascination with forensic investigation and legal dramas strengthens civic vigilance by educating citizens about scams and encouraging scrutiny of wrongful convictions.",
    balanced:
      "While heavy consumption of dramatised crime can distort perceptions of everyday safety and erode social trust, well-researched crime documentaries also promote personal vigilance and legal accountability."
  },

  fiveMinutePlanningMap: {
    causes: [
      {
        id: "cause-1",
        label: "Safe suspense & taboo curiosity",
        note: "Thrill of danger from home, amplified by streaming platforms."
      },
      {
        id: "cause-2",
        label: "Forensics & justice fascination",
        note: "Interactive puzzle-solving and interest in how truth is uncovered."
      },
      {
        id: "cause-3",
        label: "Streaming algorithms & binge pacing",
        note: "Cliffhangers and instant access turn crime series into global hits."
      },
      {
        id: "cause-4",
        label: "Moral closure & online sleuthing",
        note: "Comfort of seeing justice served + social-media theory debates."
      }
    ],
    solutions: [
      {
        id: "effect-1",
        label: "Exaggerated fear & social distrust",
        note: "Viewers overestimate real crime rates ('mean world syndrome')."
      },
      {
        id: "effect-2",
        label: "Safety & scam awareness",
        note: "Citizens learn red flags and adopt practical personal precautions."
      },
      {
        id: "effect-3",
        label: "Scrutiny of wrongful convictions",
        note: "Documentaries renew public pressure to review flawed legal cases."
      },
      {
        id: "effect-4",
        label: "Desensitisation & glamorisation",
        note: "Graphic repetition can blunt empathy or romanticise offenders."
      }
    ],
    teachingRecommendation:
      "Master the exact 4-paragraph Paired Cause-and-Effect Architecture: INTRO (Paraphrase + Thesis), BODY 1 (1 Cause + Negative Effect + Example), BODY 2 (1 Cause + Positive Effect + Example), CON (Sum-up)."
  },

  causesIdeaBank: CAUSES_IDEA_BANK,
  solutionsIdeaBank: EFFECTS_IDEA_BANK,

  /* ==========================================================================
     MANDATORY 4-PARAGRAPH ARCHITECTURE:
     - INTRO: Paraphrase the question + thesis
     - BODY 1: 1 cause + effect + example
     - BODY 2: 1 cause + effect + example
     - CON: Sum-up
     ========================================================================== */
  bodyParagraphs: [
    {
      paraNumber: 1,
      side: "advantages",
      title: "Body 1 (Cause 1 + Effect 1 + Example): Safe Suspense & Streaming → Distorted Fear",
      theme: "Psychological Thrill & On-Demand Streaming → Exaggerated Anxiety & Eroded Trust",
      mainReason:
        "One major reason crime-themed programmes have become so popular is that they satisfy human curiosity about suspense, mystery, and taboo behaviour within the complete safety of home, a trend amplified by on-demand streaming platforms.",
      supportingReasons:
        "However, this constant exposure to dramatised violence and high-profile offences can negatively affect society by distorting public perceptions of real-world crime rates and eroding social trust. When viewers repeatedly watch graphic criminal narratives, they often overestimate everyday danger and become unnecessarily suspicious of strangers—a phenomenon psychologists describe as \"mean world syndrome\".",
      example:
        "For example, binge-watching true-crime docuseries frequently leads suburban residents to demand harsher policing or avoid public spaces even in neighbourhoods where official crime statistics have steadily declined.",
      band9Snippet:
        "“One major reason crime-themed programmes have become so popular is that they satisfy human curiosity about suspense, mystery, and taboo behaviour within the complete safety of home...”"
    },
    {
      paraNumber: 2,
      side: "disadvantages",
      title: "Body 2 (Cause 2 + Effect 2 + Example): Forensic Curiosity → Vigilance & Justice Scrutiny",
      theme: "Interest in Criminal Psychology & Forensics → Safety Awareness & Legal Accountability",
      mainReason:
        "Another compelling driver behind the rise of crime media is widespread fascination with criminal psychology, forensic investigation, and how legal institutions uncover the truth.",
      supportingReasons:
        "Encouragingly, this curiosity can produce positive societal effects by educating ordinary citizens about common fraud tactics, personal safety precautions, and the inner workings of the justice system. Informed audiences are better equipped to recognise warning signs in everyday life and are more likely to scrutinise miscarriages of justice or institutional bias.",
      example:
        "For instance, high-profile investigative documentaries and courtroom series have not only taught viewers how to spot financial scams and digital manipulation, but have also renewed public pressure on authorities to reopen unsolved cold cases and review wrongful convictions.",
      band9Snippet:
        "“Encouragingly, this curiosity can produce positive societal effects by educating ordinary citizens about common fraud tactics, personal safety precautions, and the inner workings of the justice system.”"
    }
  ],

  // 18 High-Band Vocabulary Items for Crime Shows & Movies
  vocabList: [
    {
      word: "Vicarious Thrill",
      definition: "Excitement experienced secondhand by watching someone else's danger from safety.",
      phonetic: "/vɪˈkeə.ri.əs θrɪl/",
      term: "Vicarious Thrill",
      meaning: "Feeling suspense or excitement safely through a screen rather than in real life.",
      example: "Crime dramas offer audiences a vicarious thrill without exposing them to physical danger.",
      sampleSentence: "Crime dramas offer audiences a vicarious thrill without exposing them to physical danger.",
      collocations: ["experience a vicarious thrill", "safe vicarious thrill", "vicarious excitement"]
    },
    {
      word: "Taboo Behaviour",
      definition: "Actions forbidden or strongly disapproved of by social norms and the law.",
      phonetic: "/təˈbuː bɪˈheɪ.vjər/",
      term: "Taboo Behaviour",
      meaning: "Forbidden or socially unacceptable acts that nonetheless spark human curiosity.",
      example: "Viewers are often intrigued by taboo behaviour explored from the comfort of home.",
      sampleSentence: "Viewers are often intrigued by taboo behaviour explored from the comfort of home.",
      collocations: ["explore taboo behaviour", "curiosity about taboo behaviour", "socially taboo"]
    },
    {
      word: "Dramatised Violence",
      definition: "Violent acts exaggerated or stylised for entertainment on television or film.",
      phonetic: "/ˈdræm.ə.taɪzd ˈvaɪə.ləns/",
      term: "Dramatised Violence",
      meaning: "Fictionalised or heightened portrayals of violence designed to hold viewer attention.",
      example: "Repeated exposure to dramatised violence can distort perceptions of everyday safety.",
      sampleSentence: "Repeated exposure to dramatised violence can distort perceptions of everyday safety.",
      collocations: ["exposure to dramatised violence", "graphic dramatised violence", "depict dramatised violence"]
    },
    {
      word: "Distorted Perception",
      definition: "An inaccurate or exaggerated understanding of reality shaped by selective media.",
      phonetic: "/dɪˈstɔː.tɪd pəˈsep.ʃən/",
      term: "Distorted Perception",
      meaning: "A warped sense of how common real-world crime actually is.",
      example: "True-crime marathons can create a distorted perception of neighbourhood crime rates.",
      sampleSentence: "True-crime marathons can create a distorted perception of neighbourhood crime rates.",
      collocations: ["distorted perception of crime", "foster a distorted perception", "media-distorted perception"]
    },
    {
      word: "Erode Social Trust",
      definition: "To gradually weaken mutual confidence and goodwill among members of a community.",
      phonetic: "/ɪˈrəʊd ˈsəʊ.ʃəl trʌst/",
      term: "Erode Social Trust",
      meaning: "To slowly make neighbours and strangers more suspicious of one another.",
      example: "Constant fear-inducing crime coverage can erode social trust across local communities.",
      sampleSentence: "Constant fear-inducing crime coverage can erode social trust across local communities.",
      collocations: ["erode social trust", "erode community cohesion", "undermine public trust"]
    },
    {
      word: "Desensitisation",
      definition: "Gradual loss of emotional sensitivity or empathy after repeated exposure to shocking images.",
      phonetic: "/diːˌsen.sɪ.taɪˈzeɪ.ʃən/",
      term: "Desensitisation",
      meaning: "Becoming emotionally numb to violence or victim suffering through constant viewing.",
      example: "Critics warn that graphic crime entertainment promotes emotional desensitisation.",
      sampleSentence: "Critics warn that graphic crime entertainment promotes emotional desensitisation.",
      collocations: ["emotional desensitisation", "desensitisation to violence", "gradual desensitisation"]
    },
    {
      word: "Glamorise",
      definition: "To make something harmful or illegal appear attractive, stylish, or admirable.",
      phonetic: "/ˈɡlæm.ə.raɪz/",
      term: "Glamorise",
      meaning: "To portray criminals or illegal lifestyles in a flattering, exciting light.",
      example: "Stylish gangster movies are often accused of glamorising ruthless offenders.",
      sampleSentence: "Stylish gangster movies are often accused of glamorising ruthless offenders.",
      collocations: ["glamorise criminals", "glamorise illegal lifestyles", "inadvertently glamorise"]
    },
    {
      word: "Forensic Investigation",
      definition: "The scientific analysis of physical and digital evidence to solve criminal offences.",
      phonetic: "/fəˈren.zɪk ɪnˌves.tɪˈɡeɪ.ʃən/",
      term: "Forensic Investigation",
      meaning: "Using laboratory science and clues to uncover how a crime was committed.",
      example: "Public fascination with forensic investigation drives the popularity of detective series.",
      sampleSentence: "Public fascination with forensic investigation drives the popularity of detective series.",
      collocations: ["forensic investigation", "forensic evidence", "forensic breakthroughs"]
    },
    {
      word: "Criminal Psychology",
      definition: "The study of the motives, thoughts, and behavioural patterns of offenders.",
      phonetic: "/ˈkrɪm.ɪ.nəl saɪˈkɒl.ə.dʒi/",
      term: "Criminal Psychology",
      meaning: "Understanding why people commit crimes and how their minds operate.",
      example: "Audiences are drawn to documentaries that unpack criminal psychology in depth.",
      sampleSentence: "Audiences are drawn to documentaries that unpack criminal psychology in depth.",
      collocations: ["criminal psychology", "psychological profiling", "criminal motives"]
    },
    {
      word: "Civic Vigilance",
      definition: "Active public alertness and careful attention to community safety and fairness.",
      phonetic: "/ˈsɪv.ɪk ˈvɪdʒ.ɪ.ləns/",
      term: "Civic Vigilance",
      meaning: "Informed awareness that helps citizens protect themselves and hold institutions accountable.",
      example: "Well-researched crime documentaries encourage civic vigilance against financial fraud.",
      sampleSentence: "Well-researched crime documentaries encourage civic vigilance against financial fraud.",
      collocations: ["strengthen civic vigilance", "public vigilance", "informed vigilance"]
    },
    {
      word: "Miscarriage of Justice",
      definition: "A failure of the legal system resulting in an unfair verdict or wrongful conviction.",
      phonetic: "/ˌmɪs.kær.ɪdʒ əv ˈdʒʌs.tɪs/",
      term: "Miscarriage of Justice",
      meaning: "When an innocent person is wrongly convicted or a legal case is mishandled.",
      example: "Investigative series have helped expose serious miscarriages of justice.",
      sampleSentence: "Investigative series have helped expose serious miscarriages of justice.",
      collocations: ["miscarriage of justice", "wrongful conviction", "overturn a conviction"]
    },
    {
      word: "Institutional Bias",
      definition: "Unfair patterns embedded within official organisations such as police or courts.",
      phonetic: "/ˌɪn.stɪˈtjuː.ʃən.əl ˈbaɪ.əs/",
      term: "Institutional Bias",
      meaning: "Systemic unfairness in how authorities investigate or prosecute different groups.",
      example: "Courtroom documentaries prompt viewers to scrutinise institutional bias in policing.",
      sampleSentence: "Courtroom documentaries prompt viewers to scrutinise institutional bias in policing.",
      collocations: ["scrutinise institutional bias", "systemic bias", "legal accountability"]
    },
    {
      word: "On-Demand Streaming",
      definition: "Digital video platforms allowing subscribers to watch entire series whenever they choose.",
      phonetic: "/ɒn dɪˈmɑːnd ˈstriː.mɪŋ/",
      term: "On-Demand Streaming",
      meaning: "Instant subscription access to movies and TV episodes at any time.",
      example: "On-demand streaming platforms have accelerated the global true-crime boom.",
      sampleSentence: "On-demand streaming platforms have accelerated the global true-crime boom.",
      collocations: ["on-demand streaming platforms", "streaming algorithms", "binge-watch culture"]
    },
    {
      word: "Mean World Syndrome",
      definition: "A cognitive bias where heavy media viewers believe the world is far more dangerous than it really is.",
      phonetic: "/miːn wɜːld ˈsɪn.drəʊm/",
      term: "Mean World Syndrome",
      meaning: "Psychological tendency to overestimate real crime after watching violent shows.",
      example: "Repeated exposure to crime dramas can trigger what psychologists call mean world syndrome.",
      sampleSentence: "Repeated exposure to crime dramas can trigger what psychologists call mean world syndrome.",
      collocations: ["mean world syndrome", "heightened paranoia", "perceived danger"]
    },
    {
      word: "Copycat Behaviour",
      definition: "Imitating criminal methods or unlawful acts previously witnessed in media.",
      phonetic: "/ˈkɒp.i.kæt bɪˈheɪ.vjər/",
      term: "Copycat Behaviour",
      meaning: "Replicating illegal acts shown in television shows or films.",
      example: "Some sociologists worry that overly detailed crime plots could inspire copycat behaviour.",
      sampleSentence: "Some sociologists worry that overly detailed crime plots could inspire copycat behaviour.",
      collocations: ["copycat behaviour", "copycat offences", "vulnerable viewers"]
    },
    {
      word: "Personal Precautions",
      definition: "Practical preventive steps taken by individuals to stay safe from crime or fraud.",
      phonetic: "/ˈpɜː.sən.əl prɪˈkɔː.ʃənz/",
      term: "Personal Precautions",
      meaning: "Everyday safety habits that reduce vulnerability to scams or danger.",
      example: "Fraud documentaries encourage viewers to take stronger personal precautions online.",
      sampleSentence: "Fraud documentaries encourage viewers to take stronger personal precautions online.",
      collocations: ["adopt personal precautions", "safety precautions", "preventive habits"]
    },
    {
      word: "Cold Case",
      definition: "An unsolved criminal investigation that has remained inactive for years until new leads emerge.",
      phonetic: "/kəʊld keɪs/",
      term: "Cold Case",
      meaning: "An old, unresolved crime file reopened due to fresh evidence or public attention.",
      example: "Popular true-crime documentaries have prompted police to reopen several cold cases.",
      sampleSentence: "Popular true-crime documentaries have prompted police to reopen several cold cases.",
      collocations: ["reopen cold cases", "unsolved cold case", "fresh leads"]
    },
    {
      word: "Scrutinise",
      definition: "To examine an official decision, process, or piece of evidence closely and critically.",
      phonetic: "/ˈskruː.tɪ.naɪz/",
      term: "Scrutinise",
      meaning: "To inspect carefully in order to ensure fairness and accuracy.",
      example: "Informed viewers are more likely to scrutinise how authorities handle criminal evidence.",
      sampleSentence: "Informed viewers are more likely to scrutinise how authorities handle criminal evidence.",
      collocations: ["scrutinise verdicts", "public scrutiny", "civic scrutiny"]
    }
  ],

  vocabHunt: [
    "vicarious thrill",
    "taboo behaviour",
    "dramatised violence",
    "distorted perception",
    "erode social trust",
    "desensitisation",
    "glamorise",
    "forensic investigation",
    "criminal psychology",
    "civic vigilance",
    "miscarriage of justice",
    "institutional bias",
    "on-demand streaming",
    "mean world syndrome",
    "copycat behaviour",
    "personal precautions",
    "cold case",
    "scrutinise"
  ],

  connectorsTier: {
    sTier: [
      "This essay will examine the key psychological and technological factors driving… before analysing its mixed social effects…",
      "One major reason crime-themed programmes have become so popular is that…",
      "However, this constant exposure to dramatised violence can negatively affect society by…",
      "Encouragingly, this curiosity can produce positive societal effects by…"
    ],
    aTier: [
      "When viewers repeatedly watch graphic criminal narratives, they often overestimate…",
      "Another compelling driver behind the rise of crime media is…",
      "Informed audiences are better equipped to recognise warning signs and are more likely to…",
      "While excessive consumption can fuel exaggerated fear and distrust, such programming also…"
    ],
    bTier: [
      "For example, binge-watching true-crime docuseries frequently leads suburban residents to…",
      "For instance, high-profile investigative documentaries and courtroom series have not only…",
      "In conclusion, the growing appeal of crime shows and films stems primarily from…"
    ]
  },

  strategicLinkers: [
    {
      zone: "Zone 1: Introduction — Paraphrase & Cause-Effect Thesis",
      badge: "Opening Frame",
      placementRule: "Paraphrase the growing popularity of crime TV shows and movies in Sentence 1, then preview both causes and societal effects in Sentence 2.",
      items: [
        {
          phrase: "In recent years, television dramas, documentaries, and films centred on crime have attracted…",
          functionDesc: "Formal paraphrase of 'Watching TV shows and movies about crime is becoming more and more popular these days.'",
          example: "In recent years, television dramas, documentaries, and films centred on crime have attracted a rapidly growing global audience."
        },
        {
          phrase: "This essay will examine the key… factors driving this surge before analysing its mixed social effects…",
          functionDesc: "Direct two-part thesis addressing both 'Why?' and 'What effect does it have on society?'.",
          example: "This essay will examine the key psychological and technological factors driving this surge in popularity before analysing its mixed social effects—namely, heightened public anxiety alongside greater civic awareness of safety and justice."
        }
      ]
    },
    {
      zone: "Zone 2: Body 1 — Cause 1 (Suspense & Streaming) → Negative Societal Effect",
      badge: "Paired Cause + Effect 1",
      placementRule: "Introduce Cause 1 clearly, pivot directly to its negative societal effect ('However, this constant exposure...'), and anchor with a specific example.",
      items: [
        {
          phrase: "One major reason crime-themed programmes have become so popular is that…",
          functionDesc: "Crisp topic sentence announcing Cause 1 (safe suspense + streaming amplification).",
          example: "One major reason crime-themed programmes have become so popular is that they satisfy human curiosity about suspense, mystery, and taboo behaviour within the complete safety of home."
        },
        {
          phrase: "However, this constant exposure to… can negatively affect society by…",
          functionDesc: "Seamless mid-paragraph pivot from Cause 1 directly into Societal Effect 1.",
          example: "However, this constant exposure to dramatised violence and high-profile offences can negatively affect society by distorting public perceptions of real-world crime rates and eroding social trust."
        }
      ]
    },
    {
      zone: "Zone 3: Body 2 — Cause 2 (Forensics & Justice) → Positive Societal Effect",
      badge: "Paired Cause + Effect 2",
      placementRule: "Introduce Cause 2 (forensic & legal curiosity), pivot smoothly to its positive social effect ('Encouragingly, this curiosity...'), and prove it with a real-world example.",
      items: [
        {
          phrase: "Another compelling driver behind the rise of crime media is…",
          functionDesc: "High-band transition introducing Cause 2 without repeating 'Another reason is'.",
          example: "Another compelling driver behind the rise of crime media is widespread fascination with criminal psychology, forensic investigation, and how legal institutions uncover the truth."
        },
        {
          phrase: "Encouragingly, this curiosity can produce positive societal effects by…",
          functionDesc: "Evaluative adverb ('Encouragingly,') pivoting from Cause 2 straight into Constructive Effect 2.",
          example: "Encouragingly, this curiosity can produce positive societal effects by educating ordinary citizens about common fraud tactics, personal safety precautions, and the inner workings of the justice system."
        }
      ]
    },
    {
      zone: "Zone 4: Concrete Exemplification (Inside Body 1 & Body 2)",
      badge: "Evidence Anchor",
      placementRule: "Close each paired Cause + Effect paragraph with a realistic, specific example illustrating the societal impact in action.",
      items: [
        {
          phrase: "For example, binge-watching true-crime docuseries frequently leads…",
          functionDesc: "Grounds Body 1's negative effect (mean world syndrome) in a recognisable everyday scenario.",
          example: "For example, binge-watching true-crime docuseries frequently leads suburban residents to demand harsher policing or avoid public spaces even in neighbourhoods where official crime statistics have steadily declined."
        },
        {
          phrase: "For instance, high-profile investigative documentaries and courtroom series have not only… but have also…",
          functionDesc: "Band 9 correlative structure ('not only... but also...') elevating Body 2's positive example.",
          example: "For instance, high-profile investigative documentaries and courtroom series have not only taught viewers how to spot financial scams, but have also renewed public pressure on authorities to review wrongful convictions."
        }
      ]
    },
    {
      zone: "Zone 5: Conclusion — Crisp Sum-Up of Causes & Effects",
      badge: "Final Sum-Up",
      placementRule: "Sum up both causes in Sentence 1 and both mixed societal effects in Sentence 2 using fresh wording and zero new arguments.",
      items: [
        {
          phrase: "In conclusion, the growing appeal of crime shows and films stems primarily from…",
          functionDesc: "Concise cause summary uniting Body 1 and Body 2 drivers.",
          example: "In conclusion, the growing appeal of crime shows and films stems primarily from viewers' desire for safe psychological suspense and genuine curiosity about forensic justice."
        },
        {
          phrase: "While excessive consumption can fuel…, such programming also strengthens…",
          functionDesc: "Balanced concessive wrap-up capturing both negative and positive societal effects.",
          example: "While excessive consumption can fuel exaggerated fear and distrust, such programming also strengthens public safety awareness and civic scrutiny across society."
        }
      ]
    }
  ],

  // 14 High-Utility Academic Collocations
  powerExpressions: [
    {
      expression: "Safe psychological suspense",
      meaning: "Experiencing tension and mystery without any real physical threat.",
      example: "Crime series attract viewers seeking safe psychological suspense after a stressful day."
    },
    {
      expression: "On-demand streaming platforms",
      meaning: "Subscription digital services offering instant access to entire seasons.",
      example: "On-demand streaming platforms have propelled true-crime documentaries into mainstream culture."
    },
    {
      expression: "Dramatised violence",
      meaning: "Heightened, cinematic depictions of crime designed for entertainment.",
      example: "Heavy consumption of dramatised violence can skew how safe citizens feel."
    },
    {
      expression: "Distort public perceptions",
      meaning: "To make citizens hold an inaccurate view of real crime statistics.",
      example: "Sensationalised true-crime shows can distort public perceptions of everyday neighbourhood safety."
    },
    {
      expression: "Erode social trust",
      meaning: "To gradually weaken trust between neighbours and strangers.",
      example: "Heightened fear of rare violent offences can quietly erode social trust."
    },
    {
      expression: "Mean world syndrome",
      meaning: "The belief that society is far more dangerous than official data shows.",
      example: "Psychologists link excessive violent-media consumption to mean world syndrome."
    },
    {
      expression: "Emotional desensitisation",
      meaning: "Reduced empathy or shock when encountering violence repeatedly.",
      example: "Graphic crime depictions risk triggering emotional desensitisation among young viewers."
    },
    {
      expression: "Forensic investigation",
      meaning: "Scientific analysis of physical and digital clues to solve crimes.",
      example: "Viewers enjoy following the methodical logic of forensic investigation."
    },
    {
      expression: "Criminal psychology",
      meaning: "The mental motives and behavioural patterns behind unlawful acts.",
      example: "Modern series captivate audiences by examining criminal psychology rather than simple action."
    },
    {
      expression: "Personal safety precautions",
      meaning: "Practical everyday steps citizens take to avoid scams or harm.",
      example: "Fraud documentaries encourage ordinary families to adopt stronger personal safety precautions."
    },
    {
      expression: "Miscarriages of justice",
      meaning: "Wrongful convictions or serious procedural failures in court.",
      example: "Investigative crime journalism can expose hidden miscarriages of justice."
    },
    {
      expression: "Institutional bias",
      meaning: "Systemic unfairness inside law enforcement or judicial processes.",
      example: "Courtroom documentaries raise public awareness of institutional bias."
    },
    {
      expression: "Unsolved cold cases",
      meaning: "Old criminal cases that remain unresolved until new interest emerges.",
      example: "Public attention sparked by docuseries has helped reopen several unsolved cold cases."
    },
    {
      expression: "Civic scrutiny",
      meaning: "Informed public examination of how authorities uphold the law.",
      example: "Accurate crime reporting strengthens civic scrutiny and police accountability."
    }
  ],

  // 4 Guided Brainstorm Cards
  brainstormCards: [
    {
      id: "card-1",
      stepNum: 1,
      badge: "Cause 01 • Psychology & Streaming",
      title: "Why Are Audiences Drawn to Crime Shows?",
      question:
        "Why do millions of peaceful people love watching tense TV shows and movies about dangerous crimes?",
      thinkingLens:
        "Think about the thrill of mystery and taboo behaviour experienced from a safe sofa—and how streaming algorithms amplify binge-watching.",
      selfCheck:
        "Did you mention safe psychological suspense, curiosity about taboo behaviour, and on-demand streaming platforms?",
      idea:
        "Crime shows offer safe psychological suspense and let viewers explore taboo human behaviour from home, amplified by on-demand streaming platforms.",
      promptInsight:
        "This forms the Cause opening of Body Paragraph 1—setting up a seamless link into its negative societal effect!",
      collocations: [
        "vicarious thrill",
        "taboo behaviour",
        "on-demand streaming"
      ],
      example:
        "Viewers binge-watching cliffhanger detective dramas and true-crime docuseries late at night from the safety of home."
    },
    {
      id: "card-2",
      stepNum: 2,
      badge: "Effect 01 • Negative Societal Impact",
      title: "How Can Heavy Viewing Harm Society?",
      question:
        "What negative effect can constant exposure to dramatised violence and true-crime stories have on society?",
      thinkingLens:
        "Consider how repeatedly seeing rare, extreme crimes shapes people's perception of everyday neighbourhood safety and trust in strangers.",
      selfCheck:
        "Did you link heavy crime viewing to distorted perceptions of real crime rates, exaggerated anxiety ('mean world syndrome'), and eroded social trust?",
      idea:
        "Constant exposure to dramatised crime distorts perceptions of real crime rates, fuelling exaggerated fear, social distrust, and occasional desensitisation.",
      promptInsight:
        "Pair this directly with Cause 01 inside Body Paragraph 1 (1 Cause + Effect + Example) for maximum Band 9 cohesion.",
      collocations: [
        "distorted perception",
        "erode social trust",
        "mean world syndrome"
      ],
      example:
        "Suburban viewers avoiding public spaces or fearing strangers even in neighbourhoods where official crime rates have steadily fallen."
    },
    {
      id: "card-3",
      stepNum: 3,
      badge: "Cause 02 • Forensics & Justice Curiosity",
      title: "What Intellectual Appeal Drives Crime Media?",
      question:
        "Beyond suspense and entertainment, what intellectual or real-world curiosity draws viewers to investigative and courtroom shows?",
      thinkingLens:
        "Think about puzzles, forensic science, criminal psychology, and the human desire to understand how investigators uncover the truth.",
      selfCheck:
        "Did you highlight fascination with criminal psychology, forensic investigation, and how legal institutions deliver justice?",
      idea:
        "Many viewers are drawn to the intellectual puzzle of criminal psychology, forensic science, and watching legal institutions uncover the truth.",
      promptInsight:
        "This forms the Cause opening of Body Paragraph 2—setting up a natural bridge into positive societal effects!",
      collocations: [
        "forensic investigation",
        "criminal psychology",
        "legal institutions"
      ],
      example:
        "Audiences following DNA analysis, courtroom cross-examinations, and investigative documentaries to piece together clues."
    },
    {
      id: "card-4",
      stepNum: 4,
      badge: "Effect 02 • Positive Societal Impact",
      title: "How Can Crime Shows Benefit Society?",
      question:
        "In what constructive ways can crime documentaries and legal dramas positively influence ordinary citizens and the justice system?",
      thinkingLens:
        "Think about personal safety awareness (spotting scams and red flags) AND civic accountability (scrutinising wrongful convictions or cold cases).",
      selfCheck:
        "Did you connect forensic curiosity to stronger personal precautions, scam awareness, and public scrutiny of miscarriages of justice?",
      idea:
        "Crime media can educate citizens about common scams and safety precautions while inspiring public scrutiny of wrongful convictions and cold cases.",
      promptInsight:
        "Pair this directly with Cause 02 inside Body Paragraph 2 (1 Cause + Effect + Example) to show mature, balanced analysis!",
      collocations: [
        "personal precautions",
        "civic scrutiny",
        "miscarriages of justice"
      ],
      example:
        "Investigative documentaries teaching viewers to recognise financial scams while prompting authorities to review wrongful convictions."
    }
  ],

  fluidVocab: [
    {
      word: "Vicarious thrill",
      pos: "noun phrase",
      meaning: "A safe rush of excitement felt indirectly by watching dramatic danger on screen.",
      naturalCollocation: "offer a vicarious thrill",
      organicExample: "Crime thrillers offer audiences a vicarious thrill within the complete safety of home.",
      mechanicalPitfall: "Avoid clunky phrasing like 'feeling excited by other people's danger on TV'; use 'vicarious thrill'.",
      examinerInsight: "Crisp psychological collocation that elevates Body 1's explanation of why crime media hooks viewers."
    },
    {
      word: "Distorted perception",
      pos: "noun phrase",
      meaning: "An exaggerated or inaccurate belief about real-world conditions shaped by selective media.",
      naturalCollocation: "distort public perceptions",
      organicExample: "Constant exposure to dramatised violence can distort public perceptions of real-world crime rates.",
      mechanicalPitfall: "Avoid vague expressions like 'make people think wrongly about crime'; 'distort public perceptions' is Band 9.",
      examinerInsight: "Directly connects heavy crime viewing to its measurable sociological impact in Body 1."
    },
    {
      word: "Desensitisation",
      pos: "noun",
      meaning: "Gradual weakening of emotional shock or empathy caused by repeated exposure to graphic violence.",
      naturalCollocation: "emotional desensitisation",
      organicExample: "Overconsumption of graphic crime drama can trigger emotional desensitisation toward real-life victims.",
      mechanicalPitfall: "Avoid informal wording like 'stopping people from feeling shocked anymore'; use 'emotional desensitisation'.",
      examinerInsight: "High-precision psychological term ideal for nuanced analysis of violent media."
    },
    {
      word: "Civic vigilance",
      pos: "noun phrase",
      meaning: "Informed public alertness regarding personal safety, fraud prevention, and fair legal processes.",
      naturalCollocation: "strengthen civic vigilance",
      organicExample: "Investigative documentaries can strengthen civic vigilance by alerting citizens to common scams and legal flaws.",
      mechanicalPitfall: "Avoid flat phrasing like 'making citizens more careful and watchful'; 'civic vigilance' is concise and academic.",
      examinerInsight: "Anchor expression for Body 2 demonstrating the constructive social impact of crime journalism."
    }
  ],

  consequences: [
    {
      type: "positive",
      title: "Cause 01: Safe Psychological Suspense & Streaming Boom",
      category: "standard",
      desc: "Viewers enjoy exploring suspense and taboo behaviour safely from home, amplified by on-demand streaming.",
      example: "Binge-watching cliffhanger true-crime docuseries recommended on streaming platforms.",
      level: "Body 1 Cause",
      simpleTakeaway: "Crime shows deliver safe adrenaline and easy binge-watch appeal.",
      collocation: "vicarious thrill"
    },
    {
      type: "positive",
      title: "Cause 02: Fascination with Criminal Psychology & Forensics",
      category: "standard",
      desc: "Audiences love mental puzzle-solving, forensic science, and watching legal institutions uncover truth.",
      example: "Viewers following detective procedures, DNA evidence, and courtroom cases.",
      level: "Body 2 Cause",
      simpleTakeaway: "Crime stories engage curiosity about motives, clues, and justice.",
      collocation: "forensic investigation"
    },
    {
      type: "negative",
      title: "Effect 01 (Negative): Distorted Fear & Eroded Social Trust",
      category: "standard",
      desc: "Heavy exposure to dramatised violence exaggerates perceived danger ('mean world syndrome') and weakens community trust.",
      example: "Suburban residents fearing strangers even as official neighbourhood crime rates fall.",
      level: "Body 1 Societal Effect",
      simpleTakeaway: "Constant crime drama can make safe communities feel dangerously hostile.",
      collocation: "distorted perception"
    },
    {
      type: "positive",
      title: "Effect 02 (Positive): Safety Awareness & Civic Legal Scrutiny",
      category: "standard",
      desc: "Investigative shows teach citizens to recognise scams while encouraging public scrutiny of wrongful convictions.",
      example: "Documentaries exposing fraud tactics and renewing official reviews of cold cases.",
      level: "Body 2 Societal Effect",
      simpleTakeaway: "Factual crime media can make citizens safer and justice systems more accountable.",
      collocation: "civic vigilance"
    }
  ],

  evaluationArguments: [
    {
      type: "argument",
      title: "Paired Pillar 1: Safe Suspense & Streaming → Distorted Fear",
      reason: "Humans are drawn to suspenseful taboo stories made instantly accessible by streaming.",
      development:
        "Repeated exposure to dramatised violence leads audiences to overestimate real crime rates ('mean world syndrome') and view neighbours with unwarranted suspicion.",
      example: "True-crime binge-watchers avoiding public places despite falling local crime statistics.",
      level: "Body 1 (Cause 1 + Effect 1 + Example)",
      simpleTakeaway: "Safe thrills on screen can quietly breed exaggerated fear off screen.",
      collocation: "mean world syndrome"
    },
    {
      type: "argument",
      title: "Paired Pillar 2: Forensic Curiosity → Vigilance & Justice Scrutiny",
      reason: "Audiences enjoy analysing criminal psychology, forensic clues, and courtroom truth.",
      development:
        "This intellectual curiosity educates citizens about fraud tactics and safety precautions while prompting public scrutiny of wrongful convictions and cold cases.",
      example: "Investigative docuseries exposing scams and triggering legal reviews of flawed verdicts.",
      level: "Body 2 (Cause 2 + Effect 2 + Example)",
      simpleTakeaway: "Curiosity about investigation can strengthen everyday safety and justice reform.",
      collocation: "miscarriages of justice"
    },
    {
      type: "counterpoint",
      title: "Secondary Risk: Emotional Desensitisation & Glamorisation",
      reason: "Slick cinematic styling can occasionally romanticise offenders or numb empathy.",
      development:
        "While crime entertainment has clear civic benefits when grounded in responsible journalism, glamorising real criminals risks trivialising victims' trauma.",
      example: "Charismatic gangster films or serial-killer dramas spawning insensitive online fandoms.",
      level: "Nuance Extension",
      simpleTakeaway: "Responsible framing determines whether crime media informs or desensitises.",
      collocation: "emotional desensitisation"
    }
  ],

  facultyAngles: [
    {
      type: "negative",
      title: "Cultivation Theory & Perceived vs Actual Risk",
      development:
        "A top-band essay distinguishes clearly between perceived crime (inflated by sensational shows) and statistical crime (often stable or declining), showcasing sharp analytical precision."
    },
    {
      type: "positive",
      title: "Balancing Negative & Positive Societal Effects Across Body 1 & Body 2",
      development:
        "Pairing Cause 1 with a negative societal effect in Body 1 and Cause 2 with a positive societal effect in Body 2 delivers a natural, balanced Band 9 response without needing a cluttered 5th paragraph."
    }
  ],

  causeAndEffectChains: CAUSE_AND_EFFECT_CHAINS,
  facultyDeeperProblems: FACULTY_DEEPER_PROBLEMS,
  facultyDeeperSolutions: FACULTY_DEEPER_SOLUTIONS,
  usefulLinkersByFunction: USEFUL_LINKERS_BY_FUNCTION,

  smartboardBrainstormMap: {
    title: "Popularity of Crime TV Shows & Movies: Why? & Societal Effects",
    problems: [
      "Safe psychological suspense & taboo curiosity from home",
      "Fascination with criminal psychology & forensic puzzles",
      "On-demand streaming algorithms & cliffhanger bingeing",
      "Desire for moral closure & justice prevailing",
      "Online sleuthing communities & viral podcasts",
      "Evolutionary survival instinct to learn threat cues"
    ],
    solutions: [
      "Negative: Distorted fear & eroded trust ('mean world syndrome')",
      "Positive: Stronger personal safety & scam awareness",
      "Positive: Civic scrutiny of wrongful convictions & cold cases",
      "Negative: Emotional desensitisation & glamorising offenders",
      "Negative: Copycat risks & unrealistic 'CSI effect' expectations",
      "Positive: Inspiring careers in criminology, law & forensics"
    ],
    centralMessage:
      "Crime media is booming due to safe psychological suspense, streaming access, and forensic curiosity—producing mixed effects on society: exaggerated fear and distrust alongside greater safety vigilance and civic accountability."
  },

  fiveMinuteClassroomChallenge: {
    questions: [
      "Why do you think people enjoy watching tense crime shows after a tiring day instead of light comedies?",
      "Has a true-crime documentary or drama ever made you more cautious—or more anxious—in daily life?",
      "Do crime shows make the world seem more dangerous than official statistics suggest? Why?",
      "Can investigative crime series actually help society by exposing scams or wrongful convictions?"
    ],
    discussionQuestion:
      "How does pairing ONE cause directly with ONE societal effect inside each body paragraph make a Two-Part IELTS essay clearer and stronger?",
    discussionContext:
      "Trains students to execute the exact 4-paragraph blueprint: INTRO (Paraphrase + Thesis) → BODY 1 (Cause 1 + Effect 1 + Example) → BODY 2 (Cause 2 + Effect 2 + Example) → CON (Sum-up)."
  },

  teachingRecommendation: {
    bestProblems: "Body 1: Safe suspense & streaming (Cause 1) → Distorted fear & social distrust (Effect 1) + True-crime suburban example",
    bestSolutions: "Body 2: Forensic & justice fascination (Cause 2) → Safety awareness & scrutiny of wrongful convictions (Effect 2) + Investigative documentary example",
    recyclingVsReducingDistinction:
      "Follow the exact paired paragraph formula—each body paragraph seamlessly links 1 clear cause to its matching societal effect and concrete real-world example."
  }
};
