export interface GeneralTask1Bullet {
  id: string;
  bulletNumber: number;
  promptText: string;
  targetParagraph: string;
  linkerRule: string;
  explanation: string;
  modelExcerpt: string;
  keyCollocations: string[];
}

export interface GeneralTask1Data {
  id: string;
  taskType: string;
  letterType: "Semi-Formal" | "Formal" | "Informal";
  title: string;
  questionText: string;
  salutation: string;
  signoff: string;
  senderName: string;
  wordCount: number;
  bullets: GeneralTask1Bullet[];
  paragraphs: {
    id: string;
    title: string;
    purpose: string;
    text: string;
    wordCount: number;
    bulletRef?: number;
    ruleHighlight?: string;
  }[];
  modelLetter: string;
  toneGuidelines: {
    rule: string;
    doExample: string;
    dontExample: string;
  }[];
  pptFormatRules: {
    stage: string;
    description: string;
    specificRule: string;
  }[];
  vocabList: {
    term: string;
    definition: string;
    example: string;
    category:
      | "Professional Etiquette"
      | "Internship & Learning"
      | "Corporate Operations"
      | "Formal Correspondence"
      | "Festive Traditions"
      | "Cultural Significance"
      | "Personal Impressions"
      | "Informal Conversational"
      | "Problem Description"
      | "Constructive Solutions"
      | "Escalation & Legal Action";
  }[];
  architectureRevision?: {
    step: string;
    stage: string;
    badgeColor: string;
    bgColor: string;
    borderColor: string;
    textColor: string;
    summary: string;
  }[];
}

