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
   STUDENT IDEA BANK: ADVANTAGES SIDE (OPINION SIDE — MODEL STANCE)
   ========================================================================== */
export const ADVANTAGES_IDEA_BANK: IdeaBankItem[] = [
  {
    id: "adv-1",
    badge: "Advantage 01 • Brand Identity & Instant Recognition",
    title: "Stronger Brand Identity and Instant Customer Recognition",
    mainIdea:
      "Standardised company uniforms reinforce a cohesive corporate image and allow customers to identify staff members immediately.",
    supportingReason:
      "When employees present a unified, polished appearance, clients instinctively associate the organisation with professionalism, reliability, and accountability, while avoiding confusion in busy public environments.",
    example:
      "Airline cabin crews, hotel receptionists, and hospital nurses wear distinctive uniforms that project authority and enable passengers or patients to locate qualified help within seconds.",
    collocations: [
      "brand identity",
      "instant recognisability",
      "cohesive corporate image",
      "public accountability"
    ]
  },
  {
    id: "adv-2",
    badge: "Advantage 02 • Workplace Equality & Team Unity",
    title: "Workplace Equality and Stronger Team Cohesion",
    mainIdea:
      "Wearing identical attire removes visible socioeconomic disparities and fosters a shared sense of belonging across the workforce.",
    supportingReason:
      "Without pressure to wear expensive designer outfits or keep up with fashion trends, employees are judged by their competence and teamwork rather than their personal clothing budget.",
    example:
      "In retail chains and hospitality teams, shared uniforms nurture camaraderie across departments and eliminate subtle status divides between entry-level and senior floor staff.",
    collocations: [
      "workplace equality",
      "team cohesion",
      "socioeconomic disparities",
      "shared sense of belonging"
    ]
  },
  {
    id: "adv-3",
    badge: "Advantage 03 • Time & Financial Savings",
    title: "Elimination of Daily Outfit Fatigue and Lower Wardrobe Costs",
    mainIdea:
      "Company-provided uniforms save employees considerable money on business clothing and remove morning decision fatigue.",
    supportingReason:
      "Instead of spending a noticeable share of their salary on rotating formal outfits or worrying about dress-code violations, workers can prepare quickly and preserve their personal clothing from daily wear and tear.",
    example:
      "Bank tellers, technicians, and supermarket employees save hundreds of dollars each year when employers supply durable, easy-care workwear.",
    collocations: [
      "decision fatigue",
      "wardrobe expenses",
      "company-supplied attire",
      "wear and tear"
    ]
  },
  {
    id: "adv-4",
    badge: "Advantage 04 • Occupational Safety & Hygiene",
    title: "Enhanced Workplace Safety and Hygiene Standards",
    mainIdea:
      "Purpose-designed uniforms protect workers from physical hazards and maintain strict sanitary standards in sensitive industries.",
    supportingReason:
      "Ordinary everyday clothing is rarely engineered to resist heat, chemicals, or contamination; regulated protective attire minimises workplace accidents and safeguards public health.",
    example:
      "Commercial chefs wear breathable protective jackets and hats to prevent food contamination, while construction crews rely on high-visibility, flame-resistant gear.",
    collocations: [
      "occupational safety",
      "hygiene compliance",
      "protective workwear",
      "sanitary standards"
    ]
  },
  {
    id: "adv-5",
    badge: "Advantage 05 • Security & Access Control",
    title: "Clear Visual Security and Authorised Personnel Verification",
    mainIdea:
      "Mandatory uniforms act as an immediate visual security measure, distinguishing authorised staff from visitors or trespassers.",
    supportingReason:
      "In high-traffic or restricted facilities, rapid visual identification deters unauthorised entry and helps security teams respond swiftly during emergencies.",
    example:
      "Airport ground staff, school personnel, and warehouse logistics workers wearing branded vests and badges can be verified at a glance across large sites.",
    collocations: [
      "authorised personnel",
      "visual verification",
      "security protocol",
      "restricted facilities"
    ]
  },
  {
    id: "adv-6",
    badge: "Advantage 06 • Professional Mindset & Boundaries",
    title: "Psychological Separation Between Work and Personal Life",
    mainIdea:
      "Putting on a uniform creates a clear mental shift into professional focus and helps employees disconnect once their shift ends.",
    supportingReason:
      "Clothing cues influence workplace behaviour; wearing designated attire signals duty and discipline during working hours, while changing out of it restores work-life boundaries.",
    example:
      "Customer service advisors and paramedics often report feeling more composed and task-focused the moment they put on their official uniform.",
    collocations: [
      "professional mindset",
      "work-life boundaries",
      "psychological shift",
      "organisational discipline"
    ]
  }
];

/* ==========================================================================
   STUDENT IDEA BANK: DISADVANTAGES SIDE (NON-OPINION SIDE — BODY 3 CONCESSION)
   ========================================================================== */
export const DISADVANTAGES_IDEA_BANK: IdeaBankItem[] = [
  {
    id: "disadv-1",
    badge: "Disadvantage 01 • Loss of Individuality & Self-Expression",
    title: "Restriction of Personal Identity and Creative Self-Expression",
    mainIdea:
      "Requiring employees to wear identical uniforms at all times suppresses individuality, personal taste, and cultural expression.",
    supportingReason:
      "For many adults, clothing is a meaningful outlet for confidence and identity; enforcing rigid uniformity can feel dehumanising and dampen originality, particularly in creative professions.",
    example:
      "Graphic designers, marketing specialists, and software developers often feel stifled when forced to follow strict uniform rules that add no functional value to their work.",
    collocations: [
      "personal expression",
      "individual identity",
      "rigid uniformity",
      "creative autonomy"
    ]
  },
  {
    id: "disadv-2",
    badge: "Disadvantage 02 • Physical Discomfort & Poor Fit",
    title: "Physical Discomfort, Ill-Fitting Cuts, and Seasonal Inflexibility",
    mainIdea:
      "Mass-produced uniforms frequently rely on inexpensive synthetic fabrics and standardised sizing that compromise daily physical comfort.",
    supportingReason:
      "One-size-fits-all templates rarely accommodate diverse body shapes, sensory sensitivities, or extreme seasonal temperatures, which can distract staff and reduce productivity.",
    example:
      "Retail or office workers required to wear stiff polyester blazers during humid summers often experience fatigue and discomfort throughout long shifts.",
    collocations: [
      "physical discomfort",
      "synthetic fabrics",
      "standardised sizing",
      "seasonal inflexibility"
    ]
  },
  {
    id: "disadv-3",
    badge: "Disadvantage 03 • Reduced Morale & Perceived Control",
    title: "Lower Employee Morale Under Overly Strict Enforcement",
    mainIdea:
      "Mandating uniforms 'at all times'—even in back-office or low-interaction settings—can signal micromanagement and erode staff morale.",
    supportingReason:
      "Modern employees increasingly value workplace trust and flexibility; inflexible dress policies can breed resentment and make companies less attractive to skilled talent.",
    example:
      "Technology startups that relax rigid dress codes often enjoy higher job satisfaction and retention than traditional firms enforcing constant formal uniforms.",
    collocations: [
      "employee morale",
      "workplace micromanagement",
      "talent retention",
      "inflexible policy"
    ]
  },
  {
    id: "disadv-4",
    badge: "Disadvantage 04 • Procurement & Maintenance Costs",
    title: "Financial Burden of Purchasing, Laundering, and Replacing Uniforms",
    mainIdea:
      "Maintaining uniform policies generates ongoing procurement and upkeep expenses for either employers or employees.",
    supportingReason:
      "Companies face recurring costs whenever staff leave or uniforms wear out, while employees who must pay for specialist dry-cleaning or extra sets shoulder hidden financial burdens.",
    example:
      "High-turnover hospitality businesses spend substantial annual budgets issuing fresh uniforms, while workers given only two sets must launder them almost every evening.",
    collocations: [
      "procurement costs",
      "recurring expenses",
      "maintenance burden",
      "high staff turnover"
    ]
  },
  {
    id: "disadv-5",
    badge: "Disadvantage 05 • Limited Value in Non-Public Roles",
    title: "Minimal Practical Benefit in Non-Customer-Facing Workplaces",
    mainIdea:
      "Enforcing uniforms universally ignores the reality that many modern employees rarely interact face-to-face with the public.",
    supportingReason:
      "While uniforms clearly assist clients in hospitals or airports, requiring constant standardised dress in administrative offices or remote hubs creates frustration without generating measurable brand gains.",
    example:
      "Back-office data analysts working exclusively behind screens gain no safety or customer-recognition benefit from wearing branded corporate suits.",
    collocations: [
      "non-customer-facing roles",
      "practical relevance",
      "measurable brand value",
      "blanket mandate"
    ]
  }
];

