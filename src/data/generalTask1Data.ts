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
  id: "general-task1-late-rent-request-semiformal",
  taskType: "IELTS General Training • Writing Task 1",
  letterType: "Semi-Formal",
  title: "Semi-Formal Letter: Requesting a Short Extension to Pay Rent Late",
  questionText:
    "(Semi Formal)\n\nYou are experiencing a financial problem and want to ask your landlord if you can pay your rent late. Write a letter to your landlord. In your letter,\n\n- Why are you writing to him?\n- Why can't you pay the rent?\n- By when and how do you plan to pay the rent?",
  salutation: "Dear Mr. Brooks,",
  signoff: "Kind regards,",
  senderName: "Arpit Patel",
  wordCount: 232,

  architectureRevision: [
    {
      step: "1. Salutation & Opening (Bullet 1)",
      stage: "Polite Greeting + Clear Purpose",
      badgeColor: "#1d4ed8",
      bgColor: "#eff6ff",
      borderColor: "#bfdbfe",
      textColor: "#1e40af",
      summary:
        "Greet landlord respectfully by surname ('Dear Mr. Brooks,') → Reference Flat 4B, Oakwood Court & your reliable payment record → Politely request a short delay for this month's rent."
    },
    {
      step: "2. Body Para 1 (Bullet 2)",
      stage: "Honest Explanation of Financial Difficulty",
      badgeColor: "#dc2626",
      bgColor: "#fef2f2",
      borderColor: "#fecaca",
      textColor: "#b91c1c",
      summary:
        "Give a realistic, temporary reason: an unexpected urgent medical expense for your mother combined with a brief payroll delay from your employer—reassuring him it is a one-off issue."
    },
    {
      step: "3. Body Para 2 (Bullet 3)",
      stage: "Exact Repayment Date & Payment Method",
      badgeColor: "#047857",
      bgColor: "#ecfdf5",
      borderColor: "#a7f3d0",
      textColor: "#047857",
      summary:
        "Give a concrete date & method: full rent (£950) via direct online bank transfer no later than Friday, 15th May once salary clears on the 13th—plus offer £300 upfront now if helpful."
    },
    {
      step: "4. Closing & Sign-off",
      stage: "Sincere Apology & Semi-Formal Sign-off",
      badgeColor: "#0f172a",
      bgColor: "#f8fafc",
      borderColor: "#cbd5e1",
      textColor: "#0f172a",
      summary:
        "Apologise politely for the inconvenience, invite him to call or reply if he wants to discuss it, and pair 'Dear Mr. Brooks,' with 'Kind regards,' + full name ('Arpit Patel')."
    }
  ],

  pptFormatRules: [
    {
      stage: "1. Salutation",
      description: "Respectful semi-formal greeting with your landlord's surname ('Dear Mr. Brooks,').",
      specificRule:
        "A landlord is someone you know in a business capacity—use 'Dear Mr. [Surname],' (never 'Dear Sir or Madam' or first name alone)."
    },
    {
      stage: "2. Opening (Bullet 1 — Why Writing)",
      description: "Polite opening stating your tenancy and requesting a short rent extension.",
      specificRule:
        "Remind him gently of your two-year track record of on-time payments so your request immediately sounds responsible and trustworthy."
    },
    {
      stage: "3. Body Para 1 (Bullet 2 — Why You Cannot Pay)",
      description: "Give a clear, honest, temporary explanation without oversharing.",
      specificRule:
        "Explain two realistic, short-term factors (unexpected family medical costs + a temporary payroll processing delay) and clarify that your employment remains secure."
    },
    {
      stage: "4. Body Para 2 (Bullet 3 — By When & How)",
      description: "Commit to an exact calendar date and specific payment method.",
      specificRule:
        "Answer BOTH parts of Bullet 3: BY WHEN ('no later than Friday, 15th May') and HOW ('direct online bank transfer into your usual account'), plus offer a partial payment immediately."
    },
    {
      stage: "5. Closing & Sign-off",
      description: "Sincere apology, invitation to talk, and polite semi-formal sign-off.",
      specificRule:
        "Close with 'Kind regards,' (or 'Yours sincerely,') and your full name ('Arpit Patel')."
    }
  ],

  bullets: [
    {
      id: "bullet-1",
      bulletNumber: 1,
      promptText: "Why are you writing to him?",
      targetParagraph: "Opening Paragraph",
      linkerRule: "Respectful opener + clear request ('I hope you are keeping well. I am writing regarding... to kindly ask whether...')",
      explanation:
        "State immediately that you are writing about this month's rent for Flat 4B, Oakwood Court to ask politely for a brief extension, noting your consistent record of paying on time.",
      modelExcerpt:
        "I hope you are keeping well. I am writing regarding this month's rent for Flat 4B, Oakwood Court, to kindly ask whether you would allow me to make my payment slightly later than the usual due date of 1st May. As you know, I have paid my rent on time every month over the past two years, so I genuinely regret having to ask for this favour.",
      keyCollocations: [
        "keeping well",
        "usual due date",
        "paid my rent on time",
        "genuinely regret"
      ]
    },
    {
      id: "bullet-2",
      bulletNumber: 2,
      promptText: "Why can't you pay the rent?",
      targetParagraph: "Body Paragraph 1",
      linkerRule: "Clear, transparent explanation ('Unfortunately, I have encountered a temporary financial difficulty... This situation has been compounded by...')",
      explanation:
        "Explain the temporary setback honestly and calmly: covering an unexpected hospital bill for your mother last week, combined with a short administrative delay in your company's monthly payroll.",
      modelExcerpt:
        "Unfortunately, I have encountered a temporary financial difficulty this week. My mother required unexpected medical treatment a few days ago, and I used most of my immediate savings to cover her hospital bill. This situation has been compounded by a short administrative delay in my employer's payroll system, which means my April salary will be credited later than usual.",
      keyCollocations: [
        "temporary financial difficulty",
        "unexpected medical treatment",
        "immediate savings",
        "administrative delay"
      ]
    },
    {
      id: "bullet-3",
      bulletNumber: 3,
      promptText: "By when and how do you plan to pay the rent?",
      targetParagraph: "Body Paragraph 2",
      linkerRule: "Concrete commitment + exact date & method ('Our finance department has confirmed... I will transfer the full rent of £950 directly...')",
      explanation:
        "Commit clearly to both the exact deadline (no later than Friday, 15th May) and the payment method (direct online bank transfer into his account), while offering a partial £300 payment on 1st May as a gesture of good faith.",
      modelExcerpt:
        "Our finance department has confirmed that my salary will clear on Wednesday, 13th May. I will therefore transfer the full rent of £950 directly into your usual bank account via online transfer no later than Friday, 15th May. If it would be helpful, I can also transfer £300 on 1st May and settle the remaining £650 as soon as my wages arrive.",
      keyCollocations: [
        "finance department has confirmed",
        "transfer the full rent",
        "online transfer",
        "settle the remaining balance"
      ]
    }
  ],

  paragraphs: [
    {
      id: "opening",
      title: "Opening Paragraph: Polite Greeting & Purpose (Bullet 1)",
      purpose: "Identify the flat, note your reliable two-year history, and politely request a short delay",
      bulletRef: 1,
      text: "I hope you are keeping well. I am writing regarding this month's rent for Flat 4B, Oakwood Court, to kindly ask whether you would allow me to make my payment slightly later than the usual due date of 1st May. As you know, I have paid my rent on time every month over the past two years, so I genuinely regret having to ask for this favour.",
      wordCount: 67,
      ruleHighlight: "Bullet 1 mastered: respectful semi-formal tone that builds trust by referencing a clean payment history."
    },
    {
      id: "body1",
      title: "Body Paragraph 1: Temporary Financial Setback (Bullet 2)",
      purpose: "Explain the unexpected medical expense and brief payroll delay honestly and calmly",
      bulletRef: 2,
      text: "Unfortunately, I have encountered a temporary financial difficulty this week. My mother required unexpected medical treatment a few days ago, and I used most of my immediate savings to cover her hospital bill. This situation has been compounded by a short administrative delay in my employer's payroll system, which means my April salary will be credited later than usual.",
      wordCount: 59,
      ruleHighlight: "Bullet 2 mastered: realistic, temporary explanation reassuring the landlord that income is stable."
    },
    {
      id: "body2",
      title: "Body Paragraph 2: Repayment Date & Method (Bullet 3)",
      purpose: "State the exact deadline (15th May) and exact method (direct online bank transfer) plus partial upfront offer",
      bulletRef: 3,
      text: "Our finance department has confirmed that my salary will clear on Wednesday, 13th May. I will therefore transfer the full rent of £950 directly into your usual bank account via online transfer no later than Friday, 15th May. If it would be helpful, I can also transfer £300 on 1st May and settle the remaining £650 as soon as my wages arrive.",
      wordCount: 62,
      ruleHighlight: "Bullet 3 mastered: answers BOTH 'by when' (15th May) and 'how' (direct online bank transfer) responsibly."
    },
    {
      id: "closing",
      title: "Closing Paragraph: Apology & Polite Follow-Up",
      purpose: "Apologise sincerely for any inconvenience and invite a quick reply or call",
      text: "I sincerely apologise for any inconvenience this may cause and greatly appreciate your understanding. Please let me know if this arrangement is acceptable, or feel free to call me if you would like to discuss it further.",
      wordCount: 37,
      ruleHighlight: "Natural semi-formal close paired strictly with 'Kind regards, Arpit Patel'."
    }
  ],

  modelLetter: `Dear Mr. Brooks,

I hope you are keeping well. I am writing regarding this month's rent for Flat 4B, Oakwood Court, to kindly ask whether you would allow me to make my payment slightly later than the usual due date of 1st May. As you know, I have paid my rent on time every month over the past two years, so I genuinely regret having to ask for this favour.

Unfortunately, I have encountered a temporary financial difficulty this week. My mother required unexpected medical treatment a few days ago, and I used most of my immediate savings to cover her hospital bill. This situation has been compounded by a short administrative delay in my employer's payroll system, which means my April salary will be credited later than usual.

Our finance department has confirmed that my salary will clear on Wednesday, 13th May. I will therefore transfer the full rent of £950 directly into your usual bank account via online transfer no later than Friday, 15th May. If it would be helpful, I can also transfer £300 on 1st May and settle the remaining £650 as soon as my wages arrive.

I sincerely apologise for any inconvenience this may cause and greatly appreciate your understanding. Please let me know if this arrangement is acceptable, or feel free to call me if you would like to discuss it further.

Kind regards,
Arpit Patel`,

  toneGuidelines: [
    {
      rule: "Pair surname salutation ('Dear Mr. Brooks,') with a polite semi-formal sign-off + full name",
      doExample: "Dear Mr. Brooks, ... Kind regards, Arpit Patel",
      dontExample: "Hey John, ... Cheers, Arpit"
    },
    {
      rule: "Sound polite, transparent, and responsible—neither overly stiff nor overly casual",
      doExample: "I hope you are keeping well. I am writing regarding this month's rent to kindly ask whether...",
      dontExample: "I hereby formally notify you of a temporary liquidity shortfall affecting my rental obligations."
    },
    {
      rule: "Reassure your landlord by stressing that the setback is temporary and giving a concrete plan",
      doExample: "Our finance department has confirmed that my salary will clear on Wednesday, 13th May.",
      dontExample: "I am completely broke right now and will pay you whenever I get some cash."
    },
    {
      rule: "Answer BOTH parts of Bullet 3 explicitly (exact date + exact payment method)",
      doExample: "transfer the full rent of £950 directly into your usual bank account via online transfer no later than Friday, 15th May.",
      dontExample: "I will pay you sometime later next month."
    }
  ],

  vocabList: [
    {
      term: "Usual due date",
      definition: "The regular calendar day each month on which a scheduled payment must be made.",
      example: "I am writing to ask whether I could pay slightly later than the usual due date of 1st May.",
      category: "Formal Correspondence"
    },
    {
      term: "Genuinely regret",
      definition: "Polite, natural way to express sincere apology without sounding overly dramatic.",
      example: "Having always paid on time, I genuinely regret having to ask for this favour.",
      category: "Professional Etiquette"
    },
    {
      term: "Temporary financial difficulty",
      definition: "A short-term cash-flow problem that will soon be resolved.",
      example: "Unfortunately, I have encountered a temporary financial difficulty this week.",
      category: "Problem Description"
    },
    {
      term: "Immediate savings",
      definition: "Accessible emergency cash kept in a bank account for urgent needs.",
      example: "I used most of my immediate savings to cover my mother's hospital bill.",
      category: "Problem Description"
    },
    {
      term: "Compounded by",
      definition: "Made more difficult by a second problem occurring at the same time.",
      example: "This situation has been compounded by a short administrative delay in payroll.",
      category: "Problem Description"
    },
    {
      term: "Administrative delay",
      definition: "A brief hold-up caused by paperwork or internal processing rather than a job issue.",
      example: "Due to an administrative delay, my April salary will be credited later than usual.",
      category: "Corporate Operations"
    },
    {
      term: "Salary will clear",
      definition: "Wages will finish processing and become available to spend in a bank account.",
      example: "Our finance department has confirmed that my salary will clear on Wednesday, 13th May.",
      category: "Corporate Operations"
    },
    {
      term: "Online bank transfer",
      definition: "Sending money directly from one bank account to another electronically.",
      example: "I will send the full rent directly into your account via online bank transfer.",
      category: "Constructive Solutions"
    },
    {
      term: "No later than",
      definition: "Clear, reassuring deadline phrasing guaranteeing payment on or before a fixed date.",
      example: "I will transfer the full £950 no later than Friday, 15th May.",
      category: "Constructive Solutions"
    },
    {
      term: "Settle the remaining balance",
      definition: "Pay off the rest of an amount owed after making an initial partial payment.",
      example: "I can pay £300 on 1st May and settle the remaining balance as soon as my wages arrive.",
      category: "Constructive Solutions"
    },
    {
      term: "Appreciate your understanding",
      definition: "Courteous semi-formal expression thanking someone for their patience and flexibility.",
      example: "I sincerely apologise for any inconvenience and greatly appreciate your understanding.",
      category: "Professional Etiquette"
    },
    {
      term: "Arrangement is acceptable",
      definition: "Polite way to ask for confirmation that a proposed plan works for the other person.",
      example: "Please let me know if this arrangement is acceptable, or feel free to call me.",
      category: "Formal Correspondence"
    }
  ]
};
