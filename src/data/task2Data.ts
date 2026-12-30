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
   STUDENT IDEA BANK: ADVANTAGES — REGULARLY CHANGING JOBS
   ========================================================================== */
export const ADVANTAGES_IDEA_BANK: IdeaBankItem[] = [
  {
    id: "adv-1",
    badge: "Advantage • 01 · Broader Skills & Adaptability",
    title: "Developing Diverse Professional Skills Across Workplaces",
    mainIdea:
      "Working for different organisations exposes young employees to varied management styles, industry practices, and workplace technologies.",
    supportingReason:
      "Adapting to new teams and responsibilities builds versatility, making workers far better prepared to handle shifting economic demands.",
    example:
      "A young software developer who works at both a small start-up and a large enterprise gains both rapid problem-solving skills and structured corporate experience.",
    collocations: ["skill development", "varied management styles", "workplace technologies"]
  },
  {
    id: "adv-2",
    badge: "Advantage • 02 · Faster Salary & Career Progression",
    title: "Achieving Higher Earnings and Quicker Promotions",
    mainIdea:
      "Moving to a new employer frequently leads to faster salary increases and senior titles than waiting for gradual internal progression.",
    supportingReason:
      "Many companies allocate larger recruitment budgets to attract external talent than they reserve for annual pay rises for existing staff.",
    example:
      "In fields such as information technology and digital marketing, graduates who change roles every two to three years often earn noticeably more than peers who remain in one post.",
    collocations: ["faster salary increases", "internal progression", "earning potential"]
  },
  {
    id: "adv-3",
    badge: "Advantage • 03 · Expanding Professional Networks",
    title: "Building a Wide Circle of Industry Contacts and Mentors",
    mainIdea:
      "Each new workplace introduces young workers to colleagues, clients, and managers across different sectors, strengthening their professional network.",
    supportingReason:
      "A broad network of trusted contacts often opens doors to future partnerships, referrals, and career opportunities that are never advertised publicly.",
    example:
      "Young professionals who have worked across three firms often rely on former colleagues for references, freelance projects, or senior role recommendations.",
    collocations: ["professional contacts", "industry network", "career opportunities"]
  },
  {
    id: "adv-4",
    badge: "Advantage • 04 · Discovering True Career Fit",
    title: "Identifying Personal Strengths and Long-Term Interests",
    mainIdea:
      "Trying several roles early in adulthood helps graduates discover which responsibilities, industries, and working cultures suit them best.",
    supportingReason:
      "Many university leavers enter their first job with limited practical awareness of daily working life, so early exploration prevents decades of dissatisfaction.",
    example:
      "A business graduate who shifts from accounting to product management may discover far greater motivation and long-term career satisfaction.",
    collocations: ["career exploration", "working culture", "career satisfaction"]
  },
  {
    id: "adv-5",
    badge: "Advantage • 05 · Avoiding Stagnation & Burnout",
    title: "Maintaining Motivation Through Fresh Challenges",
    mainIdea:
      "Transitioning to a new position prevents the boredom and professional stagnation that can arise from repeating identical tasks for many years.",
    supportingReason:
      "Fresh projects and unfamiliar goals keep young workers mentally engaged and encourage continuous learning throughout their twenties and thirties.",
    example:
      "Moving from a routine customer-service role into an international operations team can renew an employee's enthusiasm and initiative.",
    collocations: ["professional stagnation", "continuous learning", "fresh challenges"]
  },
  {
    id: "adv-6",
    badge: "Advantage • 06 · Leaving Unsupportive Workplaces",
    title: "Escaping Poor Management or Limited Growth",
    mainIdea:
      "Willingness to change jobs empowers young employees to leave organisations that offer weak leadership, unfair pay, or few training prospects.",
    supportingReason:
      "Greater labour mobility encourages employers to treat staff fairly and maintain healthier working conditions in order to retain capable workers.",
    example:
      "Young nurses or engineers who face chronic overtime without recognition can seek employers that offer stronger support and structured development.",
    collocations: ["labour mobility", "working conditions", "structured development"]
  }
];

/* ==========================================================================
   STUDENT IDEA BANK: DISADVANTAGES — REGULARLY CHANGING JOBS
   ========================================================================== */
export const DISADVANTAGES_IDEA_BANK: IdeaBankItem[] = [
  {
    id: "dis-1",
    badge: "Disadvantage • 01 · Employer Hesitation & Reduced Trust",
    title: "Raising Concerns About Loyalty and Reliability",
    mainIdea:
      "Repeatedly leaving positions after short periods can make hiring managers hesitant to invest time and training in an applicant whose work history appears unsettled.",
    supportingReason:
      "Recruiting and training new staff is expensive, so employers naturally prefer candidates likely to stay long enough to deliver lasting value.",
    example:
      "Hiring managers in finance or engineering may pass over applicants with several brief tenures in favour of candidates who have shown steady commitment.",
    collocations: ["employer trust", "short-term roles", "steady commitment"]
  },
  {
    id: "dis-2",
    badge: "Disadvantage • 02 · Shallow Specialist Expertise",
    title: "Missing Deep Mastery and Long-Term Project Experience",
    mainIdea:
      "Employees who move on frequently often fail to build deep specialist knowledge or see complex, multi-year projects through from start to finish.",
    supportingReason:
      "True professional mastery usually requires solving difficult long-term problems and learning from the lasting consequences of earlier decisions.",
    example:
      "An engineer who leaves every year rarely experiences the full lifecycle of a major infrastructure project from initial design to final completion.",
    collocations: ["specialist knowledge", "multi-year projects", "genuine mastery"]
  },
  {
    id: "dis-3",
    badge: "Disadvantage • 03 · Lower Job Security & Benefits",
    title: "Losing Seniority Protections, Pensions, and Financial Stability",
    mainIdea:
      "Frequent job changes reduce job security because newly hired employees often face probationary periods and lower redundancy protection.",
    supportingReason:
      "In addition, moving between employers can interrupt employer pension contributions, accumulated leave entitlements, and steady mortgage eligibility.",
    example:
      "During an economic downturn, companies frequently cut recently hired staff first while retaining longer-serving employees with established seniority.",
    collocations: ["job security", "probationary periods", "financial stability"]
  },
  {
    id: "dis-4",
    badge: "Disadvantage • 04 · Stress of Constant Adjustment",
    title: "Emotional Fatigue From Repeatedly Starting Over",
    mainIdea:
      "Regularly adapting to unfamiliar colleagues, company procedures, and performance expectations can create persistent workplace stress.",
    supportingReason:
      "Having to prove one's competence repeatedly every year or two leaves less mental energy for personal life, rest, and steady skill refinement.",
    example:
      "Young workers who switch companies three times in four years often report exhaustion from constantly learning new systems and building credibility from scratch.",
    collocations: ["constant adjustment", "workplace stress", "performance expectations"]
  },
  {
    id: "dis-5",
    badge: "Disadvantage • 05 · Weak Workplace Relationships",
    title: "Difficulty Forming Deep Mentorships and Collegial Bonds",
    mainIdea:
      "Brief stays in multiple companies make it harder to build lasting trust with colleagues and long-term mentors who genuinely champion one's career.",
    supportingReason:
      "Meaningful professional mentorships typically grow over several years of shared challenges rather than casual short-term acquaintance.",
    example:
      "Employees who stay only a few months per firm rarely develop the deep senior sponsorship required for executive leadership recommendations.",
    collocations: ["workplace relationships", "lasting trust", "senior sponsorship"]
  },
  {
    id: "dis-6",
    badge: "Disadvantage • 06 · Disrupted Organisational Continuity",
    title: "Higher Turnover Costs and Team Disruption for Employers",
    mainIdea:
      "From a wider economic perspective, frequent resignations among young staff disrupt team continuity and raise recruitment costs for businesses.",
    supportingReason:
      "When experienced junior staff depart suddenly, remaining colleagues must absorb extra workloads while new replacements are recruited and trained.",
    example:
      "Small technology firms or clinics often struggle to maintain consistent client service when key staff members resign every twelve months.",
    collocations: ["team continuity", "recruitment costs", "consistent client service"]
  }
];

