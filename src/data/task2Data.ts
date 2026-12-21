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
   STUDENT IDEA BANK: VIEW 1 — MANAGERS ONLY (TOP-DOWN DECISION-MAKING)
   ========================================================================== */
export const ADVANTAGES_IDEA_BANK: IdeaBankItem[] = [
  {
    id: "view1-1",
    badge: "View 1 • 01 · Speed & Decisive Action",
    title: "Faster Decisions Without Endless Committee Delays",
    mainIdea:
      "Concentrating decision-making authority in the hands of managers allows organisations to act swiftly without time-consuming debates across large teams.",
    supportingReason:
      "In fast-moving industries or sudden market downturns, waiting for consensus from hundreds of staff can cause costly paralysis and missed opportunities.",
    example:
      "During sudden supply-chain disruptions or emergency budget cuts, rapid executive decisions keep operations running and protect jobs across the company.",
    collocations: ["top-down management", "decisive action", "costly paralysis"]
  },
  {
    id: "view1-2",
    badge: "View 1 • 02 · Strategic Expertise & Big-Picture Vision",
    title: "Broader Financial Visibility and Executive Experience",
    mainIdea:
      "Senior managers generally hold years of leadership experience and a bird's-eye view of budgets, market rivals, and long-term corporate strategy.",
    supportingReason:
      "Junior staff naturally focus on their own department's daily tasks and may lack the financial data needed to weigh company-wide trade-offs objectively.",
    example:
      "Decisions on international expansion, acquisitions, or capital investment require financial oversight that only senior executives and board members possess.",
    collocations: ["bird's-eye understanding", "strategic consistency", "financial visibility"]
  },
  {
    id: "view1-3",
    badge: "View 1 • 03 · Clear Accountability",
    title: "Unambiguous Responsibility When Outcomes Go Wrong",
    mainIdea:
      "When managers alone make key calls, lines of accountability remain crystal clear if a policy succeeds or fails.",
    supportingReason:
      "Group decision-making often dilutes responsibility—making it easy for departments to shift blame onto one another after an unsuccessful launch.",
    example:
      "Boards and shareholders hold chief executives directly accountable for quarterly performance, ensuring disciplined risk assessment before approving plans.",
    collocations: ["clear accountability", "ultimate responsibility", "risk assessment"]
  },
  {
    id: "view1-4",
    badge: "View 1 • 04 · Confidentiality & Commercial Security",
    title: "Protecting Sensitive Trade Secrets and Financial Plans",
    mainIdea:
      "Limiting strategic discussions to senior management prevents premature leaks of confidential mergers, pricing changes, or product prototypes.",
    supportingReason:
      "Sharing sensitive commercial data with the entire workforce raises the risk of accidental leaks to competitors or panic over unfinalised proposals.",
    example:
      "Technology firms restrict unannounced product designs and merger negotiations strictly to senior leadership until official public launches.",
    collocations: ["confidential information", "commercial sensitivity", "premature leaks"]
  },
  {
    id: "view1-5",
    badge: "View 1 • 05 · Managing Unpopular Yet Necessary Calls",
    title: "Making Objective Tough Choices Without Bias",
    mainIdea:
      "Managers are better positioned to make painful but necessary decisions—such as restructuring or trimming underperforming divisions—objectively.",
    supportingReason:
      "Employees directly affected by cost-cutting or shift changes inevitably face personal conflicts of interest that prevent impartial judgement.",
    example:
      "Closing an unprofitable regional branch to save the wider firm is rarely voted for by local staff, yet executive leadership must act to preserve survival.",
    collocations: ["impartial judgement", "corporate restructuring", "difficult calls"]
  },
  {
    id: "view1-6",
    badge: "View 1 • 06 · Unified Brand & Direction",
    title: "Consistent Vision Across Large Multinational Teams",
    mainIdea:
      "Centralised leadership keeps thousands of employees aligned behind one coherent company mission rather than pulling in conflicting directions.",
    supportingReason:
      "Without a single authoritative chain of command, competing departmental agendas can fracture workflows and confuse customers.",
    example:
      "Global retail chains rely on headquarters to standardise pricing, safety policies, and brand identity seamlessly across hundreds of stores.",
    collocations: ["centralised leadership", "chain of command", "coherent vision"]
  }
];

/* ==========================================================================
   STUDENT IDEA BANK: VIEW 2 — INCLUDE ALL EMPLOYEES (SUPPORTED OPINION)
   ========================================================================== */
export const DISADVANTAGES_IDEA_BANK: IdeaBankItem[] = [
  {
    id: "view2-1",
    badge: "View 2 • 01 · Front-Line Insight & Practical Innovation",
    title: "Spotting Operational Bottlenecks Distant Boardrooms Miss",
    mainIdea:
      "Front-line employees interact daily with customers, software, and workflows, giving them practical insights that senior executives rarely see first-hand.",
    supportingReason:
      "Inviting ideas from every level prevents unrealistic top-down policies and uncovers simple, cost-saving improvements right where work actually happens.",
    example:
      "Global manufacturers such as Toyota built world-leading efficiency through participatory systems empowering factory workers to propose workflow fixes and stop lines for quality defects.",
    collocations: ["front-line staff", "operational bottlenecks", "participatory systems"]
  },
  {
    id: "view2-2",
    badge: "View 2 • 02 · Ownership, Morale & Higher Productivity",
    title: "Greater Sense of Ownership and Employee Motivation",
    mainIdea:
      "When workers have a genuine voice in workplace decisions, they feel valued and trusted—dramatically lifting morale and day-to-day commitment.",
    supportingReason:
      "People naturally put far more energy into executing plans they helped shape than passively obeying orders handed down without consultation.",
    example:
      "Engineering and design teams consulted on sprint priorities consistently report higher job satisfaction and stronger commitment to tight deadlines.",
    collocations: ["sense of ownership", "workplace morale", "committed problem-solvers"]
  },
  {
    id: "view2-3",
    badge: "View 2 • 03 · Stronger Talent Retention",
    title: "Reducing Staff Turnover and Recruiting Costs",
    mainIdea:
      "Inclusive companies retain skilled, ambitious professionals far longer than rigid authoritarian workplaces where ideas are ignored.",
    supportingReason:
      "Modern employees—especially younger knowledge workers—seek meaningful autonomy and respect; feeling unheard pushes top talent toward rival firms.",
    example:
      "Tech and consulting firms that hold regular employee town halls and collaborative policy reviews experience noticeably lower staff attrition.",
    collocations: ["talent retention", "staff turnover", "meaningful autonomy"]
  },
  {
    id: "view2-4",
    badge: "View 2 • 04 · Diverse Perspectives Prevent Groupthink",
    title: "Catching Blind Spots Through Diverse Thinking",
    mainIdea:
      "Consulting employees across different ages, backgrounds, and departments exposes hidden flaws before expensive mistakes are launched.",
    supportingReason:
      "Small, homogeneous executive boards frequently suffer from groupthink and echo-chamber overconfidence when no junior colleague feels safe challenging assumptions.",
    example:
      "Marketing campaigns reviewed by diverse cross-functional staff avoid cultural missteps that narrow executive committees sometimes overlook.",
    collocations: ["prevent groupthink", "diverse perspectives", "blind spots"]
  },
  {
    id: "view2-5",
    badge: "View 2 • 05 · Smoother Change Implementation",
    title: "Less Resistance When Rolling Out New Policies",
    mainIdea:
      "New tools, shift patterns, or hybrid-work rules face far less pushback when employees help co-design them from the start.",
    supportingReason:
      "Early consultation answers staff concerns transparently, turning potential sceptics into internal advocates during organisational transitions.",
    example:
      "Offices that survey employees before redesigning hybrid work schedules see much smoother adoption than firms announcing abrupt mandates overnight.",
    collocations: ["smoother adoption", "transparent consultation", "internal advocates"]
  },
  {
    id: "view2-6",
    badge: "View 2 • 06 · Growing Future Leaders Internally",
    title: "Developing Tomorrow's Managers Through Real Responsibility",
    mainIdea:
      "Involving junior and mid-level staff in problem-solving builds strategic thinking and prepares an internal pipeline of capable future managers.",
    supportingReason:
      "Employees who never practice weighing trade-offs struggle when later promoted to leadership roles, forcing firms to hire costly external executives.",
    example:
      "Companies running employee innovation committees routinely discover high-potential team leads ready for senior management promotion.",
    collocations: ["leadership pipeline", "strategic thinking", "shared responsibility"]
  }
];

