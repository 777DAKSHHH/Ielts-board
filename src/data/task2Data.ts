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
   STUDENT IDEA BANK: POSITIVE POINTS (+ve) — LARGE SHOPPING CENTRES
   ========================================================================== */
export const ADVANTAGES_IDEA_BANK: IdeaBankItem[] = [
  {
    id: "pos-1",
    badge: "+ve Point • 01 · Practical Convenience",
    title: "Purchasing Multiple Goods in a Single Location",
    mainIdea:
      "Large shopping centres allow consumers to buy groceries, clothing, electronics, and household supplies in one place, saving considerable time.",
    supportingReason:
      "Working households with demanding schedules often find it far more efficient to complete several errands during a single visit rather than travelling between scattered street shops.",
    example:
      "A busy parent can purchase weekly groceries, visit a pharmacy, and buy school clothing during one brief trip to a local shopping centre.",
    collocations: ["practical convenience", "single location", "complete several errands"]
  },
  {
    id: "pos-2",
    badge: "+ve Point • 02 · Weather-Protected Comfort",
    title: "Comfortable Indoor Environment in Extreme Climates",
    mainIdea:
      "Enclosed, temperature-controlled shopping centres enable residents to shop safely and comfortably regardless of heavy rain, intense heat, or severe winter cold.",
    supportingReason:
      "Level walkways, escalators, and clean indoor facilities also make shopping more accessible for elderly residents and families with young children.",
    example:
      "In regions that experience extreme summer heat or freezing winters, indoor shopping centres provide practical year-round access to essential shops and services.",
    collocations: ["temperature-controlled", "accessible facilities", "extreme climates"]
  },
  {
    id: "pos-3",
    badge: "+ve Point • 03 · Choice and Competitive Pricing",
    title: "Wider Selection of Goods and Lower Retail Prices",
    mainIdea:
      "Having numerous competing brands under one roof allows shoppers to compare quality, features, and prices directly before making a purchase.",
    supportingReason:
      "Large retail chains purchase stock in bulk, which often enables them to offer lower prices and regular discounts to budget-conscious consumers.",
    example:
      "Consumers buying winter coats or electronic appliances can easily compare warranties and prices across several neighbouring retailers within minutes.",
    collocations: ["competitive pricing", "buy stock in bulk", "budget-conscious consumers"]
  },
  {
    id: "pos-4",
    badge: "+ve Point • 04 · Local Employment Opportunities",
    title: "Generating Large-Scale Retail and Service Jobs",
    mainIdea:
      "Major shopping centres provide substantial employment across retail sales, food services, administration, security, and building maintenance.",
    supportingReason:
      "Flexible part-time shifts offer valuable entry-level income for university students, recent graduates, and local residents seeking steady work.",
    example:
      "A single regional shopping centre typically supports thousands of direct retail positions alongside transport and supply roles in surrounding districts.",
    collocations: ["employment opportunities", "entry-level roles", "retail and service sectors"]
  },
  {
    id: "pos-5",
    badge: "+ve Point • 05 · Integrated Leisure Facilities",
    title: "Combining Everyday Shopping with Dining and Entertainment",
    mainIdea:
      "Modern shopping centres often include cinemas, restaurants, and family play areas alongside retail stores, creating convenient leisure destinations.",
    supportingReason:
      "Families and friends can combine shopping with a meal or film without needing to arrange separate transport between different parts of the city.",
    example:
      "Many families spend weekend afternoons at a shopping centre where children can dine, attend a cinema screening, and shop in a single supervised space.",
    collocations: ["leisure destinations", "dining and entertainment", "supervised space"]
  },
  {
    id: "pos-6",
    badge: "+ve Point • 06 · Dedicated Parking and Transport Links",
    title: "Convenient Parking and Organised Accessibility",
    mainIdea:
      "Purpose-built shopping centres usually provide ample parking spaces and organised public transport stops, avoiding the congestion of narrow historic streets.",
    supportingReason:
      "Carrying bulky household purchases or weekly food shopping is significantly easier when parking or bus interchanges are located directly beside the stores.",
    example:
      "Major urban shopping complexes connected directly to metro or bus stations make transporting heavy household items straightforward for residents.",
    collocations: ["extensive parking facilities", "public transport links", "bulky household items"]
  }
];

/* ==========================================================================
   STUDENT IDEA BANK: NEGATIVE POINTS (-ve) — LARGE SHOPPING CENTRES
   ========================================================================== */
export const DISADVANTAGES_IDEA_BANK: IdeaBankItem[] = [
  {
    id: "neg-1",
    badge: "-ve Point • 01 · Decline of Independent Retailers",
    title: "Harming Small, Family-Owned Businesses",
    mainIdea:
      "The shift towards large shopping centres reduces customer numbers on neighbourhood streets, making it difficult for small, independent retailers to survive.",
    supportingReason:
      "National and multinational chains inside shopping centres can buy stock in bulk and offer lower prices than family-owned shops can afford to match.",
    example:
      "In many parts of the United Kingdom, the growth of large out-of-town retail parks has contributed directly to widespread shop closures in historic town centres.",
    collocations: ["independent retailers", "buy stock in bulk", "widespread shop closures"]
  },
  {
    id: "neg-2",
    badge: "-ve Point • 02 · Loss of Local Character",
    title: "Commercial Uniformity and Reduced Employment Diversity",
    mainIdea:
      "When identical chain stores replace local bakeries, bookshops, and specialist outlets, towns lose their distinctive character and local employment diversity.",
    supportingReason:
      "Profits earned by multinational retail chains frequently leave the local area, whereas independent businesses tend to rely on nearby suppliers and services.",
    example:
      "Traditional high streets that once featured third-generation family shops increasingly struggle to survive alongside standardised retail complexes.",
    collocations: ["distinctive character", "employment diversity", "traditional high streets"]
  },
  {
    id: "neg-3",
    badge: "-ve Point • 03 · Greater Reliance on Private Vehicles",
    title: "Increased Traffic Congestion and Carbon Emissions",
    mainIdea:
      "Because large shopping centres are frequently situated on the outskirts of cities with extensive parking facilities, shoppers are far more likely to drive than walk or use public transport.",
    supportingReason:
      "Higher volumes of private car journeys worsen traffic congestion on surrounding roads and steadily increase urban carbon emissions.",
    example:
      "During weekends and holiday periods, large suburban retail complexes routinely cause long traffic delays on nearby highways and reduce local air quality.",
    collocations: ["outskirts of cities", "reliance on private vehicles", "carbon emissions"]
  },
  {
    id: "neg-4",
    badge: "-ve Point • 04 · Unplanned Spending & Financial Strain",
    title: "Commercial Environments Encouraging Excessive Consumption",
    mainIdea:
      "The carefully planned commercial environment of modern malls often encourages unplanned spending on unnecessary items.",
    supportingReason:
      "Promotional displays and extended browsing times lead households to spend beyond their original budget, creating avoidable financial strain.",
    example:
      "Shoppers who visit a retail centre for a few essential goods frequently leave with additional clothing or household products they did not originally intend to buy.",
    collocations: ["commercial environment", "unplanned spending", "avoidable financial strain"]
  },
  {
    id: "neg-5",
    badge: "-ve Point • 05 · Packaging Waste & Energy Demand",
    title: "Higher Retail Waste and Heavy Electricity Consumption",
    mainIdea:
      "Excessive shopping at large enclosed centres generates considerable packaging waste while huge buildings consume substantial electricity for continuous lighting and climate control.",
    supportingReason:
      "Compared with smaller street-level stores that use more natural light and generate less impulse turnover, large retail complexes carry a heavier environmental footprint.",
    example:
      "Seasonal sales inside major shopping centres produce sharp increases in discarded packaging, disposable bags, and short-lived consumer goods.",
    collocations: ["packaging waste", "energy consumption", "environmental footprint"]
  },
  {
    id: "neg-6",
    badge: "-ve Point • 06 · Reduced Access for Non-Drivers",
    title: "Greater Difficulty for Elderly and Lower-Income Residents",
    mainIdea:
      "As local neighbourhood shops close down, residents without access to a private vehicle lose convenient walking access to everyday necessities.",
    supportingReason:
      "Travelling to out-of-town complexes requires additional bus fares, travel time, and physical effort when carrying heavy groceries home.",
    example:
      "In residential areas where corner shops have disappeared, elderly residents often depend on relatives or infrequent bus routes to reach suburban retail centres.",
    collocations: ["within walking distance", "essential goods", "private vehicles"]
  }
];