// Compatibility aliases across components
export const CAUSES_IDEA_BANK = ADVANTAGES_IDEA_BANK;
export const OPINION_IDEA_BANK = ADVANTAGES_IDEA_BANK;
export const NON_OPINION_IDEA_BANK = DISADVANTAGES_IDEA_BANK;
export const SOLUTIONS_IDEA_BANK = DISADVANTAGES_IDEA_BANK;
export const POSITIVE_ASPECTS_IDEA_BANK = ADVANTAGES_IDEA_BANK;

/* ==========================================================================
   FACULTY DEEPER IDEA BANKS: ADVANTAGES VS DISADVANTAGES PERSPECTIVES
   ========================================================================== */
export const FACULTY_DEEPER_PROBLEMS: FacultyDeeperItem[] = [
  {
    name: "Visual trust heuristic in service economies",
    development:
      "In high-contact service sectors, consumers rely on rapid visual cues to gauge institutional competence; crisp uniforms act as a reliable shortcut for trustworthiness before a single word is spoken."
  },
  {
    name: "Eliminating socioeconomic clothing signalling",
    development:
      "Casual workplace dress codes can inadvertently amplify income inequality through subtle status signalling; uniform policies neutralise wardrobe competition and promote merit-based evaluation."
  },
  {
    name: "Cognitive bandwidth preservation",
    development:
      "Removing daily outfit selection reduces low-value morning decision fatigue, allowing employees to conserve mental energy for higher-order professional tasks."
  },
  {
    name: "Zero-cost organic brand advertising",
    development:
      "Employees commuting or operating in public venues wearing tasteful company attire function as walking brand ambassadors, boosting regional visibility without extra marketing spend."
  },
  {
    name: "Regulatory compliance and liability reduction",
    development:
      "In healthcare, aviation, and food processing, standardised protective uniforms enforce non-negotiable hygiene and safety standards, shielding both workers and employers from preventable incidents."
  },
  {
    name: "Enclothed cognition and role readiness",
    development:
      "Psychological research on 'enclothed cognition' indicates that wearing formal or role-specific attire measurably increases attentiveness, responsibility, and adherence to professional standards."
  }
];

export const FACULTY_DEEPER_SOLUTIONS: FacultyDeeperItem[] = [
  {
    name: "Identity suppression and cultural friction",
    development:
      "Blanket uniform rules can inadvertently clash with religious garments, cultural dress norms, or personal comfort needs unless employers design inclusive, adaptable options."
  },
  {
    name: "Creativity and autonomy trade-off",
    development:
      "Knowledge-economy workplaces rely on divergent thinking and intrinsic motivation; overly rigid dress mandates can project an authoritarian culture that dampens psychological safety."
  },
  {
    name: "Ergonomic mismatch across diverse workforces",
    development:
      "Standardised off-the-rack uniforms rarely fit all body types, maternity needs, or climate conditions well, creating physical distraction that subtly undermines sustained productivity."
  },
  {
    name: "Hidden laundry and replacement externalities",
    development:
      "When companies issue too few garments or choose delicate fabrics, the daily time and utility cost of washing and ironing shifts onto employees outside paid working hours."
  },
  {
    name: "Contextual mismatch of 'at all times' mandates",
    development:
      "The prompt's phrase 'at all times' invites nuanced critique: uniforms excel in customer-facing and safety-critical roles, yet become counterproductive when enforced blindly in back-office environments."
  },
  {
    name: "Public scrutiny outside shifts",
    development:
      "Employees wearing branded attire during commutes or lunch breaks remain visibly tied to their employer, exposing them to unwanted public scrutiny even while off duty."
  }
];

export const CAUSE_AND_EFFECT_CHAINS: CauseAndEffectChain[] = [
  {
    id: "chain-a",
    title: "Chain A — How Uniforms Build Trust & Workplace Unity",
    subtitle: "From standardised attire to stronger service & team morale",
    steps: [
      "Companies provide clean, distinctive employee uniforms",
      "Staff become instantly recognisable and socioeconomic dress divides disappear",
      "Customers trust staff faster while colleagues bond as equals",
      "Service quality, brand credibility, and daily convenience rise together"
    ]
  },
  {
    id: "chain-b",
    title: "Chain B — Why Rigid Uniform Mandates Face Pushback",
    subtitle: "From blanket enforcement to discomfort & lower morale",
    steps: [
      "Employers enforce rigid, synthetic uniforms across every department",
      "Personal expression is suppressed and physical comfort suffers",
      "Back-office and creative employees perceive unnecessary micromanagement",
      "Individual job satisfaction and creative motivation decline"
    ]
  }
];