/* Backward-compatible aliases so existing imports never break */
export const AGREE_IDEA_BANK = ADVANTAGES_IDEA_BANK;
export const DISAGREE_IDEA_BANK = DISADVANTAGES_IDEA_BANK;
export const CAUSES_IDEA_BANK = ADVANTAGES_IDEA_BANK;
export const EFFECTS_IDEA_BANK = DISADVANTAGES_IDEA_BANK;

/* ==========================================================================
   FACULTY DEEPER PERSPECTIVES — VIEW 1 VS VIEW 2
   ========================================================================== */
export const FACULTY_DEEPER_PROBLEMS: FacultyDeeperItem[] = [
  {
    name: "Decision Latency vs Market Velocity",
    development:
      "In volatile sectors (finance, aviation, emergency logistics), democratic voting can introduce fatal lag when a firm needs a single decisive call in hours."
  },
  {
    name: "Information Asymmetry Across Hierarchies",
    development:
      "Executives hold legal, tax, and competitor intelligence that cannot legally or practically be disclosed to every employee before deciding."
  },
  {
    name: "Fiduciary Duty & Legal Liability",
    development:
      "Company directors carry formal legal accountability to regulators and shareholders—meaning final sign-off on high-risk compliance cannot be fully outsourced."
  },
  {
    name: "Avoiding 'Design by Committee' Dilution",
    development:
      "Trying to please every stakeholder often waters bold innovation down into timid compromises that satisfy nobody."
  },
  {
    name: "Crisis Command Structures",
    development:
      "Just as hospitals and airlines switch to clear command hierarchies during emergencies, corporations rely on centralised authority when survival is at stake."
  },
  {
    name: "Scope Qualification (The Word 'All' in the Prompt!)",
    development:
      "Band 9 insight: Notice the prompt says 'ALL decisions should be taken by managers ONLY'—an extreme claim that is easy to evaluate critically while acknowledging management's vital core role."
  }
];

export const FACULTY_DEEPER_SOLUTIONS: FacultyDeeperItem[] = [
  {
    name: "Psychological Safety & Continuous Improvement (Kaizen)",
    development:
      "Toyota's famed Andon cord system proves that empowering front-line workers to flag flaws immediately outperforms rigid command-and-control factories."
  },
  {
    name: "Consultative vs Consensus Model (Band 9 Nuance!)",
    development:
      "Including employees does not mean voting on every minor invoice—it means structured consultation where staff shape operational choices while executives guide macro strategy."
  },
  {
    name: "Intrinsic Motivation in Knowledge Economies",
    development:
      "Modern service and tech work relies on creativity, not mechanical obedience; participatory cultures unlock discretionary effort that top-down orders cannot command."
  },
  {
    name: "Early Error Detection & Risk Mitigation",
    development:
      "Front-line engineers, nurses, and customer agents spot product defects and policy failures months before negative metrics appear on executive dashboards."
  },
  {
    name: "Retention Economics",
    development:
      "Replacing skilled staff costs months of salary and institutional memory; participatory cultures slash attrition by making workers genuine stakeholders."
  },
  {
    name: "Hybrid Governance Sweet Spot",
    development:
      "Top-performing modern companies combine executive oversight on high-stakes strategy with active employee participation on workflows, culture, and customer service."
  }
];

/* ==========================================================================
   CAUSAL CHAINS (LOGICAL ARGUMENT DEVELOPMENT PATHS)
   ========================================================================== */
export const CAUSE_AND_EFFECT_CHAINS: CauseAndEffectChain[] = [
  {
    id: "chain-a",
    title: "Body 1 Chain (View 1): Executive Authority → Speed, Strategy & Accountability",
    subtitle: "Managers-Only View • Decisive Command",
    steps: [
      "Senior managers hold financial visibility & strategic experience",
      "Restricting final authority avoids slow committee debates & leaks",
      "Clear accountability lets firms pivot rapidly during market crises",
      "Protects organisational stability during urgent high-stakes calls"
    ]
  },
  {
    id: "chain-b",
    title: "Body 2 Chain (View 2 + Opinion): Employee Inclusion → Innovation, Morale & Retention",
    subtitle: "Participatory View • Supported Band 9 Stance",
    steps: [
      "Front-line staff face daily customer & workflow bottlenecks first-hand",
      "Giving workers a genuine voice uncovers fixes boardrooms overlook",
      "Participation builds ownership, lifts morale & cuts staff turnover",
      "Companies achieve smarter innovation & lasting competitive success (e.g., Toyota)"
    ]
  }
];

/* ==========================================================================
   FUNCTIONAL DISCOURSE LINKERS (DISCUSSION + OPINION ESSAY BANK)
   ========================================================================== */
export const USEFUL_LINKERS_BY_FUNCTION: FunctionalLinkerCategory[] = [
  {
    purpose: "Framing Both Views & Stating Your Opinion (Intro)",
    expressions: [
      "Opinions remain divided over whether corporate decisions should rest exclusively with… or involve…",
      "Although executives must inevitably take the lead on…, I believe that including employees…",
      "While top-down authority has clear merits, I contend that participatory decision-making delivers…"
    ]
  },
  {
    purpose: "Introducing View 1 Neutrally (Body 1 — Managers Only)",
    expressions: [
      "On the one hand, advocates of top-down management argue that…",
      "Proponents of centralised leadership point out that senior executives possess…",
      "When ultimate responsibility rests with a small leadership team, companies can…"
    ]
  },
  {
    purpose: "Introducing View 2 + Your Opinion Clearly (Body 2)",
    expressions: [
      "On the other hand, I agree with those who contend that involving employees…",
      "Equally important, giving workers a genuine voice fosters…",
      "From my perspective, consulting front-line staff transforms passive rule-followers into…"
    ]
  },
  {
    purpose: "Explaining Cause, Ownership & Performance",
    expressions: [
      "…enabling them to make difficult calls swiftly without endless committee debates…",
      "…meaning they frequently spot practical improvements that distant boardrooms overlook.",
      "…turning passive rule-followers into committed problem-solvers."
    ]
  },
  {
    purpose: "Anchoring with Real-World Business Examples",
    expressions: [
      "During sudden supply-chain disruptions or corporate restructurings, for example,…",
      "Global manufacturers such as Toyota, for instance, famously built world-leading efficiency through…",
      "This clearly demonstrates how employee empowerment strengthens long-term competitiveness."
    ]
  },
  {
    purpose: "Nuanced Synthesis (Band 9 Precision)",
    expressions: [
      "Although executives must inevitably take the lead on urgent, high-stakes matters,…",
      "While centralised management offers speed and clear accountability,…",
      "By combining executive oversight with front-line employee input, companies unlock…"
    ]
  },
  {
    purpose: "Concluding & Restating Your Opinion",
    expressions: [
      "In conclusion, while centralised management offers…, I firmly believe that inclusive decision-making brings…",
      "By combining executive oversight with front-line employee input, companies unlock…",
      "Ultimately, empowering employees alongside capable leadership creates the most resilient businesses."
    ]
  }
];