/* Backward-compatible aliases so existing imports never break */
export const AGREE_IDEA_BANK = ADVANTAGES_IDEA_BANK;
export const DISAGREE_IDEA_BANK = DISADVANTAGES_IDEA_BANK;
export const CAUSES_IDEA_BANK = ADVANTAGES_IDEA_BANK;
export const EFFECTS_IDEA_BANK = DISADVANTAGES_IDEA_BANK;

/* ==========================================================================
   FACULTY DEEPER PERSPECTIVES — ADVANTAGES VS DISADVANTAGES
   ========================================================================== */
export const FACULTY_DEEPER_PROBLEMS: FacultyDeeperItem[] = [
  {
    name: "Cross-Pollinating Ideas Across Industries",
    development:
      "Young workers who move between companies transfer efficient tools and fresh working methods across firms, boosting wider industry innovation."
  },
  {
    name: "Correcting Early Career Mismatches",
    development:
      "Because modern degrees do not always map neatly onto emerging roles, early job mobility lets graduates test industries before committing long term."
  },
  {
    name: "External vs Internal Salary Compression",
    development:
      "Labour-market data shows that external hires frequently secure 10–20% higher pay rises than internal promotions, creating a rational incentive to move."
  },
  {
    name: "Building Resilient, Transferable Careers",
    development:
      "In an era where lifetime employment is rare, workers with experience across multiple firms recover far faster if one sector contracts."
  },
  {
    name: "Accelerating Leadership Exposure",
    development:
      "Moving from a large corporate hierarchy to a mid-sized firm can give young professionals earlier responsibility over budgets and teams."
  },
  {
    name: "Formal Framing Note (Body 1 — Advantages)",
    development:
      "Avoid informal terms like 'job-hopping' or 'chasing cash'; use strictly formal academic phrases such as 'changing jobs regularly', 'faster salary increases', and 'skill development'."
  }
];

export const FACULTY_DEEPER_SOLUTIONS: FacultyDeeperItem[] = [
  {
    name: "The Depth-vs-Breadth Trade-Off",
    development:
      "Broad exposure is valuable, yet complex domains (medicine, engineering, corporate finance) reward multi-year continuity and deep institutional memory."
  },
  {
    name: "Employer Training Underinvestment",
    development:
      "If companies assume young staff will leave within a year, they become reluctant to fund expensive certifications, apprenticeships, or overseas placements."
  },
  {
    name: "Hidden Financial Costs of Frequent Moves",
    development:
      "Short tenures can reduce access to vested bonuses, long-service leave, workplace pensions, and favourable bank lending terms."
  },
  {
    name: "Credibility Screening in Competitive Recruitment",
    development:
      "When evaluating senior hires, recruiters look for proof of sustained ownership and measurable results—outcomes that rarely materialise in under twelve months."
  },
  {
    name: "Psychological Strain of Perpetual Onboarding",
    development:
      "Repeatedly learning new workplace norms and rebuilding social capital from zero can undermine wellbeing over time."
  },
  {
    name: "Recommendation Note (Conclusion)",
    development:
      "Because this prompt asks 'What are the advantages & disadvantages?', finish with a practical, measured recommendation: balance healthy exploration with staying two to three years in key roles to build mastery and credibility."
  }
];

/* ==========================================================================
   CAUSAL CHAINS (LOGICAL ARGUMENT DEVELOPMENT PATHS)
   ========================================================================== */
export const CAUSE_AND_EFFECT_CHAINS: CauseAndEffectChain[] = [
  {
    id: "chain-a",
    title: "Body 1 Chain (Advantages): Changing Jobs Regularly → Adaptability, Wider Network & Faster Pay Growth",
    subtitle: "Body 1 • Advantages",
    steps: [
      "Young professionals work across multiple organisations in their early careers",
      "Exposure to varied management styles & technologies builds broad adaptability",
      "External moves unlock faster salary rises and promotions than internal ladders",
      "Graduates in tech & marketing gain richer experience and higher earnings"
    ]
  },
  {
    id: "chain-b",
    title: "Body 2 Chain (Disadvantages): Brief Tenures → Shallow Expertise, Lower Security & Employer Doubt",
    subtitle: "Body 2 • Disadvantages",
    steps: [
      "Employees leave roles after short periods before multi-year projects conclude",
      "Workers struggle to build deep specialist expertise or lasting workplace trust",
      "Employers hesitate to fund training for candidates with unsettled histories",
      "Hiring managers in finance or engineering favour steadier, committed applicants"
    ]
  }
];

/* ==========================================================================
   FUNCTIONAL DISCOURSE LINKERS (4-PARA ADVANTAGES & DISADVANTAGES BANK)
   ========================================================================== */
