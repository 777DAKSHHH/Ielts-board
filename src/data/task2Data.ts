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
   STUDENT IDEA BANK: AGREE SIDE (MONEY IS THE MAIN MEASURE OF SUCCESS)
   ========================================================================== */
export const ADVANTAGES_IDEA_BANK: IdeaBankItem[] = [
  {
    id: "agree-1",
    badge: "Agree 01 • Objective & Quantifiable Benchmark",
    title: "Objective and Universally Measurable Metric",
    mainIdea:
      "Money provides a clear, concrete, and quantifiable yardstick for comparing individual achievements across different professions and societies.",
    supportingReason:
      "Unlike abstract concepts such as happiness or personal satisfaction, which vary subjectively from person to person, income and net worth can be verified objectively and understood universally.",
    example:
      "Financial rankings, executive compensation packages, and business revenue figures offer an unambiguous indicator of commercial accomplishment.",
    collocations: [
      "quantifiable benchmark",
      "objective indicator",
      "financial accumulation",
      "measurable achievement"
    ]
  },
  {
    id: "agree-2",
    badge: "Agree 02 • Financial Security & Autonomy",
    title: "Financial Security and Freedom of Choice",
    mainIdea:
      "Substantial wealth grants individuals personal autonomy, economic stability, and access to high-quality healthcare, education, and living standards.",
    supportingReason:
      "Without adequate financial resources, people often remain trapped in survival mode, unable to pursue higher aspirations, safeguard their families during crises, or make independent life choices.",
    example:
      "Financially secure parents can afford superior medical care, international university tuition, and comfortable housing for their children.",
    collocations: [
      "financial security",
      "personal autonomy",
      "material well-being",
      "freedom of choice"
    ]
  },
  {
    id: "agree-3",
    badge: "Agree 03 • Reflection of Skill & Market Value",
    title: "Reward for Competence, Innovation, and Hard Work",
    mainIdea:
      "High earnings frequently reflect rare expertise, entrepreneurial risk-taking, and sustained dedication valued by the wider economy.",
    supportingReason:
      "In competitive labour markets, employers and consumers compensate individuals in proportion to the scarcity of their skills and the tangible economic value their products or services generate.",
    example:
      "Renowned surgeons, software architects, and innovative entrepreneurs earn lucrative incomes because their work solves complex, high-demand problems.",
    collocations: [
      "lucrative income",
      "professional competence",
      "market demand",
      "tangible economic value"
    ]
  },
  {
    id: "agree-4",
    badge: "Agree 04 • Social Status & Public Recognition",
    title: "Social Prestige and Institutional Influence",
    mainIdea:
      "In modern consumer-driven societies, material affluence often brings social respect, public visibility, and decision-making influence.",
    supportingReason:
      "Cultural narratives, media coverage, and aspirational branding frequently equate wealth with authority and accomplishment, granting affluent individuals greater leverage in civic and business spheres.",
    example:
      "Self-made business founders are routinely invited to advise governments, speak at global forums, and shape public policy.",
    collocations: [
      "material affluence",
      "social prestige",
      "public recognition",
      "consumer-driven society"
    ]
  },
  {
    id: "agree-5",
    badge: "Agree 05 • Capacity for Philanthropy",
    title: "Enabling Large-Scale Philanthropy and Social Support",
    mainIdea:
      "Accumulating significant capital empowers individuals to fund charitable initiatives, scholarships, and scientific breakthroughs that uplift entire communities.",
    supportingReason:
      "Good intentions alone cannot build hospitals or finance vaccine research; substantial financial capacity transforms private success into measurable humanitarian impact.",
    example:
      "Wealthy philanthropists establish university endowments and global health foundations that eradicate diseases and expand educational access.",
    collocations: [
      "large-scale philanthropy",
      "humanitarian impact",
      "charitable endowments",
      "financial capacity"
    ]
  }
];

/* ==========================================================================
   STUDENT IDEA BANK: DISAGREE SIDE (SUCCESS GOES BEYOND MONEY — MODEL STANCE)
   ========================================================================== */
export const DISADVANTAGES_IDEA_BANK: IdeaBankItem[] = [
  {
    id: "disagree-1",
    badge: "Disagree 01 • Personal Fulfilment & Well-Being",
    title: "Emotional Contentment and Mental Well-Being",
    mainIdea:
      "Financial affluence does not guarantee genuine happiness, inner peace, or psychological well-being, which are essential pillars of a successful life.",
    supportingReason:
      "While income covers material necessities, pursuing wealth above all else frequently triggers chronic stress, anxiety, and occupational burnout, leaving affluent individuals emotionally unfulfilled.",
    example:
      "High-earning corporate executives who sacrifice their mental health and leisure for lucrative careers often report lower life satisfaction than modest earners living balanced, purposeful lives.",
    collocations: [
      "emotional contentment",
      "psychological well-being",
      "occupational burnout",
      "purposeful lifestyle"
    ]
  },
  {
    id: "disagree-2",
    badge: "Disagree 02 • Societal Contribution & Impact",
    title: "Meaningful Contribution to Society and Humanity",
    mainIdea:
      "True success is far more accurately measured by the positive difference a person makes in the lives of others than by the size of their bank account.",
    supportingReason:
      "Many professions vital to human progress offer modest financial rewards; judging these individuals solely by monetary earnings severely undervalues their enduring social contributions.",
    example:
      "Dedicated schoolteachers, biomedical researchers, and community nurses rarely amass immense personal fortunes, yet they educate future generations, cure illnesses, and strengthen communities.",
    collocations: [
      "meaningful contribution",
      "enduring social impact",
      "public service",
      "altruistic dedication"
    ]
  },
  {
    id: "disagree-3",
    badge: "Disagree 03 • Meaningful Relationships & Family",
    title: "Strong Personal Relationships and Social Bonds",
    mainIdea:
      "Nurturing loving family relationships, loyal friendships, and a supportive community represents a profound form of success that wealth cannot purchase.",
    supportingReason:
      "Human beings are inherently social; longitudinal studies consistently demonstrate that deep interpersonal connections predict long-term happiness and longevity far more reliably than net worth.",
    example:
      "A devoted parent who raises compassionate, resilient children achieves a deeply meaningful milestone regardless of their household income bracket.",
    collocations: [
      "interpersonal connections",
      "supportive community",
      "social capital",
      "long-term happiness"
    ]
  },
  {
    id: "disagree-4",
    badge: "Disagree 04 • Mastery, Passion & Self-Actualisation",
    title: "Personal Growth, Artistic Mastery, and Intellectual Excellence",
    mainIdea:
      "Achieving excellence in a creative, athletic, or scholarly pursuit provides intrinsic satisfaction independent of commercial profit.",
    supportingReason:
      "True mastery reflects discipline, curiosity, and resilience—qualities that define personal achievement even when a discipline does not command high market salaries.",
    example:
      "Classical musicians, independent authors, and Olympic athletes in non-commercial sports dedicate decades to perfecting their craft, earning global admiration without necessarily becoming wealthy.",
    collocations: [
      "intrinsic satisfaction",
      "intellectual excellence",
      "artistic mastery",
      "self-actualisation"
    ]
  },
  {
    id: "disagree-5",
    badge: "Disagree 05 • Physical Health & Work-Life Balance",
    title: "Physical Vitality and Sustainable Work-Life Balance",
    mainIdea:
      "Accumulating wealth at the expense of physical health and daily well-being undermines the very quality of life that success is meant to secure.",
    supportingReason:
      "Extreme working hours, sleep deprivation, and relentless financial pressure erode long-term vitality; an individual who cannot enjoy their life in good health cannot genuinely be considered successful.",
    example:
      "Entrepreneurs who suffer stress-induced cardiovascular illness in their forties often realise too late that sustainable health is far more valuable than excess capital.",
    collocations: [
      "work-life balance",
      "physical vitality",
      "quality of life",
      "sustainable well-being"
    ]
  },
  {
    id: "disagree-6",
    badge: "Disagree 06 • Moral Integrity & Lasting Legacy",
    title: "Ethical Character and Enduring Legacy",
    mainIdea:
      "Wealth can be inherited effortlessly or acquired unethically, whereas moral integrity and a respected legacy must be genuinely earned.",
    supportingReason:
      "Measuring success solely by money falsely elevates individuals who inherit fortunes or engage in exploitative practices, while overlooking people of exemplary character whose influence endures for generations.",
    example:
      "Humanitarian leaders and ethical reformers are remembered with reverence centuries later, whereas countless wealthy industrialists who neglected public welfare fade from historical memory.",
    collocations: [
      "moral integrity",
      "enduring legacy",
      "inherited wealth",
      "ethical character"
    ]
  }
];