export const USEFUL_LINKERS_BY_FUNCTION: FunctionalLinkerCategory[] = [
  {
    purpose: "Stating an Outweigh Opinion (Introduction)",
    expressions: [
      "In my view, the practical and institutional advantages of workplace uniforms clearly outweigh their drawbacks.",
      "While mandatory dress codes restrict personal flair, I firmly believe their overall benefits far surpass the disadvantages.",
      "From my perspective, the merits of standardised company attire decisively outweigh its limitations.",
      "Although requiring uniforms has minor downsides, its positive impact on professionalism and unity is substantially greater."
    ]
  },
  {
    purpose: "Body 1 — First Opinion Reason (Brand & Recognition)",
    expressions: [
      "One major advantage of requiring employee uniforms is that they reinforce brand identity…",
      "Foremost among the benefits of standardised workwear is its ability to…",
      "First and foremost, mandatory uniforms project immediate professionalism by…",
      "A compelling reason why uniforms prove highly beneficial is that…"
    ]
  },
  {
    purpose: "Body 2 — Second Opinion Reason (Equality & Savings)",
    expressions: [
      "Furthermore, workplace uniforms foster a strong sense of equality while saving employees…",
      "Equally significant is the way identical attire eliminates socioeconomic divisions and…",
      "Another decisive benefit lies in the practical time and cost savings enjoyed by…",
      "Beyond brand visibility, standardised workwear cultivates team cohesion by…"
    ]
  },
  {
    purpose: "Body 3 — Non-Opinion Concession (Drawbacks)",
    expressions: [
      "Admittedly, mandatory uniforms carry a notable drawback in that they restrict…",
      "On the other hand, critics rightly point out that wearing identical attire at all times can…",
      "Nevertheless, the requirement to wear company uniforms is not without disadvantages, foremost of which is…",
      "Despite these clear advantages, one legitimate concern is that rigid dress mandates…"
    ]
  },
  {
    purpose: "Developing Supporting Reasons",
    expressions: [
      "When employees present a cohesive, polished appearance, clients immediately associate…",
      "Because every team member wears identical attire regardless of income bracket,…",
      "Equally practical, staff avoid daily decision fatigue and no longer need to…",
      "In addition, mass-produced uniforms made from rigid synthetic fabrics often…"
    ]
  },
  {
    purpose: "Introducing Concrete Examples",
    expressions: [
      "For instance, airline cabin crews, hotel receptionists, and hospital nurses wear…",
      "In retail chains and manufacturing firms, for example, company-supplied uniforms…",
      "Software developers or graphic designers, for instance, frequently report…",
      "A clear illustration of this can be observed in customer-facing sectors such as…"
    ]
  },
  {
    purpose: "Conclusion — Summing Up All Reasons + Restating Opinion",
    expressions: [
      "In conclusion, although wearing uniforms at all times can constrain…, I remain convinced that the benefits substantially outweigh these disadvantages.",
      "To summarise, despite valid concerns regarding individuality and comfort, the advantages of brand credibility, workplace equality, and everyday practicality clearly prevail.",
      "Ultimately, while rigid dress codes have limitations, their combined value to employers and staff far outweighs the drawbacks."
    ]
  }
];

/* ==========================================================================
   MASTER TASK 2 DATASET: WORKPLACE UNIFORMS (ADVANTAGES OUTWEIGH DISADVANTAGES)
   ========================================================================== */