export const USEFUL_LINKERS_BY_FUNCTION: FunctionalLinkerCategory[] = [
  {
    purpose: "Paraphrasing & Framing a Balanced Thesis (Intro)",
    expressions: [
      "In recent decades, it has become increasingly common for young professionals to…",
      "While this flexible career pattern offers valuable advantages in terms of…, it also brings notable disadvantages relating to…",
      "This trend presents clear benefits for skill development, yet it also carries significant drawbacks."
    ]
  },
  {
    purpose: "Introducing Advantages Clearly (Body 1)",
    expressions: [
      "On the one hand, changing jobs regularly can significantly accelerate a young person's…",
      "Working across different organisations exposes employees to…, helping them develop…",
      "In addition, moving to a new employer often leads to faster… than waiting for…"
    ]
  },
  {
    purpose: "Introducing Disadvantages Clearly (Body 2)",
    expressions: [
      "On the other hand, frequent job changes carry serious drawbacks for…",
      "Employees who move on after brief periods often struggle to…",
      "Moreover, repeatedly leaving positions can reduce… and make employers hesitant to…"
    ]
  },
  {
    purpose: "Anchoring With Realistic Industry Examples",
    expressions: [
      "In fields such as information technology and digital marketing, for example, graduates who…",
      "For instance, hiring managers in finance or engineering may pass over candidates with…",
      "This illustrates how both career mobility and sustained commitment carry distinct consequences."
    ]
  },
  {
    purpose: "Formal Cause & Result Constructions",
    expressions: [
      "…helping them develop adaptability and a broader network of professional contacts.",
      "…in favour of applicants who have demonstrated steady commitment and reliability.",
      "…whose employment history appears unsettled."
    ]
  },
  {
    purpose: "Summarising Both Sides Concisely (Conclusion)",
    expressions: [
      "In conclusion, regularly changing jobs helps young workers…, yet it can also undermine…",
      "To summarise, while career mobility broadens experience and earnings, it brings clear risks to stability and depth."
    ]
  },
  {
    purpose: "Adding a Formal Recommendation / Suggestion (Conclusion)",
    expressions: [
      "It is therefore advisable for young professionals to balance… with remaining in key roles long enough to…",
      "Accordingly, early-career workers would be wise to combine selective job moves with sustained periods of skill mastery.",
      "Ultimately, adopting a balanced approach allows young people to gain breadth without sacrificing professional credibility."
    ]
  }
];

/* ==========================================================================
   MASTER TASK 2 DATA OBJECT — REGULARLY CHANGING JOBS (4-PARA ADV / DISADV)
   ========================================================================== */