/* Backward-compatible aliases so existing imports never break */
export const AGREE_IDEA_BANK = ADVANTAGES_IDEA_BANK;
export const DISAGREE_IDEA_BANK = DISADVANTAGES_IDEA_BANK;
export const CAUSES_IDEA_BANK = ADVANTAGES_IDEA_BANK;
export const EFFECTS_IDEA_BANK = DISADVANTAGES_IDEA_BANK;

/* ==========================================================================
   FACULTY DEEPER PERSPECTIVES — POSITIVE (+ve) & NEGATIVE (-ve)
   ========================================================================== */
export const FACULTY_DEEPER_PROBLEMS: FacultyDeeperItem[] = [
  {
    name: "Time Efficiency for Working Households",
    development:
      "With dual-income families having less spare time for separate errands, grouping essential retail services under one roof addresses a genuine modern need."
  },
  {
    name: "Practical Role in Harsh Climates",
    development:
      "In cities facing extreme summer heat or severe winters, climate-controlled shopping centres provide safe, accessible spaces that open streets cannot easily offer."
  },
  {
    name: "Consumer Protection and Standardised Facilities",
    development:
      "Established retail centres typically provide reliable refund policies, regulated food hygiene, wheelchair access, and organised security."
  },
  {
    name: "Scale of Entry-Level Employment",
    development:
      "Large complexes provide predictable shifts and structured training opportunities for students and first-time employees entering the workforce."
  },
  {
    name: "Transit-Integrated Urban Complexes",
    development:
      "In densely populated cities such as Singapore or Tokyo, shopping centres built directly above train stations can actually encourage public transit use."
  },
  {
    name: "Classroom Note on +ve Points",
    development:
      "Students who choose the POSITIVE opinion can build Body 1 around practical convenience and choice, and Body 2 around employment and indoor leisure facilities."
  }
];

export const FACULTY_DEEPER_SOLUTIONS: FacultyDeeperItem[] = [
  {
    name: "Local Economic Multiplier Effect",
    development:
      "Independent retailers tend to spend a higher share of their earnings with local suppliers and service providers, whereas national chains centralise profits elsewhere."
  },
  {
    name: "Decline of Traditional Public Centres",
    development:
      "Historic high streets serve civic and social roles beyond retail; when shops close, town centres often suffer from falling investment and reduced vitality."
  },
  {
    name: "Transport Patterns and Urban Planning",
    development:
      "Out-of-town retail complexes reinforce car-centred urban design, making it much harder for municipal authorities to encourage walking or public transit."
  },
  {
    name: "Behavioural Design and Unplanned Spending",
    development:
      "Store layouts, promotional displays, and extended browsing times are structured to turn focused errands into unplanned consumer purchases."
  },
  {
    name: "Energy Intensity and Retail Waste",
    development:
      "Maintaining uniform lighting and artificial climate control across vast interior spaces consumes significantly more energy while encouraging higher packaging waste."
  },
  {
    name: "Classroom Note on -ve Points",
    development:
      "Our 4-paragraph model essay takes the NEGATIVE opinion—using Local Economy & Independent Retailers for Body 1 and Private Vehicles & Unplanned Consumption for Body 2."
  }
];

/* ==========================================================================
   CAUSAL CHAINS (LOGICAL ARGUMENT DEVELOPMENT PATHS)
   ========================================================================== */
export const CAUSE_AND_EFFECT_CHAINS: CauseAndEffectChain[] = [
  {
    id: "chain-a",
    title: "Body 1 Chain (Opinion Reason 1): Large Shopping Centres → Harm to Independent Retailers & Town Centres",
    subtitle: "Body 1 • Local Economy & Community",
    steps: [
      "Consumers shift regular shopping from neighbourhood streets to large retail centres",
      "Large chains buy in bulk and offer prices small family businesses cannot match",
      "Customer numbers decline on traditional high streets and independent shops close",
      "Local employment diversity falls and towns lose their distinctive character"
    ]
  },
  {
    id: "chain-b",
    title: "Body 2 Chain (Opinion Reason 2): Out-of-Town Centres → Private Car Use & Unnecessary Consumption",
    subtitle: "Body 2 • Environment & Consumer Behaviour",
    steps: [
      "Large complexes are situated on city outskirts with extensive parking facilities",
      "Shoppers rely on private cars rather than walking, raising traffic and emissions",
      "Carefully planned commercial environments encourage unplanned spending",
      "Households face avoidable financial strain and higher packaging waste"
    ]
  }
];

/* ==========================================================================
   FUNCTIONAL DISCOURSE LINKERS (FORMAL IELTS OPINION ESSAY BANK)
   ========================================================================== */