export const GENERAL_TASK1_DATA: GeneralTask1Data = {
  id: "general-task1-promotion-request-formal",
  taskType: "IELTS General Training • Writing Task 1",
  letterType: "Formal",
  title: "Formal Letter: Requesting a Promotion After Two Years with Your Company",
  questionText:
    "WEDNESDAY (Formal)\n\nYou have been working with your company for two years and are interested in a promotion. Write a letter to the manager. In your letter,\n\n- Explain your varied achievements over the past two years\n- Express your interest in going with the company\n- Ask for a meeting to discuss a potential promotion",
  salutation: "Dear Mr. Henderson,",
  signoff: "Yours sincerely,",
  senderName: "Arpit Patel",
  wordCount: 226,

  architectureRevision: [
    {
      step: "1. Salutation & Opening",
      stage: "Formal Title + Clear Purpose Statement",
      badgeColor: "#1d4ed8",
      bgColor: "#eff6ff",
      borderColor: "#bfdbfe",
      textColor: "#1e40af",
      summary:
        "Open formally with manager's surname ('Dear Mr. Henderson,') → Mark two rewarding years at the firm → State your purpose clearly: applying to be considered for a promotion."
    },
    {
      step: "2. Body Para 1 (Bullet 1)",
      stage: "Varied Achievements Over 2 Years",
      badgeColor: "#047857",
      bgColor: "#ecfdf5",
      borderColor: "#a7f3d0",
      textColor: "#047857",
      summary:
        "Show VARIED impact across 3 areas: operational efficiency (cut onboarding turnaround by 25%), client retention (96% key account renewal), and team leadership (mentored 4 junior staff)."
    },
    {
      step: "3. Body Para 2 (Bullet 2)",
      stage: "Commitment to Growing with the Company",
      badgeColor: "#7c3aed",
      bgColor: "#f5f3ff",
      borderColor: "#ddd6fe",
      textColor: "#6d28d9",
      summary:
        "Express genuine long-term loyalty → Praise the company's collaborative culture & regional expansion → State clearly you want to build your future career internally."
    },
    {
      step: "4. Body Para 3 (Bullet 3)",
      stage: "Formal Meeting Request",
      badgeColor: "#d97706",
      bgColor: "#fffbeb",
      borderColor: "#fde68a",
      textColor: "#b45309",
      summary:
        "Politely request a brief meeting next week (propose Tuesday or Thursday afternoon) to review your record, discuss potential promotion pathways, and welcome constructive feedback."
    },
    {
      step: "5. Closing & Sign-off",
      stage: "Courteous Formal Close + 'Yours sincerely,'",
      badgeColor: "#0f172a",
      bgColor: "#f8fafc",
      borderColor: "#cbd5e1",
      textColor: "#0f172a",
      summary:
        "Thank the manager for their guidance and consideration → Pair 'Dear Mr. Henderson,' strictly with 'Yours sincerely,' + full name ('Arpit Patel') — zero contractions."
    }
  ],

  pptFormatRules: [
    {
      stage: "1. Salutation",
      description: "Strict formal greeting using your manager's title and surname ('Dear Mr. Henderson,').",
      specificRule:
        "Because you have worked with your manager for two years, you know their surname—use 'Dear Mr. [Surname],' (never first name alone in a Formal letter)."
    },
    {
      stage: "2. Opening (Formal Purpose)",
      description: "Direct, respectful opening stating your tenure and promotion interest immediately.",
      specificRule:
        "Avoid casual greetings ('How are you?') and contractions—write 'I am writing to formally express my interest in being considered for a promotion...'"
    },
    {
      stage: "3. Body Para 1 (Bullet 1 — Varied Achievements)",
      description: "Highlight genuinely VARIED accomplishments (efficiency, clients, and mentoring).",
      specificRule:
        "Notice the word 'varied': do not list only sales! Combine process improvement (25% faster onboarding), client retention (96%), and mentoring 4 junior associates."
    },
    {
      stage: "4. Body Para 2 (Bullet 2 — Going/Growing Forward)",
      description: "Show strong long-term loyalty and enthusiasm for growing alongside the organisation.",
      specificRule:
        "Connect your personal career ambition directly to the company's upcoming regional expansion and collaborative culture."
    },
    {
      stage: "5. Body Para 3 (Bullet 3 — Meeting Request)",
      description: "Request a structured one-to-one meeting with polite flexibility.",
      specificRule:
        "Use polite modal framing ('I would greatly appreciate the opportunity to meet with you next week...') and offer concrete time windows while respecting their schedule."
    },
    {
      stage: "6. Closing & Sign-off",
      description: "Formal gratitude + exact 'Yours sincerely,' + full name.",
      specificRule:
        "Pair 'Dear Mr. Henderson,' strictly with 'Yours sincerely,' and your full name ('Arpit Patel')—never 'Cheers' or 'Best wishes'."
    }
  ],

  bullets: [
    {
      id: "bullet-1",
      bulletNumber: 1,
      promptText: "Explain your varied achievements over the past two years",
      targetParagraph: "Body Paragraph 1",
      linkerRule: "Measurable multi-dimensional impact ('Over the past twenty-four months, I have... In addition to..., I have also mentored...')",
      explanation:
        "Deliver genuinely varied achievements covering three distinct pillars: operational efficiency (25% faster client onboarding), commercial results (96% key-account retention), and leadership (mentoring four junior associates).",
      modelExcerpt:
        "Over the past twenty-four months, I have consistently exceeded my performance benchmarks across several areas. Most notably, I redesigned our client onboarding workflow, reducing average turnaround times by 25 per cent while maintaining a 96 per cent retention rate across key corporate accounts. In addition to my individual targets, I have also mentored four junior associates, each of whom now independently manages client portfolios.",
      keyCollocations: [
        "consistently exceeded performance benchmarks",
        "redesigned our client onboarding workflow",
        "reducing average turnaround times",
        "retention rate across key accounts",
        "mentored four junior associates"
      ]
    },
    {
      id: "bullet-2",
      bulletNumber: 2,
      promptText: "Express your interest in going with the company",
      targetParagraph: "Body Paragraph 2",
      linkerRule: "Long-term commitment & shared vision ('What motivates me most is my strong commitment to growing alongside the company...')",
      explanation:
        "Communicate genuine loyalty and enthusiasm for continuing long-term with the organisation, linking your ambition for greater responsibility to the company's upcoming regional expansion.",
      modelExcerpt:
        "What motivates me most is my strong commitment to growing alongside the company over the long term. I deeply value our collaborative team culture and the ambitious regional expansion planned for next year, and I am eager to contribute at a higher strategic level rather than seeking progression elsewhere.",
      keyCollocations: [
        "strong commitment to growing alongside",
        "collaborative team culture",
        "ambitious regional expansion",
        "contribute at a higher strategic level",
        "seeking progression elsewhere"
      ]
    },
    {
      id: "bullet-3",
      bulletNumber: 3,
      promptText: "Ask for a meeting to discuss a potential promotion",
      targetParagraph: "Body Paragraph 3",
      linkerRule: "Polite formal modal request ('With this in mind, I would greatly appreciate the opportunity to schedule a brief meeting...')",
      explanation:
        "Politely request a meeting at the manager's convenience (proposing Tuesday or Thursday afternoon next week) to review your record, explore potential promotion opportunities, and receive constructive guidance.",
      modelExcerpt:
        "With this in mind, I would greatly appreciate the opportunity to schedule a brief meeting with you next week to discuss a potential promotion and how I can best prepare for greater leadership responsibilities. I am available on Tuesday or Thursday afternoon, though I would be pleased to adjust to any time that suits your schedule.",
      keyCollocations: [
        "greatly appreciate the opportunity",
        "schedule a brief meeting",
        "discuss a potential promotion",
        "greater leadership responsibilities",
        "suits your schedule"
      ]
    }
  ],

  paragraphs: [
    {
      id: "opening",
      title: "Opening Paragraph: Tenure & Formal Promotion Interest",
      purpose: "State your two-year tenure respectfully and declare your formal purpose immediately",
      text: "I am writing to formally express my interest in being considered for a promotion as I complete my second rewarding year as a Senior Operations Executive with our firm.",
      wordCount: 29,
      ruleHighlight: "Crisp formal opener: zero contractions ('I am writing to formally express...'), clear role and tenure."
    },
    {
      id: "body1",
      title: "Body Paragraph 1: Varied Achievements Over Two Years (Bullet 1)",
      purpose: "Prove varied impact across workflow efficiency, client retention, and team mentoring",
      bulletRef: 1,
      text: "Over the past twenty-four months, I have consistently exceeded my performance benchmarks across several areas. Most notably, I redesigned our client onboarding workflow, reducing average turnaround times by 25 per cent while maintaining a 96 per cent retention rate across key corporate accounts. In addition to my individual targets, I have also mentored four junior associates, each of whom now independently manages client portfolios.",
      wordCount: 64,
      ruleHighlight: "Bullet 1 mastered: 3 genuinely VARIED achievements (process, clients, mentoring) backed by crisp metrics."
    },
    {
      id: "body2",
      title: "Body Paragraph 2: Commitment to Growing with the Company (Bullet 2)",
      purpose: "Express long-term loyalty and eagerness to progress internally during company expansion",
      bulletRef: 2,
      text: "What motivates me most is my strong commitment to growing alongside the company over the long term. I deeply value our collaborative team culture and the ambitious regional expansion planned for next year, and I am eager to contribute at a higher strategic level rather than seeking progression elsewhere.",
      wordCount: 49,
      ruleHighlight: "Bullet 2 mastered: blends company loyalty with forward-looking strategic ambition."
    },
    {
      id: "body3",
      title: "Body Paragraph 3: Requesting a Meeting (Bullet 3)",
      purpose: "Politely propose a meeting next week with flexible timing to discuss promotion prospects",
      bulletRef: 3,
      text: "With this in mind, I would greatly appreciate the opportunity to schedule a brief meeting with you next week to discuss a potential promotion and how I can best prepare for greater leadership responsibilities. I am available on Tuesday or Thursday afternoon, though I would be pleased to adjust to any time that suits your schedule.",
      wordCount: 56,
      ruleHighlight: "Bullet 3 mastered: respectful modal phrasing ('I would greatly appreciate...') + concrete yet flexible scheduling."
    },
    {
      id: "closing",
      title: "Closing Paragraph: Formal Appreciation & Sign-off",
      purpose: "Thank the manager for ongoing support and close with strict formal convention",
      text: "Thank you very much for your continued guidance and for considering my request. I look forward to speaking with you soon.",
      wordCount: 21,
      ruleHighlight: "Exact formal pairing: 'Dear Mr. Henderson,' ↔ 'Yours sincerely, Arpit Patel'."
    }
  ],

  modelLetter: `Dear Mr. Henderson,

I am writing to formally express my interest in being considered for a promotion as I complete my second rewarding year as a Senior Operations Executive with our firm.

Over the past twenty-four months, I have consistently exceeded my performance benchmarks across several areas. Most notably, I redesigned our client onboarding workflow, reducing average turnaround times by 25 per cent while maintaining a 96 per cent retention rate across key corporate accounts. In addition to my individual targets, I have also mentored four junior associates, each of whom now independently manages client portfolios.

What motivates me most is my strong commitment to growing alongside the company over the long term. I deeply value our collaborative team culture and the ambitious regional expansion planned for next year, and I am eager to contribute at a higher strategic level rather than seeking progression elsewhere.

With this in mind, I would greatly appreciate the opportunity to schedule a brief meeting with you next week to discuss a potential promotion and how I can best prepare for greater leadership responsibilities. I am available on Tuesday or Thursday afternoon, though I would be pleased to adjust to any time that suits your schedule.

Thank you very much for your continued guidance and for considering my request. I look forward to speaking with you soon.

Yours sincerely,
Arpit Patel`,

  toneGuidelines: [
    {
      rule: "Pair formal surname salutation ('Dear Mr. Henderson,') with 'Yours sincerely,' + full name",
      doExample: "Dear Mr. Henderson, ... Yours sincerely, Arpit Patel",
      dontExample: "Hi Mark, ... Warm wishes, Arpit"
    },
    {
      rule: "Avoid contractions completely to preserve a polished formal business register",
      doExample: "I am writing to formally express... I would greatly appreciate the opportunity...",
      dontExample: "I'm writing because I'd really love a quick chat about getting promoted."
    },
    {
      rule: "Sound confident yet respectful — quantify achievements without boasting or demanding",
      doExample: "I redesigned our client onboarding workflow, reducing average turnaround times by 25 per cent.",
      dontExample: "I am clearly the hardest worker here, so I deserve a promotion immediately."
    },
    {
      rule: "Frame your meeting request politely with flexible scheduling",
      doExample: "I am available on Tuesday or Thursday afternoon, though I would be pleased to adjust to any time that suits your schedule.",
      dontExample: "Please meet me on Tuesday at 3 PM to confirm my new salary."
    }
  ],

  vocabList: [
    {
      term: "Formally express my interest",
      definition: "Polite, professional way to announce your candidacy for a role or promotion.",
      example: "I am writing to formally express my interest in being considered for a promotion.",
      category: "Formal Correspondence"
    },
    {
      term: "Performance benchmarks",
      definition: "Official company targets or measurable quality standards used to evaluate staff.",
      example: "Over the past twenty-four months, I have consistently exceeded my performance benchmarks.",
      category: "Corporate Operations"
    },
    {
      term: "Client onboarding workflow",
      definition: "The structured step-by-step process used to welcome and set up new clients.",
      example: "I redesigned our client onboarding workflow to eliminate recurring delays.",
      category: "Corporate Operations"
    },
    {
      term: "Turnaround times",
      definition: "The total time required to complete a business task or client request.",
      example: "Streamlining the process reduced average turnaround times by 25 per cent.",
      category: "Corporate Operations"
    },
    {
      term: "Retention rate",
      definition: "The percentage of existing clients or employees who remain loyal over time.",
      example: "I maintained a 96 per cent retention rate across key corporate accounts.",
      category: "Corporate Operations"
    },
    {
      term: "Mentored junior associates",
      definition: "Guided, trained, and supported less experienced colleagues to build their skills.",
      example: "I have mentored four junior associates who now manage portfolios independently.",
      category: "Professional Etiquette"
    },
    {
      term: "Growing alongside the company",
      definition: "Developing your long-term career within the same expanding organisation.",
      example: "What motivates me most is my strong commitment to growing alongside the company.",
      category: "Professional Etiquette"
    },
    {
      term: "Collaborative team culture",
      definition: "A supportive workplace environment where colleagues share ideas and solve problems together.",
      example: "I deeply value our collaborative team culture and transparent leadership.",
      category: "Professional Etiquette"
    },
    {
      term: "Higher strategic level",
      definition: "Taking responsibility for broader planning, leadership, and long-term decisions.",
      example: "I am eager to contribute at a higher strategic level during next year's expansion.",
      category: "Corporate Operations"
    },
    {
      term: "With this in mind",
      definition: "Polite formal transition phrase linking your justification directly to your request.",
      example: "With this in mind, I would greatly appreciate the opportunity to schedule a brief meeting.",
      category: "Formal Correspondence"
    },
    {
      term: "Leadership responsibilities",
      definition: "Duties involving guiding teams, making decisions, and overseeing wider deliverables.",
      example: "I would welcome your advice on how to prepare for greater leadership responsibilities.",
      category: "Professional Etiquette"
    },
    {
      term: "Suits your schedule",
      definition: "Respectful formal phrase offering flexibility around a senior manager's availability.",
      example: "I would be pleased to adjust to any time that suits your schedule.",
      category: "Formal Correspondence"
    }
  ]
};