export const TASK2_DATA: Task2Data = {
  id: "young-people-regularly-changing-jobs-advantages-disadvantages",
  taskType: "Advantages & Disadvantages Essay",
  title: "Young People Regularly Changing Jobs: Advantages and Disadvantages",
  questionText:
    "Many young people regularly change their jobs over the years.\n\nWhat are the advantages and disadvantages of this?",
  audioUrl: "",
  timingSeconds: 180,

  sampleIntro:
    "In recent decades, it has become increasingly common for young professionals to move between different jobs and employers throughout their early careers rather than staying with a single organisation. While this flexible career pattern offers valuable advantages in terms of skill development and faster income growth, it also brings notable disadvantages relating to job security and professional depth.",

  sampleConclusion:
    "In conclusion, regularly changing jobs helps young workers broaden their skills and improve their earnings, yet it can also undermine employer trust, stability, and deeper expertise. It is therefore advisable for young professionals to balance career exploration with remaining in key roles long enough to build genuine mastery and a dependable professional reputation.",

  recommendedPosition:
    "Follow the exact 4-Paragraph Advantages & Disadvantages Format: Paraphrase + Balanced Thesis in Intro, Advantages in Body 1, Disadvantages in Body 2, and Sum-up + Formal Recommendation in Conclusion.",

  strongestArgument:
    "Body 1 (Advantages): Broader skills, adaptability, wider networks & faster salary growth (IT/digital marketing); Body 2 (Disadvantages): Shallow specialist knowledge, reduced job security & employer hesitation to train unsettled applicants (finance/engineering).",

  introPlanningPoints: [
    "Sentence 1: Paraphrase the trend cleanly ('it has become increasingly common for young professionals to move between different jobs and employers throughout their early careers rather than staying with a single organisation').",
    "Sentence 2: Write a clear balanced thesis previewing BOTH sides ('While this flexible career pattern offers valuable advantages in terms of skill development and faster income growth, it also brings notable disadvantages relating to job security and professional depth.')."
  ],

  conclusionPlanningPoints: [
    "Sentence 1: Sum up BOTH Body 1 (broaden skills & improve earnings) and Body 2 (undermine employer trust, stability & deeper expertise) cleanly.",
    "Sentence 2: Close with a measured formal recommendation ('It is therefore advisable for young professionals to balance career exploration with remaining in key roles long enough to build genuine mastery and a dependable professional reputation.')."
  ],

  classroomDiscussion: {
    question:
      "Notice this prompt asks 'What are the advantages and disadvantages of this?' — NOT 'Do the advantages outweigh the disadvantages?': how should our Thesis and Conclusion reflect this?",
    followUps: [
      "Why do young employees often receive bigger salary increases by switching companies than by staying in one firm?",
      "What worries a hiring manager when they see five different jobs in four years on a candidate's CV?",
      "What practical recommendation can we give young workers in the Conclusion to enjoy the benefits without the drawbacks?"
    ],
    pedagogicalInsight:
      "Match the essay format strictly to the prompt: Intro (paraphrase + balanced thesis), Body 1 (Advantages), Body 2 (Disadvantages), and Conclusion (sum-up all main points + a practical recommendation/suggestion)."
  },

  workbookTopSix: [
    "Broader Skills, Adaptability & Varied Industry Practices",
    "Faster Salary Increases & External Career Progression",
    "Wider Network of Professional Contacts",
    "Reduced Job Security & Employer Hesitation to Train",
    "Shallow Specialist Knowledge & Unfinished Multi-Year Projects",
    "Balanced Recommendation: Exploration Paired With Steady Tenure"
  ],

  modelSentences: {
    positive:
      "On the one hand, changing jobs regularly can significantly accelerate a young person's professional and financial growth.",
    balanced:
      "On the other hand, frequent job changes carry serious drawbacks for long-term stability and career credibility."
  },

  fiveMinutePlanningMap: {
    causes: [
      {
        id: "adv-1",
        label: "Broader skills & adaptability",
        note: "Exposure to varied management styles & technologies."
      },
      {
        id: "adv-2",
        label: "Faster salary progression",
        note: "External moves often pay more than slow internal rises."
      },
      {
        id: "adv-3",
        label: "Wider professional network",
        note: "Contacts across multiple firms open future opportunities."
      },
      {
        id: "adv-4",
        label: "Finding the right career fit",
        note: "Early exploration avoids long-term workplace dissatisfaction."
      }
    ],
    solutions: [
      {
        id: "dis-1",
        label: "Employer hesitation & low trust",
        note: "Firms avoid funding training for unsettled work histories."
      },
      {
        id: "dis-2",
        label: "Shallow specialist expertise",
        note: "Brief stays prevent completing complex multi-year projects."
      },
      {
        id: "dis-3",
        label: "Lower job security & benefits",
        note: "Repeated probation periods & weaker seniority protection."
      },
      {
        id: "dis-4",
        label: "Stress of constant adjustment",
        note: "Repeatedly proving competence & rebuilding relationships."
      }
    ],
    teachingRecommendation:
      "Follow the exact 4-Paragraph Format: INTRO (Paraphrase + Thesis), BODY 1 (Advantages), BODY 2 (Disadvantages), CON (Sum-up all main points + Recommendation / Suggestion)."
  },

  causesIdeaBank: ADVANTAGES_IDEA_BANK,
  solutionsIdeaBank: DISADVANTAGES_IDEA_BANK,

  /* ==========================================================================
     4-PARAGRAPH MANDATORY ADVANTAGES & DISADVANTAGES ARCHITECTURE:
     - INTRO: Paraphrase the question + thesis
     - BODY 1: Advantages (main reasons + supporting reasons + example)
     - BODY 2: Disadvantages (main reasons + supporting reasons + example)
     - CON: Sum-up all main points + recommendation / suggestion
     ========================================================================== */
  bodyParagraphs: [
    {
      paraNumber: 1,
      side: "strong_opinion",
      title: "Body 1 — Advantages: Broader Skills, Adaptability & Faster Income Growth",
      theme: "Workplace Variety, Professional Networks & Salary Progression",
      mainReason:
        "On the one hand, changing jobs regularly can significantly accelerate a young person's professional and financial growth.",
      supportingReasons:
        "Working across different organisations exposes employees to varied management styles, industry practices, and workplace technologies, helping them develop adaptability and a broader network of professional contacts. In addition, moving to a new employer often leads to faster salary increases and promotions than waiting for gradual internal progression.",
      example:
        "In fields such as information technology and digital marketing, for example, graduates who change roles every two to three years frequently gain wider experience and earn higher salaries than peers who remain in a single position.",
      band9Snippet:
        "“Working across different organisations exposes employees to varied management styles, industry practices, and workplace technologies, helping them develop adaptability and a broader network of professional contacts.”"
    },
    {
      paraNumber: 2,
      side: "non_opinion",
      title: "Body 2 — Disadvantages: Employer Hesitation, Lower Security & Shallow Depth",
      theme: "Job Security, Training Investment & Specialist Mastery",
      mainReason:
        "On the other hand, frequent job changes carry serious drawbacks for long-term stability and career credibility.",
      supportingReasons:
        "Employees who move on after brief periods often struggle to develop deep specialist knowledge or see complex, multi-year projects through from start to finish. Moreover, repeatedly leaving positions can reduce job security and make employers hesitant to invest time and training in applicants whose employment history appears unsettled.",
      example:
        "For instance, hiring managers in finance or engineering may pass over candidates with several short-term roles in favour of applicants who have demonstrated steady commitment and reliability.",
      band9Snippet:
        "“Moreover, repeatedly leaving positions can reduce job security and make employers hesitant to invest time and training in applicants whose employment history appears unsettled.”"
    }
  ],

  // 18 Natural, Strictly Formal Band 9 Vocabulary Items for Career Mobility
  vocabList: [
    {
      word: "Flexible Career Pattern",
      definition: "An approach to employment involving periodic transitions across different companies and roles.",
      phonetic: "/ˈflek.sə.bəl kəˈrɪər ˈpæt.ən/",
      term: "Flexible Career Pattern",
      meaning: "Moving between different jobs and employers over time instead of staying in one place.",
      example: "This flexible career pattern offers valuable advantages in skill development and income growth.",
      sampleSentence: "This flexible career pattern offers valuable advantages in skill development and income growth.",
      collocations: ["flexible career pattern", "early careers", "single organisation"]
    },
    {
      word: "Skill Development",
      definition: "The ongoing process of acquiring and strengthening practical workplace abilities.",
      phonetic: "/skɪl dɪˈvel.əp.mənt/",
      term: "Skill Development",
      meaning: "Learning new work abilities and improving professional competence.",
      example: "Changing jobs regularly offers clear advantages in terms of skill development.",
      sampleSentence: "Changing jobs regularly offers clear advantages in terms of skill development.",
      collocations: ["skill development", "professional growth", "continuous learning"]
    },
    {
      word: "Varied Management Styles",
      definition: "Different approaches leaders use to organise teams, communicate goals, and guide staff.",
      phonetic: "/ˈveə.rɪd ˈmæn.ɪdʒ.mənt staɪlz/",
      term: "Varied Management Styles",
      meaning: "Different ways of leading and organising people across different workplaces.",
      example: "Working across different firms exposes young staff to varied management styles.",
      sampleSentence: "Working across different firms exposes young staff to varied management styles.",
      collocations: ["varied management styles", "industry practices", "workplace technologies"]
    },
    {
      word: "Adaptability",
      definition: "The ability to adjust smoothly and effectively to new environments, tasks, or teams.",
      phonetic: "/əˌdæp.təˈbɪl.ə.ti/",
      term: "Adaptability",
      meaning: "Being able to adjust quickly and comfortably to new workplaces and challenges.",
      example: "Moving between employers helps young workers develop adaptability and confidence.",
      sampleSentence: "Moving between employers helps young workers develop adaptability and confidence.",
      collocations: ["develop adaptability", "versatile workforce", "shifting demands"]
    },
    {
      word: "Professional Contacts",
      definition: "Colleagues, managers, clients, and peers who form a person's career network.",
      phonetic: "/prəˈfeʃ.ən.əl ˈkɒn.tækts/",
      term: "Professional Contacts",
      meaning: "Useful work connections built across different jobs and companies.",
      example: "Working in multiple organisations builds a broader network of professional contacts.",
      sampleSentence: "Working in multiple organisations builds a broader network of professional contacts.",
      collocations: ["broader network of professional contacts", "industry connections", "referrals"]
    },
    {
      word: "Internal Progression",
      definition: "Advancing gradually in pay and responsibility within the same company.",
      phonetic: "/ɪnˈtɜː.nəl prəˈɡreʃ.ən/",
      term: "Internal Progression",
      meaning: "Getting promoted step by step inside the same organisation over time.",
      example: "Moving to a new employer often brings faster pay rises than gradual internal progression.",
      sampleSentence: "Moving to a new employer often brings faster pay rises than gradual internal progression.",
      collocations: ["gradual internal progression", "faster salary increases", "promotions"]
    },
    {
      word: "Income Growth",
      definition: "Steady or accelerated increases in an employee's salary and financial earnings.",
      phonetic: "/ˈɪŋ.kʌm ɡrəʊθ/",
      term: "Income Growth",
      meaning: "Earning higher pay more quickly over the course of a career.",
      example: "Early career mobility can support faster income growth in competitive sectors.",
      sampleSentence: "Early career mobility can support faster income growth in competitive sectors.",
      collocations: ["faster income growth", "earn higher salaries", "financial growth"]
    },
    {
      word: "Career Credibility",
      definition: "The trustworthiness and professional respect earned through a reliable track record.",
      phonetic: "/kəˈrɪər ˌkred.əˈbɪl.ə.ti/",
      term: "Career Credibility",
      meaning: "Being trusted and taken seriously by employers based on your past work history.",
      example: "Frequent job changes carry serious drawbacks for long-term stability and career credibility.",
      sampleSentence: "Frequent job changes carry serious drawbacks for long-term stability and career credibility.",
      collocations: ["career credibility", "dependable professional reputation", "employer trust"]
    },
    {
      word: "Specialist Knowledge",
      definition: "Deep, thorough expertise developed within a particular technical or professional field.",
      phonetic: "/ˈspeʃ.əl.ɪst ˈnɒl.ɪdʒ/",
      term: "Specialist Knowledge",
      meaning: "Deep expert understanding gained by focusing on a field for several years.",
      example: "Employees who leave after brief periods often struggle to develop deep specialist knowledge.",
      sampleSentence: "Employees who leave after brief periods often struggle to develop deep specialist knowledge.",
      collocations: ["deep specialist knowledge", "genuine mastery", "professional depth"]
    },
    {
      word: "Multi-Year Projects",
      definition: "Complex long-term initiatives spanning several years from planning to completion.",
      phonetic: "/ˌmʌl.ti jɪər ˈprɒdʒ.ekts/",
      term: "Multi-Year Projects",
      meaning: "Major work projects that take several years to design, run, and finish.",
      example: "Short stays prevent staff from seeing complex, multi-year projects through from start to finish.",
      sampleSentence: "Short stays prevent staff from seeing complex, multi-year projects through from start to finish.",
      collocations: ["complex, multi-year projects", "from start to finish", "sustained ownership"]
    },
    {
      word: "Job Security",
      definition: "Confidence that one's employment will remain stable and protected over time.",
      phonetic: "/dʒɒb sɪˈkjʊə.rə.ti/",
      term: "Job Security",
      meaning: "Having a safe, stable job with lower risk of losing employment.",
      example: "Repeatedly leaving positions can reduce job security during uncertain economic periods.",
      sampleSentence: "Repeatedly leaving positions can reduce job security during uncertain economic periods.",
      collocations: ["reduce job security", "long-term stability", "probationary periods"]
    },
    {
      word: "Unsettled Employment History",
      definition: "A CV showing frequent, brief stays across many employers without sustained continuity.",
      phonetic: "/ʌnˈset.əld ɪmˈplɔɪ.mənt ˈhɪs.tər.i/",
      term: "Unsettled Employment History",
      meaning: "A work record with many short jobs that makes employers worry you may leave quickly.",
      example: "Employers may hesitate to train applicants whose employment history appears unsettled.",
      sampleSentence: "Employers may hesitate to train applicants whose employment history appears unsettled.",
      collocations: ["employment history appears unsettled", "short-term roles", "brief periods"]
    },
    {
      word: "Invest Time and Training",
      definition: "To commit company resources and mentoring towards developing a staff member's abilities.",
      phonetic: "/ɪnˈvest taɪm ənd ˈtreɪ.nɪŋ/",
      term: "Invest Time and Training",
      meaning: "Spend company money and effort teaching and developing an employee.",
      example: "Companies are often hesitant to invest time and training in staff likely to resign soon.",
      sampleSentence: "Companies are often hesitant to invest time and training in staff likely to resign soon.",
      collocations: ["invest time and training", "hesitant to invest", "employer commitment"]
    },
    {
      word: "Steady Commitment",
      definition: "Consistent dedication and loyalty demonstrated by staying with an employer through challenges.",
      phonetic: "/ˈsted.i kəˈmɪt.mənt/",
      term: "Steady Commitment",
      meaning: "Showing reliability and loyalty by staying long enough to contribute meaningfully.",
      example: "Hiring managers often favour applicants who have demonstrated steady commitment.",
      sampleSentence: "Hiring managers often favour applicants who have demonstrated steady commitment.",
      collocations: ["demonstrated steady commitment", "reliability", "pass over candidates"]
    },
    {
      word: "Pass Over Candidates",
      definition: "To choose other applicants instead of someone during hiring or promotion decisions.",
      phonetic: "/pɑːs ˈəʊ.vər ˈkæn.dɪ.dəts/",
      term: "Pass Over Candidates",
      meaning: "Decide not to hire or promote certain applicants in favour of others.",
      example: "Hiring managers in finance may pass over candidates with several short-term roles.",
      sampleSentence: "Hiring managers in finance may pass over candidates with several short-term roles.",
      collocations: ["pass over candidates", "in favour of", "hiring managers"]
    },
    {
      word: "Career Exploration",
      definition: "Trying varied roles early in working life to understand one's strengths and goals.",
      phonetic: "/kəˈrɪər ˌek.spləˈreɪ.ʃən/",
      term: "Career Exploration",
      meaning: "Exploring different jobs and fields while young to find the best fit.",
      example: "Young professionals should balance career exploration with building deeper mastery.",
      sampleSentence: "Young professionals should balance career exploration with building deeper mastery.",
      collocations: ["balance career exploration", "early-career choices", "long-term direction"]
    },
    {
      word: "Genuine Mastery",
      definition: "Thorough, high-level command of a craft or profession gained through sustained practice.",
      phonetic: "/ˈdʒen.ju.ɪn ˈmɑː.stər.i/",
      term: "Genuine Mastery",
      meaning: "Deep, real expertise built by staying in a role long enough to excel.",
      example: "Remaining in key roles long enough helps workers build genuine mastery.",
      sampleSentence: "Remaining in key roles long enough helps workers build genuine mastery.",
      collocations: ["build genuine mastery", "deeper expertise", "key roles"]
    },
    {
      word: "Dependable Reputation",
      definition: "A widely trusted standing among employers and peers for reliability and follow-through.",
      phonetic: "/dɪˈpen.də.bəl ˌrep.jəˈteɪ.ʃən/",
      term: "Dependable Reputation",
      meaning: "Being known across an industry as someone reliable and trustworthy.",
      example: "Staying in important positions helps build a dependable professional reputation.",
      sampleSentence: "Staying in important positions helps build a dependable professional reputation.",
      collocations: ["dependable professional reputation", "undermine employer trust", "long-term credibility"]
    }
  ],

  vocabHunt: [
    "flexible career pattern",
    "skill development",
    "varied management styles",
    "adaptability",
    "professional contacts",
    "internal progression",
    "income growth",
    "career credibility",
    "specialist knowledge",
    "multi-year projects",
    "job security",
    "unsettled employment history",
    "invest time and training",
    "steady commitment",
    "pass over candidates",
    "career exploration",
    "genuine mastery",
    "dependable reputation"
  ],

  connectorsTier: {
    sTier: [
      "While this flexible career pattern offers valuable advantages in terms of…, it also brings notable disadvantages relating to…",
      "On the one hand, changing jobs regularly can significantly accelerate…",
      "On the other hand, frequent job changes carry serious drawbacks for…",
      "It is therefore advisable for young professionals to balance… with…"
    ],
    aTier: [
      "In addition, moving to a new employer often leads to faster… than waiting for…",
      "Moreover, repeatedly leaving positions can reduce… and make employers hesitant to…",
      "In conclusion, regularly changing jobs helps young workers…, yet it can also undermine…",
      "…helping them develop adaptability and a broader network of professional contacts."
    ],
    bTier: [
      "In fields such as information technology and digital marketing, for example,…",
      "For instance, hiring managers in finance or engineering may pass over candidates with…",
      "…in favour of applicants who have demonstrated steady commitment and reliability."
    ]
  },

  strategicLinkers: [
    {
      zone: "Zone 1: Introduction — Paraphrase Question + Balanced Thesis",
      badge: "Intro + Thesis",
      placementRule:
        "Paraphrase the trend cleanly in Sentence 1, then present a balanced thesis in Sentence 2 previewing BOTH Advantages (Body 1) and Disadvantages (Body 2).",
      items: [
        {
          phrase: "In recent decades, it has become increasingly common for young professionals to…",
          functionDesc: "Natural formal paraphrase establishing the modern employment shift.",
          example:
            "In recent decades, it has become increasingly common for young professionals to move between different jobs and employers throughout their early careers rather than staying with a single organisation."
        },
        {
          phrase: "While this flexible career pattern offers valuable advantages in terms of…, it also brings notable disadvantages relating to…",
          functionDesc: "Exact balanced thesis for an 'Advantages and Disadvantages' prompt.",
          example:
            "While this flexible career pattern offers valuable advantages in terms of skill development and faster income growth, it also brings notable disadvantages relating to job security and professional depth."
        }
      ]
    },
    {
      zone: "Zone 2: Body 1 — Advantages (Skills, Adaptability & Earnings)",
      badge: "Body 1 • Advantages",
      placementRule:
        "Open cleanly with 'On the one hand,' to introduce advantages, develop two connected benefits (skills/network + faster pay), and support with an industry example.",
      items: [
        {
          phrase: "On the one hand, changing jobs regularly can significantly accelerate…",
          functionDesc: "Clear formal topic sentence signalling Body 1's Advantages focus.",
          example:
            "On the one hand, changing jobs regularly can significantly accelerate a young person's professional and financial growth."
        },
        {
          phrase: "In addition, moving to a new employer often leads to faster… than waiting for…",
          functionDesc: "Smooth formal addition linking skill breadth to faster salary growth.",
          example:
            "In addition, moving to a new employer often leads to faster salary increases and promotions than waiting for gradual internal progression."
        }
      ]
    },
    {
      zone: "Zone 3: Body 2 — Disadvantages (Depth, Security & Trust)",
      badge: "Body 2 • Disadvantages",
      placementRule:
        "Pivot cleanly with 'On the other hand,' to examine drawbacks (shallow expertise + employer hesitation), backed by a realistic hiring example.",
      items: [
        {
          phrase: "On the other hand, frequent job changes carry serious drawbacks for…",
          functionDesc: "Parallel formal contrast signalling Body 2's Disadvantages focus.",
          example:
            "On the other hand, frequent job changes carry serious drawbacks for long-term stability and career credibility."
        },
        {
          phrase: "Moreover, repeatedly leaving positions can reduce… and make employers hesitant to…",
          functionDesc: "Formal additive linker connecting depth concerns to employer training reluctance.",
          example:
            "Moreover, repeatedly leaving positions can reduce job security and make employers hesitant to invest time and training in applicants whose employment history appears unsettled."
        }
      ]
    },
    {
      zone: "Zone 4: Realistic Sector Examples (Bodies 1 & 2)",
      badge: "Natural Evidence",
      placementRule:
        "Contrast dynamic sectors where mobility pays off (IT, digital marketing) with continuity-focused fields where recruiters value stability (finance, engineering).",
      items: [
        {
          phrase: "In fields such as information technology and digital marketing, for example,…",
          functionDesc: "Realistic industry illustration supporting Body 1's advantages.",
          example:
            "In fields such as information technology and digital marketing, for example, graduates who change roles every two to three years frequently gain wider experience and earn higher salaries than peers who remain in a single position."
        },
        {
          phrase: "For instance, hiring managers in finance or engineering may pass over candidates with…",
          functionDesc: "Concrete recruitment example illustrating Body 2's disadvantages.",
          example:
            "For instance, hiring managers in finance or engineering may pass over candidates with several short-term roles in favour of applicants who have demonstrated steady commitment and reliability."
        }
      ]
    },
    {
      zone: "Zone 5: Conclusion — Sum-Up All Main Points + Recommendation",
      badge: "Summary + Suggestion",
      placementRule:
        "Summarise both Body 1 and Body 2 in Sentence 1, then close with a thoughtful, practical recommendation in Sentence 2 ('It is therefore advisable...').",
      items: [
        {
          phrase: "In conclusion, regularly changing jobs helps young workers…, yet it can also undermine…",
          functionDesc: "Concise balanced recap of both body paragraphs in fresh wording.",
          example:
            "In conclusion, regularly changing jobs helps young workers broaden their skills and improve their earnings, yet it can also undermine employer trust, stability, and deeper expertise."
        },
        {
          phrase: "It is therefore advisable for young professionals to balance… with remaining in key roles long enough to…",
          functionDesc: "Formal, constructive recommendation closing the essay on a Band 9 note.",
          example:
            "It is therefore advisable for young professionals to balance career exploration with remaining in key roles long enough to build genuine mastery and a dependable professional reputation."
        }
      ]
    }
  ],

  // 14 Natural Formal Academic Collocations
  powerExpressions: [
    {
      expression: "Move between different employers",
      meaning: "Formal academic paraphrase of 'change jobs regularly' (avoids slang 'job-hop').",
      example: "Many young professionals move between different employers during their early careers."
    },
    {
      expression: "Accelerate professional growth",
      meaning: "Speed up career learning, promotions, and workplace capability.",
      example: "Changing jobs regularly can significantly accelerate a young person's professional growth."
    },
    {
      expression: "Varied management styles",
      meaning: "Different leadership structures and working methods across organisations.",
      example: "Working across multiple firms exposes staff to varied management styles and practices."
    },
    {
      expression: "Broader network of professional contacts",
      meaning: "A wider group of colleagues, clients, and managers across an industry.",
      example: "Switching workplaces helps young employees build a broader network of professional contacts."
    },
    {
      expression: "Gradual internal progression",
      meaning: "Slow, step-by-step promotion within a single organisation.",
      example: "External moves often yield higher pay rises than gradual internal progression."
    },
    {
      expression: "Long-term stability",
      meaning: "Predictable, steady employment and financial security over many years.",
      example: "Frequent job changes carry serious drawbacks for long-term stability."
    },
    {
      expression: "Deep specialist knowledge",
      meaning: "Comprehensive technical or domain mastery built through extended focus.",
      example: "Brief stays in multiple companies make it difficult to develop deep specialist knowledge."
    },
    {
      expression: "Complex, multi-year projects",
      meaning: "Long-running work programmes requiring sustained involvement to complete.",
      example: "Leaving early prevents workers from seeing complex, multi-year projects through."
    },
    {
      expression: "Unsettled employment history",
      meaning: "A CV marked by frequent, brief stints across several companies.",
      example: "Employers hesitate to train candidates whose employment history appears unsettled."
    },
    {
      expression: "Invest time and training",
      meaning: "Commit resources and mentoring to develop an employee's skills.",
      example: "Firms are reluctant to invest time and training in applicants likely to leave soon."
    },
    {
      expression: "Demonstrated steady commitment",
      meaning: "Proven reliability and staying power shown across previous roles.",
      example: "Recruiters often favour applicants who have demonstrated steady commitment."
    },
    {
      expression: "Undermine employer trust",
      meaning: "Weaken a manager's confidence that an applicant will stay and deliver.",
      example: "Changing jobs too frequently can undermine employer trust and job security."
    },
    {
      expression: "Balance career exploration",
      meaning: "Combine healthy early-career variety with focused, sustained tenure.",
      example: "It is advisable for young professionals to balance career exploration with stability."
    },
    {
      expression: "Dependable professional reputation",
      meaning: "A respected standing for reliability, depth, and follow-through.",
      example: "Staying in key roles long enough builds a dependable professional reputation."
    }
  ],

  // 4 Guided Brainstorm Cards
  brainstormCards: [
    {
      id: "card-1",
      stepNum: 1,
      badge: "Body 1 • Advantage #1 (Skills & Network)",
      title: "What Professional Advantages Come From Working in Several Companies?",
      question:
        "How does moving between different employers help young workers grow professionally compared with staying in one firm?",
      thinkingLens:
        "Think about exposure to varied management styles, different workplace technologies, adaptability, and building a wide network of professional contacts.",
      selfCheck:
        "Did you use natural formal phrases like 'varied management styles', 'develop adaptability', and 'broader network of professional contacts'?",
      idea:
        "Working across different organisations exposes young staff to varied management styles, industry practices, and workplace technologies, building adaptability and a broad network of professional contacts.",
      promptInsight:
        "Opens Body Paragraph 1 (Advantages) in clean, formal IELTS academic English.",
      collocations: ["varied management styles", "develop adaptability", "professional contacts"],
      example:
        "Graduates in information technology or digital marketing gaining broader practical experience across firms."
    },
    {
      id: "card-2",
      stepNum: 2,
      badge: "Body 1 • Advantage #2 (Earnings & Progression)",
      title: "Why Do Young Workers Often Earn More by Switching Employers?",
      question:
        "How does external job mobility compare financially with waiting for internal pay rises inside one organisation?",
      thinkingLens:
        "Compare faster external salary offers and promotions against slower annual internal pay progression.",
      selfCheck:
        "Did you avoid casual slang like 'job-hopping for cash' and use formal phrasing like 'faster salary increases' and 'gradual internal progression'?",
      idea:
        "Moving to a new employer frequently leads to faster salary increases and promotions than waiting for gradual internal progression inside a single organisation.",
      promptInsight:
        "Completes Body Paragraph 1 cleanly with a strong, realistic IT/marketing example.",
      collocations: ["faster salary increases", "internal progression", "income growth"],
      example:
        "Young IT and marketing professionals who change roles every two to three years earning higher salaries than peers in one post."
    },
    {
      id: "card-3",
      stepNum: 3,
      badge: "Body 2 • Disadvantages (Depth, Security & Trust)",
      title: "What Risks Do Frequent Job Changes Create for Stability and Employer Trust?",
      question:
        "Why might leaving jobs too frequently harm a young person's expertise, job security, and attractiveness to employers?",
      thinkingLens:
        "Connect TWO linked drawbacks: (1) missing deep specialist knowledge & multi-year projects; (2) reduced job security & employer reluctance to train candidates with unsettled histories.",
      selfCheck:
        "Did you mention specialist knowledge, multi-year projects, employer hesitation to invest training, and a finance/engineering hiring example?",
      idea:
        "Frequent departures prevent workers from building deep specialist knowledge or completing multi-year projects, while making employers hesitant to invest training in applicants whose employment history appears unsettled.",
      promptInsight:
        "Forms a crisp, authoritative Body Paragraph 2 (Disadvantages).",
      collocations: ["specialist knowledge", "unsettled employment history", "steady commitment"],
      example:
        "Hiring managers in finance or engineering choosing steadier applicants over candidates with several short-term roles."
    },
    {
      id: "card-4",
      stepNum: 4,
      badge: "Conclusion • Sum-Up + Recommendation",
      title: "How Do We Close With a Strong Formal Recommendation?",
      question:
        "After summarising both advantages and disadvantages, what practical suggestion gives this essay a Band 9 finish?",
      thinkingLens:
        "Use a measured closing recommendation ('It is therefore advisable for young professionals to balance career exploration with remaining in key roles long enough to build genuine mastery and a dependable reputation').",
      selfCheck:
        "Did you ensure the Conclusion sums up BOTH sides AND includes a clear recommendation without adding brand-new arguments?",
      idea:
        "Summarise both sides cleanly (wider skills & earnings vs employer trust, stability & depth), then advise young professionals to balance early career exploration with staying long enough in key roles to build genuine mastery.",
      promptInsight:
        "Matches the exact 4-paragraph format (Intro · Body 1 Advantages · Body 2 Disadvantages · Con Summary + Recommendation).",
      collocations: ["it is therefore advisable", "career exploration", "genuine mastery"],
      example:
        "Balancing periodic moves with two- to three-year commitments to build both breadth and credibility."
    }
  ],

  fluidVocab: [
    {
      word: "Flexible career pattern",
      pos: "noun phrase",
      meaning: "A modern approach to working life involving periodic transitions across different employers.",
      naturalCollocation: "while this flexible career pattern offers valuable advantages",
      organicExample:
        "While this flexible career pattern offers valuable advantages in terms of skill development and faster income growth, it also brings notable disadvantages.",
      mechanicalPitfall:
        "Avoid informal slang like 'job-hopping' in formal IELTS essays; 'flexible career pattern' or 'changing jobs regularly' maintains authentic academic register.",
      examinerInsight: "Establishes calm, natural academic control right in the Introduction."
    },
    {
      word: "Gradual internal progression",
      pos: "noun phrase",
      meaning: "Advancing slowly in pay and rank by staying within the same company over many years.",
      naturalCollocation: "faster salary increases than waiting for gradual internal progression",
      organicExample:
        "In addition, moving to a new employer often leads to faster salary increases and promotions than waiting for gradual internal progression.",
      mechanicalPitfall:
        "Avoid informal phrasing like 'waiting forever to climb the ladder'; 'gradual internal progression' is crisp and formal.",
      examinerInsight: "Provides clear analytical contrast inside Body 1."
    },
    {
      word: "Unsettled employment history",
      pos: "noun phrase",
      meaning: "A CV containing frequent short-term roles without sustained commitment to one employer.",
      naturalCollocation: "applicants whose employment history appears unsettled",
      organicExample:
        "Repeatedly leaving positions can make employers hesitant to invest time and training in applicants whose employment history appears unsettled.",
      mechanicalPitfall:
        "Avoid blunt casual wording like 'a messy resume full of quick quits'; 'employment history appears unsettled' sounds genuinely Band 9.",
      examinerInsight: "Shows subtle, diplomatic formal evaluation in Body 2."
    },
    {
      word: "Genuine mastery",
      pos: "noun phrase",
      meaning: "Deep, durable competence in a field acquired through sustained experience and follow-through.",
      naturalCollocation: "remaining in key roles long enough to build genuine mastery",
      organicExample:
        "It is therefore advisable for young professionals to balance career exploration with remaining in key roles long enough to build genuine mastery.",
      mechanicalPitfall:
        "Avoid vague phrases like 'becoming really good at your job'; 'build genuine mastery' gives the Conclusion authoritative polish.",
      examinerInsight: "Delivers a memorable, formal closing recommendation."
    }
  ],

  consequences: [
    {
      type: "positive",
      title: "Body 1 (Advantage #1): Broader Skills, Adaptability & Networks",
      category: "standard",
      desc: "Exposure to varied management styles, industry practices, and workplace technologies builds versatility and wide contacts.",
      example: "Graduates in IT and digital marketing gaining broader practical experience across multiple companies.",
      level: "Body 1 (Advantages)",
      simpleTakeaway: "Changing jobs accelerates adaptability and expands professional networks.",
      collocation: "varied management styles"
    },
    {
      type: "positive",
      title: "Body 1 (Advantage #2): Faster Salary Increases & Promotions",
      category: "standard",
      desc: "External career moves often deliver stronger pay rises and faster advancement than gradual internal progression.",
      example: "Early-career specialists changing roles every two to three years earning higher salaries than peers in one post.",
      level: "Body 1 (Advantages)",
      simpleTakeaway: "Strategic employer changes frequently accelerate income growth.",
      collocation: "internal progression"
    },
    {
      type: "negative",
      title: "Body 2 (Disadvantage #1): Shallow Expertise & Missed Long-Term Projects",
      category: "standard",
      desc: "Brief stays prevent workers from developing deep specialist knowledge or completing complex multi-year projects.",
      example: "Engineers or analysts departing before long-term projects reach completion.",
      level: "Body 2 (Disadvantages)",
      simpleTakeaway: "Frequent moves sacrifice deep technical mastery for surface breadth.",
      collocation: "specialist knowledge"
    },
    {
      type: "negative",
      title: "Body 2 (Disadvantage #2): Lower Job Security & Employer Hesitation",
      category: "standard",
      desc: "An unsettled employment history weakens job security and discourages employers from investing time and training.",
      example: "Hiring managers in finance or engineering passing over short-tenure applicants for steadier candidates.",
      level: "Body 2 (Disadvantages)",
      simpleTakeaway: "Excessive job-switching undermines employer trust and career stability.",
      collocation: "unsettled employment history"
    }
  ],

  evaluationArguments: [
    {
      type: "argument",
      title: "Accelerated Learning, Adaptability & Earning Potential",
      reason: "Working across varied organisations widens skills, industry networks, and salary negotiations.",
      development:
        "Young workers avoid stagnation and secure faster promotions than waiting solely for gradual internal rises.",
      example: "Graduates in IT and digital marketing moving every two to three years for wider skills and higher pay.",
      level: "Body 1 (Advantages)",
      simpleTakeaway: "Career mobility strongly accelerates breadth of experience and income.",
      collocation: "skill development"
    },
    {
      type: "counterpoint",
      title: "Reduced Job Security, Employer Trust & Specialist Depth",
      reason: "Brief tenures limit mastery of multi-year projects and raise doubts about reliability.",
      development:
        "Employers hesitate to fund costly training when a candidate's employment history appears unsettled.",
      example: "Finance and engineering hiring managers favouring candidates with steady commitment.",
      level: "Body 2 (Disadvantages)",
      simpleTakeaway: "Too many short stays undermine credibility and deep expertise.",
      collocation: "career credibility"
    }
  ],

  facultyAngles: [
    {
      type: "positive",
      title: "Distinguish 'Advantages & Disadvantages' From 'Outweigh'",
      development:
        "Because the prompt simply asks 'What are the advantages and disadvantages of this?', give balanced, thorough treatment to Advantages in Body 1 and Disadvantages in Body 2, then close with a practical recommendation in the Conclusion."
    },
    {
      type: "negative",
      title: "Keep Register Strictly Formal — Avoid 'Job-Hopping'",
      development:
        "Informal idioms such as 'job-hopping' or 'climbing the corporate ladder' weaken academic tone. Use natural formal equivalents: 'changing jobs regularly', 'flexible career pattern', and 'gradual internal progression'."
    }
  ],

  causeAndEffectChains: CAUSE_AND_EFFECT_CHAINS,
  facultyDeeperProblems: FACULTY_DEEPER_PROBLEMS,
  facultyDeeperSolutions: FACULTY_DEEPER_SOLUTIONS,
  usefulLinkersByFunction: USEFUL_LINKERS_BY_FUNCTION,

  smartboardBrainstormMap: {
    title: "Young People Regularly Changing Jobs: Advantages vs Disadvantages",
    problems: [
      "Exposure to varied management styles & technologies",
      "Faster salary increases than gradual internal rises",
      "Broader network of industry contacts & mentors",
      "Early career exploration to find the right fit",
      "Avoids workplace stagnation & maintains motivation",
      "Empowers staff to leave unsupportive workplaces"
    ],
    solutions: [
      "Employers hesitate to train unsettled applicants",
      "Harder to build deep specialist knowledge",
      "Misses seeing complex multi-year projects through",
      "Lower job security & repeated probation periods",
      "Stress of constantly adjusting to new workplaces",
      "Weakens long-term mentorships & workplace trust"
    ],
    centralMessage:
      "4-Paragraph Plan: Intro (Paraphrase + Balanced Thesis) → Body 1 (Advantages) → Body 2 (Disadvantages) → Conclusion (Sum-up both sides + Practical Recommendation)."
  },

  fiveMinuteClassroomChallenge: {
    questions: [
      "Why is 'What are the advantages and disadvantages?' structured differently from an 'Outweigh' essay?",
      "What TWO strong advantages make changing jobs attractive for young graduates in sectors like IT or marketing?",
      "Why might hiring managers in finance or engineering hesitate to hire applicants with several short-term roles?",
      "What balanced recommendation can we offer young professionals in the Conclusion?"
    ],
    discussionQuestion:
      "How can young professionals gain the skill variety and salary growth of changing jobs without losing deep expertise or employer trust?",
    discussionContext:
      "Trains students to execute the exact 4-paragraph Advantages & Disadvantages structure with a constructive formal recommendation in the Conclusion."
  },

  teachingRecommendation: {
    bestProblems:
      "Body 1 (Advantages): Broader skills, adaptability & wider contacts + faster salary increases than internal progression (IT & digital marketing example)",
    bestSolutions:
      "Body 2 (Disadvantages): Shallow specialist knowledge & unfinished multi-year projects + reduced job security & employer reluctance to train (finance & engineering hiring example)",
    recyclingVsReducingDistinction:
      "Close with a clean 2-sentence Conclusion: Sentence 1 sums up all main advantages and disadvantages; Sentence 2 gives a clear formal recommendation ('It is therefore advisable...')."
  }
};
