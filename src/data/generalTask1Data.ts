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
  id: "general-task1-public-library-improvement-semiformal",
  taskType: "IELTS General Training • Writing Task 1",
  letterType: "Semi-Formal",
  title: "Semi-Formal Letter: Feedback & Improvement Ideas for Public Library",
  questionText:
    "WEDNESDAY (Semi Formal)\n\nYou have recently returned from a public library, and noticed various negative aspects that could be improved upon. Write a letter to the manager of the public library. In your letter,\n• Describe the poor experience you had\n• Explain why you feel the library needs alteration\n• Include ideas for the change",
  salutation: "Dear Mr. Bennett,",
  signoff: "Yours sincerely,",
  senderName: "Arpit Patel",
  wordCount: 261,

  architectureRevision: [
    {
      step: "1. Salutation & Opening",
      stage: "Semi-Formal Greeting, Member Context & Purpose",
      badgeColor: "#1e3a8a",
      bgColor: "#eff6ff",
      borderColor: "#bfdbfe",
      textColor: "#1d4ed8",
      summary:
        "Address manager respectfully by surname ('Dear Mr. Bennett,') → Establish identity as a regular library member → Frame feedback constructively ('shortcomings that I feel should be brought to your attention')."
    },
    {
      step: "2. Body Para 1 (Bullet 1)",
      stage: "Poor Library Experience in Specific Detail",
      badgeColor: "#dc2626",
      bgColor: "#fef2f2",
      borderColor: "#fecaca",
      textColor: "#b91c1c",
      summary:
        "Highlight concrete negative aspects: loud reading room (unchallenged phone calls), poorly organised shelving aisles, painfully slow public computers, and faulty desk lamps."
    },
    {
      step: "3. Body Para 2 (Bullet 2)",
      stage: "Why the Library Urgently Needs Alteration",
      badgeColor: "#d97706",
      bgColor: "#fffbeb",
      borderColor: "#fde68a",
      textColor: "#b45309",
      summary:
        "Explain the library's role as a vital community learning hub for students, job seekers & elderly residents → Warn politely that persistent neglect could drive loyal patrons away."
    },
    {
      step: "4. Body Para 3 (Bullet 3)",
      stage: "Practical, Actionable Ideas for Change",
      badgeColor: "#047857",
      bgColor: "#ecfdf5",
      borderColor: "#a7f3d0",
      textColor: "#047857",
      summary:
        "Propose three realistic upgrades: clearly signposted quiet vs collaborative zones, upgraded PCs/lighting + self-checkout kiosk, and clearer shelf genre signage."
    },
    {
      step: "5. Closing & Sign-off",
      stage: "Courteous Appreciation & Exact Semi-Formal Sign-off",
      badgeColor: "#0f172a",
      bgColor: "#f8fafc",
      borderColor: "#cbd5e1",
      textColor: "#0f172a",
      summary:
        "Thank the manager warmly for considering your suggestions + pair 'Dear Mr. Bennett,' strictly with 'Yours sincerely,' and full name ('Arpit Patel')."
    }
  ],

  pptFormatRules: [
    {
      stage: "1. Salutation",
      description: "Respectful semi-formal greeting with title + surname ('Dear Mr. Bennett,').",
      specificRule:
        "Because this is a Semi-Formal letter to a local library manager, address a named manager ('Dear Mr. Bennett,') and pair it strictly with 'Yours sincerely,'."
    },
    {
      stage: "2. Opening (Paragraph 1)",
      description: "Establish community connection and state constructive purpose politely.",
      specificRule:
        "Mention you are a regular member who recently visited, appreciate the library's value, and introduce the shortcomings calmly without sounding hostile."
    },
    {
      stage: "3. Body Para 1 (Bullet 1)",
      description: "Describe the poor experience with clear, observable examples.",
      specificRule:
        "Cover multiple specific negative aspects ('various negative aspects'): noisy reading room, disorganised shelves, slow public computers, and broken desk lamps."
    },
    {
      stage: "4. Body Para 2 (Bullet 2)",
      description: "Explain WHY the library needs alteration for the wider community.",
      specificRule:
        "Connect the defects to real community stakes—students, job seekers, and seniors need a quiet, reliable learning hub, or membership and literacy support will decline."
    },
    {
      stage: "5. Body Para 3 (Bullet 3)",
      description: "Present structured, practical ideas for change (First / Second / Finally).",
      specificRule:
        "Use polite suggestion phrasing ('I would like to suggest a few practical upgrades...') covering quiet/collaborative zoning, hardware/lighting repairs + self-checkout, and clearer shelf signage."
    },
    {
      stage: "6. Closing & Sign-off",
      description: "Appreciative semi-formal closing + matching sign-off and full name.",
      specificRule:
        "Close with courteous goodwill ('Thank you very much for considering these suggestions...') followed strictly by 'Yours sincerely,' and full name ('Arpit Patel')."
    }
  ],

  bullets: [
    {
      id: "bullet-1",
      bulletNumber: 1,
      promptText: "Describe the poor experience you had",
      targetParagraph: "Body Paragraph 1",
      linkerRule: "Measured factual detail ('During my visit, I struggled to... In addition, ... while...')",
      explanation:
        "Report multiple concrete shortcomings ('various negative aspects') calmly: noise from mobile phone calls in the reading room, disorganised shelving aisles, sluggish computers, and broken desk lamps.",
      modelExcerpt:
        "During my visit, I struggled to find a quiet place to study because the main reading room was noticeably loud, with mobile phone conversations going unchallenged near the study desks. In addition, several shelving aisles were poorly organised, making it frustrating to locate reference books, while the public computers were painfully slow and two of the four desk lamps in my section were out of order.",
      keyCollocations: [
        "main reading room",
        "going unchallenged",
        "poorly organised shelving aisles",
        "painfully slow",
        "out of order"
      ]
    },
    {
      id: "bullet-2",
      bulletNumber: 2,
      promptText: "Explain why you feel the library needs alteration",
      targetParagraph: "Body Paragraph 2",
      linkerRule: "Community impact & conditional consequence ('I believe these issues urgently require attention because... If ... persist, ...')",
      explanation:
        "Show thoughtful civic awareness: explain who depends on the library (students, job seekers, elderly residents) and warn politely how ongoing neglect undermines community literacy and patronage.",
      modelExcerpt:
        "I believe these issues urgently require attention because a public library serves as a vital learning hub for students, job seekers, and elderly residents who rely on a calm, dependable workspace. If noise levels, outdated technology, and poor lighting persist, loyal patrons may gradually stop visiting, undermining the library's central role in supporting community literacy and lifelong education.",
      keyCollocations: [
        "vital learning hub",
        "calm, dependable workspace",
        "outdated technology",
        "loyal patrons",
        "lifelong education"
      ]
    },
    {
      id: "bullet-3",
      bulletNumber: 3,
      promptText: "Include ideas for the change",
      targetParagraph: "Body Paragraph 3",
      linkerRule: "Constructive sequenced proposals ('I would like to suggest a few practical upgrades. First, ... Second, ... Finally, ...')",
      explanation:
        "Directly match your ideas to the exact problems raised in Body 1: quiet vs collaborative zones, computer/lighting upgrades + digital self-checkout kiosk, and reorganised shelves with clear genre signage.",
      modelExcerpt:
        "To improve the overall experience, I would like to suggest a few practical upgrades. First, designating a clearly signposted quiet study zone alongside a separate collaborative area would satisfy both silent readers and group visitors. Second, updating the public computers, repairing faulty lighting, and introducing a digital self-checkout kiosk would greatly improve efficiency. Finally, reorganising key shelves with clearer genre signage would help members locate materials independently.",
      keyCollocations: [
        "practical upgrades",
        "clearly signposted quiet study zone",
        "separate collaborative area",
        "digital self-checkout kiosk",
        "clearer genre signage"
      ]
    }
  ],

  paragraphs: [
    {
      id: "opening",
      title: "Opening Paragraph: Member Context & Constructive Purpose",
      purpose: "Establish your relationship as a regular library patron and introduce feedback politely",
      text: "I am writing as a regular member of Central Public Library following my visit yesterday afternoon. While I have long valued our local library, I unfortunately encountered several shortcomings that I feel should be brought to your attention.",
      wordCount: 38,
      ruleHighlight: "Ideal semi-formal balance: opens with genuine appreciation before introducing constructive criticism."
    },
    {
      id: "body1",
      title: "Body Paragraph 1: Poor Library Experience (Bullet 1)",
      purpose: "Detail multiple concrete negative aspects: noise, disorganised shelves, slow PCs, faulty lamps",
      bulletRef: 1,
      text: "During my visit, I struggled to find a quiet place to study because the main reading room was noticeably loud, with mobile phone conversations going unchallenged near the study desks. In addition, several shelving aisles were poorly organised, making it frustrating to locate reference books, while the public computers were painfully slow and two of the four desk lamps in my section were out of order.",
      wordCount: 66,
      ruleHighlight: "Bullet 1 fully developed: satisfies plural 'various negative aspects' with four specific, realistic observations."
    },
    {
      id: "body2",
      title: "Body Paragraph 2: Why the Library Needs Alteration (Bullet 2)",
      purpose: "Explain the library's vital community value and the risk of losing loyal patrons",
      bulletRef: 2,
      text: "I believe these issues urgently require attention because a public library serves as a vital learning hub for students, job seekers, and elderly residents who rely on a calm, dependable workspace. If noise levels, outdated technology, and poor lighting persist, loyal patrons may gradually stop visiting, undermining the library's central role in supporting community literacy and lifelong education.",
      wordCount: 58,
      ruleHighlight: "Bullet 2 fully developed: links physical defects to wider social impact using a crisp first-conditional warning."
    },
    {
      id: "body3",
      title: "Body Paragraph 3: Practical Ideas for Change (Bullet 3)",
      purpose: "Offer three clear, realistic upgrades matching every problem mentioned earlier",
      bulletRef: 3,
      text: "To improve the overall experience, I would like to suggest a few practical upgrades. First, designating a clearly signposted quiet study zone alongside a separate collaborative area would satisfy both silent readers and group visitors. Second, updating the public computers, repairing faulty lighting, and introducing a digital self-checkout kiosk would greatly improve efficiency. Finally, reorganising key shelves with clearer genre signage would help members locate materials independently.",
      wordCount: 67,
      ruleHighlight: "Bullet 3 fully developed: polite modal recommendations ('would satisfy', 'would greatly improve') with First / Second / Finally signposting."
    },
    {
      id: "closing",
      title: "Closing Paragraph: Courteous Goodwill & Appreciation",
      purpose: "Thank the manager constructively and express hope for future improvements",
      text: "Thank you very much for considering these suggestions. I hope this feedback proves helpful, and I look forward to seeing positive improvements during future visits.",
      wordCount: 25,
      ruleHighlight: "Warm yet respectful semi-formal close paired strictly with 'Yours sincerely,' and full name."
    }
  ],

  modelLetter: `Dear Mr. Bennett,

I am writing as a regular member of Central Public Library following my visit yesterday afternoon. While I have long valued our local library, I unfortunately encountered several shortcomings that I feel should be brought to your attention.

During my visit, I struggled to find a quiet place to study because the main reading room was noticeably loud, with mobile phone conversations going unchallenged near the study desks. In addition, several shelving aisles were poorly organised, making it frustrating to locate reference books, while the public computers were painfully slow and two of the four desk lamps in my section were out of order.

I believe these issues urgently require attention because a public library serves as a vital learning hub for students, job seekers, and elderly residents who rely on a calm, dependable workspace. If noise levels, outdated technology, and poor lighting persist, loyal patrons may gradually stop visiting, undermining the library's central role in supporting community literacy and lifelong education.

To improve the overall experience, I would like to suggest a few practical upgrades. First, designating a clearly signposted quiet study zone alongside a separate collaborative area would satisfy both silent readers and group visitors. Second, updating the public computers, repairing faulty lighting, and introducing a digital self-checkout kiosk would greatly improve efficiency. Finally, reorganising key shelves with clearer genre signage would help members locate materials independently.

Thank you very much for considering these suggestions. I hope this feedback proves helpful, and I look forward to seeing positive improvements during future visits.

Yours sincerely,
Arpit Patel`,

  toneGuidelines: [
    {
      rule: "Pair named semi-formal greeting ('Dear Mr. Bennett,') strictly with 'Yours sincerely,'",
      doExample: "Dear Mr. Bennett, ... Yours sincerely, Arpit Patel",
      dontExample: "Dear Mr. Bennett, ... Yours faithfully, Arpit"
    },
    {
      rule: "Sound constructive and civic-minded—never aggressive or rude",
      doExample: "While I have long valued our local library, I unfortunately encountered several shortcomings...",
      dontExample: "Your library is a complete mess and your staff never do their job!"
    },
    {
      rule: "Use polite softening modals ('would', 'could') when proposing ideas",
      doExample: "I would like to suggest a few practical upgrades... designating a quiet zone would satisfy...",
      dontExample: "You must immediately buy new computers and kick noisy people out!"
    },
    {
      rule: "Keep register polished and consistent (no slang or casual contractions)",
      doExample: "I am writing as a regular member... Thank you very much for considering these suggestions.",
      dontExample: "Hey Mr. Bennett, I'm just writing to say the library's kinda awful lately."
    }
  ],

  vocabList: [
    {
      term: "Encounter several shortcomings",
      definition: "Polite semi-formal way to say you noticed multiple faults or weaknesses.",
      example: "During my recent visit, I unfortunately encountered several shortcomings in the reading room.",
      category: "Problem Description"
    },
    {
      term: "Brought to your attention",
      definition: "Courteous phrase for informing a manager about issues needing action.",
      example: "I encountered a few concerns that I feel should be brought to your attention.",
      category: "Professional Etiquette"
    },
    {
      term: "Going unchallenged",
      definition: "Continuing without staff intervention or polite enforcement of rules.",
      example: "Loud phone conversations were going unchallenged right beside the study desks.",
      category: "Problem Description"
    },
    {
      term: "Poorly organised shelving aisles",
      definition: "Book rows where volumes are misplaced or lack clear categorisation.",
      example: "Poorly organised shelving aisles made locating reference books unnecessarily frustrating.",
      category: "Problem Description"
    },
    {
      term: "Out of order",
      definition: "Broken or temporarily not functioning properly.",
      example: "Two of the four desk lamps in the quiet reading section were out of order.",
      category: "Problem Description"
    },
    {
      term: "Vital learning hub",
      definition: "An indispensable community centre supporting study, research, and access to knowledge.",
      example: "A public library serves as a vital learning hub for students and job seekers alike.",
      category: "Formal Correspondence"
    },
    {
      term: "Calm, dependable workspace",
      definition: "A quiet, well-equipped environment visitors can rely on regularly.",
      example: "Many local residents rely on the library for a calm, dependable workspace.",
      category: "Professional Etiquette"
    },
    {
      term: "Loyal patrons",
      definition: "Regular, long-standing visitors and members of a library or public facility.",
      example: "If these shortcomings persist, loyal patrons may gradually stop visiting.",
      category: "Formal Correspondence"
    },
    {
      term: "Lifelong education",
      definition: "Ongoing learning and personal development across every stage of adulthood.",
      example: "Well-maintained libraries play a central role in supporting community literacy and lifelong education.",
      category: "Formal Correspondence"
    },
    {
      term: "Clearly signposted quiet study zone",
      definition: "A designated silent reading space marked with unmistakable visual notices.",
      example: "Designating a clearly signposted quiet study zone would reduce background distractions.",
      category: "Constructive Solutions"
    },
    {
      term: "Digital self-checkout kiosk",
      definition: "An automated touchscreen station allowing members to borrow and return books quickly.",
      example: "Introducing a digital self-checkout kiosk would greatly improve borrowing efficiency.",
      category: "Constructive Solutions"
    },
    {
      term: "Clearer genre signage",
      definition: "Visible, well-labelled category signs helping visitors find books independently.",
      example: "Reorganising key shelves with clearer genre signage would help members locate books faster.",
      category: "Constructive Solutions"
    }
  ]
};