// Aliases for compatibility across components
export const CAUSES_IDEA_BANK = ADVANTAGES_IDEA_BANK;
export const OPINION_IDEA_BANK = DISADVANTAGES_IDEA_BANK;
export const NON_OPINION_IDEA_BANK = ADVANTAGES_IDEA_BANK;
export const SOLUTIONS_IDEA_BANK = DISADVANTAGES_IDEA_BANK;
export const POSITIVE_ASPECTS_IDEA_BANK = ADVANTAGES_IDEA_BANK;

/* ==========================================================================
   FACULTY DEEPER IDEA BANKS: AGREE VS DISAGREE ANALYTICAL ANGLES
   ========================================================================== */
export const FACULTY_DEEPER_PROBLEMS: FacultyDeeperItem[] = [
  {
    name: "Quantifiable proxy in meritocratic markets",
    development:
      "In market-driven economies, high remuneration often serves as a transparent proxy for specialised expertise, institutional trust, and economic value creation."
  },
  {
    name: "Economic autonomy and crisis resilience",
    development:
      "Substantial financial reserves insulate individuals from macroeconomic shocks, enabling long-term strategic freedom rather than day-to-day financial vulnerability."
  },
  {
    name: "Material foundation for self-actualisation",
    development:
      "Once basic physiological and safety needs are met through stable income, individuals gain the bandwidth and capital required to pursue intellectual, artistic, or civic ambitions."
  },
  {
    name: "Philanthropic leverage and systemic change",
    development:
      "Concentrated wealth empowers visionary donors to underwrite medical research, conservation projects, and educational scholarships at a scale impossible through individual volunteering alone."
  },
  {
    name: "Intergenerational upward mobility",
    development:
      "For individuals from disadvantaged backgrounds, building wealth breaks cycles of poverty and secures generational stability and opportunity for their descendants."
  },
  {
    name: "Cultural dominance of consumer status markers",
    development:
      "Contemporary media and corporate culture reinforce material assets as immediately legible symbols of competence, influencing how society instinctively assesses status."
  }
];

export const FACULTY_DEEPER_SOLUTIONS: FacultyDeeperItem[] = [
  {
    name: "The Easterlin Paradox (diminishing returns of wealth)",
    development:
      "Economic research demonstrates that beyond a comfortable income threshold covering essential needs, additional wealth yields sharply diminishing gains in subjective happiness."
  },
  {
    name: "Inherited wealth versus earned merit",
    development:
      "Equating bank balances with personal success ignores structural privilege and inheritance; an individual born into vast fortune has not necessarily demonstrated capability or perseverance."
  },
  {
    name: "Intangible social capital and belonging",
    development:
      "Trustworthy relationships, familial harmony, and community respect represent forms of intangible wealth that buffer human beings against loneliness and psychological decline."
  },
  {
    name: "Intrinsic versus extrinsic validation",
    development:
      "Relying on extrinsic benchmarks such as salary fosters perpetual status anxiety and social comparison, whereas intrinsic fulfilment rooted in purpose delivers stable contentment."
  },
  {
    name: "Civic and humanitarian legacy",
    development:
      "History honours innovators, educators, healers, and reformers for their enduring contributions to human dignity rather than the personal fortunes they accumulated."
  },
  {
    name: "Psychological cost of hyper-materialism",
    development:
      "Societies that reduce human worth to net worth normalize chronic overwork, ethical shortcuts, and consumerist debt, eroding collective well-being."
  }
];

export const CAUSE_AND_EFFECT_CHAINS: CauseAndEffectChain[] = [
  {
    id: "chain-a",
    title: "Chain A — Why Money Alone Fails to Define Success",
    subtitle: "From relentless wealth pursuit to emotional emptiness",
    steps: [
      "Society equates personal worth primarily with financial accumulation",
      "Individuals prioritise lucrative earnings over health and family",
      "Chronic stress, occupational burnout, and social isolation intensify",
      "High net worth coexists with low life satisfaction and hollow achievement"
    ]
  },
  {
    id: "chain-b",
    title: "Chain B — Purposeful Impact as Authentic Success",
    subtitle: "From intrinsic dedication to enduring social legacy",
    steps: [
      "Individuals pursue meaningful vocations aligned with personal values",
      "Sustained dedication builds mastery, ethical integrity, and public trust",
      "Work uplifts students, patients, or communities in tangible ways",
      "Deep personal fulfilment and an enduring societal legacy emerge"
    ]
  }
];

