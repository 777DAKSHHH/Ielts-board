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
  id: "general-task1-study-abroad-accommodation-complaint",
  taskType: "IELTS General Training • Writing Task 1",
  letterType: "Formal",
  title: "Formal Letter: Complaint About Study-Abroad Accommodation",
  questionText:
    "FRIDAY (Formal)\n\nYou are enrolled in a study abroad course in another country. Your accommodation was arranged by the course provider, and there is a major problem with that accommodation.\n\nWrite a letter to the course provider. In your letter,\n• Introduce yourself and describe the problem\n• Describe the accommodation you thought you were getting\n• Ask the provider to solve the problem",
  salutation: "Dear Sir or Madam,",
  signoff: "Yours faithfully,",
  senderName: "Arpit Patel",
  wordCount: 268,

  architectureRevision: [
    {
      step: "1. Salutation & Opening",
      stage: "Formal Greeting, Self-Introduction & Purpose (Bullet 1a)",
      badgeColor: "#1e3a8a",
      bgColor: "#eff6ff",
      borderColor: "#bfdbfe",
      textColor: "#1d4ed8",
      summary: "Address unknown provider formally ('Dear Sir or Madam,') → Introduce name, study-abroad programme & student ID → State purpose clearly (reporting a major accommodation problem)."
    },
    {
      step: "2. Body Para 1 (Bullet 1)",
      stage: "Major Accommodation Problem in Detail",
      badgeColor: "#dc2626",
      bgColor: "#fef2f2",
      borderColor: "#fecaca",
      textColor: "#b91c1c",
      summary: "Placed in a cramped basement shared room instead of a private studio → Malfunctioning heating & persistent dampness/odour disrupting sleep and academic concentration."
    },
    {
      step: "3. Body Para 2 (Bullet 2)",
      stage: "Expected vs Actual Accommodation",
      badgeColor: "#d97706",
      bgColor: "#fffbeb",
      borderColor: "#fde68a",
      textColor: "#b45309",
      summary: "Cite brochure & signed booking confirmation guaranteeing a bright self-contained studio, en-suite bathroom, central heating, and high-speed Wi-Fi for which an extra fee was paid."
    },
    {
      step: "4. Body Para 3 (Bullet 3)",
      stage: "Firm, Practical Resolution Request",
      badgeColor: "#047857",
      bgColor: "#ecfdf5",
      borderColor: "#a7f3d0",
      textColor: "#047857",
      summary: "Request urgent relocation to a contracted studio by Friday — or comparable partner housing at no extra charge / a prompt partial refund."
    },
    {
      step: "5. Closing & Sign-off",
      stage: "Formal Expectation & Exact Formal Sign-off",
      badgeColor: "#0f172a",
      bgColor: "#f8fafc",
      borderColor: "#cbd5e1",
      textColor: "#0f172a",
      summary: "Expect prompt written confirmation + pair 'Dear Sir or Madam,' strictly with 'Yours faithfully,' and full name ('Arpit Patel')."
    }
  ],

  pptFormatRules: [
    {
      stage: "1. Salutation",
      description: "Strict formal greeting for an unnamed organisation ('Dear Sir or Madam,').",
      specificRule: "Because you are writing to a course provider without a named contact, open with 'Dear Sir or Madam,' followed by a comma."
    },
    {
      stage: "2. Opening (Paragraph 1)",
      description: "Introduce yourself clearly and state the exact formal purpose.",
      specificRule: "Give your full name, enrolled programme, and student ID, then state directly: 'I am writing to formally report a serious problem with the accommodation arranged on my behalf.'"
    },
    {
      stage: "3. Body Para 1 (Bullet 1)",
      description: "Describe the major accommodation problem concretely (no informal rant).",
      specificRule: "Detail specific, measurable defects (cramped basement shared room, malfunctioning heating, wall dampness) and explain their direct impact on your rest and coursework."
    },
    {
      stage: "4. Body Para 2 (Bullet 2)",
      description: "Contrast clearly with the accommodation promised in your booking.",
      specificRule: "Reference official documentation (programme brochure & signed confirmation): bright self-contained single studio, en-suite bathroom, central heating, Wi-Fi, and supplementary fee paid."
    },
    {
      stage: "5. Body Para 3 (Bullet 3)",
      description: "Ask the provider to resolve the issue with a clear timeline and options.",
      specificRule: "Use formal diplomatic phrasing ('I kindly request that you resolve this discrepancy as a matter of urgency...') specifying relocation by Friday or partner housing / partial refund."
    },
    {
      stage: "6. Closing & Sign-off",
      description: "Formal closing line + exact matching sign-off and full name.",
      specificRule: "End with 'I look forward to your prompt written confirmation.' followed strictly by 'Yours faithfully,' and your full name ('Arpit Patel') — zero contractions anywhere."
    }
  ],

  bullets: [
    {
      id: "bullet-1",
      bulletNumber: 1,
      promptText: "Introduce yourself and describe the problem",
      targetParagraph: "Opening + Body Paragraph 1",
      linkerRule: "Direct factual opening (zero informal filler; state identity + exact defects clearly)",
      explanation:
        "Identify your name, course, and student ID in the Opening, then detail the specific defects (cramped shared basement room, broken heating, dampness) and their effect on your studies.",
      modelExcerpt:
        "Upon arriving at Oakwood Residence last Sunday, I was dismayed to discover that I had been placed in a cramped, poorly ventilated shared room on the basement level rather than a private studio. Worse still, the heating system is malfunctioning despite chilly evening temperatures, and persistent dampness along the exterior wall has caused an unpleasant odour that makes it extremely difficult to sleep or concentrate on my coursework.",
      keyCollocations: [
        "formally report a serious problem",
        "poorly ventilated shared room",
        "malfunctioning heating system",
        "persistent dampness",
        "concentrate on my coursework"
      ]
    },
    {
      id: "bullet-2",
      bulletNumber: 2,
      promptText: "Describe the accommodation you thought you were getting",
      targetParagraph: "Body Paragraph 2",
      linkerRule: "Contrast & contractual reference ('Prior to my departure, your official brochure... explicitly guaranteed...')",
      explanation:
        "Contrast your current room sharply against the exact features promised in the brochure and signed booking confirmation (self-contained studio, en-suite, heating, Wi-Fi, location, extra fee).",
      modelExcerpt:
        "Prior to my departure, your official programme brochure and my signed booking confirmation explicitly guaranteed a bright, self-contained single studio with an en-suite bathroom, reliable central heating, and high-speed Wi-Fi within fifteen minutes of the main campus. I paid a substantial supplementary fee specifically for these standards so that I could study comfortably and independently throughout the semester.",
      keyCollocations: [
        "signed booking confirmation",
        "explicitly guaranteed",
        "self-contained single studio",
        "en-suite bathroom",
        "substantial supplementary fee"
      ]
    },
    {
      id: "bullet-3",
      bulletNumber: 3,
      promptText: "Ask the provider to solve the problem",
      targetParagraph: "Body Paragraph 3",
      linkerRule: "Polite yet firm formal request ('Accordingly, I kindly request that you resolve this discrepancy...')",
      explanation:
        "Propose a clear, reasonable solution with a specific deadline (relocation to contracted studio by Friday) plus fair fallback options (partner housing at no extra cost or partial refund).",
      modelExcerpt:
        "Accordingly, I kindly request that you resolve this discrepancy as a matter of urgency by relocating me to a private studio matching the specifications in my contract no later than Friday. Should an equivalent room not be immediately available, I would expect either a transfer to comparable partner housing at no extra cost or a prompt partial refund reflecting the reduced quality of my current room.",
      keyCollocations: [
        "resolve this discrepancy",
        "as a matter of urgency",
        "matching the specifications",
        "comparable partner housing",
        "prompt partial refund"
      ]
    }
  ],

  paragraphs: [
    {
      id: "opening",
      title: "Opening Paragraph: Self-Introduction & Purpose (Bullet 1a)",
      purpose: "Identify yourself (name, course, student ID) and state your formal complaint immediately",
      bulletRef: 1,
      text: "My name is Arpit Patel, and I am currently enrolled in your Autumn Business Management study-abroad programme in London (Student ID: UK-4821). I am writing to formally report a serious and unacceptable problem with the student accommodation arranged on my behalf by your organisation.",
      wordCount: 44,
      ruleHighlight: "Crisp formal opening: full identity, course context, and unambiguous statement of purpose (zero contractions)."
    },
    {
      id: "body1",
      title: "Body Paragraph 1: Major Accommodation Defects (Bullet 1b)",
      purpose: "Specify the room mismatch, broken heating, dampness, and direct impact on sleep and study",
      bulletRef: 1,
      text: "Upon arriving at Oakwood Residence last Sunday, I was dismayed to discover that I had been placed in a cramped, poorly ventilated shared room on the basement level rather than a private studio. Worse still, the heating system is malfunctioning despite chilly evening temperatures, and persistent dampness along the exterior wall has caused an unpleasant odour that makes it extremely difficult to sleep or concentrate on my coursework.",
      wordCount: 68,
      ruleHighlight: "Bullet 1 fully developed: concrete physical defects linked directly to academic disruption."
    },
    {
      id: "body2",
      title: "Body Paragraph 2: Promised Accommodation Standards (Bullet 2)",
      purpose: "Cite official brochure & signed confirmation detailing the exact studio and extra fee paid",
      bulletRef: 2,
      text: "Prior to my departure, your official programme brochure and my signed booking confirmation explicitly guaranteed a bright, self-contained single studio with an en-suite bathroom, reliable central heating, and high-speed Wi-Fi within fifteen minutes of the main campus. I paid a substantial supplementary fee specifically for these standards so that I could study comfortably and independently throughout the semester.",
      wordCount: 58,
      ruleHighlight: "Bullet 2 fully developed: contractual evidence contrasts promised standards sharply against reality."
    },
    {
      id: "body3",
      title: "Body Paragraph 3: Urgent Resolution & Fallback Options (Bullet 3)",
      purpose: "Request relocation by Friday or comparable partner housing / fair partial refund",
      bulletRef: 3,
      text: "Accordingly, I kindly request that you resolve this discrepancy as a matter of urgency by relocating me to a private studio matching the specifications in my contract no later than Friday. Should an equivalent room not be immediately available, I would expect either a transfer to comparable partner housing at no extra cost or a prompt partial refund reflecting the reduced quality of my current room.",
      wordCount: 66,
      ruleHighlight: "Bullet 3 fully developed: polite yet firm formal request with deadline and Band 9 inverted conditional ('Should an equivalent room...')."
    },
    {
      id: "closing",
      title: "Closing Paragraph: Formal Expectation of Prompt Action",
      purpose: "Signal seriousness professionally and invite quick written confirmation",
      text: "I trust that your accommodation office will treat this complaint with the seriousness it warrants, and I look forward to your prompt written confirmation.",
      wordCount: 24,
      ruleHighlight: "Classic formal closing paired cleanly with 'Yours faithfully,' and full name."
    }
  ],

  modelLetter: `Dear Sir or Madam,

My name is Arpit Patel, and I am currently enrolled in your Autumn Business Management study-abroad programme in London (Student ID: UK-4821). I am writing to formally report a serious and unacceptable problem with the student accommodation arranged on my behalf by your organisation.

Upon arriving at Oakwood Residence last Sunday, I was dismayed to discover that I had been placed in a cramped, poorly ventilated shared room on the basement level rather than a private studio. Worse still, the heating system is malfunctioning despite chilly evening temperatures, and persistent dampness along the exterior wall has caused an unpleasant odour that makes it extremely difficult to sleep or concentrate on my coursework.

Prior to my departure, your official programme brochure and my signed booking confirmation explicitly guaranteed a bright, self-contained single studio with an en-suite bathroom, reliable central heating, and high-speed Wi-Fi within fifteen minutes of the main campus. I paid a substantial supplementary fee specifically for these standards so that I could study comfortably and independently throughout the semester.

Accordingly, I kindly request that you resolve this discrepancy as a matter of urgency by relocating me to a private studio matching the specifications in my contract no later than Friday. Should an equivalent room not be immediately available, I would expect either a transfer to comparable partner housing at no extra cost or a prompt partial refund reflecting the reduced quality of my current room.

I trust that your accommodation office will treat this complaint with the seriousness it warrants, and I look forward to your prompt written confirmation.

Yours faithfully,
Arpit Patel`,

  toneGuidelines: [
    {
      rule: "Pair 'Dear Sir or Madam,' strictly with 'Yours faithfully,' + full name",
      doExample: "Dear Sir or Madam, ... Yours faithfully, Arpit Patel",
      dontExample: "Dear Sir or Madam, ... Best wishes, Arpit"
    },
    {
      rule: "Eliminate ALL contractions and slang throughout the letter",
      doExample: "I am writing to formally report... it is extremely difficult to sleep...",
      dontExample: "I'm writing because my room's terrible and I can't study at all!"
    },
    {
      rule: "Remain firm, objective, and polite—never rude or emotional",
      doExample: "I was dismayed to discover... I kindly request that you resolve this discrepancy...",
      dontExample: "Your company cheated me and gave me a disgusting dungeon!"
    },
    {
      rule: "Use formal conditionals and precise contractual vocabulary",
      doExample: "Should an equivalent room not be immediately available, I would expect a prompt partial refund.",
      dontExample: "If you don't have another room, give me my money back right away."
    }
  ],

  vocabList: [
    {
      term: "Formally report",
      definition: "To officially notify an organisation about a serious defect or breach of service.",
      example: "I am writing to formally report a major issue with my assigned student housing.",
      category: "Formal Correspondence"
    },
    {
      term: "Dismayed to discover",
      definition: "Politely formal way of expressing shock and deep disappointment.",
      example: "Upon arrival, I was dismayed to discover that my room was shared and unheated.",
      category: "Problem Description"
    },
    {
      term: "Poorly ventilated",
      definition: "Lacking adequate airflow or fresh air circulation, often causing dampness.",
      example: "A cramped, poorly ventilated basement room is unsuitable for long-term study.",
      category: "Problem Description"
    },
    {
      term: "Malfunctioning heating system",
      definition: "A central heating unit that fails to operate reliably or maintain warmth.",
      example: "The malfunctioning heating system left the room uncomfortably cold every evening.",
      category: "Problem Description"
    },
    {
      term: "Persistent dampness",
      definition: "Ongoing moisture in walls or ceilings that causes odour and health discomfort.",
      example: "Persistent dampness along the exterior wall has created an unpleasant smell.",
      category: "Problem Description"
    },
    {
      term: "Self-contained studio",
      definition: "A private room equipped with its own bathroom and independent living amenities.",
      example: "My booking confirmation guaranteed a bright, self-contained single studio.",
      category: "Formal Correspondence"
    },
    {
      term: "Explicitly guaranteed",
      definition: "Clearly and unmistakably promised in writing within official documents.",
      example: "The official programme brochure explicitly guaranteed reliable high-speed Wi-Fi.",
      category: "Formal Correspondence"
    },
    {
      term: "Substantial supplementary fee",
      definition: "A significant extra charge paid for upgraded accommodation standards.",
      example: "I paid a substantial supplementary fee specifically to secure private housing.",
      category: "Professional Etiquette"
    },
    {
      term: "Resolve this discrepancy",
      definition: "To fix an unacceptable mismatch between what was promised and what was provided.",
      example: "I kindly request that your office resolve this discrepancy without delay.",
      category: "Constructive Solutions"
    },
    {
      term: "As a matter of urgency",
      definition: "Formal expression requesting immediate, high-priority action.",
      example: "Please arrange my relocation to an appropriate studio as a matter of urgency.",
      category: "Constructive Solutions"
    },
    {
      term: "Comparable partner housing",
      definition: "Alternative accommodation of equal standard managed by an affiliated provider.",
      example: "If no studio is vacant, please transfer me to comparable partner housing at no extra cost.",
      category: "Constructive Solutions"
    },
    {
      term: "Prompt partial refund",
      definition: "A timely reimbursement returning the price difference for lower-standard service.",
      example: "Otherwise, I would expect a prompt partial refund reflecting the reduced room quality.",
      category: "Escalation & Legal Action"
    }
  ]
};