/* ==========================================================================
   MASTER TASK 2 DATA OBJECT — MANAGERS ONLY VS ALL EMPLOYEES (DISCUSS + OPINION)
   ========================================================================== */
export const TASK2_DATA: Task2Data = {
  id: "company-decision-making-managers-vs-employees",
  taskType: "Discussion + Opinion Essay (Discuss Both Views & Give Your Opinion)",
  title: "Corporate Decision-Making: Managers Only vs Including All Employees",
  questionText:
    "Some people think that companies' all decisions should be taken by their managers only, while others think that it is better to include all the employees in decision making.\n\nDiscuss both the views and give your opinion.",
  audioUrl: "",
  timingSeconds: 180,

  sampleIntro:
    "Opinions remain divided over whether corporate decisions should rest exclusively with senior managers or involve input from the wider workforce. Although executives must inevitably take the lead on urgent, high-stakes matters, I believe that including employees in decision-making ultimately delivers stronger innovation, higher morale, and better long-term business performance.",

  sampleConclusion:
    "In conclusion, while centralised management offers speed and clear accountability during high-stakes strategic decisions, I firmly believe that inclusive decision-making brings greater overall benefits. By combining executive oversight with front-line employee input, companies unlock practical innovation, stronger workplace morale, and lasting competitive success.",

  recommendedPosition:
    "Discuss BOTH views fairly, then clearly support View 2 (including employees in decision-making) with Band 9 nuance: executives must lead urgent high-stakes strategy, yet involving employees delivers superior front-line innovation, morale, and long-term performance.",

  strongestArgument:
    "Body 1 discusses View 1 objectively (executive speed, financial visibility & crisis accountability); Body 2 discusses View 2 objectively (front-line insight, workplace morale & Toyota's participatory model); Body 3 presents your Opinion solely (why combining executive oversight with structured employee input wins long-term).",

  introPlanningPoints: [
    "Sentence 1: Paraphrase BOTH sides neutrally ('Opinions remain divided over whether corporate decisions should rest exclusively with senior managers or involve input from the wider workforce.').",
    "Sentence 2: Declare your clear opinion immediately ('Although executives must inevitably take the lead on urgent, high-stakes matters, I believe that including employees in decision-making ultimately delivers stronger innovation, higher morale, and better long-term business performance.')."
  ],

  conclusionPlanningPoints: [
    "Sentence 1: Acknowledge View 1 briefly ('while centralised management offers speed and clear accountability...') and restate your clear preference for View 2 ('I firmly believe that inclusive decision-making brings greater overall benefits.').",
    "Sentence 2: Sum up the winning synthesis cleanly ('combining executive oversight with front-line employee input' → practical innovation, workplace morale & lasting competitive success)."
  ],

  classroomDiscussion: {
    question:
      "Notice the extreme wording in View 1 ('ALL decisions... managers ONLY'): why does acknowledging managers' role in crises while supporting employee inclusion make your opinion far stronger than an all-or-nothing stance?",
    followUps: [
      "Give one decision a CEO must make quickly without a company-wide vote (e.g., emergency restructuring or confidential merger).",
      "Give one area where front-line staff know far more than top executives (e.g., customer pain points or daily workflow bottlenecks).",
      "How does feeling heard—or ignored—change an employee's motivation and loyalty to a company?"
    ],
    pedagogicalInsight:
      "In this 5-Paragraph Discussion + Opinion format, examiners check TWO things: (1) Did you explain View 1 fairly in Body 1 and View 2 fairly in Body 2? (2) Is your OWN opinion unmistakable in Intro, dedicated Body 3 (Opinion), and Conclusion?"
  },

  workbookTopSix: [
    "Top-Down Management & Decisive Crisis Action",
    "Strategic Financial Visibility & Clear Accountability",
    "Front-Line Insights & Spotting Operational Bottlenecks",
    "Sense of Ownership, Morale & Talent Retention",
    "Participatory Systems (Toyota Continuous Improvement)",
    "Balanced Synthesis: Executive Oversight + Employee Input"
  ],

  modelSentences: {
    positive:
      "On the one hand, advocates of top-down management argue that restricting authority to executives ensures decisive action, accountability, and strategic consistency.",
    balanced:
      "On the other hand, I agree with those who contend that involving employees across all levels creates smarter, more resilient organisations."
  },

  fiveMinutePlanningMap: {
    causes: [
      {
        id: "view1-1",
        label: "Speed & decisive crisis action",
        note: "Small leadership teams act fast without committee paralysis."
      },
      {
        id: "view1-2",
        label: "Strategic & financial visibility",
        note: "Managers see budgets, rivals & long-term corporate priorities."
      },
      {
        id: "view1-3",
        label: "Clear accountability",
        note: "Unambiguous ownership when tough decisions succeed or fail."
      },
      {
        id: "view1-4",
        label: "Commercial confidentiality",
        note: "Protects sensitive mergers, pricing & restructuring plans."
      }
    ],
    solutions: [
      {
        id: "view2-1",
        label: "Front-line workflow insights",
        note: "Staff spot customer & operational bottlenecks boardrooms miss."
      },
      {
        id: "view2-2",
        label: "Ownership & workplace morale",
        note: "Having a voice turns rule-followers into committed problem-solvers."
      },
      {
        id: "view2-3",
        label: "Stronger talent retention",
        note: "Valued workers stay longer, cutting costly staff turnover."
      },
      {
        id: "view2-4",
        label: "Participatory innovation (Toyota)",
        note: "Empowering factory & office staff drives world-class efficiency."
      }
    ],
    teachingRecommendation:
      "Master the crisp 5-Paragraph Discussion + Opinion Architecture: INTRO (Paraphrase both views + Opinion), BODY 1 (1st View: Managers Only), BODY 2 (2nd View: Include All Employees), BODY 3 (Solely Your Opinion), CON (Sum-up + Restate Opinion)."
  },

  causesIdeaBank: ADVANTAGES_IDEA_BANK,
  solutionsIdeaBank: DISADVANTAGES_IDEA_BANK,

  /* ==========================================================================
     5-PARAGRAPH DISCUSSION + OPINION ARCHITECTURE:
     - INTRO: Paraphrase both views + state clear opinion
     - BODY 1: 1st View (Managers Only) — objective discussion + example
     - BODY 2: 2nd View (Include All Employees) — objective discussion + example
     - BODY 3: Opinion — solely your personal stance + clear justification
     - CON: Sum-up both views + restate opinion clearly
     ========================================================================== */
  bodyParagraphs: [
    {
      paraNumber: 1,
      side: "non_opinion",
      title: "Body 1 (1st View — Managers Only): Decisive Action, Expertise & Accountability",
      theme: "Top-Down Speed, Strategic Visibility & Crisis Leadership",
      mainReason:
        "On the one hand, advocates of top-down management argue that restricting authority to executives ensures decisive action, accountability, and strategic consistency.",
      supportingReasons:
        "Senior leaders typically hold broader financial visibility and a bird's-eye understanding of long-term corporate priorities, enabling swift calls without endless committee debates or leaked confidential information.",
      example:
        "During sudden supply-chain disruptions or corporate restructurings, for example, rapid executive decisions prevent costly paralysis that could threaten jobs across the organisation.",
      band9Snippet:
        "“On the one hand, advocates of top-down management argue that restricting authority to executives ensures decisive action, accountability, and strategic consistency.”"
    },
    {
      paraNumber: 2,
      side: "non_opinion",
      title: "Body 2 (2nd View — Include All Employees): Front-Line Insight, Morale & Retention",
      theme: "Participatory Innovation, Ownership & Toyota Model",
      mainReason:
        "On the other hand, proponents of participatory workplaces contend that involving employees across all levels builds smarter, more resilient companies.",
      supportingReasons:
        "Front-line staff interact daily with customers and operational bottlenecks, meaning they frequently spot practical improvements that distant boardrooms overlook while gaining stronger workplace morale.",
      example:
        "Global manufacturers such as Toyota, for instance, achieved world-leading efficiency through participatory systems empowering factory workers to propose workflow fixes and halt lines whenever quality issues arise.",
      band9Snippet:
        "“Front-line staff interact daily with customers and operational bottlenecks, meaning they frequently spot practical improvements that distant boardrooms overlook.”"
    },
    {
      paraNumber: 3,
      side: "strong_opinion",
      title: "Body 3 (Opinion): Why Combining Executive Oversight with Employee Input Wins",
      theme: "Dedicated Opinion Paragraph — Balanced Participatory Model",
      mainReason:
        "In my view, while executives must inevitably make urgent, confidential strategic calls, excluding employees from everyday decisions is short-sighted.",
      supportingReasons:
        "When firms invite structured staff consultation on workflows, customer care, and workplace policies, they prevent costly boardroom groupthink and earn far faster buy-in during change.",
      example:
        "Giving workers a genuine voice fosters a deep sense of ownership and strengthens talent retention—turning passive rule-followers into committed problem-solvers who sustain lasting competitive success.",
      band9Snippet:
        "“In my view, while executives must inevitably make urgent, confidential strategic calls, excluding employees from everyday decisions is short-sighted.”"
    }
  ],

  // 18 High-Band Vocabulary Items for Corporate Decision-Making
  vocabList: [
    {
      word: "Top-Down Management",
      definition: "A hierarchical leadership style in which decisions are made by senior executives and passed downward.",
      phonetic: "/ˌtɒp ˈdaʊn ˈmæn.ɪdʒ.mənt/",
      term: "Top-Down Management",
      meaning: "A system where bosses make all the decisions and staff follow them.",
      example: "Advocates of top-down management argue that it ensures speed and strategic consistency.",
      sampleSentence: "Advocates of top-down management argue that it ensures speed and strategic consistency.",
      collocations: ["top-down management", "top-down directives", "centralised authority"]
    },
    {
      word: "Participatory Systems",
      definition: "Workplace frameworks that actively invite staff at all levels to contribute ideas and decisions.",
      phonetic: "/pɑːˌtɪs.ɪˈpeɪ.tər.i ˈsɪs.təmz/",
      term: "Participatory Systems",
      meaning: "Company setups where regular employees take part in making improvements and decisions.",
      example: "Toyota built world-leading efficiency through participatory systems empowering factory staff.",
      sampleSentence: "Toyota built world-leading efficiency through participatory systems empowering factory staff.",
      collocations: ["participatory systems", "inclusive decision-making", "collaborative culture"]
    },
    {
      word: "Front-Line Staff",
      definition: "Employees working directly with customers, products, or daily operations rather than in executive offices.",
      phonetic: "/ˌfrʌnt ˈlaɪn stɑːf/",
      term: "Front-Line Staff",
      meaning: "Everyday workers dealing directly with customers or production tasks.",
      example: "Front-line staff frequently spot practical improvements that distant boardrooms overlook.",
      sampleSentence: "Front-line staff frequently spot practical improvements that distant boardrooms overlook.",
      collocations: ["front-line staff", "front-line employee input", "operational insight"]
    },
    {
      word: "Operational Bottlenecks",
      definition: "Specific congestion points or inefficiencies inside daily workflows that slow down output.",
      phonetic: "/ˌɒp.ərˈeɪ.ʃən.əl ˈbɒt.əl.neks/",
      term: "Operational Bottlenecks",
      meaning: "Daily workflow blockages that slow work down or frustrate customers.",
      example: "Workers interacting with technical workflows spot operational bottlenecks quickly.",
      sampleSentence: "Workers interacting with technical workflows spot operational bottlenecks quickly.",
      collocations: ["operational bottlenecks", "workflow improvements", "practical fixes"]
    },
    {
      word: "Sense of Ownership",
      definition: "Personal pride and responsibility employees feel when they help shape workplace decisions.",
      phonetic: "/sens əv ˈəʊ.nə.ʃɪp/",
      term: "Sense of Ownership",
      meaning: "Caring deeply about a project's success because you helped decide how to run it.",
      example: "Giving workers a genuine voice fosters a deep sense of ownership and commitment.",
      sampleSentence: "Giving workers a genuine voice fosters a deep sense of ownership and commitment.",
      collocations: ["sense of ownership", "genuine voice", "committed problem-solvers"]
    },
    {
      word: "Talent Retention",
      definition: "An organisation's ability to keep skilled, experienced employees from leaving for competitors.",
      phonetic: "/ˈtæl.ənt rɪˈten.ʃən/",
      term: "Talent Retention",
      meaning: "Keeping good workers happy so they stay at the company long-term.",
      example: "Inclusive workplaces boost job satisfaction and strengthen long-term talent retention.",
      sampleSentence: "Inclusive workplaces boost job satisfaction and strengthen long-term talent retention.",
      collocations: ["talent retention", "reduce staff turnover", "employee loyalty"]
    },
    {
      word: "Decisive Action",
      definition: "Prompt, firm choices made without hesitation during urgent or uncertain moments.",
      phonetic: "/dɪˈsaɪ.sɪv ˈæk.ʃən/",
      term: "Decisive Action",
      meaning: "Quick, confident decisions taken when time matters.",
      example: "Restricting authority to executives can ensure decisive action during market crises.",
      sampleSentence: "Restricting authority to executives can ensure decisive action during market crises.",
      collocations: ["decisive action", "swift executive decisions", "pivot rapidly"]
    },
    {
      word: "Clear Accountability",
      definition: "An unmistakable understanding of exactly who is responsible for the outcome of a decision.",
      phonetic: "/klɪər əˌkaʊn.təˈbɪl.ə.ti/",
      term: "Clear Accountability",
      meaning: "Knowing clearly who is answerable if a plan succeeds or fails.",
      example: "Centralised management offers speed and clear accountability in high-stakes decisions.",
      sampleSentence: "Centralised management offers speed and clear accountability in high-stakes decisions.",
      collocations: ["clear accountability", "ultimate responsibility", "executive oversight"]
    },
    {
      word: "Financial Visibility",
      definition: "Full access to budgets, profit margins, cash flow, and company-wide financial performance.",
      phonetic: "/faɪˈnæn.ʃəl ˌvɪz.əˈbɪl.ə.ti/",
      term: "Financial Visibility",
      meaning: "Seeing the complete financial picture of the entire business.",
      example: "Senior managers typically possess broader financial visibility than junior staff.",
      sampleSentence: "Senior managers typically possess broader financial visibility than junior staff.",
      collocations: ["broader financial visibility", "corporate priorities", "strategic consistency"]
    },
    {
      word: "Bird's-Eye Understanding",
      definition: "A comprehensive high-level overview of how every department fits into company strategy.",
      phonetic: "/ˌbɜːdz aɪ ˌʌn.dəˈstæn.dɪŋ/",
      term: "Bird's-Eye Understanding",
      meaning: "Seeing the whole company from above rather than just one small team.",
      example: "Executives rely on a bird's-eye understanding of long-term corporate priorities.",
      sampleSentence: "Executives rely on a bird's-eye understanding of long-term corporate priorities.",
      collocations: ["bird's-eye understanding", "long-term priorities", "macro strategy"]
    },
    {
      word: "Costly Paralysis",
      definition: "Expensive inability to act because too many people are debating or disagreeing.",
      phonetic: "/ˈkɒst.li pəˈræl.ə.sɪs/",
      term: "Costly Paralysis",
      meaning: "Getting stuck doing nothing while arguing, costing the business money.",
      example: "During sudden supply-chain disruptions, swift executive decisions prevent costly paralysis.",
      sampleSentence: "During sudden supply-chain disruptions, swift executive decisions prevent costly paralysis.",
      collocations: ["prevent costly paralysis", "endless committee debates", "decision lag"]
    },
    {
      word: "Corporate Restructuring",
      definition: "Reorganising a company's departments, finances, or workforce to stay competitive.",
      phonetic: "/ˈkɔː.pər.ət ˌriːˈstrʌk.tʃər.ɪŋ/",
      term: "Corporate Restructuring",
      meaning: "Major company reorganisation during tough financial periods.",
      example: "During corporate restructurings, leadership teams often must make urgent tough calls.",
      sampleSentence: "During corporate restructurings, leadership teams often must make urgent tough calls.",
      collocations: ["corporate restructuring", "market downturns", "difficult calls"]
    },
    {
      word: "Distant Boardrooms",
      definition: "Senior executive meeting rooms disconnected from day-to-day operational realities.",
      phonetic: "/ˈdɪs.tənt ˈbɔːd.ruːmz/",
      term: "Distant Boardrooms",
      meaning: "Top-floor bosses who are out of touch with everyday shop-floor work.",
      example: "Front-line workers notice practical fixes that distant boardrooms routinely overlook.",
      sampleSentence: "Front-line workers notice practical fixes that distant boardrooms routinely overlook.",
      collocations: ["distant boardrooms", "overlook practical improvements", "disconnect"]
    },
    {
      word: "Workplace Morale",
      definition: "The overall confidence, enthusiasm, and emotional wellbeing of staff at work.",
      phonetic: "/ˈwɜːk.pleɪs məˈrɑːl/",
      term: "Workplace Morale",
      meaning: "How happy, valued, and motivated employees feel at their jobs.",
      example: "Inclusive decision-making unlocks practical innovation and stronger workplace morale.",
      sampleSentence: "Inclusive decision-making unlocks practical innovation and stronger workplace morale.",
      collocations: ["stronger workplace morale", "job satisfaction", "boost morale"]
    },
    {
      word: "Passive Rule-Followers",
      definition: "Workers who merely obey instructions mechanically without contributing initiative or ideas.",
      phonetic: "/ˈpæs.ɪv ruːl ˈfɒl.əʊ.əz/",
      term: "Passive Rule-Followers",
      meaning: "Staff who only do what they are told and never try to improve things.",
      example: "Empowering staff turns passive rule-followers into committed problem-solvers.",
      sampleSentence: "Empowering staff turns passive rule-followers into committed problem-solvers.",
      collocations: ["passive rule-followers", "committed problem-solvers", "active engagement"]
    },
    {
      word: "Executive Oversight",
      definition: "High-level supervision and strategic guidance maintained by senior leadership.",
      phonetic: "/ɪɡˈzek.jʊ.tɪv ˈəʊ.və.saɪt/",
      term: "Executive Oversight",
      meaning: "Top managers guiding overall direction while listening to staff input.",
      example: "Combining executive oversight with employee input creates the strongest organisations.",
      sampleSentence: "Combining executive oversight with employee input creates the strongest organisations.",
      collocations: ["executive oversight", "high-stakes strategic decisions", "balanced governance"]
    },
    {
      word: "Groupthink",
      definition: "Poor collective judgement occurring when a small, uniform leadership group avoids dissent.",
      phonetic: "/ˈɡruːp.θɪŋk/",
      term: "Groupthink",
      meaning: "When everyone in a small leadership circle agrees blindly and misses big mistakes.",
      example: "Inviting diverse employee perspectives helps companies avoid executive groupthink.",
      sampleSentence: "Inviting diverse employee perspectives helps companies avoid executive groupthink.",
      collocations: ["prevent groupthink", "challenge assumptions", "diverse perspectives"]
    },
    {
      word: "Competitive Success",
      definition: "Sustained ability to outperform market rivals through efficiency and innovation.",
      phonetic: "/kəmˈpet.ɪ.tɪv səkˈses/",
      term: "Competitive Success",
      meaning: "Long-term business strength that beats competing companies.",
      example: "Inclusive organisations achieve stronger morale and lasting competitive success.",
      sampleSentence: "Inclusive organisations achieve stronger morale and lasting competitive success.",
      collocations: ["lasting competitive success", "resilient organisations", "long-term performance"]
    }
  ],

  vocabHunt: [
    "top-down management",
    "participatory systems",
    "front-line staff",
    "operational bottlenecks",
    "sense of ownership",
    "talent retention",
    "decisive action",
    "clear accountability",
    "financial visibility",
    "bird's-eye understanding",
    "costly paralysis",
    "corporate restructuring",
    "distant boardrooms",
    "workplace morale",
    "passive rule-followers",
    "executive oversight",
    "groupthink",
    "competitive success"
  ],

  connectorsTier: {
    sTier: [
      "Although executives must inevitably take the lead on urgent, high-stakes matters, I believe that…",
      "On the one hand, advocates of top-down management argue that…",
      "On the other hand, I agree with those who contend that involving employees…",
      "By combining executive oversight with front-line employee input, companies unlock…"
    ],
    aTier: [
      "When ultimate responsibility rests with a small leadership team, companies can pivot rapidly…",
      "Equally important, giving workers a genuine voice fosters a deep sense of ownership…",
      "In conclusion, while centralised management offers speed and clear accountability, I firmly believe…",
      "…turning passive rule-followers into committed problem-solvers."
    ],
    bTier: [
      "During sudden supply-chain disruptions or corporate restructurings, for example,…",
      "Global manufacturers such as Toyota, for instance, famously built world-leading efficiency…",
      "…meaning they frequently spot practical improvements that distant boardrooms overlook."
    ]
  },

  strategicLinkers: [
    {
      zone: "Zone 1: Introduction — Paraphrase Both Views + Clear Opinion",
      badge: "Opening Stance",
      placementRule:
        "Paraphrase BOTH views neutrally in Sentence 1 and state your exact opinion clearly in Sentence 2 (acknowledging executives' crisis role while backing employee inclusion).",
      items: [
        {
          phrase: "Opinions remain divided over whether corporate decisions should rest exclusively with… or involve…",
          functionDesc: "Clean neutral paraphrase framing the exact Managers-Only vs All-Employees debate.",
          example:
            "Opinions remain divided over whether corporate decisions should rest exclusively with senior managers or involve input from the wider workforce."
        },
        {
          phrase: "Although executives must inevitably take the lead on…, I believe that including employees…",
          functionDesc: "Nuanced Band 9 thesis stating your clear opinion without sounding naive or one-sided.",
          example:
            "Although executives must inevitably take the lead on urgent, high-stakes matters, I believe that including employees in decision-making ultimately delivers stronger innovation, higher morale, and better long-term business performance."
        }
      ]
    },
    {
      zone: "Zone 2: Body 1 — Discuss View 1 Fairly (Managers Only)",
      badge: "View 1 Pillar",
      placementRule:
        "Use objective attribution ('advocates of top-down management argue that...') so examiners see you presenting View 1 fairly without contradicting your own stance.",
      items: [
        {
          phrase: "On the one hand, advocates of top-down management argue that…",
          functionDesc: "Neutral attribution framing why supporters favour executive-only authority.",
          example:
            "On the one hand, advocates of top-down management argue that restricting authority to executives ensures decisive action, accountability, and strategic consistency."
        },
        {
          phrase: "When ultimate responsibility rests with a small leadership team, companies can…",
          functionDesc: "Logical development explaining how centralised speed protects businesses in downturns.",
          example:
            "When ultimate responsibility rests with a small leadership team, companies can pivot rapidly during market downturns or crises."
        }
      ]
    },
    {
      zone: "Zone 3: Body 2 — Discuss 2nd View Fairly (Include All Employees)",
      badge: "2nd View Pillar",
      placementRule:
        "Keep Body 2 objectively attributed ('proponents of participatory workplaces contend that...') before dedicating Body 3 solely to your personal opinion.",
      items: [
        {
          phrase: "On the other hand, proponents of participatory workplaces contend that involving employees…",
          functionDesc: "Objective attribution framing why supporters favour inclusive employee participation.",
          example:
            "On the other hand, proponents of participatory workplaces contend that involving employees across all levels builds smarter, more resilient companies."
        },
        {
          phrase: "Global manufacturers such as Toyota, for instance, achieved world-leading efficiency through…",
          functionDesc: "Gold-standard real-world evidence proving front-line employee input drives operational excellence.",
          example:
            "Global manufacturers such as Toyota, for instance, achieved world-leading efficiency through participatory systems empowering factory workers to propose workflow fixes and halt lines whenever quality issues arise."
        }
      ]
    },
    {
      zone: "Zone 4: Body 3 — Dedicated Opinion Paragraph (Solely Your Stance)",
      badge: "Body 3 • Opinion",
      placementRule:
        "Open Body 3 unmistakably with your own voice ('In my view...') and explain why structured employee participation paired with executive oversight outperforms extreme top-down control.",
      items: [
        {
          phrase: "In my view, while executives must inevitably…, excluding employees from everyday decisions is…",
          functionDesc: "Crisp, mature opinion opener separating Body 3 cleanly from the two objective views.",
          example:
            "In my view, while executives must inevitably make urgent, confidential strategic calls, excluding employees from everyday decisions is short-sighted."
        },
        {
          phrase: "Giving workers a genuine voice fosters…, turning passive rule-followers into…",
          functionDesc: "High-impact closing justification linking employee voice to retention and competitive success.",
          example:
            "Giving workers a genuine voice fosters a deep sense of ownership and strengthens talent retention—turning passive rule-followers into committed problem-solvers who sustain lasting competitive success."
        }
      ]
    },
    {
      zone: "Zone 5: Conclusion — Sum-Up Both Views + Restate Opinion",
      badge: "Final Verdict",
      placementRule:
        "Acknowledge View 1 concisely in a concessive clause, reaffirm your support for inclusive decision-making, and synthesize the hybrid executive + employee payoff.",
      items: [
        {
          phrase: "In conclusion, while centralised management offers…, I firmly believe that inclusive decision-making…",
          functionDesc: "Mirrors your Introduction stance 100% in fresh, elevated vocabulary.",
          example:
            "In conclusion, while centralised management offers speed and clear accountability during high-stakes strategic decisions, I firmly believe that inclusive decision-making brings greater overall benefits."
        },
        {
          phrase: "By combining executive oversight with front-line employee input, companies unlock…",
          functionDesc: "Memorable Band 9 closing sentence uniting innovation, morale, and competitive success.",
          example:
            "By combining executive oversight with front-line employee input, companies unlock practical innovation, stronger workplace morale, and lasting competitive success."
        }
      ]
    }
  ],

  // 14 High-Utility Academic Collocations
  powerExpressions: [
    {
      expression: "Top-down management",
      meaning: "Leadership approach where senior bosses take decisions unilaterally.",
      example: "Advocates of top-down management emphasise speed and clear accountability."
    },
    {
      expression: "Decisive action",
      meaning: "Prompt, confident choices made without delay during urgent situations.",
      example: "Centralised leadership enables decisive action during sudden market shocks."
    },
    {
      expression: "Bird's-eye understanding",
      meaning: "High-level strategic perspective across all departments and budgets.",
      example: "Senior leaders bring a bird's-eye understanding of long-term corporate priorities."
    },
    {
      expression: "Prevent costly paralysis",
      meaning: "Avoid expensive inaction caused by endless internal disagreements.",
      example: "Swift executive choices during supply-chain crises prevent costly paralysis."
    },
    {
      expression: "Operational bottlenecks",
      meaning: "Everyday friction points slowing down workflows or hurting customer service.",
      example: "Front-line workers quickly recognise operational bottlenecks that boardrooms miss."
    },
    {
      expression: "Distant boardrooms",
      meaning: "Executive offices removed from real day-to-day shop-floor experience.",
      example: "Involving staff surfaces practical ideas that distant boardrooms overlook."
    },
    {
      expression: "Genuine voice",
      meaning: "Real, respected influence over workplace choices rather than token surveys.",
      example: "Giving employees a genuine voice lifts commitment across the company."
    },
    {
      expression: "Sense of ownership",
      meaning: "Personal pride and accountability for outcomes workers helped design.",
      example: "Collaborative planning creates a deep sense of ownership among team members."
    },
    {
      expression: "Talent retention",
      meaning: "Keeping skilled, high-performing staff loyal over the long term.",
      example: "Participatory cultures strengthen job satisfaction and long-term talent retention."
    },
    {
      expression: "Passive rule-followers",
      meaning: "Disengaged employees who simply obey instructions without initiative.",
      example: "Inclusion turns passive rule-followers into committed problem-solvers."
    },
    {
      expression: "Participatory systems",
      meaning: "Structured mechanisms inviting employees to suggest and enact improvements.",
      example: "Toyota achieved world-class quality through participatory systems on its factory floor."
    },
    {
      expression: "Executive oversight",
      meaning: "Senior strategic guidance balanced alongside broader staff consultation.",
      example: "Pairing executive oversight with employee input yields resilient companies."
    },
    {
      expression: "High-stakes strategic decisions",
      meaning: "Major corporate choices involving heavy financial or legal risk.",
      example: "Executives must inevitably lead urgent, high-stakes strategic decisions."
    },
    {
      expression: "Lasting competitive success",
      meaning: "Enduring market advantage powered by innovation and engaged staff.",
      example: "Inclusive companies unlock stronger morale and lasting competitive success."
    }
  ],

  // 4 Guided Brainstorm Cards
  brainstormCards: [
    {
      id: "card-1",
      stepNum: 1,
      badge: "View 1 • Managers Only (Speed & Strategy)",
      title: "Why Do Some People Think Only Managers Should Decide?",
      question:
        "What real advantages does a company gain when senior managers hold exclusive decision-making authority?",
      thinkingLens:
        "Think about speed during a crisis, big-picture financial data, confidentiality, and clear accountability.",
      selfCheck:
        "Did you mention decisive speed, strategic/financial visibility, confidentiality, or preventing committee paralysis?",
      idea:
        "Senior managers hold broader financial visibility and strategic expertise, allowing companies to act swiftly with clear accountability during crises without committee paralysis or leaks.",
      promptInsight:
        "Forms a fair, balanced Body Paragraph 1 representing View 1 objectively before you present your preferred stance in Body 2.",
      collocations: ["top-down management", "decisive action", "costly paralysis"],
      example:
        "Swift executive decisions during sudden supply-chain disruptions or urgent corporate restructurings."
    },
    {
      id: "card-2",
      stepNum: 2,
      badge: "View 2 • Include Employees (Innovation)",
      title: "What Do Regular Employees Know That Executives Often Miss?",
      question:
        "Why can front-line workers actually help companies make smarter, more practical decisions than boardrooms alone?",
      thinkingLens:
        "Think about who talks to customers every day, uses the software, and runs the machines—and how Toyota empowers factory workers.",
      selfCheck:
        "Did you link daily front-line experience → spotting operational bottlenecks → practical innovation?",
      idea:
        "Front-line staff interact daily with customers and workflows, enabling them to spot operational bottlenecks and practical improvements that distant boardrooms routinely overlook.",
      promptInsight:
        "Opens Body Paragraph 2 (2nd View — Include All Employees) objectively with concrete business logic—not just 'it feels nicer'.",
      collocations: ["front-line staff", "operational bottlenecks", "distant boardrooms"],
      example:
        "Toyota empowering factory workers to propose workflow fixes and stop production lines when defects appear."
    },
    {
      id: "card-3",
      stepNum: 3,
      badge: "View 2 • Include Employees (Morale & Loyalty)",
      title: "How Does Inclusion Change Employee Motivation & Turnover?",
      question:
        "What happens to staff morale, effort, and loyalty when employees have a genuine voice versus zero say?",
      thinkingLens:
        "Compare passive rule-followers carrying out top-down orders against engaged employees who feel genuine ownership.",
      selfCheck:
        "Did you connect genuine voice → sense of ownership → higher job satisfaction & stronger talent retention?",
      idea:
        "Giving workers a genuine voice fosters a deep sense of ownership, raises job satisfaction, and boosts talent retention—turning passive rule-followers into committed problem-solvers.",
      promptInsight:
        "Powers Body Paragraph 3 (Dedicated Opinion) by showing why employee voice directly boosts retention and long-term performance.",
      collocations: ["sense of ownership", "talent retention", "passive rule-followers"],
      example:
        "Consultative tech and manufacturing firms achieving far lower staff turnover than rigid authoritarian rivals."
    },
    {
      id: "card-4",
      stepNum: 4,
      badge: "Exam Strategy • 'All Decisions Only' Nuance",
      title: "How Do We Give a Mature Band 9 Opinion on Both Views?",
      question:
        "Does supporting employee inclusion mean staff must vote on every single confidential merger or emergency?",
      thinkingLens:
        "Spot the extreme word 'ALL decisions... managers ONLY': combine executive oversight on urgent high-stakes calls with active employee input everywhere else.",
      selfCheck:
        "Did you confirm your opinion is unmistakably clear in Intro, dedicated Body 3 (Opinion), AND Conclusion while discussing both views fairly in Body 1 and Body 2?",
      idea:
        "While executives must still lead urgent high-stakes strategic calls, inclusive decision-making brings far greater overall benefits by uniting executive oversight with front-line input.",
      promptInsight:
        "This realistic hybrid nuance anchors Body Paragraph 3 (Opinion) and keeps your stance 100% consistent across all 5 paragraphs.",
      collocations: ["executive oversight", "high-stakes strategic decisions", "lasting competitive success"],
      example:
        "Executives guiding capital strategy while empowering teams to shape workflows, customer care, and quality."
    }
  ],

  fluidVocab: [
    {
      word: "Top-down management",
      pos: "noun phrase",
      meaning: "A hierarchical leadership model where senior executives make decisions unilaterally.",
      naturalCollocation: "advocates of top-down management",
      organicExample:
        "On the one hand, advocates of top-down management argue that restricting authority to executives ensures decisive action and strategic consistency.",
      mechanicalPitfall:
        "Avoid clunky phrasing like 'bosses only deciding from the top'; 'top-down management' is crisp, natural Band 9.",
      examinerInsight: "Clean academic opener for Body Paragraph 1 (View 1)."
    },
    {
      word: "Operational bottlenecks",
      pos: "noun phrase",
      meaning: "Everyday friction points in processes or workflows that delay output or degrade quality.",
      naturalCollocation: "spot operational bottlenecks",
      organicExample:
        "Front-line staff interact daily with technical workflows and operational bottlenecks that distant boardrooms overlook.",
      mechanicalPitfall:
        "Avoid vague phrasing like 'small daily problems in working'; 'operational bottlenecks' sounds genuinely executive.",
      examinerInsight: "Elevates Body Paragraph 2 immediately with authentic business precision."
    },
    {
      word: "Sense of ownership",
      pos: "noun phrase",
      meaning: "Deep personal pride and responsibility for workplace goals a person helped shape.",
      naturalCollocation: "foster a deep sense of ownership",
      organicExample:
        "Giving workers a genuine voice fosters a deep sense of ownership and strengthens long-term talent retention.",
      mechanicalPitfall:
        "Avoid flat phrasing like 'workers feel the company is theirs'; 'a deep sense of ownership' is idiomatic Band 9.",
      examinerInsight: "Connects inclusion directly to measurable business performance."
    },
    {
      word: "Participatory systems",
      pos: "noun phrase",
      meaning: "Organisational structures that actively invite employee suggestions and shared decision-making.",
      naturalCollocation: "build efficiency through participatory systems",
      organicExample:
        "Global manufacturers such as Toyota built world-leading efficiency through participatory systems empowering factory staff.",
      mechanicalPitfall:
        "Avoid repetitive 'letting workers join decisions' throughout Body 2; alternate with 'participatory systems' and 'inclusive decision-making'.",
      examinerInsight: "High-precision lexical variation for Body 2 and Conclusion."
    }
  ],

  consequences: [
    {
      type: "positive",
      title: "View 1 Pillar 1: Speed & Crisis Decisiveness",
      category: "standard",
      desc: "Small leadership teams act rapidly without committee delays or confidential leaks during market shocks.",
      example: "Swift executive calls during sudden supply-chain disruptions or corporate restructurings.",
      level: "Body 1 (View 1 — Managers Only)",
      simpleTakeaway: "Centralised command prevents costly paralysis in urgent, high-stakes crises.",
      collocation: "decisive action"
    },
    {
      type: "positive",
      title: "View 1 Pillar 2: Strategic Visibility & Accountability",
      category: "standard",
      desc: "Senior executives bring financial visibility, industry expertise, and unambiguous accountability.",
      example: "Executives weighing company-wide budgets and acquisition risks objectively.",
      level: "Body 1 (View 1 — Managers Only)",
      simpleTakeaway: "Managers hold the big-picture data and clear responsibility for macro strategy.",
      collocation: "clear accountability"
    },
    {
      type: "negative",
      title: "View 2 Pillar 1: Front-Line Insight & Practical Innovation",
      category: "standard",
      desc: "Employees working daily with customers and workflows uncover fixes distant boardrooms overlook.",
      example: "Toyota empowering factory workers to propose workflow fixes and halt lines for defects.",
      level: "Body 2 (2nd View — Include Employees)",
      simpleTakeaway: "Front-line input produces smarter, more practical improvements than isolated boardrooms.",
      collocation: "operational bottlenecks"
    },
    {
      type: "negative",
      title: "Opinion Pillar (Body 3): Ownership, Morale & Talent Retention",
      category: "standard",
      desc: "Having a genuine voice prevents boardroom groupthink, builds ownership, and keeps skilled workers loyal.",
      example: "Consultative firms turning passive rule-followers into committed problem-solvers.",
      level: "Body 3 (Dedicated Opinion)",
      simpleTakeaway: "Inclusive workplaces enjoy higher morale, stronger retention, and lasting competitiveness.",
      collocation: "sense of ownership"
    }
  ],

  evaluationArguments: [
    {
      type: "argument",
      title: "Executive Speed, Financial Visibility & Clear Accountability",
      reason: "Senior leaders possess company-wide financial insight and can pivot swiftly without committee paralysis.",
      development:
        "During sudden supply-chain shocks, confidential mergers, or restructurings, centralised authority ensures rapid, accountable decisions.",
      example: "Swift executive action during sudden supply-chain disruptions or corporate restructurings.",
      level: "Body 1 (View 1 — Fairly Discussed)",
      simpleTakeaway: "Managers must retain clear authority over urgent, high-stakes macro strategy.",
      collocation: "top-down management"
    },
    {
      type: "argument",
      title: "Front-Line Operational Innovation & Participatory Excellence",
      reason: "Daily contact with customers and technical workflows gives employees insights boardrooms miss.",
      development:
        "Empowering workers to surface bottlenecks and propose improvements drives real-world efficiency and prevents blind spots.",
      example: "Toyota's participatory systems letting factory staff suggest fixes and halt lines for quality.",
      level: "Body 2 (2nd View — Fairly Discussed)",
      simpleTakeaway: "Front-line participation produces sharper, more resilient decisions.",
      collocation: "participatory systems"
    },
    {
      type: "counterpoint",
      title: "Dedicated Opinion: Executive Oversight + Employee Input",
      reason: "Workers who help shape plans invest far greater commitment than passive rule-followers.",
      development:
        "Giving staff a genuine voice prevents boardroom groupthink, strengthens job satisfaction, and reduces costly turnover.",
      example: "Collaborative organisations retaining top talent and smoothly adopting workplace changes.",
      level: "Body 3 (Opinion) & Conclusion",
      simpleTakeaway: "Combining executive oversight with employee input delivers the strongest results.",
      collocation: "sense of ownership"
    }
  ],

  facultyAngles: [
    {
      type: "positive",
      title: "5-Paragraph Discussion + Opinion Golden Rule: Dedicated Opinion in Body 3!",
      development:
        "State your stance clearly in Intro, keep Body 1 objective for View 1 ('advocates argue...'), keep Body 2 objective for View 2 ('proponents contend...'), dedicate Body 3 solely to your Opinion ('In my view...'), and restate cleanly in Conclusion."
    },
    {
      type: "negative",
      title: "Attack the Extreme Qualifier: 'ALL Decisions... Managers ONLY'",
      development:
        "Band 9 writers avoid naive extremes. Show why managers MUST lead urgent, confidential macro calls—yet prove why shutting employees out of ALL decisions sacrifices innovation, morale, and retention."
    }
  ],

  causeAndEffectChains: CAUSE_AND_EFFECT_CHAINS,
  facultyDeeperProblems: FACULTY_DEEPER_PROBLEMS,
  facultyDeeperSolutions: FACULTY_DEEPER_SOLUTIONS,
  usefulLinkersByFunction: USEFUL_LINKERS_BY_FUNCTION,

  smartboardBrainstormMap: {
    title: "Corporate Decision-Making: Managers Only vs Including All Employees",
    problems: [
      "Faster decisive action without committee paralysis",
      "Broader financial visibility & strategic expertise",
      "Clear accountability when tough calls succeed or fail",
      "Protects confidential mergers, pricing & prototypes",
      "Objective handling of painful restructurings",
      "Unified brand & mission across large firms"
    ],
    solutions: [
      "Front-line staff spot operational bottlenecks",
      "Prevents blind spots & boardroom groupthink",
      "Genuine voice builds deep sense of ownership",
      "Lifts workplace morale & cuts staff turnover",
      "Smoother adoption of new company policies",
      "Develops future managers (e.g., Toyota model)"
    ],
    centralMessage:
      "Band 9 Stance: While executives must lead urgent high-stakes strategy, including employees in decision-making unlocks front-line innovation, higher morale, and lasting competitive success."
  },

  fiveMinuteClassroomChallenge: {
    questions: [
      "Notice this is a 'Discuss both views AND give your opinion' prompt—where must your own opinion appear?",
      "Name one urgent business decision that should stay with senior managers—and explain why.",
      "What practical workplace problems do front-line employees see every day that top executives often miss?",
      "How does Toyota's participatory factory model prove that including employees improves company performance?"
    ],
    discussionQuestion:
      "Should managers decide EVERYTHING alone, or do the world's strongest companies combine executive oversight with active front-line employee input?",
    discussionContext:
      "Trains students to discuss View 1 objectively in Body 1, View 2 objectively in Body 2, dedicate Body 3 solely to their Opinion, and close with a crisp Band 9 synthesis."
  },

  teachingRecommendation: {
    bestProblems:
      "Body 1 (1st View — Managers Only): Decisive crisis action, financial visibility, confidentiality & clear accountability (supply-chain disruptions / restructurings)",
    bestSolutions:
      "Body 2 (2nd View — Include Employees): Front-line operational insights, workplace morale & Toyota's participatory model → Body 3 (Opinion): Balanced executive oversight + structured staff input",
    recyclingVsReducingDistinction:
      "Keep Body 1 and Body 2 strictly objective for the two views, then dedicate Body 3 solely to your own clear Opinion ('In my view...')."
  }
};