export const USEFUL_LINKERS_BY_FUNCTION: FunctionalLinkerCategory[] = [
  {
    purpose: "Stating a Clear Opinion (Introduction & Thesis)",
    expressions: [
      "I firmly disagree with the view that financial wealth is the primary measure of success.",
      "While monetary prosperity provides undeniable security, I contend that true success encompasses far broader dimensions.",
      "From my perspective, reducing human achievement to income alone represents a narrowly materialistic outlook.",
      "I strongly oppose the notion that an individual's net worth adequately captures their life accomplishments."
    ]
  },
  {
    purpose: "Introducing the First Main Reason (Body Paragraph 1)",
    expressions: [
      "One compelling reason why money is an inadequate benchmark of success is that…",
      "Foremost among the arguments against this view is the fact that…",
      "A primary justification for rejecting a purely financial definition of success lies in…",
      "First and foremost, genuine accomplishment cannot be divorced from…"
    ]
  },
  {
    purpose: "Developing Supporting Reasons & Analytical Depth",
    expressions: [
      "This is largely because financial accumulation fails to address…",
      "In many cases, the relentless pursuit of material affluence comes at the direct expense of…",
      "More specifically, individuals who prioritise monetary gain above all else frequently experience…",
      "Consequently, material abundance without psychological contentment yields only a superficial form of achievement."
    ]
  },
  {
    purpose: "Introducing Concrete Examples (Formal Academic Register)",
    expressions: [
      "For instance, high-earning corporate executives who neglect their well-being often…",
      "A clear illustration of this can be observed in the careers of…",
      "Consider, for example, dedicated educators and biomedical researchers who…",
      "This principle is vividly demonstrated by public servants whose work…"
    ]
  },
  {
    purpose: "Introducing the Second Main Reason (Body Paragraph 2)",
    expressions: [
      "Furthermore, authentic success is far more meaningfully evaluated through…",
      "Equally significant is the enduring contribution an individual makes to…",
      "Another decisive reason to look beyond monetary metrics is that…",
      "In addition to personal fulfilment, true achievement is defined by…"
    ]
  },
  {
    purpose: "Conceding & Refuting the Opposing View",
    expressions: [
      "Admittedly, a substantial income affords material comfort and financial security; nevertheless, …",
      "While it is undeniable that wealth offers an easily quantifiable metric, it fails to account for…",
      "Although financial prosperity can facilitate personal autonomy, it remains a means to an end rather than…",
      "Notwithstanding the practical advantages of affluence, measuring human worth purely through earnings overlooks…"
    ]
  },
  {
    purpose: "Synthesising Main Reasons (Conclusion)",
    expressions: [
      "In conclusion, I remain convinced that financial wealth is an incomplete and flawed measure of success.",
      "To summarise, genuine accomplishment is defined by emotional fulfilment and societal contribution rather than net worth alone.",
      "Ultimately, while money ensures basic stability, a truly successful life is measured by well-being, integrity, and lasting impact.",
      "Therefore, success ought to be assessed through the richness of one's character and contributions rather than the size of one's fortune."
    ]
  }
];

/* ==========================================================================
   MASTER TASK 2 DATASET: MEASURING SUCCESS BY MONEY (OPINION ESSAY)
   ========================================================================== */