export const USEFUL_LINKERS_BY_FUNCTION: FunctionalLinkerCategory[] = [
  {
    purpose: "Paraphrasing & Stating Your Opinion Clearly (Intro)",
    expressions: [
      "In recent years, an increasing number of consumers have chosen to… rather than…",
      "In my view, this is a largely negative development, as it… and encourages…",
      "I believe that this shift has predominantly negative consequences for both local economies and the environment."
    ]
  },
  {
    purpose: "Introducing Body 1 (Opinion — Main Reason 1)",
    expressions: [
      "The primary concern with this trend is its damaging impact on…",
      "Firstly, the growing dominance of large shopping centres undermines…",
      "As customer numbers steadily decline on traditional high streets, many independent businesses are forced to…"
    ]
  },
  {
    purpose: "Bridging Smoothly to Body 2 (Opinion — Main Reason 2)",
    expressions: [
      "In addition to these economic effects, the growing preference for… creates significant…",
      "Furthermore, the carefully planned commercial environment of modern malls often encourages…",
      "Because such complexes are frequently situated on the outskirts of cities,…"
    ]
  },
  {
    purpose: "Developing Cause and Consequence Formally",
    expressions: [
      "…which reduces local employment diversity and causes towns to lose their distinctive character.",
      "…leading to increased traffic congestion and carbon emissions.",
      "…generating avoidable financial strain and packaging waste."
    ]
  },
  {
    purpose: "Introducing Natural Academic Examples",
    expressions: [
      "In many parts of the United Kingdom, for example, the growth of… has contributed directly to…",
      "For instance, shoppers who visit a retail centre for a few essential goods frequently leave with…",
      "A clear illustration of this can be seen in…"
    ]
  },
  {
    purpose: "Measured Academic Qualification (Without Weakening Stance)",
    expressions: [
      "In conclusion, although large shopping centres may offer practical convenience, I believe that…",
      "While shopping complexes certainly provide convenience for some households, their wider consequences remain concerning.",
      "…causes lasting economic and environmental harm."
    ]
  },
  {
    purpose: "Concluding & Restating Your Opinion",
    expressions: [
      "In conclusion, although large shopping centres may offer…, I believe that the growing reliance on them is a negative development overall.",
      "Their tendency to undermine… while increasing… causes lasting economic and environmental harm.",
      "Overall, the long-term damage to local communities and the environment outweighs the convenience these centres provide."
    ]
  }
];

/* ==========================================================================
   MASTER TASK 2 DATA OBJECT — LARGE SHOPPING CENTRES (FORMAL 4-PARA OPINION)
   ========================================================================== */