export const TASK2_DATA: Task2Data = {
  id: "company-uniforms-outweigh",

  taskType: "Advantages Outweigh Disadvantages Essay",

  title: "IELTS Writing Task 2 — Mandatory Workplace Uniforms",

  questionText:
    "Some companies require employees to wear uniforms at all times.\n\n- Do the advantages of wearing uniforms outweigh the disadvantages?",

  audioUrl: "materials/Redesigning_High_Streets_for_Growing_Towns.mp4",

  timingSeconds: 180,

  recommendedPosition:
    "Advantages clearly outweigh the disadvantages. Although constant uniform policies can restrict personal self-expression and comfort in certain settings, the stronger benefits of brand identity, instant customer recognition, workplace equality, and daily time and cost savings deliver far greater overall value.",

  strongestArgument:
    "Standardised attire simultaneously elevates public trust and neutralises socioeconomic clothing divides, making its collective institutional and practical benefits decisively stronger than the loss of personal wardrobe variety.",

  introPlanningPoints: [
    "Sentence 1 (Paraphrase the question): Many organisations mandate that their staff wear standardised company attire throughout their working hours.",
    "Sentence 2 (Clear opinion): In my view, the practical and institutional advantages of workplace uniforms clearly outweigh their drawbacks, as they strengthen professional identity and promote team equality despite limiting personal expression."
  ],

  sampleIntro:
    "Many organisations mandate that their staff wear standardised company attire throughout their working hours. In my view, the practical and institutional advantages of workplace uniforms clearly outweigh their drawbacks, as they strengthen professional identity and promote team equality despite limiting personal expression.",

  sampleConclusion:
    "In conclusion, although wearing uniforms at all times can constrain individual self-expression and comfort, I remain convinced that the benefits substantially outweigh these disadvantages. By projecting a trustworthy brand image, simplifying daily routines, and cultivating workplace equality, standardised attire delivers far greater value to both companies and employees.",

  workbookTopSix: [
    "Brand identity",
    "Instant recognisability",
    "Workplace equality",
    "Decision fatigue",
    "Personal expression",
    "Physical discomfort"
  ],

  modelSentences: {
    positive:
      "When employees present a cohesive, polished appearance, clients immediately associate the organisation with reliability, discipline, and public accountability.",
    balanced:
      "Admittedly, mandatory uniforms constrain individual self-expression and comfort; nevertheless, their collective value in building brand trust and workplace equality decisively prevails."
  },

  fiveMinutePlanningMap: {
    causes: [
      {
        id: "adv-1",
        label: "Brand identity & instant recognition",
        note: "Builds customer trust and makes staff easy to identify immediately."
      },
      {
        id: "adv-2",
        label: "Workplace equality & team unity",
        note: "Eliminates socioeconomic fashion divides and strengthens camaraderie."
      },
      {
        id: "adv-3",
        label: "Time & financial savings",
        note: "Removes morning decision fatigue and protects personal clothing."
      },
      {
        id: "adv-4",
        label: "Occupational safety & hygiene",
        note: "Protective gear prevents injury and contamination in key sectors."
      },
      {
        id: "adv-5",
        label: "Visual security & verification",
        note: "Distinguishes authorised personnel swiftly in high-traffic venues."
      }
    ],
    solutions: [
      {
        id: "disadv-1",
        label: "Loss of personal expression",
        note: "Suppresses individuality, cultural flair, and creative identity."
      },
      {
        id: "disadv-2",
        label: "Physical discomfort & poor fit",
        note: "Standardised synthetic fabrics may feel rigid across seasons."
      },
      {
        id: "disadv-3",
        label: "Lower morale & perceived rigidity",
        note: "Constant enforcement can feel controlling in non-public roles."
      },
      {
        id: "disadv-4",
        label: "Procurement & laundry costs",
        note: "Creates recurring uniform supply and maintenance burdens."
      }
    ],
    teachingRecommendation:
      "Master the 5-paragraph Outweigh Essay architecture: INTRO (Paraphrase + Opinion), BODY 1 (Opinion — Main reason 1 + Support + Example), BODY 2 (Opinion — Main reason 2 + Support + Example), BODY 3 (Non-opinion — 1 Main reason + Support + Example), CON (Sum-up all main reasons + Restate opinion)."
  },

  causesIdeaBank: ADVANTAGES_IDEA_BANK,
  solutionsIdeaBank: DISADVANTAGES_IDEA_BANK,

  /* ==========================================================================
     MANDATORY 5-PARAGRAPH ARCHITECTURE:
     - INTRO: Paraphrase the question + opinion
     - BODY 1: On your opinion — 1 main reason + supporting reasons + example
     - BODY 2: On your opinion — 1 main reason + supporting reasons + example
     - BODY 3: On your non-opinion — 1 main reason + supporting reasons + example
     - CON: Sum-up all the main reasons + restate opinion
     ========================================================================== */
  bodyParagraphs: [
    {
      paraNumber: 1,
      side: "strong_opinion",
      title: "Body 1 (Opinion — Reason 1): Brand Identity & Instant Customer Recognition",
      theme: "Professionalism, Public Trust & Effortless Identification",
      mainReason:
        "One major advantage of requiring employee uniforms is that they reinforce brand identity and make staff instantly recognisable to customers.",
      supportingReasons:
        "When employees present a cohesive, polished appearance, clients immediately associate the workforce with reliability, discipline, and organisational accountability. Moreover, standardised attire removes ambiguity in busy public venues, enabling visitors to locate assistance effortlessly and elevating overall service quality.",
      example:
        "For instance, airline cabin crews, hotel receptionists, and hospital nurses wear distinctive uniforms that project immediate authority and allow passengers or patients to identify qualified personnel within seconds.",
      band9Snippet:
        "“One major advantage of requiring employee uniforms is that they reinforce brand identity and make staff instantly recognisable to customers.”"
    },
    {
      paraNumber: 2,
      side: "strong_opinion",
      title: "Body 2 (Opinion — Reason 2): Workplace Equality, Unity & Daily Savings",
      theme: "Socioeconomic Levelling, Camaraderie & Reduced Wardrobe Costs",
      mainReason:
        "Furthermore, workplace uniforms foster a strong sense of equality and camaraderie while saving employees both time and money.",
      supportingReasons:
        "Because every team member wears identical attire regardless of income bracket or background, visible socioeconomic divisions and peer pressure over designer clothing are largely eliminated. Equally practical, staff avoid daily decision fatigue when preparing for work and no longer need to spend a significant share of their salary on varied business wardrobes.",
      example:
        "In retail chains and manufacturing firms, for example, company-supplied uniforms nurture team solidarity and protect workers' personal clothing from daily wear and tear.",
      band9Snippet:
        "“Furthermore, workplace uniforms foster a strong sense of equality and camaraderie while saving employees both time and money.”"
    },
    {
      paraNumber: 3,
      side: "non_opinion",
      title: "Body 3 (Non-Opinion — Concession): Loss of Individuality & Discomfort",
      theme: "Restricted Self-Expression, Ergonomic Fit & Creative Morale",
      mainReason:
        "Admittedly, mandatory uniforms carry a notable drawback in that they restrict personal expression and can cause physical discomfort.",
      supportingReasons:
        "Clothing is a primary avenue through which adults express individuality, cultural identity, and personal taste; enforcing identical outfits at all times may feel stifling and reduce morale, particularly in creative or non-customer-facing roles. In addition, mass-produced uniforms made from rigid synthetic fabrics often fit diverse body types poorly during hot summers or cold winters.",
      example:
        "Software developers or graphic designers, for instance, frequently report lower motivation when subjected to strict dress codes that serve no practical safety or client-facing function.",
      band9Snippet:
        "“Admittedly, mandatory uniforms carry a notable drawback in that they restrict personal expression and can cause physical discomfort.”"
    }
  ],

  // 18 High-Band Vocabulary Items for Workplace Uniforms
  vocabList: [
    {
      word: "Standardised Attire",
      definition: "Uniform clothing prescribed by an organisation to ensure consistent appearance across all staff.",
      phonetic: "/ˈstæn.də.daɪzd əˈtaɪə/",
      term: "Standardised Attire",
      meaning: "Official uniform clothing worn consistently by all employees.",
      example: "Many organisations mandate standardised attire to project a unified public image.",
      sampleSentence: "Many organisations mandate standardised attire to project a unified public image.",
      collocations: ["standardised attire", "company attire", "professional attire"]
    },
    {
      word: "Brand Identity",
      definition: "The visible elements and professional reputation that distinguish a company in the public mind.",
      phonetic: "/brænd aɪˈden.tə.ti/",
      term: "Brand Identity",
      meaning: "A company's recognisable visual image and reputation among customers.",
      example: "Distinctive uniforms strengthen brand identity across national retail chains.",
      sampleSentence: "Distinctive uniforms strengthen brand identity across national retail chains.",
      collocations: ["reinforce brand identity", "cohesive brand identity", "corporate brand identity"]
    },
    {
      word: "Recognisability",
      definition: "The quality of being easily and immediately identified at a glance.",
      phonetic: "/ˌrek.əɡ.naɪ.zəˈbɪl.ə.ti/",
      term: "Recognisability",
      meaning: "How quickly customers or visitors can spot and identify staff members.",
      example: "Instant recognisability is vital for airline cabin crews and hospital personnel.",
      sampleSentence: "Instant recognisability is vital for airline cabin crews and hospital personnel.",
      collocations: ["instant recognisability", "visual recognisability", "staff recognisability"]
    },
    {
      word: "Camaraderie",
      definition: "Mutual trust, friendship, and team spirit among people who work closely together.",
      phonetic: "/ˌkæm.əˈrɑː.dər.i/",
      term: "Camaraderie",
      meaning: "Warm sense of teamwork, shared purpose, and solidarity among colleagues.",
      example: "Wearing shared workwear fosters workplace equality and genuine camaraderie.",
      sampleSentence: "Wearing shared workwear fosters workplace equality and genuine camaraderie.",
      collocations: ["team camaraderie", "foster camaraderie", "sense of camaraderie"]
    },
    {
      word: "Socioeconomic",
      definition: "Relating to or concerned with the interaction of social status and financial income.",
      phonetic: "/ˌsəʊ.si.əʊ.iː.kəˈnɒm.ɪk/",
      term: "Socioeconomic",
      meaning: "Connected to differences in wealth, income bracket, and social class.",
      example: "Uniforms help eliminate visible socioeconomic divisions in the workplace.",
      sampleSentence: "Uniforms help eliminate visible socioeconomic divisions in the workplace.",
      collocations: ["socioeconomic divisions", "socioeconomic disparities", "socioeconomic background"]
    },
    {
      word: "Decision Fatigue",
      definition: "Deteriorating mental energy or quality of choices after making repeated everyday decisions.",
      phonetic: "/dɪˈsɪʒ.ən fəˈtiːɡ/",
      term: "Decision Fatigue",
      meaning: "Mental tiredness caused by choosing daily details such as what to wear.",
      example: "Having a fixed uniform removes morning decision fatigue before a busy shift.",
      sampleSentence: "Having a fixed uniform removes morning decision fatigue before a busy shift.",
      collocations: ["morning decision fatigue", "avoid decision fatigue", "reduce decision fatigue"]
    },
    {
      word: "Accountability",
      definition: "The fact or condition of being visibly responsible and answerable for one's service.",
      phonetic: "/əˌkaʊn.təˈbɪl.ə.ti/",
      term: "Accountability",
      meaning: "Clear professional responsibility toward customers and employers.",
      example: "Wearing branded uniforms encourages higher standards of public accountability.",
      sampleSentence: "Wearing branded uniforms encourages higher standards of public accountability.",
      collocations: ["organisational accountability", "public accountability", "sense of accountability"]
    },
    {
      word: "Cohesive",
      definition: "Forming a united, harmonious, and well-integrated whole.",
      phonetic: "/kəʊˈhiː.sɪv/",
      term: "Cohesive",
      meaning: "Unified and consistent in appearance or teamwork.",
      example: "A cohesive visual appearance inspires immediate confidence among hotel guests.",
      sampleSentence: "A cohesive visual appearance inspires immediate confidence among hotel guests.",
      collocations: ["cohesive appearance", "cohesive workforce", "cohesive corporate image"]
    },
    {
      word: "Individuality",
      definition: "The distinct qualities and personal style that set one individual apart from others.",
      phonetic: "/ˌɪn.dɪ.vɪdʒ.uˈæl.ə.ti/",
      term: "Individuality",
      meaning: "Personal uniqueness and freedom to express one's own identity.",
      example: "Critics argue that mandatory uniforms unnecessarily suppress employee individuality.",
      sampleSentence: "Critics argue that mandatory uniforms unnecessarily suppress employee individuality.",
      collocations: ["suppress individuality", "express individuality", "personal individuality"]
    },
    {
      word: "Stifling",
      definition: "Making one feel constrained, oppressed, or unable to act freely and creatively.",
      phonetic: "/ˈstaɪ.flɪŋ/",
      term: "Stifling",
      meaning: "Restrictive and suffocating to creativity or personal freedom.",
      example: "Strict dress mandates can feel stifling in creative agencies and tech startups.",
      sampleSentence: "Strict dress mandates can feel stifling in creative agencies and tech startups.",
      collocations: ["feel stifling", "stifling atmosphere", "stifling uniformity"]
    },
    {
      word: "Morale",
      definition: "The confidence, enthusiasm, and emotional discipline of an employee or team.",
      phonetic: "/məˈrɑːl/",
      term: "Morale",
      meaning: "Overall motivation, positivity, and satisfaction among workers.",
      example: "Uncomfortable synthetic uniforms can gradually erode employee morale.",
      sampleSentence: "Uncomfortable synthetic uniforms can gradually erode employee morale.",
      collocations: ["employee morale", "boost morale", "erode morale"]
    },
    {
      word: "Mandate",
      definition: "To require or make something compulsory by official company policy or authority.",
      phonetic: "/ˈmæn.deɪt/",
      term: "Mandate",
      meaning: "To officially require staff to follow a compulsory rule.",
      example: "Several corporations mandate that workers wear branded uniforms at all times.",
      sampleSentence: "Several corporations mandate that workers wear branded uniforms at all times.",
      collocations: ["mandate uniforms", "blanket mandate", "dress-code mandate"]
    },
    {
      word: "Occupational Safety",
      definition: "Protection of workers from physical harm, hazardous substances, or injury on the job.",
      phonetic: "/ˌɒk.jʊˈpeɪ.ʃən.əl ˈseɪf.ti/",
      term: "Occupational Safety",
      meaning: "Physical health and hazard protection within the working environment.",
      example: "Protective uniforms are indispensable for occupational safety in laboratories and factories.",
      sampleSentence: "Protective uniforms are indispensable for occupational safety in laboratories and factories.",
      collocations: ["occupational safety", "safety compliance", "protective gear"]
    },
    {
      word: "Compliance",
      definition: "The action of obeying official safety, hygiene, or organisational regulations.",
      phonetic: "/kəmˈplaɪ.əns/",
      term: "Compliance",
      meaning: "Adherence to required industry rules and standards.",
      example: "Sanitary kitchen uniforms guarantee strict hygiene compliance in restaurants.",
      sampleSentence: "Sanitary kitchen uniforms guarantee strict hygiene compliance in restaurants.",
      collocations: ["hygiene compliance", "safety compliance", "strict compliance"]
    },
    {
      word: "Ergonomic",
      definition: "Designed for physical comfort, practical movement, and efficiency in the workplace.",
      phonetic: "/ˌɜː.ɡəˈnɒm.ɪk/",
      term: "Ergonomic",
      meaning: "Comfortably designed to suit human body movement and long shifts.",
      example: "Poorly tailored uniforms lack ergonomic comfort during physically demanding shifts.",
      sampleSentence: "Poorly tailored uniforms lack ergonomic comfort during physically demanding shifts.",
      collocations: ["ergonomic comfort", "ergonomic design", "ergonomic fit"]
    },
    {
      word: "Micromanagement",
      definition: "Controlling every minor detail of employees' work or appearance unnecessarily.",
      phonetic: "/ˌmaɪ.krəʊˈmæn.ɪdʒ.mənt/",
      term: "Micromanagement",
      meaning: "Excessive, overly strict control over small personal choices at work.",
      example: "Enforcing uniforms in back-office roles can feel like unnecessary micromanagement.",
      sampleSentence: "Enforcing uniforms in back-office roles can feel like unnecessary micromanagement.",
      collocations: ["workplace micromanagement", "perceived micromanagement", "avoid micromanagement"]
    },
    {
      word: "Solidarity",
      definition: "Unity of purpose, mutual support, and shared pride among members of a group.",
      phonetic: "/ˌsɒl.ɪˈdær.ə.ti/",
      term: "Solidarity",
      meaning: "Strong collective unity and mutual support across a team.",
      example: "Company-supplied uniforms cultivate team solidarity across different departments.",
      sampleSentence: "Company-supplied uniforms cultivate team solidarity across different departments.",
      collocations: ["team solidarity", "cultivate solidarity", "workplace solidarity"]
    },
    {
      word: "Outweigh",
      definition: "To be heavier, greater, or more significant in value than a competing factor.",
      phonetic: "/ˌaʊtˈweɪ/",
      term: "Outweigh",
      meaning: "To surpass or matter significantly more than the opposing side.",
      example: "The institutional benefits of workplace uniforms decisively outweigh their drawbacks.",
      sampleSentence: "The institutional benefits of workplace uniforms decisively outweigh their drawbacks.",
      collocations: ["clearly outweigh", "decisively outweigh", "substantially outweigh"]
    }
  ],

  vocabHunt: [
    "standardised attire",
    "brand identity",
    "recognisability",
    "camaraderie",
    "socioeconomic",
    "decision fatigue",
    "accountability",
    "cohesive",
    "individuality",
    "stifling",
    "morale",
    "mandate",
    "occupational safety",
    "compliance",
    "ergonomic",
    "micromanagement",
    "solidarity",
    "outweigh"
  ],

  connectorsTier: {
    sTier: [
      "In my view, the practical and institutional advantages of workplace uniforms clearly outweigh their drawbacks, as…",
      "One major advantage of requiring employee uniforms is that…",
      "Furthermore, workplace uniforms foster a strong sense of equality while…",
      "Admittedly, mandatory uniforms carry a notable drawback in that…"
    ],
    aTier: [
      "When employees present a cohesive, polished appearance, clients immediately associate…",
      "Because every team member wears identical attire regardless of income bracket,…",
      "Equally practical, staff avoid daily decision fatigue and no longer need to…",
      "In conclusion, although wearing uniforms at all times can constrain…, I remain convinced that…"
    ],
    bTier: [
      "For instance, airline cabin crews, hotel receptionists, and hospital nurses wear…",
      "In retail chains and manufacturing firms, for example, company-supplied uniforms…",
      "In addition, mass-produced uniforms made from rigid synthetic fabrics often…",
      "By projecting a trustworthy brand image and cultivating workplace equality,…"
    ]
  },

  strategicLinkers: [
    {
      zone: "Zone 1: Introduction — Paraphrase & Outweigh Opinion",
      badge: "Opening Stance",
      placementRule: "Paraphrase the company-uniform prompt neutrally in Sentence 1 and state clearly which side outweighs the other in Sentence 2.",
      items: [
        {
          phrase: "Many organisations mandate that their staff wear standardised company attire…",
          functionDesc: "Formal academic paraphrase of 'Some companies require employees to wear uniforms at all times.'",
          example: "Many organisations mandate that their staff wear standardised company attire throughout their working hours."
        },
        {
          phrase: "In my view, the practical and institutional advantages of… clearly outweigh their drawbacks…",
          functionDesc: "Direct, unmistakable Outweigh thesis statement answering the prompt immediately.",
          example: "In my view, the practical and institutional advantages of workplace uniforms clearly outweigh their drawbacks, as they strengthen professional identity and promote team equality."
        }
      ]
    },
    {
      zone: "Zone 2: Body 1 (On Opinion) — Main Reason 1 & Support",
      badge: "Opinion Pillar 1",
      placementRule: "Open Body 1 with your strongest advantage (brand identity & customer recognition), explain why it matters, and give a real-world example.",
      items: [
        {
          phrase: "One major advantage of requiring employee uniforms is that…",
          functionDesc: "Clear topic sentence announcing Opinion Main Reason 1.",
          example: "One major advantage of requiring employee uniforms is that they reinforce brand identity and make staff instantly recognisable to customers."
        },
        {
          phrase: "Moreover, standardised attire removes ambiguity in busy public venues…",
          functionDesc: "Adds a logical supporting reason demonstrating real service impact.",
          example: "Moreover, standardised attire removes ambiguity in busy public venues, enabling visitors to locate assistance effortlessly."
        }
      ]
    },
    {
      zone: "Zone 3: Body 2 (On Opinion) — Main Reason 2 & Practical Value",
      badge: "Opinion Pillar 2",
      placementRule: "Introduce your second distinct advantage (workplace equality + time/cost savings) so your opinion side has 2 full paragraphs outweighing Body 3.",
      items: [
        {
          phrase: "Furthermore, workplace uniforms foster a strong sense of equality while…",
          functionDesc: "Smooth additive transition introducing Opinion Main Reason 2.",
          example: "Furthermore, workplace uniforms foster a strong sense of equality and camaraderie while saving employees both time and money."
        },
        {
          phrase: "Equally practical, staff avoid daily decision fatigue and…",
          functionDesc: "Links psychological ease with tangible wardrobe savings cleanly.",
          example: "Equally practical, staff avoid daily decision fatigue and no longer need to spend a significant share of their salary on business wardrobes."
        }
      ]
    },
    {
      zone: "Zone 4: Body 3 (On Non-Opinion) — Balanced Concession",
      badge: "Non-Opinion Concession",
      placementRule: "Acknowledge 1 strong counter-argument fairly (loss of individuality & comfort) with supporting logic and an example so your essay shows mature balance.",
      items: [
        {
          phrase: "Admittedly, mandatory uniforms carry a notable drawback in that…",
          functionDesc: "Band 9 concessive opener introducing the non-opinion side without contradicting your thesis.",
          example: "Admittedly, mandatory uniforms carry a notable drawback in that they restrict personal expression and can cause physical discomfort."
        },
        {
          phrase: "In addition, mass-produced uniforms made from rigid synthetic fabrics…",
          functionDesc: "Deepens the concession with a tangible physical comfort reason.",
          example: "In addition, mass-produced uniforms made from rigid synthetic fabrics often fit diverse body types poorly during hot summers or cold winters."
        }
      ]
    },
    {
      zone: "Zone 5: Conclusion — Sum-Up All Main Reasons + Restate Opinion",
      badge: "Final Verdict",
      placementRule: "Acknowledge the Body 3 concession briefly, restate your Outweigh verdict decisively, and sum up Body 1 and Body 2 in fresh wording.",
      items: [
        {
          phrase: "In conclusion, although wearing uniforms at all times can constrain…, I remain convinced that…",
          functionDesc: "Unites concession + restated Outweigh verdict in one polished complex sentence.",
          example: "In conclusion, although wearing uniforms at all times can constrain individual self-expression and comfort, I remain convinced that the benefits substantially outweigh these disadvantages."
        },
        {
          phrase: "By projecting a trustworthy brand image, simplifying daily routines, and cultivating workplace equality,…",
          functionDesc: "Crisp tripartite summary wrapping up all opinion reasons cleanly.",
          example: "By projecting a trustworthy brand image, simplifying daily routines, and cultivating workplace equality, standardised attire delivers far greater value."
        }
      ]
    }
  ],

  // 14 High-Utility Academic Collocations
  powerExpressions: [
    {
      expression: "Standardised company attire",
      meaning: "Official uniform clothing required across an organisation's workforce.",
      example: "Standardised company attire projects discipline and unity from the first customer interaction."
    },
    {
      expression: "Instant recognisability",
      meaning: "The ability for clients or the public to identify staff immediately.",
      example: "Instant recognisability is essential in hospitals, airports, and large retail stores."
    },
    {
      expression: "Cohesive corporate image",
      meaning: "A consistent, unified professional look representing an employer's brand.",
      example: "Branded uniforms help multinational hotels maintain a cohesive corporate image."
    },
    {
      expression: "Socioeconomic divisions",
      meaning: "Visible differences in personal income or social status among colleagues.",
      example: "Identical workwear minimises visible socioeconomic divisions between employees."
    },
    {
      expression: "Team solidarity",
      meaning: "Shared pride, mutual respect, and unity across a group of coworkers.",
      example: "Wearing shared workwear nurtures team solidarity and reduces workplace cliques."
    },
    {
      expression: "Morning decision fatigue",
      meaning: "Daily mental tiredness from repeatedly selecting work outfits.",
      example: "Employees appreciate how uniforms eliminate morning decision fatigue before early shifts."
    },
    {
      expression: "Daily wear and tear",
      meaning: "Gradual damage or ageing caused to clothes through routine workplace use.",
      example: "Company-provided uniforms shield staff members' personal clothes from daily wear and tear."
    },
    {
      expression: "Occupational safety",
      meaning: "Protecting employees from physical hazards, burns, or contamination at work.",
      example: "Flame-resistant workwear plays a vital role in occupational safety on industrial sites."
    },
    {
      expression: "Public accountability",
      meaning: "Being visibly responsible for courteous, professional conduct in public roles.",
      example: "Distinctive uniforms remind service staff of their ongoing public accountability."
    },
    {
      expression: "Personal self-expression",
      meaning: "Communicating one's unique personality and cultural identity through clothing.",
      example: "Mandatory dress rules can feel restrictive to workers who value personal self-expression."
    },
    {
      expression: "Non-customer-facing roles",
      meaning: "Back-office or technical positions with little direct contact with the public.",
      example: "Enforcing strict uniforms in non-customer-facing roles often lowers staff morale."
    },
    {
      expression: "Rigid synthetic fabrics",
      meaning: "Stiff, unbreathable artificial materials that cause discomfort during long shifts.",
      example: "Uniforms stitched from rigid synthetic fabrics are uncomfortable in warm climates."
    },
    {
      expression: "Workplace micromanagement",
      meaning: "Excessively strict control over minor aspects of employee autonomy.",
      example: "Requiring uniforms at all times in creative studios may feel like workplace micromanagement."
    },
    {
      expression: "Decisively outweigh",
      meaning: "To be clearly and substantially stronger than the opposing drawbacks.",
      example: "Overall, the organisational and practical benefits of uniforms decisively outweigh the downsides."
    }
  ],

  // 4 Guided Brainstorm Cards
  brainstormCards: [
    {
      id: "card-1",
      stepNum: 1,
      badge: "Advantage 01 • Brand & Customer Trust",
      title: "Why Do Companies Value Uniforms?",
      question:
        "How does requiring employees to wear uniforms benefit a company's public image and customer service?",
      thinkingLens:
        "Picture walking into a busy airport, hospital, or department store—how do you instantly know whom to approach for reliable help?",
      selfCheck:
        "Did you connect standardised attire with brand identity, instant recognisability, professionalism, and public accountability?",
      idea:
        "Uniforms reinforce brand identity and make staff immediately recognisable, projecting professionalism and enabling customers to find assistance effortlessly.",
      promptInsight:
        "This forms an ideal Body Paragraph 1 (Opinion Reason 1) anchored with examples such as airline crews, hotel staff, or hospital nurses.",
      collocations: [
        "brand identity",
        "instant recognisability",
        "cohesive corporate image"
      ],
      example:
        "Airline cabin crews and hospital nurses projecting immediate authority and helping passengers or patients locate qualified personnel within seconds."
    },
    {
      id: "card-2",
      stepNum: 2,
      badge: "Advantage 02 • Equality & Practical Savings",
      title: "How Do Uniforms Benefit Employees Directly?",
      question:
        "Beyond helping the company's image, how can wearing a uniform make daily working life easier and fairer for employees?",
      thinkingLens:
        "Think about both social atmosphere (designer clothes vs modest budgets) and practical routines (morning outfit stress and clothing expenses).",
      selfCheck:
        "Did you mention workplace equality, team camaraderie, lower wardrobe costs, and freedom from morning decision fatigue?",
      idea:
        "Identical workwear removes visible socioeconomic divides, strengthens team camaraderie, eliminates daily outfit stress, and saves staff money on work clothes.",
      promptInsight:
        "This forms an ideal Body Paragraph 2 (Opinion Reason 2), proving uniforms benefit workers themselves—not just employers.",
      collocations: [
        "workplace equality",
        "team solidarity",
        "decision fatigue"
      ],
      example:
        "Retail and manufacturing employees saving money on business wardrobes while bonding as equals without designer-clothing pressure."
    },
    {
      id: "card-3",
      stepNum: 3,
      badge: "Disadvantage 01 • Individuality & Comfort",
      title: "Why Do Some Workers Dislike Uniforms?",
      question:
        "What are the main personal and physical drawbacks of being required to wear a uniform at all times?",
      thinkingLens:
        "Consider how adults express identity through clothing, as well as comfort across different body types, climates, and creative office jobs.",
      selfCheck:
        "Did you highlight restricted personal expression, ill-fitting synthetic fabrics, and lower morale in creative or non-customer-facing jobs?",
      idea:
        "Mandatory uniforms restrict personal and cultural expression and can cause physical discomfort when mass-produced from rigid fabrics, dampening morale in creative roles.",
      promptInsight:
        "This forms a crisp, fair Body Paragraph 3 (Non-Opinion Concession) that directly addresses the prompt's phrase 'at all times'.",
      collocations: [
        "personal self-expression",
        "physical discomfort",
        "non-customer-facing roles"
      ],
      example:
        "Software developers or graphic designers feeling stifled by rigid dress codes that offer no safety or client-facing advantage."
    },
    {
      id: "card-4",
      stepNum: 4,
      badge: "Outweigh Verdict • Weighing Both Sides",
      title: "Do Advantages Outweigh Disadvantages?",
      question:
        "Why can we argue cleanly that the advantages of uniforms outweigh the disadvantages (and how do we show this structurally)?",
      thinkingLens:
        "Notice the 5-paragraph Outweigh blueprint: 2 full body paragraphs supporting your opinion side versus 1 fair concession paragraph on the non-opinion side.",
      selfCheck:
        "Did you confirm that your Introduction, Body 1, Body 2, Body 3, and Conclusion all reinforce one consistent Outweigh verdict?",
      idea:
        "By dedicating Body 1 and Body 2 to major institutional and practical advantages while conceding individuality/comfort in Body 3, the essay proves structurally why the benefits prevail.",
      promptInsight:
        "In an 'Outweigh' essay, never sit on the fence—your 2-vs-1 body paragraph weighting visually and logically proves your opinion.",
      collocations: [
        "decisively outweigh",
        "practical value",
        "balanced concession"
      ],
      example:
        "Summing up brand trust, equality, and savings while acknowledging self-expression limits in the final Conclusion."
    }
  ],

  fluidVocab: [
    {
      word: "Instant recognisability",
      pos: "noun phrase",
      meaning: "The quality of allowing customers or visitors to identify staff immediately at a glance.",
      naturalCollocation: "ensure instant recognisability",
      organicExample: "Distinctive uniforms ensure instant recognisability in crowded airports and medical centres.",
      mechanicalPitfall: "Avoid clunky phrasing like 'people can easily see who works there'; use 'instant recognisability'.",
      examinerInsight: "Anchor concept for Body Paragraph 1 linking uniform visibility directly to customer service quality."
    },
    {
      word: "Socioeconomic disparities",
      pos: "noun phrase",
      meaning: "Noticeable gaps in financial background or income level reflected in lifestyle or clothing.",
      naturalCollocation: "minimise visible socioeconomic disparities",
      organicExample: "Standardised workwear helps minimise visible socioeconomic disparities among colleagues.",
      mechanicalPitfall: "Avoid informal wording like 'rich and poor workers looking different'; 'socioeconomic disparities' is Band 9 register.",
      examinerInsight: "Elevates Body Paragraph 2 by turning a simple equality point into a precise sociological argument."
    },
    {
      word: "Decision fatigue",
      pos: "noun phrase",
      meaning: "Mental exhaustion from repeatedly making minor routine choices such as picking outfits.",
      naturalCollocation: "eliminate morning decision fatigue",
      organicExample: "Company-supplied uniforms eliminate morning decision fatigue and simplify daily routines.",
      mechanicalPitfall: "Avoid 'getting tired of thinking what to wear every day'; 'decision fatigue' is concise and idiomatic.",
      examinerInsight: "Modern, authentic academic expression that resonates strongly with examiners."
    },
    {
      word: "Personal self-expression",
      pos: "noun phrase",
      meaning: "Conveying one's individuality, tastes, and cultural identity through appearance or style.",
      naturalCollocation: "constrain personal self-expression",
      organicExample: "Admittedly, enforcing identical attire at all times can constrain personal self-expression.",
      mechanicalPitfall: "Avoid 'stopping people from showing who they are'; use 'constrain personal self-expression'.",
      examinerInsight: "Essential vocabulary for building a fair, high-band Body Paragraph 3 concession."
    }
  ],

  consequences: [
    {
      type: "positive",
      title: "Advantage 01: Brand Identity & Customer Recognition",
      category: "standard",
      desc: "Uniforms project reliability and make staff immediately identifiable in busy public environments.",
      example: "Airline cabin crews, hotel receptionists, and hospital nurses identifiable within seconds.",
      level: "Opinion Pillar (Body 1)",
      simpleTakeaway: "Customers trust well-presented, instantly recognisable staff faster.",
      collocation: "brand identity"
    },
    {
      type: "positive",
      title: "Advantage 02: Workplace Equality & Daily Savings",
      category: "standard",
      desc: "Identical workwear removes socioeconomic fashion divides, builds camaraderie, and cuts wardrobe costs.",
      example: "Retail and factory staff saving money while avoiding morning outfit stress.",
      level: "Opinion Pillar (Body 2)",
      simpleTakeaway: "Uniforms level social status and save workers both time and money.",
      collocation: "workplace equality"
    },
    {
      type: "negative",
      title: "Disadvantage 01: Restricted Self-Expression & Comfort",
      category: "standard",
      desc: "Mandatory attire limits individuality and synthetic fabrics can feel uncomfortable across seasons.",
      example: "Creative designers and back-office developers feeling stifled by rigid dress codes.",
      level: "Non-Opinion Concession (Body 3)",
      simpleTakeaway: "Rigid uniforms can dampen personal expression and physical comfort.",
      collocation: "personal self-expression"
    },
    {
      type: "negative",
      title: "Disadvantage 02: Limited Relevance in Non-Public Roles",
      category: "standard",
      desc: "Enforcing uniforms 'at all times' adds minimal brand benefit for technical or remote staff.",
      example: "Back-office data analysts gaining no client-facing value from compulsory branded suits.",
      level: "Non-Opinion Concession (Body 3)",
      simpleTakeaway: "Blanket mandates make less sense where employees never meet clients.",
      collocation: "non-customer-facing roles"
    }
  ],

  evaluationArguments: [
    {
      type: "argument",
      title: "Brand Trust & Instant Identification",
      reason: "Customers rely on clear visual professionalism in service-oriented spaces.",
      development:
        "Standardised uniforms project accountability and eliminate ambiguity in crowded venues, raising both customer confidence and service efficiency.",
      example: "Airline crews, hospital nurses, and hospitality staff recognised immediately.",
      level: "Body 1 (Opinion Pillar 1)",
      simpleTakeaway: "Strong brand recognition directly elevates public trust and service speed.",
      collocation: "instant recognisability"
    },
    {
      type: "argument",
      title: "Team Equality & Practical Everyday Value",
      reason: "Identical attire benefits employees socially and financially every day.",
      development:
        "Removing pressure over expensive clothing fosters genuine workplace equality, while company-supplied uniforms reduce wardrobe spending and morning decision fatigue.",
      example: "Retail and manufacturing teams building solidarity while protecting personal clothes.",
      level: "Body 2 (Opinion Pillar 2)",
      simpleTakeaway: "Uniforms simplify daily life and build a fairer, more united workforce.",
      collocation: "team solidarity"
    },
    {
      type: "counterpoint",
      title: "Loss of Individuality & Ergonomic Discomfort",
      reason: "Wearing identical outfits at all times limits personal style and can feel rigid.",
      development:
        "Although strict uniforms can suppress creative expression and cause discomfort in synthetic fabrics, employers can mitigate these issues through breathable, well-tailored designs.",
      example: "Graphic designers or software developers experiencing lower morale under rigid dress codes.",
      level: "Body 3 (Non-Opinion Concession)",
      simpleTakeaway: "Individuality and comfort are real drawbacks, yet manageable compared with the wider benefits.",
      collocation: "physical discomfort"
    }
  ],

  facultyAngles: [
    {
      type: "positive",
      title: "Enclothed Cognition & Service Consistency",
      development:
        "Standardised attire not only signals reliability to external clients but also primes employees psychologically for focused, consistent professional conduct."
    },
    {
      type: "negative",
      title: "Nuance Around 'At All Times' Blanket Rules",
      development:
        "A top-band essay subtly engages with the prompt's qualifier 'at all times' in Body 3—showing why uniforms shine in public/safety roles yet feel restrictive in non-client-facing creative settings."
    }
  ],

  causeAndEffectChains: CAUSE_AND_EFFECT_CHAINS,
  facultyDeeperProblems: FACULTY_DEEPER_PROBLEMS,
  facultyDeeperSolutions: FACULTY_DEEPER_SOLUTIONS,
  usefulLinkersByFunction: USEFUL_LINKERS_BY_FUNCTION,

  smartboardBrainstormMap: {
    title: "Mandatory Workplace Uniforms: Advantages vs Disadvantages",
    problems: [
      "Brand identity & instant customer recognition",
      "Workplace equality & team camaraderie",
      "Time & financial wardrobe savings",
      "Occupational safety & hygiene compliance",
      "Visual security & authorised staff verification",
      "Professional mindset & work-life boundaries"
    ],
    solutions: [
      "Suppression of individuality & self-expression",
      "Physical discomfort & ill-fitting synthetic fabrics",
      "Lower morale & perceived micromanagement",
      "Procurement & frequent laundering costs",
      "Minimal benefit in non-customer-facing roles"
    ],
    centralMessage:
      "Although mandatory uniforms can restrict personal expression and comfort, the combined advantages of brand trust, workplace equality, and everyday practicality clearly outweigh the disadvantages."
  },

  fiveMinuteClassroomChallenge: {
    questions: [
      "In which workplaces (hospitals, airlines, tech offices) are uniforms most useful—and least useful?",
      "Do uniforms genuinely reduce social judgment between richer and lower-income employees? Why?",
      "How would wearing a uniform every day affect your morning routine and clothing budget?",
      "If you had to wear a company uniform at all times, what single drawback would bother you most?"
    ],
    discussionQuestion:
      "Even though uniforms limit personal style and can feel uncomfortable, why do their overall advantages still outweigh the disadvantages for most companies and workers?",
    discussionContext:
      "Guides students to weigh institutional and collective benefits (Body 1 & Body 2) fairly against individual drawbacks (Body 3) for a cohesive 5-paragraph Outweigh verdict."
  },

  teachingRecommendation: {
    bestProblems: "Body 1: Brand identity & recognition + Body 2: Workplace equality, unity & cost/time savings",
    bestSolutions: "Body 3 (Non-Opinion Concession): Restricted personal self-expression & physical discomfort",
    recyclingVsReducingDistinction:
      "Use a strict 2-vs-1 body weighting (2 paragraphs on your opinion side + 1 fair concession paragraph on the non-opinion side) so your essay structure visually and logically proves why one side outweighs the other."
  }
};