export const TASK2_DATA: Task2Data = {
  id: "success-measured-by-money",

  taskType: "Opinion Essay (Agree or Disagree)",

  title: "IELTS Writing Task 2 — Measuring Success by Money",

  questionText:
    "Some people think that success is mainly measured by how much money a person has.\n\n- Do you agree or disagree?",

  audioUrl: "materials/Redesigning_High_Streets_for_Growing_Towns.mp4",

  timingSeconds: 180,

  recommendedPosition:
    "Strongly Disagree. While financial resources provide basic security and material comfort, measuring success primarily by wealth overlooks far deeper benchmarks of a well-lived life: personal fulfilment, mental and physical well-being, meaningful relationships, and lasting contributions to society.",

  strongestArgument:
    "Money is a useful means to secure stability, not an ultimate measure of human worth. True success is reflected in emotional contentment, ethical integrity, and the positive impact an individual leaves on others.",

  introPlanningPoints: [
    "Sentence 1 (Paraphrase the question): It is widely believed by some individuals that personal success is primarily determined by the amount of wealth a person accumulates.",
    "Sentence 2 (State direct opinion): I strongly disagree with this perspective, as genuine success is more accurately reflected in personal fulfilment and meaningful contributions to society rather than financial accumulation alone."
  ],

  sampleIntro:
    "It is widely believed by some individuals that personal success is primarily determined by the amount of wealth a person accumulates. I strongly disagree with this perspective, as genuine success is more accurately reflected in personal fulfilment and meaningful contributions to society rather than financial accumulation alone.",

  sampleConclusion:
    "In conclusion, I firmly disagree with the notion that wealth is the primary benchmark of success. Although money ensures basic material security, authentic accomplishment is ultimately defined by personal fulfilment, healthy relationships, and meaningful contributions to the wider community rather than mere financial accumulation.",

  fiveMinutePlanningMap: {
    causes: [
      {
        id: "agree-1",
        label: "Objective & quantifiable benchmark",
        note: "Income and net worth provide a clear, universally understood metric."
      },
      {
        id: "agree-2",
        label: "Financial security & freedom of choice",
        note: "Wealth ensures access to healthcare, education, and personal autonomy."
      },
      {
        id: "agree-3",
        label: "Reflection of competence & effort",
        note: "High salaries often reward scarce skills, innovation, and dedication."
      },
      {
        id: "agree-4",
        label: "Social prestige & influence",
        note: "Consumer-driven societies frequently confer status on affluent individuals."
      },
      {
        id: "agree-5",
        label: "Capacity for philanthropy",
        note: "Substantial capital enables charitable endowments and social initiatives."
      }
    ],
    solutions: [
      {
        id: "disagree-1",
        label: "Personal fulfilment & well-being",
        note: "Wealth cannot buy inner peace, mental health, or freedom from burnout."
      },
      {
        id: "disagree-2",
        label: "Meaningful contribution to society",
        note: "Teachers, scientists, and nurses transform lives despite modest incomes."
      },
      {
        id: "disagree-3",
        label: "Strong relationships & family bonds",
        note: "Deep interpersonal connections define long-term happiness and longevity."
      },
      {
        id: "disagree-4",
        label: "Personal mastery & ethical legacy",
        note: "Artistic excellence, moral integrity, and lasting impact outlive net worth."
      }
    ],
    teachingRecommendation:
      "Master the 4-paragraph Opinion Essay architecture: INTRO (Paraphrase the question + Opinion), BODY 1 (1 Main reason + Supporting reasons + Example), BODY 2 (1 Main reason + Supporting reasons + Example), CON (Sum-up all the main reasons)."
  },

  causesIdeaBank: ADVANTAGES_IDEA_BANK,
  solutionsIdeaBank: DISADVANTAGES_IDEA_BANK,

  /* ==========================================================================
     MANDATORY 4-PARAGRAPH ARCHITECTURE:
     - INTRO: Paraphrase the question + Opinion
     - BODY 1: 1 Main reason + Supporting reasons + Example
     - BODY 2: 1 Main reason + Supporting reasons + Example
     - CON: Sum-up all the main reasons
     ========================================================================== */
  bodyParagraphs: [
    {
      paraNumber: 1,
      side: "strong_opinion",
      title: "Body Paragraph 1 — Main Reason 1: Personal Fulfilment & Well-Being",
      theme: "Emotional Contentment, Health & Meaningful Relationships",
      mainReason:
        "One compelling reason why money is an inadequate measure of success is that financial affluence does not guarantee personal happiness, mental well-being, or fulfilling relationships.",
      supportingReasons:
        "While a substantial income can provide material comfort and security, individuals who prioritise wealth accumulation above all else frequently experience chronic stress, occupational burnout, and social isolation. True achievement involves attaining emotional contentment, maintaining physical health, and nurturing supportive bonds with family and friends—elements that cannot simply be purchased.",
      example:
        "For instance, high-earning corporate executives who sacrifice their health and family life for lucrative careers often report lower life satisfaction than modest earners who enjoy a balanced, purposeful lifestyle.",
      band9Snippet:
        "“One compelling reason why money is an inadequate measure of success is that financial affluence does not guarantee personal happiness, mental well-being, or fulfilling relationships.”",
      alternativeReasons: [
        {
          id: "b1-opt1",
          badge: "Disagree Angle 1 • Fulfilment & Relationships",
          title: "Emotional Well-Being Outweighs Material Wealth",
          mainReason:
            "Financial affluence fails to guarantee inner contentment, physical vitality, or supportive family bonds.",
          supportingReasons:
            "Pursuing excessive wealth frequently triggers burnout and loneliness, proving that net worth alone cannot deliver genuine life satisfaction.",
          example:
            "Burned-out corporate executives reporting lower well-being than modest earners with strong family ties."
        },
        {
          id: "b1-opt2",
          badge: "Agree Angle 1 • Security & Autonomy",
          title: "Financial Stability Provides Measurable Freedom",
          mainReason:
            "For those who agree, money serves as an objective benchmark that directly secures autonomy, healthcare, and educational opportunities.",
          supportingReasons:
            "Without financial resources, personal choices remain constrained, whereas accumulated wealth enables security and upward mobility.",
          example:
            "Financially independent families able to fund higher education and quality medical care."
        }
      ]
    },
    {
      paraNumber: 2,
      side: "strong_opinion",
      title: "Body Paragraph 2 — Main Reason 2: Societal Contribution & Lasting Legacy",
      theme: "Public Impact, Craft Mastery & Enduring Legacy",
      mainReason:
        "Furthermore, true success is far more meaningfully gauged by an individual's positive impact on society and mastery of a worthwhile craft than by their bank balance.",
      supportingReasons:
        "Throughout history, some of the most respected and influential figures have earned modest salaries yet transformed countless lives through dedication, creativity, and public service. Measuring their achievements purely through monetary earnings would grossly undervalue the profound social progress they generate.",
      example:
        "Consider dedicated schoolteachers, biomedical researchers, or community healthcare workers: although they rarely amass immense personal fortunes, their work educates future generations, cures diseases, and uplifts entire communities, representing an enduring form of success that financial metrics fail to capture.",
      band9Snippet:
        "“Furthermore, true success is far more meaningfully gauged by an individual's positive impact on society and mastery of a worthwhile craft than by their bank balance.”",
      alternativeReasons: [
        {
          id: "b2-opt1",
          badge: "Disagree Angle 2 • Societal Contribution",
          title: "Enduring Social Impact & Public Service",
          mainReason:
            "Genuine success is best reflected in how positively an individual shapes their community and advances human well-being.",
          supportingReasons:
            "Vital vocations such as teaching, nursing, and scientific research rarely generate extreme wealth yet leave transformative legacies.",
          example:
            "Biomedical researchers developing life-saving vaccines and teachers inspiring generations of learners."
        },
        {
          id: "b2-opt2",
          badge: "Disagree Angle 3 • Inherited Wealth vs Merit",
          title: "Wealth Does Not Always Reflect Earned Merit",
          mainReason:
            "Money can be inherited effortlessly or gained through unethical practices, disqualifying it as a fair measure of true achievement.",
          supportingReasons:
            "Equating net worth with success rewards structural privilege rather than resilience, skill mastery, or moral integrity.",
          example:
            "Heirs to family fortunes compared with self-disciplined scholars or community leaders."
        }
      ]
    }
  ],

  // 18 Genuine High-Band Vocabulary Items
  vocabList: [
    {
      word: "Affluence",
      definition: "The state of having a great deal of money; wealth and material abundance.",
      phonetic: "/ˈæf.lu.əns/",
      term: "Affluence",
      meaning: "Abundant financial wealth and material prosperity.",
      example: "Material affluence alone does not guarantee lasting emotional contentment.",
      sampleSentence: "Material affluence alone does not guarantee lasting emotional contentment.",
      collocations: ["material affluence", "financial affluence", "era of affluence"]
    },
    {
      word: "Materialism",
      definition: "A tendency to consider material possessions and physical comfort as more important than spiritual or personal values.",
      phonetic: "/məˈtɪə.ri.ə.lɪ.zəm/",
      term: "Materialism",
      meaning: "Excessive focus on money and physical possessions as measures of worth.",
      example: "Equating success solely with income reflects a culture of narrow materialism.",
      sampleSentence: "Equating success solely with income reflects a culture of narrow materialism.",
      collocations: ["narrow materialism", "culture of materialism", "consumer materialism"]
    },
    {
      word: "Fulfilment",
      definition: "The achievement of something desired, promised, or predicted; deep satisfaction and happiness from developing one's abilities.",
      phonetic: "/fʊlˈfɪl.mənt/",
      term: "Fulfilment",
      meaning: "Deep personal satisfaction and sense of purpose in life.",
      example: "Many people find greater personal fulfilment in meaningful work than in high salaries.",
      sampleSentence: "Many people find greater personal fulfilment in meaningful work than in high salaries.",
      collocations: ["personal fulfilment", "sense of fulfilment", "emotional fulfilment"]
    },
    {
      word: "Benchmark",
      definition: "A standard or point of reference against which things may be compared or assessed.",
      phonetic: "/ˈbentʃ.mɑːk/",
      term: "Benchmark",
      meaning: "A standard criterion used to judge or measure achievement.",
      example: "Financial wealth should not serve as the sole benchmark of human achievement.",
      sampleSentence: "Financial wealth should not serve as the sole benchmark of human achievement.",
      collocations: ["primary benchmark", "sole benchmark", "serve as a benchmark"]
    },
    {
      word: "Quantifiable",
      definition: "Able to be expressed or measured as a precise numerical quantity.",
      phonetic: "/ˈkwɒn.tɪ.faɪ.ə.bəl/",
      term: "Quantifiable",
      meaning: "Capable of being measured in exact numerical terms.",
      example: "Income appeals to many people because it offers an easily quantifiable indicator of status.",
      sampleSentence: "Income appeals to many people because it offers an easily quantifiable indicator of status.",
      collocations: ["quantifiable indicator", "quantifiable metric", "easily quantifiable"]
    },
    {
      word: "Intangible",
      definition: "Unable to be touched or measured physically, yet possessing real personal or social value.",
      phonetic: "/ɪnˈtæn.dʒə.bəl/",
      term: "Intangible",
      meaning: "Not measurable in monetary terms, such as trust, love, or peace of mind.",
      example: "True success relies heavily on intangible assets such as family harmony and self-respect.",
      sampleSentence: "True success relies heavily on intangible assets such as family harmony and self-respect.",
      collocations: ["intangible assets", "intangible rewards", "intangible value"]
    },
    {
      word: "Lucrative",
      definition: "Producing a great deal of profit or financial reward.",
      phonetic: "/ˈluː.krə.tɪv/",
      term: "Lucrative",
      meaning: "Highly profitable or well-paid.",
      example: "Sacrificing personal health for a lucrative corporate career frequently leads to regret.",
      sampleSentence: "Sacrificing personal health for a lucrative corporate career frequently leads to regret.",
      collocations: ["lucrative career", "lucrative income", "lucrative profession"]
    },
    {
      word: "Altruism",
      definition: "Disinterested and selfless concern for the well-being of others.",
      phonetic: "/ˈæl.tru.ɪ.zəm/",
      term: "Altruism",
      meaning: "Selfless dedication to helping other people without expecting financial gain.",
      example: "Humanitarian workers demonstrate that altruism can define a remarkably successful life.",
      sampleSentence: "Humanitarian workers demonstrate that altruism can define a remarkably successful life.",
      collocations: ["genuine altruism", "spirit of altruism", "altruistic dedication"]
    },
    {
      word: "Autonomy",
      definition: "The right or condition of self-government; personal independence and freedom of choice.",
      phonetic: "/ɔːˈtɒn.ə.mi/",
      term: "Autonomy",
      meaning: "Independence and control over one's own decisions and lifestyle.",
      example: "Financial stability is valuable largely because it affords individuals greater personal autonomy.",
      sampleSentence: "Financial stability is valuable largely because it affords individuals greater personal autonomy.",
      collocations: ["personal autonomy", "financial autonomy", "greater autonomy"]
    },
    {
      word: "Intrinsic",
      definition: "Belonging naturally; essential and arising from internal satisfaction rather than external rewards.",
      phonetic: "/ɪnˈtrɪn.zɪk/",
      term: "Intrinsic",
      meaning: "Inherent and internally motivated rather than driven by external prizes.",
      example: "Intrinsic satisfaction from mastering a craft often outlasts the thrill of a pay rise.",
      sampleSentence: "Intrinsic satisfaction from mastering a craft often outlasts the thrill of a pay rise.",
      collocations: ["intrinsic satisfaction", "intrinsic motivation", "intrinsic worth"]
    },
    {
      word: "Extrinsic",
      definition: "Not part of the essential nature of someone or something; coming or operating from outside.",
      phonetic: "/ɪkˈstrɪn.zɪk/",
      term: "Extrinsic",
      meaning: "Driven by external rewards such as money, status, or public praise.",
      example: "Relying solely on extrinsic validation such as wealth can breed chronic status anxiety.",
      sampleSentence: "Relying solely on extrinsic validation such as wealth can breed chronic status anxiety.",
      collocations: ["extrinsic validation", "extrinsic rewards", "extrinsic markers"]
    },
    {
      word: "Contentment",
      definition: "A state of peaceful happiness and satisfaction with one's life and circumstances.",
      phonetic: "/kənˈtent.mənt/",
      term: "Contentment",
      meaning: "Quiet, lasting emotional satisfaction and peace of mind.",
      example: "Emotional contentment and strong friendships are far truer indicators of a successful life.",
      sampleSentence: "Emotional contentment and strong friendships are far truer indicators of a successful life.",
      collocations: ["emotional contentment", "lasting contentment", "inner contentment"]
    },
    {
      word: "Meritocracy",
      definition: "A society or system in which advancement and reward are based on individual ability and effort.",
      phonetic: "/ˌmer.ɪˈtɒk.rə.si/",
      term: "Meritocracy",
      meaning: "A system rewarding talent and hard work rather than inherited privilege.",
      example: "Because fortunes can be inherited, wealth does not always reflect genuine meritocracy.",
      sampleSentence: "Because fortunes can be inherited, wealth does not always reflect genuine meritocracy.",
      collocations: ["true meritocracy", "ideals of meritocracy", "meritocratic system"]
    },
    {
      word: "Philanthropy",
      definition: "The desire to promote the welfare of others, expressed especially by generous donations to charitable causes.",
      phonetic: "/fɪˈlæn.θrə.pi/",
      term: "Philanthropy",
      meaning: "Using financial resources generously to improve society and support worthy causes.",
      example: "Supporters of the financial view note that wealth enables large-scale philanthropy.",
      sampleSentence: "Supporters of the financial view note that wealth enables large-scale philanthropy.",
      collocations: ["large-scale philanthropy", "strategic philanthropy", "philanthropic impact"]
    },
    {
      word: "Superficial",
      definition: "Existing or occurring at or on the surface; lacking depth of character or genuine substance.",
      phonetic: "/ˌsuː.pəˈfɪʃ.əl/",
      term: "Superficial",
      meaning: "Shallow; concerned only with outward appearances rather than deeper meaning.",
      example: "Judging an individual purely by luxury possessions is an inherently superficial approach.",
      sampleSentence: "Judging an individual purely by luxury possessions is an inherently superficial approach.",
      collocations: ["superficial measure", "superficial status", "superficial outlook"]
    },
    {
      word: "Burnout",
      definition: "Physical or mental collapse caused by prolonged overwork, exhaustion, or relentless stress.",
      phonetic: "/ˈbɜːn.aʊt/",
      term: "Burnout",
      meaning: "Severe emotional and physical exhaustion resulting from chronic work pressure.",
      example: "The relentless pursuit of high earnings frequently culminates in occupational burnout.",
      sampleSentence: "The relentless pursuit of high earnings frequently culminates in occupational burnout.",
      collocations: ["occupational burnout", "chronic burnout", "risk of burnout"]
    },
    {
      word: "Legacy",
      definition: "The long-lasting impact of particular events, actions, or contributions that took place in a person's life.",
      phonetic: "/ˈleɡ.ə.si/",
      term: "Legacy",
      meaning: "What a person leaves behind in the memory and progress of society.",
      example: "Teachers and scientists leave an enduring legacy that transcends personal bank balances.",
      sampleSentence: "Teachers and scientists leave an enduring legacy that transcends personal bank balances.",
      collocations: ["enduring legacy", "lasting legacy", "social legacy"]
    },
    {
      word: "Enduring",
      definition: "Continuing or long-lasting; remaining meaningful and resilient over a long period of time.",
      phonetic: "/ɪnˈdjʊə.rɪŋ/",
      term: "Enduring",
      meaning: "Long-lasting and permanent in value or significance.",
      example: "Contribution to human knowledge represents an enduring form of accomplishment.",
      sampleSentence: "Contribution to human knowledge represents an enduring form of accomplishment.",
      collocations: ["enduring impact", "enduring legacy", "enduring form of success"]
    }
  ],

  vocabHunt: [
    "affluence",
    "materialism",
    "fulfilment",
    "benchmark",
    "quantifiable",
    "intangible",
    "lucrative",
    "altruism",
    "autonomy",
    "intrinsic",
    "extrinsic",
    "contentment",
    "meritocracy",
    "philanthropy",
    "superficial",
    "burnout",
    "legacy",
    "enduring"
  ],

  connectorsTier: {
    sTier: [
      "I strongly disagree with this perspective, as genuine success is more accurately reflected in...",
      "One compelling reason why money is an inadequate measure of success is that...",
      "Furthermore, true success is far more meaningfully gauged by...",
      "Although money ensures basic material security, authentic accomplishment is ultimately defined by..."
    ],
    aTier: [
      "While a substantial income can provide material comfort and security, individuals who...",
      "Measuring their achievements purely through monetary earnings would grossly undervalue...",
      "Consider, for example, dedicated schoolteachers, biomedical researchers, or...",
      "Admittedly, wealth provides an objective metric; nevertheless, it fails to capture..."
    ],
    bTier: [
      "For instance, high-earning corporate executives who sacrifice their health often...",
      "In addition to emotional well-being, an individual's societal impact...",
      "Consequently, material abundance without personal contentment yields...",
      "In conclusion, I firmly disagree with the notion that wealth is the primary benchmark of success."
    ]
  },

  strategicLinkers: [
    {
      zone: "Zone 1: Introduction — Paraphrase & Clear Opinion",
      badge: "Opening Stance",
      placementRule: "Use in Sentence 1 and Sentence 2 of the Introduction to reframe the prompt neutrally and declare an unambiguous thesis.",
      items: [
        {
          phrase: "It is widely believed by some individuals that…",
          functionDesc: "Formal academic paraphrase of 'Some people think that…'",
          example: "It is widely believed by some individuals that personal success is primarily determined by accumulated wealth."
        },
        {
          phrase: "I strongly disagree with this perspective, as…",
          functionDesc: "Direct, unmistakable opinion immediately followed by your two core pillars.",
          example: "I strongly disagree with this perspective, as genuine success is more accurately reflected in personal fulfilment and societal contribution."
        },
        {
          phrase: "Reducing human achievement to financial accumulation alone…",
          functionDesc: "Sophisticated nominalisation to critique the prompt's premise cleanly.",
          example: "Reducing human achievement to financial accumulation alone overlooks the most meaningful dimensions of life."
        }
      ]
    },
    {
      zone: "Zone 2: Body Paragraph 1 — Main Reason 1 & Elaboration",
      badge: "Body 1 Architecture",
      placementRule: "Open Body Paragraph 1 with your primary reason, unpack supporting logic, and anchor with a specific example.",
      items: [
        {
          phrase: "One compelling reason why money is an inadequate measure of success is that…",
          functionDesc: "Crystal-clear topic sentence linking directly back to the exam prompt.",
          example: "One compelling reason why money is an inadequate measure of success is that financial affluence does not guarantee personal happiness."
        },
        {
          phrase: "While a substantial income can provide…, individuals who prioritise…",
          functionDesc: "Concessive clause showing nuanced awareness before reinforcing your argument.",
          example: "While a substantial income can provide material security, individuals who prioritise wealth above all else frequently experience burnout."
        },
        {
          phrase: "For instance, high-earning professionals who… often report…",
          functionDesc: "Formal written exemplification grounded in realistic adult contexts.",
          example: "For instance, high-earning corporate executives who sacrifice their health and family life often report lower life satisfaction."
        }
      ]
    },
    {
      zone: "Zone 3: Body Paragraph 2 — Main Reason 2 & Societal Proof",
      badge: "Body 2 Architecture",
      placementRule: "Transition cleanly to your second distinct reason and reinforce it with concrete real-world professions or evidence.",
      items: [
        {
          phrase: "Furthermore, true success is far more meaningfully gauged by…",
          functionDesc: "Smooth additive transition introducing the second core pillar.",
          example: "Furthermore, true success is far more meaningfully gauged by an individual's positive impact on society."
        },
        {
          phrase: "Measuring their achievements purely through monetary earnings would grossly undervalue…",
          functionDesc: "Evaluative conditional phrasing elevating grammatical range to Band 9.",
          example: "Measuring their achievements purely through monetary earnings would grossly undervalue the profound social progress they generate."
        },
        {
          phrase: "Consider dedicated [group]: although they rarely…, their work…",
          functionDesc: "High-impact academic illustration pattern for Body Paragraph 2.",
          example: "Consider dedicated schoolteachers and biomedical researchers: although they rarely amass immense fortunes, their work uplifts entire communities."
        }
      ]
    },
    {
      zone: "Zone 4: Conclusion — Synthesising Main Reasons",
      badge: "Closing Synthesis",
      placementRule: "Restate your opinion decisively and summarise both main reasons without introducing brand-new arguments.",
      items: [
        {
          phrase: "In conclusion, I firmly disagree with the notion that…",
          functionDesc: "Clear closing signpost reaffirming the exact thesis from the introduction.",
          example: "In conclusion, I firmly disagree with the notion that wealth is the primary benchmark of success."
        },
        {
          phrase: "Although money ensures…, authentic accomplishment is ultimately defined by…",
          functionDesc: "Balanced final synthesis uniting Body 1 and Body 2 in one polished complex sentence.",
          example: "Although money ensures basic material security, authentic accomplishment is ultimately defined by personal fulfilment and meaningful contributions to society."
        }
      ]
    }
  ],

  // 14 Particularly Useful Collocations
  powerExpressions: [
    {
      expression: "Financial accumulation",
      meaning: "The ongoing process of gathering money, savings, and monetary assets.",
      example: "Genuine achievement cannot be reduced to mere financial accumulation."
    },
    {
      expression: "Material affluence",
      meaning: "Having an abundance of money, luxury goods, and comfortable possessions.",
      example: "Material affluence provides comfort, yet it cannot buy genuine emotional peace."
    },
    {
      expression: "Personal fulfilment",
      meaning: "A deep feeling of happiness and purpose derived from living meaningfully.",
      example: "Many professionals prioritise personal fulfilment and work-life balance over executive bonuses."
    },
    {
      expression: "Emotional contentment",
      meaning: "A stable sense of inner peace and satisfaction with one's daily life.",
      example: "Strong family ties foster emotional contentment far more reliably than luxury purchases."
    },
    {
      expression: "Occupational burnout",
      meaning: "Severe physical and mental exhaustion caused by prolonged workplace stress.",
      example: "Pursuing lucrative salaries at any cost frequently triggers occupational burnout."
    },
    {
      expression: "Quantifiable benchmark",
      meaning: "A concrete numerical standard used to measure performance or rank outcomes.",
      example: "Wealth appeals to observers primarily because it serves as an easily quantifiable benchmark."
    },
    {
      expression: "Meaningful contribution",
      meaning: "Work or service that creates genuine, lasting improvements for other people.",
      example: "Teachers and nurses make a meaningful contribution to society despite modest wages."
    },
    {
      expression: "Enduring legacy",
      meaning: "A positive influence or achievement that continues to matter long after one's lifetime.",
      example: "Scientific breakthroughs and humanitarian service create an enduring legacy."
    },
    {
      expression: "Interpersonal connections",
      meaning: "Supportive, trusting relationships with family members, friends, and peers.",
      example: "Deep interpersonal connections are among the strongest predictors of lifelong happiness."
    },
    {
      expression: "Intrinsic satisfaction",
      meaning: "Internal joy derived from doing meaningful work well, independent of external pay.",
      example: "Artisans and scholars often derive immense intrinsic satisfaction from mastering their craft."
    },
    {
      expression: "Personal autonomy",
      meaning: "The freedom to direct one's own life choices without economic coercion.",
      example: "A stable income is valuable insofar as it secures basic safety and personal autonomy."
    },
    {
      expression: "Narrow materialism",
      meaning: "A restricted worldview that values money and possessions above character or happiness.",
      example: "Treating net worth as the supreme goal encourages narrow materialism among youth."
    },
    {
      expression: "Moral integrity",
      meaning: "Adherence to honest, ethical principles regardless of financial temptation.",
      example: "Public respect is ultimately earned through moral integrity rather than inherited wealth."
    },
    {
      expression: "Quality of life",
      meaning: "The overall standard of health, comfort, relationships, and happiness a person enjoys.",
      example: "Excessive working hours can expand a bank balance while eroding overall quality of life."
    }
  ],

  // Guided Brainstorm Cards matching the Lesson Plan
  brainstormCards: [
    {
      id: "card-1",
      stepNum: 1,
      badge: "Agree Angle 01 • Quantifiable Benchmark",
      title: "Why Do People Link Wealth to Success?",
      question:
        "Why do many individuals instinctively use money as the primary yardstick for measuring success?",
      thinkingLens:
        "Consider how easily income can be counted and compared compared to abstract qualities like happiness, integrity, or personal growth.",
      selfCheck:
        "Did you mention that wealth is an objective, quantifiable benchmark and often signals market demand or career competence?",
      idea:
        "Money provides an objective, universally understood metric that visibly reflects economic value, career seniority, and material stability.",
      promptInsight:
        "Unlike subjective feelings of happiness, financial earnings can be measured instantly and compared across professions.",
      collocations: [
        "quantifiable benchmark",
        "objective indicator",
        "material affluence"
      ],
      example:
        "Annual income rankings and business revenue figures serving as quick public indicators of commercial achievement."
    },
    {
      id: "card-2",
      stepNum: 2,
      badge: "Agree Angle 02 • Security & Autonomy",
      title: "Financial Security & Freedom of Choice",
      question:
        "How does having substantial financial resources tangibly improve an individual's opportunities and autonomy?",
      thinkingLens:
        "Think about the practical doors wealth opens—quality healthcare, higher education, crisis protection, and large-scale philanthropy.",
      selfCheck:
        "Did you connect financial stability with personal autonomy, family security, and the capacity to fund charitable causes?",
      idea:
        "Adequate wealth liberates people from daily survival stress, affording superior healthcare, education, autonomy, and philanthropic capacity.",
      promptInsight:
        "Money is undeniably useful as a foundation for security and freedom, even if it is not the sole definition of success.",
      collocations: [
        "financial security",
        "personal autonomy",
        "large-scale philanthropy"
      ],
      example:
        "Financially secure parents funding university tuition and philanthropists endowing hospitals or scholarships."
    },
    {
      id: "card-3",
      stepNum: 3,
      badge: "Disagree Reason 01 • Personal Fulfilment",
      title: "Happiness, Well-Being & Relationships",
      question:
        "Why can a very wealthy person still fail to be genuinely successful in life?",
      thinkingLens:
        "Contrast bank balances with emotional contentment, physical health, work-life balance, and supportive family relationships.",
      selfCheck:
        "Did you highlight chronic stress, occupational burnout, and the fact that genuine happiness and loyal relationships cannot be bought?",
      idea:
        "Financial affluence cannot buy emotional contentment, physical vitality, or loving relationships; pursuing wealth recklessly often produces burnout and isolation.",
      promptInsight:
        "A high income paired with chronic stress, poor health, and broken family ties represents a hollow form of achievement.",
      collocations: [
        "personal fulfilment",
        "occupational burnout",
        "emotional contentment"
      ],
      example:
        "High-earning corporate executives experiencing lower life satisfaction than modest earners who maintain healthy, balanced lives."
    },
    {
      id: "card-4",
      stepNum: 4,
      badge: "Disagree Reason 02 • Societal Contribution",
      title: "Social Impact, Mastery & Enduring Legacy",
      question:
        "Which respected professions prove that true success cannot be judged solely by salary?",
      thinkingLens:
        "Reflect on teachers, scientists, healthcare workers, artists, and reformers whose contributions uplift society despite modest financial earnings.",
      selfCheck:
        "Did you demonstrate how societal impact, mastery of a craft, and moral legacy outlast monetary wealth?",
      idea:
        "True success is more meaningfully measured by positive impact on society and mastery of a worthwhile vocation than by personal net worth.",
      promptInsight:
        "Measuring teachers, nurses, or biomedical researchers solely by their salaries would severely undervalue their transformative societal legacy.",
      collocations: [
        "meaningful contribution",
        "enduring legacy",
        "intrinsic satisfaction"
      ],
      example:
        "Dedicated schoolteachers and biomedical researchers shaping future generations and curing diseases without amassing personal fortunes."
    }
  ],

  fluidVocab: [
    {
      word: "Personal fulfilment",
      pos: "noun phrase",
      meaning: "Deep emotional satisfaction achieved by living purposefully and developing one's true potential.",
      naturalCollocation: "attain lasting personal fulfilment",
      organicExample: "Authentic success depends far more on attaining lasting personal fulfilment than on accumulating luxury assets.",
      mechanicalPitfall: "Avoid vague phrases like 'feeling good inside'; 'personal fulfilment' is the precise Band 9 expression.",
      examinerInsight: "Anchor concept for Body Paragraph 1 when contrasting internal well-being against financial wealth."
    },
    {
      word: "Quantifiable benchmark",
      pos: "noun phrase",
      meaning: "A numerical, objectively verifiable standard used to judge performance or status.",
      naturalCollocation: "serve as a quantifiable benchmark",
      organicExample: "Money often serves as a convenient, quantifiable benchmark in competitive consumer societies.",
      mechanicalPitfall: "Do not write 'easy number to count'; use 'quantifiable benchmark' or 'objective metric'.",
      examinerInsight: "Signals sophisticated academic precision when conceding why people equate wealth with success."
    },
    {
      word: "Occupational burnout",
      pos: "noun phrase",
      meaning: "Chronic physical and emotional exhaustion triggered by relentless workplace pressure.",
      naturalCollocation: "culminate in occupational burnout",
      organicExample: "Prioritising lucrative earnings above personal boundaries frequently culminates in severe occupational burnout.",
      mechanicalPitfall: "Avoid informal phrases like 'getting super tired from work'; 'occupational burnout' elevates lexical register.",
      examinerInsight: "Creates strong cause-and-effect depth in arguments about the hidden cost of chasing money."
    },
    {
      word: "Enduring legacy",
      pos: "noun phrase",
      meaning: "A lasting positive impact on society or future generations that outlives material possessions.",
      naturalCollocation: "leave an enduring legacy",
      organicExample: "Educators and medical pioneers leave an enduring legacy that financial metrics fail to capture.",
      mechanicalPitfall: "Avoid 'being remembered for a long time'; 'leave an enduring legacy' is concise and idiomatic.",
      examinerInsight: "Ideal high-band phrase for Body Paragraph 2 and the final concluding synthesis."
    }
  ],

  consequences: [
    {
      type: "positive",
      title: "Agree Point 01: Objective & Quantifiable Metric",
      category: "standard",
      desc: "Income and net worth provide a clear, universally understood standard for comparing achievements across professions.",
      example: "Business revenues and executive salaries offering transparent, countable indicators of commercial success.",
      level: "Agree Argument",
      simpleTakeaway: "Money is easy to count and compare, unlike subjective feelings such as happiness.",
      collocation: "quantifiable benchmark"
    },
    {
      type: "positive",
      title: "Agree Point 02: Financial Security & Autonomy",
      category: "standard",
      desc: "Substantial earnings unlock access to superior healthcare, education, safe housing, and personal freedom.",
      example: "Financially independent families safeguarding their children's future against economic shocks.",
      level: "Agree Argument",
      simpleTakeaway: "Wealth buys stability, opportunity, and freedom of choice.",
      collocation: "personal autonomy"
    },
    {
      type: "negative",
      title: "Disagree Point 01: Personal Fulfilment & Well-Being",
      category: "standard",
      desc: "Affluence cannot purchase mental health, peace of mind, or protection from occupational burnout and isolation.",
      example: "Overworked corporate executives reporting lower life satisfaction than balanced modest earners.",
      level: "Disagree Argument (Model Stance)",
      simpleTakeaway: "Money does not guarantee happiness, health, or genuine contentment.",
      collocation: "emotional contentment"
    },
    {
      type: "negative",
      title: "Disagree Point 02: Meaningful Societal Contribution",
      category: "standard",
      desc: "Teachers, researchers, and healthcare workers transform lives and leave lasting legacies despite modest incomes.",
      example: "Biomedical researchers curing diseases and educators inspiring generations without amassing fortunes.",
      level: "Disagree Argument (Model Stance)",
      simpleTakeaway: "True success is defined by positive social impact rather than bank balances.",
      collocation: "enduring legacy"
    }
  ],

  evaluationArguments: [
    {
      type: "argument",
      title: "Emotional Well-Being Outweighs Material Wealth",
      reason: "Money covers basic necessities, yet excess wealth yields diminishing returns in life satisfaction.",
      development:
        "Individuals who sacrifice mental health, physical vitality, and family relationships in pursuit of high salaries frequently suffer chronic stress and burnout.",
      example:
        "High-earning executives experiencing isolation compared with modest earners enjoying strong community ties.",
      level: "Body 1 Model Pillar",
      simpleTakeaway: "A prosperous bank balance cannot compensate for an unfulfilled or unhealthy life.",
      collocation: "occupational burnout"
    },
    {
      type: "argument",
      title: "Societal Impact Defines Lasting Achievement",
      reason: "Human progress relies heavily on vocations whose social value far exceeds their financial remuneration.",
      development:
        "Judging educators, nurses, scientists, and artists strictly by salary fails to recognise the enduring cultural, intellectual, and humanitarian progress they generate.",
      example:
        "Public schoolteachers and biomedical scientists uplifting communities while earning modest salaries.",
      level: "Body 2 Model Pillar",
      simpleTakeaway: "Contribution to others represents a deeper, longer-lasting form of success than wealth.",
      collocation: "meaningful contribution"
    },
    {
      type: "counterpoint",
      title: "Financial Stability Remains an Important Foundation",
      reason: "Money provides material security, healthcare access, and personal autonomy.",
      development:
        "Although financial stability is valuable for meeting essential needs and enabling philanthropy, it functions as a supportive tool rather than the ultimate measure of human worth.",
      example:
        "Modest financial security allowing a person to pursue purposeful community work without poverty stress.",
      level: "Balanced Nuance",
      simpleTakeaway: "Wealth is a useful means to security, not the final definition of success.",
      collocation: "financial security"
    }
  ],

  facultyAngles: [
    {
      type: "negative",
      title: "Means vs End Distinction",
      development:
        "Money is an instrumental resource—a means to secure shelter, education, and autonomy—rather than an intrinsic end in itself. Confusing the tool with the ultimate goal distorts how people measure a well-lived life."
    },
    {
      type: "negative",
      title: "Inherited Privilege vs Genuine Merit",
      development:
        "Equating financial holdings with success ignores inherited fortunes and systemic advantages, unfairly rewarding wealth acquired without personal effort while overlooking disciplined, ethical service."
    }
  ],

  causeAndEffectChains: CAUSE_AND_EFFECT_CHAINS,
  facultyDeeperProblems: FACULTY_DEEPER_PROBLEMS,
  facultyDeeperSolutions: FACULTY_DEEPER_SOLUTIONS,
  usefulLinkersByFunction: USEFUL_LINKERS_BY_FUNCTION,

  smartboardBrainstormMap: {
    title: "Measuring Success by Money: Agree Side vs Disagree Side",
    problems: [
      "Objective & quantifiable metric",
      "Financial security & autonomy",
      "Reward for scarce skills",
      "Social prestige & influence",
      "Capacity for philanthropy"
    ],
    solutions: [
      "Personal fulfilment & well-being",
      "Meaningful societal contribution",
      "Strong family & social bonds",
      "Artistic & intellectual mastery",
      "Moral integrity & enduring legacy"
    ],
    centralMessage:
      "Money is a valuable means to basic security, but true success is measured by personal fulfilment, healthy relationships, and meaningful contributions to society."
  },

  fiveMinuteClassroomChallenge: {
    questions: [
      "Can a person who earns a modest salary as a teacher or nurse still be considered highly successful? Why?",
      "Why do many societies treat wealth as the quickest way to judge someone's accomplishments?",
      "If someone inherits a vast fortune without working for it, does their money make them successful?",
      "What non-financial milestones matter most to you when defining a successful life?"
    ],
    discussionQuestion:
      "If money provides comfort, security, and freedom of choice, why is it still an incomplete measure of true success?",
    discussionContext:
      "This question helps students distinguish between money as a practical means for security versus deeper measures of success such as emotional fulfilment, integrity, and positive societal impact."
  },

  teachingRecommendation: {
    bestProblems: "Quantifiable benchmark + Financial security & autonomy",
    bestSolutions: "Personal fulfilment & well-being (Body 1) + Meaningful societal contribution & legacy (Body 2)",
    recyclingVsReducingDistinction:
      "Distinguish money as a means versus an end: financial stability supports a good life, yet true success is defined by emotional contentment, ethical character, and lasting impact on others."
  }
};