export const TASK2_DATA: Task2Data = {
  id: "large-shopping-centres-malls-positive-or-negative",
  taskType: "Opinion Essay (Positive or Negative Development?)",
  title: "Large Shopping Centres and Malls: Positive or Negative Development?",
  questionText:
    "In recent years, the majority of consumers prefer to shop from large shopping centres or malls.\n\nIs this a positive or a negative development?",
  audioUrl: "",
  timingSeconds: 180,

  sampleIntro:
    "In recent years, an increasing number of consumers have chosen to make their purchases at large shopping centres rather than smaller neighbourhood stores. In my view, this is a largely negative development, as it harms independent local businesses and encourages excessive consumption alongside greater reliance on private vehicles.",

  sampleConclusion:
    "In conclusion, although large shopping centres may offer practical convenience, I believe that the growing reliance on them is a negative development overall. Their tendency to undermine independent local businesses while increasing car use and unnecessary consumption causes lasting economic and environmental harm.",

  recommendedPosition:
    "Follow the clear 4-Paragraph Opinion Structure: state your negative stance clearly in the Introduction, devote Body 1 to harm to independent local businesses and town centres, devote Body 2 to private car reliance, emissions, and unplanned consumption, and summarise both main points in the Conclusion.",

  strongestArgument:
    "Body 1 (Opinion — Main Reason 1): Large retail chains undercut family-owned businesses and weaken traditional town centres; Body 2 (Opinion — Main Reason 2): Out-of-town complexes increase car use, traffic emissions, unplanned spending, and packaging waste.",

  introPlanningPoints: [
    "Sentence 1: Paraphrase the prompt naturally and formally ('an increasing number of consumers have chosen to make their purchases at large shopping centres rather than smaller neighbourhood stores').",
    "Sentence 2: State your clear opinion directly and preview both body reasons ('In my view, this is a largely negative development, as it harms independent local businesses and encourages excessive consumption alongside greater reliance on private vehicles.')."
  ],

  conclusionPlanningPoints: [
    "Sentence 1: Briefly acknowledge practical convenience in a short clause ('although large shopping centres may offer practical convenience') and restate your opinion clearly ('I believe that the growing reliance on them is a negative development overall.').",
    "Sentence 2: Sum up BOTH Body 1 and Body 2 reasons in fresh formal wording ('undermine independent local businesses while increasing car use and unnecessary consumption')."
  ],

  classroomDiscussion: {
    question:
      "When most residents stop visiting local neighbourhood shops and buy almost everything at large shopping centres, what happens to the local economy, traffic levels, and spending habits?",
    followUps: [
      "Why do small family-owned shops struggle to match the prices offered by large retail chains?",
      "How does the location of large shopping centres on the outskirts of cities change how people travel?",
      "Why do shoppers frequently spend more money in a modern mall than they originally planned?"
    ],
    pedagogicalInsight:
      "In a 4-paragraph Positive or Negative essay, keep BOTH body paragraphs firmly on your opinion side (Body 1 = Economic & Community Harm; Body 2 = Environmental & Consumerism Harm) and maintain calm, natural formal academic language throughout."
  },

  workbookTopSix: [
    "Decline of Small, Independent Retailers",
    "Loss of Distinctive Character in Traditional Town Centres",
    "Reduced Local Employment Diversity & Economic Circulation",
    "Greater Reliance on Private Vehicles & Traffic Congestion",
    "Unplanned Spending & Excessive Consumption",
    "Avoidable Financial Strain & Packaging Waste"
  ],

  modelSentences: {
    positive:
      "The primary concern with this trend is its damaging impact on small, independent retailers and local economies.",
    balanced:
      "In addition to these economic effects, the growing preference for large shopping centres creates significant environmental and behavioural problems."
  },

  fiveMinutePlanningMap: {
    causes: [
      {
        id: "econ-1",
        label: "Independent shops forced to close",
        note: "Large chains buy in bulk and offer prices small traders cannot match."
      },
      {
        id: "econ-2",
        label: "Loss of local town character",
        note: "Traditional high streets decline and lose distinctive variety."
      },
      {
        id: "econ-3",
        label: "Reduced local employment diversity",
        note: "Corporate chains replace family-run shops and local suppliers."
      },
      {
        id: "econ-4",
        label: "Harder access for non-drivers",
        note: "Elderly and lower-income residents lose walkable local stores."
      }
    ],
    solutions: [
      {
        id: "env-1",
        label: "Greater reliance on private cars",
        note: "Out-of-town complexes with large car parks increase driving."
      },
      {
        id: "env-2",
        label: "Traffic congestion & emissions",
        note: "Concentrated car trips worsen air quality on surrounding roads."
      },
      {
        id: "env-3",
        label: "Unplanned spending habits",
        note: "Planned commercial layouts encourage buying unnecessary goods."
      },
      {
        id: "env-4",
        label: "Packaging waste & energy use",
        note: "Higher retail turnover and huge enclosed spaces raise waste and energy demand."
      }
    ],
    teachingRecommendation:
      "Follow the 4-Paragraph Opinion Format cleanly: INTRO (Paraphrase + Opinion), BODY 1 (On your opinion: 1st main reason + support + example), BODY 2 (On your opinion: 2nd main reason + support + example), CON (Sum-up all main points + restate opinion)."
  },

  causesIdeaBank: ADVANTAGES_IDEA_BANK,
  solutionsIdeaBank: DISADVANTAGES_IDEA_BANK,

  /* ==========================================================================
     4-PARAGRAPH MANDATORY OPINION ARCHITECTURE:
     - INTRO: Paraphrase the question + opinion
     - BODY 1: On your opinion side (1 main reason + supporting reasons + example)
     - BODY 2: On your opinion side (1 main reason + supporting reasons + example)
     - CON: Sum-up all main points + restate opinion
     ========================================================================== */
  bodyParagraphs: [
    {
      paraNumber: 1,
      side: "strong_opinion",
      title: "Body 1 (Opinion — Main Reason 1): Harm to Independent Retailers & Local Economies",
      theme: "Small Business Closures, Bulk Purchasing & High-Street Decline",
      mainReason:
        "The primary concern with this trend is its damaging impact on small, independent retailers and local economies.",
      supportingReasons:
        "Large shopping centres are typically dominated by national and multinational chains that can buy stock in bulk and offer lower prices than family-owned shops can afford to match. As customer numbers steadily decline on traditional high streets, many independent businesses are forced to close, which reduces local employment diversity and causes towns to lose their distinctive character.",
      example:
        "In many parts of the United Kingdom, for example, the growth of large out-of-town retail parks has contributed directly to widespread shop closures in historic town centres.",
      band9Snippet:
        "“As customer numbers steadily decline on traditional high streets, many independent businesses are forced to close, which reduces local employment diversity and causes towns to lose their distinctive character.”"
    },
    {
      paraNumber: 2,
      side: "strong_opinion",
      title: "Body 2 (Opinion — Main Reason 2): Environmental Strain & Unplanned Consumption",
      theme: "Private Vehicle Reliance, Emissions & Unnecessary Spending",
      mainReason:
        "In addition to these economic effects, the growing preference for large shopping centres creates significant environmental and behavioural problems.",
      supportingReasons:
        "Because such complexes are frequently situated on the outskirts of cities with extensive parking facilities, shoppers are far more likely to drive rather than walk or use public transport, leading to increased traffic congestion and carbon emissions. Furthermore, the carefully planned commercial environment of modern malls often encourages unplanned spending on unnecessary items.",
      example:
        "For instance, shoppers who visit a retail centre for a few essential goods frequently leave with additional clothing or household products, generating avoidable financial strain and packaging waste.",
      band9Snippet:
        "“Because such complexes are frequently situated on the outskirts of cities with extensive parking facilities, shoppers are far more likely to drive rather than walk or use public transport, leading to increased traffic congestion and carbon emissions.”"
    }
  ],

  // 18 Natural, Formal Band 9 Vocabulary Items for Shopping Centres & Consumerism
  vocabList: [
    {
      word: "Independent Retailers",
      definition: "Small, locally owned businesses that are not controlled by a large corporate chain.",
      phonetic: "/ˌɪn.dɪˈpen.dənt ˈriː.teɪ.ləz/",
      term: "Independent Retailers",
      meaning: "Small neighbourhood shops owned and run by local people rather than big companies.",
      example: "The shift towards large shopping centres has a damaging impact on small, independent retailers.",
      sampleSentence: "The shift towards large shopping centres has a damaging impact on small, independent retailers.",
      collocations: ["small, independent retailers", "family-owned shops", "local businesses"]
    },
    {
      word: "Multinational Chains",
      definition: "Large retail corporations operating identical branches across multiple regions or countries.",
      phonetic: "/ˌmʌl.tiˈnæʃ.ən.əl tʃeɪnz/",
      term: "Multinational Chains",
      meaning: "Very large brand-name companies with stores in many cities and countries.",
      example: "Large shopping centres are typically dominated by national and multinational chains.",
      sampleSentence: "Large shopping centres are typically dominated by national and multinational chains.",
      collocations: ["national and multinational chains", "major retail chains", "corporate retailers"]
    },
    {
      word: "Buy Stock in Bulk",
      definition: "To purchase goods in very large quantities in order to secure lower unit costs.",
      phonetic: "/baɪ stɒk ɪn bʌlk/",
      term: "Buy Stock in Bulk",
      meaning: "Buy huge quantities of products at once to get cheaper prices from suppliers.",
      example: "Large chains can buy stock in bulk and offer lower prices than small shops can match.",
      sampleSentence: "Large chains can buy stock in bulk and offer lower prices than small shops can match.",
      collocations: ["buy stock in bulk", "lower unit costs", "competitive pricing"]
    },
    {
      word: "Traditional High Streets",
      definition: "Main town-centre shopping roads lined with local shops, cafés, and community services.",
      phonetic: "/trəˈdɪʃ.ən.əl haɪ striːts/",
      term: "Traditional High Streets",
      meaning: "The main local shopping streets in the centre of a town or city.",
      example: "Customer numbers steadily decline on traditional high streets when large retail parks open nearby.",
      sampleSentence: "Customer numbers steadily decline on traditional high streets when large retail parks open nearby.",
      collocations: ["traditional high streets", "historic town centres", "neighbourhood stores"]
    },
    {
      word: "Employment Diversity",
      definition: "The presence of a healthy variety of job types and independent business owners in an area.",
      phonetic: "/ɪmˈplɔɪ.mənt daɪˈvɜː.sə.ti/",
      term: "Employment Diversity",
      meaning: "Having many different kinds of jobs and small employers rather than only a few big firms.",
      example: "Widespread shop closures reduce local employment diversity and weaken regional economies.",
      sampleSentence: "Widespread shop closures reduce local employment diversity and weaken regional economies.",
      collocations: ["local employment diversity", "regional employment", "economic resilience"]
    },
    {
      word: "Distinctive Character",
      definition: "The unique local atmosphere, architecture, and variety of shops that make a town memorable.",
      phonetic: "/dɪˈstɪŋk.tɪv ˈkær.ək.tər/",
      term: "Distinctive Character",
      meaning: "The special local personality that makes one town feel different from another.",
      example: "Replacing local shops with identical chains causes towns to lose their distinctive character.",
      sampleSentence: "Replacing local shops with identical chains causes towns to lose their distinctive character.",
      collocations: ["lose their distinctive character", "local identity", "commercial uniformity"]
    },
    {
      word: "Out-of-Town Retail Parks",
      definition: "Large commercial shopping developments constructed outside central urban districts.",
      phonetic: "/aʊt əv taʊn ˈriː.teɪl pɑːks/",
      term: "Out-of-Town Retail Parks",
      meaning: "Big shopping developments built outside the main town centre with large car parks.",
      example: "The growth of out-of-town retail parks has contributed directly to shop closures downtown.",
      sampleSentence: "The growth of out-of-town retail parks has contributed directly to shop closures downtown.",
      collocations: ["out-of-town retail parks", "major retail complexes", "suburban developments"]
    },
    {
      word: "Widespread Shop Closures",
      definition: "The permanent shutting down of numerous businesses across a district or town.",
      phonetic: "/ˈwaɪd.spred ʃɒp ˈkləʊ.ʒəz/",
      term: "Widespread Shop Closures",
      meaning: "Many shops across a street or town closing down permanently.",
      example: "Rising competition from large malls has led to widespread shop closures in historic centres.",
      sampleSentence: "Rising competition from large malls has led to widespread shop closures in historic centres.",
      collocations: ["widespread shop closures", "forced to close", "commercial decline"]
    },
    {
      word: "Outskirts of Cities",
      definition: "The outer residential or commercial edges located far from the central urban core.",
      phonetic: "/ˈaʊt.skɜːts əv ˈsɪt.iz/",
      term: "Outskirts of Cities",
      meaning: "The outer edge of a city, away from the walkable downtown centre.",
      example: "Large shopping centres are frequently situated on the outskirts of cities.",
      sampleSentence: "Large shopping centres are frequently situated on the outskirts of cities.",
      collocations: ["situated on the outskirts of cities", "outer urban areas", "extensive parking facilities"]
    },
    {
      word: "Reliance on Private Vehicles",
      definition: "Dependence on personal cars rather than walking, cycling, or public transit for daily travel.",
      phonetic: "/rɪˈlaɪ.əns ɒn ˈpraɪ.vət ˈviː.ə.kəlz/",
      term: "Reliance on Private Vehicles",
      meaning: "Depending heavily on driving personal cars instead of walking or taking buses.",
      example: "Out-of-town shopping centres encourage greater reliance on private vehicles.",
      sampleSentence: "Out-of-town shopping centres encourage greater reliance on private vehicles.",
      collocations: ["greater reliance on private vehicles", "public transport", "car use"]
    },
    {
      word: "Traffic Congestion",
      definition: "Heavy road crowding that slows vehicles down and increases fuel use and exhaust emissions.",
      phonetic: "/ˈtræf.ɪk kənˈdʒes.tʃən/",
      term: "Traffic Congestion",
      meaning: "Busy, slow-moving road traffic caused by too many vehicles travelling to the same place.",
      example: "Driving to large shopping complexes leads to increased traffic congestion and carbon emissions.",
      sampleSentence: "Driving to large shopping complexes leads to increased traffic congestion and carbon emissions.",
      collocations: ["increased traffic congestion", "carbon emissions", "urban air quality"]
    },
    {
      word: "Commercial Environment",
      definition: "A space intentionally organised around retail displays, promotions, and consumer spending.",
      phonetic: "/kəˈmɜː.ʃəl ɪnˈvaɪ.rən.mənt/",
      term: "Commercial Environment",
      meaning: "An indoor space designed specifically to attract attention and encourage shopping.",
      example: "The carefully planned commercial environment of modern malls encourages unplanned spending.",
      sampleSentence: "The carefully planned commercial environment of modern malls encourages unplanned spending.",
      collocations: ["carefully planned commercial environment", "retail setting", "promotional displays"]
    },
    {
      word: "Unplanned Spending",
      definition: "Purchasing extra items that a consumer had not intended to buy before entering a store.",
      phonetic: "/ʌnˈplænd ˈspen.dɪŋ/",
      term: "Unplanned Spending",
      meaning: "Buying extra things on the spot that you did not actually plan to buy.",
      example: "Modern malls often encourage unplanned spending on unnecessary items.",
      sampleSentence: "Modern malls often encourage unplanned spending on unnecessary items.",
      collocations: ["encourage unplanned spending", "unnecessary items", "excessive consumption"]
    },
    {
      word: "Essential Goods",
      definition: "Basic everyday necessities such as food, medicine, and core household supplies.",
      phonetic: "/ɪˈsen.ʃəl ɡʊdz/",
      term: "Essential Goods",
      meaning: "Everyday items people genuinely need to buy, such as groceries or basic supplies.",
      example: "Shoppers visiting a mall for a few essential goods often leave with extra products.",
      sampleSentence: "Shoppers visiting a mall for a few essential goods often leave with extra products.",
      collocations: ["essential goods", "daily essentials", "non-essential purchases"]
    },
    {
      word: "Financial Strain",
      definition: "Budgetary pressure or difficulty caused by spending beyond comfortable household limits.",
      phonetic: "/faɪˈnæn.ʃəl streɪn/",
      term: "Financial Strain",
      meaning: "Money stress caused by buying too many extra items.",
      example: "Frequent unplanned purchases can generate avoidable financial strain for families.",
      sampleSentence: "Frequent unplanned purchases can generate avoidable financial strain for families.",
      collocations: ["avoidable financial strain", "household budgets", "unnecessary expenditure"]
    },
    {
      word: "Packaging Waste",
      definition: "Discarded plastic wrapping, boxes, and retail bags resulting from high-volume purchases.",
      phonetic: "/ˈpæk.ɪ.dʒɪŋ weɪst/",
      term: "Packaging Waste",
      meaning: "Throwaway bags, boxes, and plastic wrappers produced by frequent shopping.",
      example: "Excessive retail consumption generates avoidable financial strain and packaging waste.",
      sampleSentence: "Excessive retail consumption generates avoidable financial strain and packaging waste.",
      collocations: ["packaging waste", "environmental harm", "municipal waste"]
    },
    {
      word: "Practical Convenience",
      definition: "The straightforward everyday ease of completing several tasks efficiently in one place.",
      phonetic: "/ˈpræk.tɪ.kəl kənˈviː.ni.əns/",
      term: "Practical Convenience",
      meaning: "The real everyday usefulness of finding many different shops in one building.",
      example: "Although large shopping centres offer practical convenience, their wider effects are negative.",
      sampleSentence: "Although large shopping centres offer practical convenience, their wider effects are negative.",
      collocations: ["practical convenience", "single location", "overall impact"]
    },
    {
      word: "Undermine Local Businesses",
      definition: "To gradually weaken the competitiveness and long-term survival of neighbourhood shops.",
      phonetic: "/ˌʌn.dəˈmaɪn ˈləʊ.kəl ˈbɪz.nə.sɪz/",
      term: "Undermine Local Businesses",
      meaning: "Slowly weaken small local shops so it becomes very hard for them to survive.",
      example: "Large retail complexes tend to undermine independent local businesses over time.",
      sampleSentence: "Large retail complexes tend to undermine independent local businesses over time.",
      collocations: ["undermine independent local businesses", "damaging impact", "economic harm"]
    }
  ],

  vocabHunt: [
    "independent retailers",
    "multinational chains",
    "buy stock in bulk",
    "traditional high streets",
    "employment diversity",
    "distinctive character",
    "out-of-town retail parks",
    "widespread shop closures",
    "outskirts of cities",
    "reliance on private vehicles",
    "traffic congestion",
    "commercial environment",
    "unplanned spending",
    "essential goods",
    "financial strain",
    "packaging waste",
    "practical convenience",
    "undermine local businesses"
  ],

  connectorsTier: {
    sTier: [
      "In my view, this is a largely negative development, as it…",
      "The primary concern with this trend is its damaging impact on…",
      "In addition to these economic effects, the growing preference for… creates…",
      "In conclusion, although large shopping centres may offer practical convenience, I believe…"
    ],
    aTier: [
      "As customer numbers steadily decline on traditional high streets,…",
      "Because such complexes are frequently situated on the outskirts of cities,…",
      "Furthermore, the carefully planned commercial environment of modern malls often encourages…",
      "…which reduces local employment diversity and causes towns to lose their distinctive character."
    ],
    bTier: [
      "In many parts of the United Kingdom, for example, the growth of…",
      "For instance, shoppers who visit a retail centre for a few essential goods frequently leave with…",
      "…leading to increased traffic congestion and carbon emissions."
    ]
  },

  strategicLinkers: [
    {
      zone: "Zone 1: Introduction — Formal Paraphrase + Clear Opinion",
      badge: "Opening Stance",
      placementRule:
        "Paraphrase the consumer trend in clean formal English in Sentence 1, then state your clear opinion and preview BOTH Body 1 & Body 2 reasons in Sentence 2.",
      items: [
        {
          phrase: "In recent years, an increasing number of consumers have chosen to… rather than…",
          functionDesc: "Natural, formal IELTS paraphrase avoiding clumsy or forced vocabulary.",
          example:
            "In recent years, an increasing number of consumers have chosen to make their purchases at large shopping centres rather than smaller neighbourhood stores."
        },
        {
          phrase: "In my view, this is a largely negative development, as it… and encourages…",
          functionDesc: "Direct, authoritative academic thesis stating your exact opinion and two main reasons.",
          example:
            "In my view, this is a largely negative development, as it harms independent local businesses and encourages excessive consumption alongside greater reliance on private vehicles."
        }
      ]
    },
    {
      zone: "Zone 2: Body 1 — Opinion Reason 1 (Local Businesses & Town Centres)",
      badge: "Opinion Pillar 1",
      placementRule:
        "Open with a clear formal topic sentence, explain the economic mechanism (bulk purchasing → lower prices → shop closures), and anchor with a realistic example.",
      items: [
        {
          phrase: "The primary concern with this trend is its damaging impact on…",
          functionDesc: "Measured, formal academic topic sentence for Body Paragraph 1.",
          example:
            "The primary concern with this trend is its damaging impact on small, independent retailers and local economies."
        },
        {
          phrase: "As customer numbers steadily decline on…, many independent businesses are forced to…",
          functionDesc: "Natural cause-and-effect sentence connecting mall growth to local decline.",
          example:
            "As customer numbers steadily decline on traditional high streets, many independent businesses are forced to close, which reduces local employment diversity and causes towns to lose their distinctive character."
        }
      ]
    },
    {
      zone: "Zone 3: Body 2 — Opinion Reason 2 (Environment & Unplanned Spending)",
      badge: "Opinion Pillar 2",
      placementRule:
        "Use a smooth retrospective transition ('In addition to these economic effects,') to link Body 1 to Body 2, then develop transport emissions and unplanned consumption.",
      items: [
        {
          phrase: "In addition to these economic effects, the growing preference for… creates significant…",
          functionDesc: "Band 9 cohesive bridge connecting Body 1's economic point to Body 2's environmental & behavioural point.",
          example:
            "In addition to these economic effects, the growing preference for large shopping centres creates significant environmental and behavioural problems."
        },
        {
          phrase: "Furthermore, the carefully planned commercial environment of modern malls often encourages…",
          functionDesc: "Clean formal addition moving from transport emissions to consumer spending habits.",
          example:
            "Furthermore, the carefully planned commercial environment of modern malls often encourages unplanned spending on unnecessary items."
        }
      ]
    },
    {
      zone: "Zone 4: Concrete Academic Examples (Bodies 1 & 2)",
      badge: "Natural Evidence",
      placementRule:
        "Keep examples realistic, specific, and understated—avoid exaggerated claims or informal language.",
      items: [
        {
          phrase: "In many parts of the United Kingdom, for example, the growth of… has contributed directly to…",
          functionDesc: "Authentic, formal real-world example illustrating Body 1.",
          example:
            "In many parts of the United Kingdom, for example, the growth of large out-of-town retail parks has contributed directly to widespread shop closures in historic town centres."
        },
        {
          phrase: "For instance, shoppers who visit a retail centre for a few essential goods frequently leave with…",
          functionDesc: "Clear everyday illustration supporting Body 2's consumption point.",
          example:
            "For instance, shoppers who visit a retail centre for a few essential goods frequently leave with additional clothing or household products, generating avoidable financial strain and packaging waste."
        }
      ]
    },
    {
      zone: "Zone 5: Conclusion — Sum-Up All Main Points + Restate Opinion",
      badge: "Final Verdict",
      placementRule:
        "Keep the conclusion concise and formal: briefly note practical convenience, restate your negative verdict, and sum up both main points cleanly.",
      items: [
        {
          phrase: "In conclusion, although large shopping centres may offer…, I believe that…",
          functionDesc: "Measured academic closing sentence reaffirming your opinion.",
          example:
            "In conclusion, although large shopping centres may offer practical convenience, I believe that the growing reliance on them is a negative development overall."
        },
        {
          phrase: "Their tendency to undermine… while increasing… causes lasting economic and environmental harm.",
          functionDesc: "Clean final summary uniting Body 1 and Body 2 without repeating exact wording.",
          example:
            "Their tendency to undermine independent local businesses while increasing car use and unnecessary consumption causes lasting economic and environmental harm."
        }
      ]
    }
  ],

  // 14 Natural Formal Academic Collocations
  powerExpressions: [
    {
      expression: "Make their purchases at",
      meaning: "Formal academic alternative to 'buy things from' or 'shop at'.",
      example: "More consumers now choose to make their purchases at large shopping centres."
    },
    {
      expression: "Damaging impact on",
      meaning: "Clear, formal way to introduce a serious negative consequence.",
      example: "The primary concern is its damaging impact on small, independent retailers."
    },
    {
      expression: "Buy stock in bulk",
      meaning: "Purchase inventory in large quantities to lower unit costs.",
      example: "Multinational chains can buy stock in bulk and undercut smaller shops."
    },
    {
      expression: "Traditional high streets",
      meaning: "Historic central streets lined with neighbourhood retail shops.",
      example: "Customer numbers steadily decline on traditional high streets."
    },
    {
      expression: "Local employment diversity",
      meaning: "A varied mix of local employers and independent business owners.",
      example: "Shop closures reduce local employment diversity across smaller towns."
    },
    {
      expression: "Distinctive character",
      meaning: "The authentic local identity and variety of a town or district.",
      example: "Standardised chains can cause historic towns to lose their distinctive character."
    },
    {
      expression: "Out-of-town retail parks",
      meaning: "Large shopping developments constructed outside central urban zones.",
      example: "Out-of-town retail parks have contributed to closures in historic town centres."
    },
    {
      expression: "Situated on the outskirts of cities",
      meaning: "Located along the outer boundary of a city rather than in walkable centres.",
      example: "Because such complexes are situated on the outskirts of cities, more people drive."
    },
    {
      expression: "Extensive parking facilities",
      meaning: "Large car parks designed to accommodate thousands of private vehicles.",
      example: "Extensive parking facilities encourage shoppers to rely on private cars."
    },
    {
      expression: "Reliance on private vehicles",
      meaning: "Dependence on personal cars instead of walking or public transport.",
      example: "Out-of-town malls increase reliance on private vehicles and raise emissions."
    },
    {
      expression: "Carefully planned commercial environment",
      meaning: "An interior retail layout structured to encourage longer browsing and higher spending.",
      example: "The carefully planned commercial environment of modern malls encourages unplanned spending."
    },
    {
      expression: "Unplanned spending",
      meaning: "Buying extra goods that were not part of a shopper's original intention.",
      example: "Promotional displays inside shopping centres frequently lead to unplanned spending."
    },
    {
      expression: "Avoidable financial strain",
      meaning: "Unnecessary pressure on household budgets caused by buying extra items.",
      example: "Repeated impulse shopping creates avoidable financial strain and packaging waste."
    },
    {
      expression: "Practical convenience",
      meaning: "The everyday ease of accessing several stores in one location.",
      example: "Although shopping centres offer practical convenience, their wider effects are negative."
    }
  ],

  // 4 Guided Brainstorm Cards (Aligned with 4-Paragraph Opinion Format)
  brainstormCards: [
    {
      id: "card-1",
      stepNum: 1,
      badge: "Body 1 • Opinion Reason 1 (Local Economy)",
      title: "How Do Large Shopping Centres Affect Small Local Businesses?",
      question:
        "Why do small, independent shops struggle to survive when most consumers shift to large shopping centres?",
      thinkingLens:
        "Trace the formal chain: national chains buy stock in bulk → lower prices → falling high-street footfall → shop closures & loss of local character.",
      selfCheck:
        "Did you use formal phrases like 'independent retailers', 'buy stock in bulk', 'employment diversity', and 'distinctive character'?",
      idea:
        "National and multinational chains inside shopping centres buy stock in bulk at prices family-owned shops cannot match, forcing independent businesses to close and reducing local employment diversity.",
      promptInsight:
        "Forms Body Paragraph 1 (Opinion Reason 1) in clean, formal IELTS academic English.",
      collocations: ["independent retailers", "buy stock in bulk", "widespread shop closures"],
      example:
        "The growth of out-of-town retail parks in the United Kingdom contributing to shop closures in historic town centres."
    },
    {
      id: "card-2",
      stepNum: 2,
      badge: "Body 2a • Opinion Reason 2 (Transport & Emissions)",
      title: "Why Do Large Shopping Centres Increase Environmental Harm?",
      question:
        "How does the location of modern shopping complexes influence how consumers travel?",
      thinkingLens:
        "Focus on urban location: built on the outskirts of cities + extensive parking facilities → driving instead of walking or public transport → traffic congestion & carbon emissions.",
      selfCheck:
        "Did you connect 'outskirts of cities' → 'reliance on private vehicles' → 'traffic congestion and carbon emissions'?",
      idea:
        "Because large shopping complexes are frequently situated on the outskirts of cities with extensive parking facilities, shoppers drive rather than walk or use public transport, increasing traffic congestion and carbon emissions.",
      promptInsight:
        "Opens Body Paragraph 2 (Opinion Reason 2) with clear, formal environmental reasoning.",
      collocations: ["outskirts of cities", "reliance on private vehicles", "carbon emissions"],
      example:
        "Heavy weekend vehicle flows around suburban shopping centres worsening local air quality."
    },
    {
      id: "card-3",
      stepNum: 3,
      badge: "Body 2b • Opinion Reason 2 (Consumer Behaviour)",
      title: "How Does the Mall Environment Affect Consumer Spending Habits?",
      question:
        "Why do people often buy more than they need when visiting a large shopping centre?",
      thinkingLens:
        "Connect the commercial environment → unplanned spending on unnecessary goods → avoidable financial strain + packaging waste.",
      selfCheck:
        "Did you avoid informal slang and use formal phrases like 'commercial environment', 'unplanned spending', and 'packaging waste'?",
      idea:
        "The carefully planned commercial environment of modern malls encourages unplanned spending on unnecessary items, generating avoidable financial strain for households and additional packaging waste.",
      promptInsight:
        "Completes Body Paragraph 2 cleanly with a natural everyday example.",
      collocations: ["commercial environment", "unplanned spending", "financial strain"],
      example:
        "Shoppers visiting for a few essential goods leaving with extra clothing or household products."
    },
    {
      id: "card-4",
      stepNum: 4,
      badge: "Tone & Format • Formal 4-Paragraph Precision",
      title: "How Do We Keep the Essay Natural, Formal, and Clear in 4 Paragraphs?",
      question:
        "What makes an IELTS opinion essay sound authentically Band 9 rather than mechanical or informal?",
      thinkingLens:
        "Use natural formal phrasing (avoid journalistic buzzwords), state your opinion clearly in Intro, keep BOTH Body 1 and Body 2 on your opinion side, and sum up cleanly in Conclusion.",
      selfCheck:
        "Did you check that Intro has Paraphrase + Opinion, Body 1 & Body 2 both support your opinion, and Conclusion sums up + restates?",
      idea:
        "Use understated, accurate formal English across 4 well-balanced paragraphs: Intro (paraphrase + opinion), Body 1 (local economy), Body 2 (environment & spending), and Conclusion (summary + restatement).",
      promptInsight:
        "Matches the exact 4-paragraph mandatory format with natural, examiner-ready academic style.",
      collocations: ["largely negative development", "damaging impact", "practical convenience"],
      example:
        "Replacing journalistic buzzwords like 'mega-malls' or 'clone towns' with 'large shopping centres' and 'loss of distinctive character'."
    }
  ],

  fluidVocab: [
    {
      word: "Independent retailers",
      pos: "noun phrase",
      meaning: "Small, locally owned businesses operating independently of major corporate chains.",
      naturalCollocation: "damaging impact on small, independent retailers",
      organicExample:
        "The primary concern with this trend is its damaging impact on small, independent retailers and local economies.",
      mechanicalPitfall:
        "Avoid informal or exaggerated wording like 'big malls crush little mom-and-pop shops'; 'small, independent retailers' is calm and strictly formal.",
      examinerInsight: "Natural, precise academic phrasing that fits seamlessly into Body 1."
    },
    {
      word: "Distinctive character",
      pos: "noun phrase",
      meaning: "The authentic local identity, heritage, and commercial variety of a town or neighbourhood.",
      naturalCollocation: "cause towns to lose their distinctive character",
      organicExample:
        "Widespread shop closures reduce local employment diversity and cause towns to lose their distinctive character.",
      mechanicalPitfall:
        "Avoid journalistic slang such as 'clone towns'; 'lose their distinctive character' maintains genuine IELTS academic register.",
      examinerInsight: "Elevates Body 1 without sounding forced or memorised."
    },
    {
      word: "Reliance on private vehicles",
      pos: "noun phrase",
      meaning: "Dependence on personal cars rather than walking or public transport for regular errands.",
      naturalCollocation: "greater reliance on private vehicles",
      organicExample:
        "This shift harms independent local businesses and encourages excessive consumption alongside greater reliance on private vehicles.",
      mechanicalPitfall:
        "Avoid awkward hyphenated chains like 'car-dependent overconsumption'; natural noun phrases read far more fluently.",
      examinerInsight: "Clear, formal phrasing ideal for both the Introduction and Body 2."
    },
    {
      word: "Unplanned spending",
      pos: "noun phrase",
      meaning: "Purchasing additional items beyond what a consumer originally intended to buy.",
      naturalCollocation: "encourage unplanned spending on unnecessary items",
      organicExample:
        "Furthermore, the carefully planned commercial environment of modern malls often encourages unplanned spending on unnecessary items.",
      mechanicalPitfall:
        "Avoid dramatic exaggerations like 'mountains of useless junk'; 'unplanned spending on unnecessary items' is measured and formal.",
      examinerInsight: "Demonstrates controlled, natural lexical precision in Body 2."
    }
  ],

  consequences: [
    {
      type: "negative",
      title: "Body 1 (Opinion Reason 1): Decline of Independent Retailers",
      category: "standard",
      desc: "National chains buy stock in bulk and undercut family-owned shops, leading to shop closures and reduced local employment diversity.",
      example: "The growth of out-of-town retail parks in the United Kingdom contributing to closures in historic town centres.",
      level: "Body 1 (On Your Opinion Side)",
      simpleTakeaway: "Large shopping centres weaken local economies and cause towns to lose their distinctive character.",
      collocation: "independent retailers"
    },
    {
      type: "negative",
      title: "Body 2a (Opinion Reason 2): Greater Reliance on Private Vehicles",
      category: "standard",
      desc: "Shopping centres situated on city outskirts with extensive parking encourage driving over walking or public transit.",
      example: "Increased traffic congestion and carbon emissions around major suburban retail centres.",
      level: "Body 2 (On Your Opinion Side)",
      simpleTakeaway: "Out-of-town shopping patterns raise emissions and traffic congestion.",
      collocation: "reliance on private vehicles"
    },
    {
      type: "negative",
      title: "Body 2b (Opinion Reason 2): Unplanned Spending & Waste",
      category: "standard",
      desc: "Carefully planned commercial environments encourage consumers to purchase extra non-essential items.",
      example: "Shoppers visiting for essential goods leaving with extra clothing or household products, adding financial strain and packaging waste.",
      level: "Body 2 (On Your Opinion Side)",
      simpleTakeaway: "Modern retail complexes encourage excessive consumption and avoidable waste.",
      collocation: "unplanned spending"
    }
  ],

  evaluationArguments: [
    {
      type: "argument",
      title: "Economic Impact on Small Businesses and Town Centres",
      reason: "Multinational chains buy stock in bulk and charge prices that small family-owned businesses cannot match.",
      development:
        "As customer numbers fall on traditional high streets, independent shops close, reducing employment diversity and local character.",
      example: "Out-of-town retail parks contributing to widespread shop closures in historic British town centres.",
      level: "Body 1 (On Your Opinion Side)",
      simpleTakeaway: "A clear, formal economic argument anchoring Body Paragraph 1.",
      collocation: "widespread shop closures"
    },
    {
      type: "argument",
      title: "Environmental Impact of Out-of-Town Car Travel",
      reason: "Complexes situated on the outskirts of cities with extensive parking encourage private car journeys.",
      development:
        "Replacing walkable local errands with car travel increases traffic congestion and carbon emissions.",
      example: "Concentrated private vehicle traffic around suburban retail centres during peak periods.",
      level: "Body 2 (On Your Opinion Side)",
      simpleTakeaway: "Connects retail geography directly to measurable environmental harm.",
      collocation: "traffic congestion"
    },
    {
      type: "argument",
      title: "Behavioural Impact: Unplanned Spending and Waste",
      reason: "Carefully planned commercial environments encourage shoppers to browse longer and buy unnecessary items.",
      development:
        "Purchasing extra non-essential goods creates avoidable financial strain for households and additional packaging waste.",
      example: "Shoppers visiting for essential goods leaving with extra clothing or household items.",
      level: "Body 2 (On Your Opinion Side)",
      simpleTakeaway: "Pairs naturally with transport emissions to give Body 2 rich academic depth.",
      collocation: "avoidable financial strain"
    }
  ],

  facultyAngles: [
    {
      type: "positive",
      title: "Keep Vocabulary Natural, Formal, and Unforced",
      development:
        "IELTS examiners penalise mechanical, memorised buzzwords and informal journalistic clichés ('mega-malls', 'clone towns', 'mountains of waste'). Clear, natural formal collocations ('independent retailers', 'widespread shop closures', 'unplanned spending') consistently achieve Band 8–9."
    },
    {
      type: "negative",
      title: "4-Paragraph Opinion Discipline: Stay Firmly on Your Side",
      development:
        "With Body 1 and Body 2 both supporting your opinion, your position remains crystal clear throughout. A brief clause in the Conclusion ('although large shopping centres may offer practical convenience') shows measured judgement without needing a separate counter-argument paragraph."
    }
  ],

  causeAndEffectChains: CAUSE_AND_EFFECT_CHAINS,
  facultyDeeperProblems: FACULTY_DEEPER_PROBLEMS,
  facultyDeeperSolutions: FACULTY_DEEPER_SOLUTIONS,
  usefulLinkersByFunction: USEFUL_LINKERS_BY_FUNCTION,

  smartboardBrainstormMap: {
    title: "Large Shopping Centres: Positive (+ve) vs Negative (-ve) Points",
    problems: [
      "Practical convenience of buying multiple goods in one place",
      "Comfortable, temperature-controlled indoor environment",
      "Wider selection of brands and competitive bulk pricing",
      "Large-scale retail, food-service, and entry-level jobs",
      "Integrated dining, cinema, and family leisure spaces",
      "Dedicated parking and organised transport access"
    ],
    solutions: [
      "Small independent retailers struggle against bulk pricing",
      "Widespread shop closures and loss of town character",
      "Complexes on city outskirts increase private car use & emissions",
      "Commercial environments encourage unplanned spending",
      "Higher packaging waste and heavy building electricity use",
      "Reduced walkable access for elderly & non-driving residents"
    ],
    centralMessage:
      "Choose ONE clear stance (+ve OR -ve) and use TWO strong points from that side for Body 1 and Body 2. (Our model essay argues the Negative side: local business decline + car use & unplanned consumption.)"
  },

  fiveMinuteClassroomChallenge: {
    questions: [
      "Why do small, independent retailers struggle to compete with multinational chains inside large shopping centres?",
      "What happens to traditional high streets and local employment diversity when neighbourhood shops close?",
      "How does building large shopping centres on the outskirts of cities affect transport choices and emissions?",
      "Why do shoppers frequently spend more on unnecessary items inside modern malls, and what problems does this cause?"
    ],
    discussionQuestion:
      "Although large shopping centres offer practical convenience, do their economic and environmental consequences make this trend largely negative overall?",
    discussionContext:
      "Trains students to write a natural, formal 4-paragraph opinion essay: Intro (paraphrase + opinion), Body 1 (opinion reason 1), Body 2 (opinion reason 2), and Conclusion (summary + restatement)."
  },

  teachingRecommendation: {
    bestProblems:
      "Body 1 (On Your Opinion — Reason 1): Multinational chains buy stock in bulk, undercutting family-owned shops and causing shop closures, lower employment diversity, and loss of local character (UK out-of-town retail parks example)",
    bestSolutions:
      "Body 2 (On Your Opinion — Reason 2): Complexes on city outskirts increase private vehicle reliance, traffic congestion, and emissions, while planned commercial environments encourage unplanned spending, financial strain, and packaging waste",
    recyclingVsReducingDistinction:
      "Use natural, formal IELTS academic English throughout—avoid journalistic slang or mechanically stuffed idioms, and keep both Body 1 and Body 2 focused squarely on your opinion."
  }
};
