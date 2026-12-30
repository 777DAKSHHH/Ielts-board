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
  id: "general-task1-neighbour-noise-apology-semiformal",
  taskType: "IELTS General Training • Writing Task 1",
  letterType: "Semi-Formal",
  title: "Semi-Formal Letter: Apologising to a Neighbour for Noise from Your Flat",
  questionText:
    "WEDNESDAY (Semi-Formal)\n\nYour neighbour has recently written to you to complain about the noise from your flat. Write a letter to your neighbour. In your letter,\n\n1. Explain the reasons for the noise\n2. Apologize\n3. Describe what action you will take",
  salutation: "Dear Mr. Carter,",
  signoff: "Kind regards,",
  senderName: "Arpit Patel",
  wordCount: 218,

  architectureRevision: [
    {
      step: "1. Salutation & Opening (Bullet 2)",
      stage: "Acknowledge Note + Sincere Apology",
      badgeColor: "#d97706",
      bgColor: "#fffbeb",
      borderColor: "#fde68a",
      textColor: "#b45309",
      summary:
        "Greet neighbour politely by surname ('Dear Mr. Carter,') → Thank him for bringing the issue to your attention → Offer a clear, sincere apology for disturbing him and his family."
    },
    {
      step: "2. Body Para 1 (Bullet 1)",
      stage: "Explain the Reasons Honestly",
      badgeColor: "#dc2626",
      bgColor: "#fef2f2",
      borderColor: "#fecaca",
      textColor: "#b91c1c",
      summary:
        "Give realistic, non-defensive reasons: assembling new flat-pack furniture after moving in + hosting a small birthday dinner for your visiting brother without realising how easily sound carries through the floorboards."
    },
    {
      step: "3. Body Para 2 (Bullet 3)",
      stage: "Concrete Preventive Actions",
      badgeColor: "#047857",
      bgColor: "#ecfdf5",
      borderColor: "#a7f3d0",
      textColor: "#047857",
      summary:
        "Commit to practical fixes: laying thick rugs with underlay in the living room, adding felt pads beneath chairs, using headphones after 9:30 p.m., and giving advance notice before occasional visits."
    },
    {
      step: "4. Closing & Sign-off",
      stage: "Re-Apology, Open Contact & Semi-Formal Sign-off",
      badgeColor: "#0f172a",
      bgColor: "#f8fafc",
      borderColor: "#cbd5e1",
      textColor: "#0f172a",
      summary:
        "Apologise once more, share your mobile number so he can message you right away if needed, and pair 'Dear Mr. Carter,' cleanly with 'Kind regards, Arpit Patel'."
    }
  ],

  pptFormatRules: [
    {
      stage: "1. Salutation",
      description: "Polite semi-formal greeting with your neighbour's surname ('Dear Mr. Carter,').",
      specificRule:
        "A neighbour you are not close friends with takes a respectful semi-formal greeting ('Dear Mr. [Surname],')."
    },
    {
      stage: "2. Opening (Bullet 2 — Apology First)",
      description: "Acknowledge his note graciously and apologise straight away without making excuses.",
      specificRule:
        "Apologising in the opening paragraph immediately lowers tension and sounds polite, mature, and considerate."
    },
    {
      stage: "3. Body Para 1 (Bullet 1 — Reasons for the Noise)",
      description: "Explain the cause honestly while taking full responsibility.",
      specificRule:
        "Describe two realistic causes (assembling new bedroom furniture on Thursday evening + a small family dinner on Saturday) and admit you underestimated how easily sound travels through wooden floors."
    },
    {
      stage: "4. Body Para 2 (Bullet 3 — Action You Will Take)",
      description: "Outline clear, practical steps to prevent the disturbance from recurring.",
      specificRule:
        "Give concrete actions rather than vague promises: thick rugs with underlay, felt pads under furniture, headphones after 9:30 p.m., and advance notice before future gatherings."
    },
    {
      stage: "5. Closing & Sign-off",
      description: "Courteous neighbourly close + open communication + semi-formal sign-off.",
      specificRule:
        "Offer your mobile number for quick communication and close with 'Kind regards,' + full name ('Arpit Patel')."
    }
  ],

  bullets: [
    {
      id: "bullet-1",
      bulletNumber: 1,
      promptText: "Explain the reasons for the noise",
      targetParagraph: "Body Paragraph 1",
      linkerRule: "Honest, non-defensive explanation ('By way of explanation, the noise came mainly from two things... I had not realised how clearly...')",
      explanation:
        "Explain both temporary causes clearly: assembling new furniture after settling into the flat and hosting a small birthday dinner for your visiting brother, acknowledging that sound travels easily through wooden floorboards.",
      modelExcerpt:
        "By way of explanation, the disturbance came mainly from two things over the past few days. On Thursday evening, I was assembling new bedroom furniture after returning late from work, and on Saturday night I hosted a small birthday dinner for my brother who was visiting from abroad. I had not realised how clearly footsteps and background music carry through the wooden flooring between our flats.",
      keyCollocations: [
        "by way of explanation",
        "assembling new furniture",
        "small birthday dinner",
        "carry through the wooden flooring"
      ]
    },
    {
      id: "bullet-2",
      bulletNumber: 2,
      promptText: "Apologize",
      targetParagraph: "Opening Paragraph",
      linkerRule: "Prompt, sincere apology ('Thank you for your note... I am writing to apologise sincerely for the noise...')",
      explanation:
        "Open by thanking Mr. Carter for letting you know and apologising sincerely for disturbing his peace and quiet over the past week.",
      modelExcerpt:
        "Thank you for your note regarding the noise coming from my flat over the past few evenings. I am writing to apologise sincerely for disturbing you and your family, and I completely understand how frustrating it is to have your peace and quiet interrupted at home.",
      keyCollocations: [
        "apologise sincerely",
        "disturbing you and your family",
        "peace and quiet",
        "completely understand"
      ]
    },
    {
      id: "bullet-3",
      bulletNumber: 3,
      promptText: "Describe what action you will take",
      targetParagraph: "Body Paragraph 2",
      linkerRule: "Practical preventive commitments ('To ensure this does not happen again, I am taking several practical steps... Going forward, I will also...')",
      explanation:
        "Commit to concrete, lasting fixes: buying thick rugs with sound-absorbing underlay, placing felt pads under chairs, switching to headphones after 9:30 p.m., and giving advance notice before occasional gatherings.",
      modelExcerpt:
        "To ensure this does not happen again, I am taking several practical steps this week. I have ordered thick rugs with sound-absorbing underlay for the living room and fitted protective felt pads beneath all chairs and tables. Going forward, I will also use headphones for music and television after 9:30 p.m. and let you know in advance whenever I plan to have guests over.",
      keyCollocations: [
        "practical steps",
        "sound-absorbing underlay",
        "protective felt pads",
        "let you know in advance"
      ]
    }
  ],

  paragraphs: [
    {
      id: "opening",
      title: "Opening Paragraph: Gracious Acknowledgement & Sincere Apology (Bullet 2)",
      purpose: "Thank your neighbour for reaching out and apologise sincerely right away",
      bulletRef: 2,
      text: "Thank you for your note regarding the noise coming from my flat over the past few evenings. I am writing to apologise sincerely for disturbing you and your family, and I completely understand how frustrating it is to have your peace and quiet interrupted at home.",
      wordCount: 46,
      ruleHighlight: "Bullet 2 mastered immediately: warm, respectful semi-formal apology with zero defensiveness."
    },
    {
      id: "body1",
      title: "Body Paragraph 1: Honest Reasons for the Noise (Bullet 1)",
      purpose: "Explain assembling furniture and hosting a small birthday dinner without making excuses",
      bulletRef: 1,
      text: "By way of explanation, the disturbance came mainly from two things over the past few days. On Thursday evening, I was assembling new bedroom furniture after returning late from work, and on Saturday night I hosted a small birthday dinner for my brother who was visiting from abroad. I had not realised how clearly footsteps and background music carry through the wooden flooring between our flats.",
      wordCount: 66,
      ruleHighlight: "Bullet 1 mastered: clear, realistic reasons paired with genuine awareness of building acoustics."
    },
    {
      id: "body2",
      title: "Body Paragraph 2: Concrete Preventive Actions (Bullet 3)",
      purpose: "Detail specific noise-reduction measures and polite quiet-hour habits",
      bulletRef: 3,
      text: "To ensure this does not happen again, I am taking several practical steps this week. I have ordered thick rugs with sound-absorbing underlay for the living room and fitted protective felt pads beneath all chairs and tables. Going forward, I will also use headphones for music and television after 9:30 p.m. and let you know in advance whenever I plan to have guests over.",
      wordCount: 64,
      ruleHighlight: "Bullet 3 mastered: concrete, verifiable actions (rugs, underlay, felt pads, 9:30 p.m. headphones, advance notice)."
    },
    {
      id: "closing",
      title: "Closing Paragraph: Friendly Re-Apology & Direct Contact",
      purpose: "Reiterate apology and offer an easy way to reach you if any issue arises",
      text: "Once again, please accept my sincere apologies for the inconvenience. My mobile number is 07742 819 305—please feel free to send me a quick message at any time if there is ever any further disturbance.",
      wordCount: 35,
      ruleHighlight: "Courteous neighbourly close paired cleanly with 'Kind regards, Arpit Patel'."
    }
  ],

  modelLetter: `Dear Mr. Carter,

Thank you for your note regarding the noise coming from my flat over the past few evenings. I am writing to apologise sincerely for disturbing you and your family, and I completely understand how frustrating it is to have your peace and quiet interrupted at home.

By way of explanation, the disturbance came mainly from two things over the past few days. On Thursday evening, I was assembling new bedroom furniture after returning late from work, and on Saturday night I hosted a small birthday dinner for my brother who was visiting from abroad. I had not realised how clearly footsteps and background music carry through the wooden flooring between our flats.

To ensure this does not happen again, I am taking several practical steps this week. I have ordered thick rugs with sound-absorbing underlay for the living room and fitted protective felt pads beneath all chairs and tables. Going forward, I will also use headphones for music and television after 9:30 p.m. and let you know in advance whenever I plan to have guests over.

Once again, please accept my sincere apologies for the inconvenience. My mobile number is 07742 819 305—please feel free to send me a quick message at any time if there is ever any further disturbance.

Kind regards,
Arpit Patel`,

  toneGuidelines: [
    {
      rule: "Pair surname salutation ('Dear Mr. Carter,') with a polite semi-formal sign-off + full name",
      doExample: "Dear Mr. Carter, ... Kind regards, Arpit Patel",
      dontExample: "Dear Sir or Madam, ... Yours faithfully, Arpit Patel"
    },
    {
      rule: "Apologise sincerely and avoid sounding defensive or dismissive",
      doExample: "I completely understand how frustrating it is to have your peace and quiet interrupted at home.",
      dontExample: "Honestly, it was not even that loud and I have every right to assemble furniture in my own flat."
    },
    {
      rule: "Give concrete, specific noise-reduction steps rather than vague promises",
      doExample: "I have ordered thick rugs with sound-absorbing underlay and will use headphones after 9:30 p.m.",
      dontExample: "I will try my best to be quieter in the future."
    },
    {
      rule: "Keep communication warm, polite, and neighbourly",
      doExample: "Please feel free to send me a quick message at any time if there is ever any further disturbance.",
      dontExample: "Should any subsequent acoustic violation occur, kindly submit written correspondence."
    }
  ],

  vocabList: [
    {
      term: "Apologise sincerely",
      definition: "Polite, natural semi-formal expression for offering a genuine apology.",
      example: "I am writing to apologise sincerely for disturbing you and your family.",
      category: "Professional Etiquette"
    },
    {
      term: "Peace and quiet",
      definition: "Natural, polite phrase referring to calm, undisturbed rest at home.",
      example: "I understand how frustrating it is to have your peace and quiet interrupted.",
      category: "Personal Impressions"
    },
    {
      term: "By way of explanation",
      definition: "Courteous transition introducing the reason for something without sounding defensive.",
      example: "By way of explanation, the disturbance came mainly from two things this week.",
      category: "Formal Correspondence"
    },
    {
      term: "Assembling furniture",
      definition: "Putting together flat-pack beds, shelves, or tables using tools.",
      example: "On Thursday evening, I was assembling new bedroom furniture after work.",
      category: "Problem Description"
    },
    {
      term: "Carry through the flooring",
      definition: "Describe sound or footsteps travelling easily through wooden floorboards to another flat.",
      example: "I had not realised how clearly footsteps carry through the wooden flooring.",
      category: "Problem Description"
    },
    {
      term: "Practical steps",
      definition: "Concrete, realistic actions taken to solve a problem reliably.",
      example: "To ensure this does not happen again, I am taking several practical steps.",
      category: "Constructive Solutions"
    },
    {
      term: "Sound-absorbing underlay",
      definition: "Cushioned matting placed beneath carpets or rugs to dampen footsteps and echoes.",
      example: "I have ordered thick rugs with sound-absorbing underlay for the living room.",
      category: "Constructive Solutions"
    },
    {
      term: "Protective felt pads",
      definition: "Soft pads stuck to chair and table legs so furniture moves silently across floors.",
      example: "I fitted protective felt pads beneath all dining chairs and tables.",
      category: "Constructive Solutions"
    },
    {
      term: "Going forward",
      definition: "Natural semi-formal phrase meaning 'from now on' when stating new habits.",
      example: "Going forward, I will use headphones for music and television after 9:30 p.m.",
      category: "Constructive Solutions"
    },
    {
      term: "Let you know in advance",
      definition: "Give courteous warning ahead of time before hosting visitors or doing chores.",
      example: "I will always let you know in advance whenever I plan to have guests over.",
      category: "Professional Etiquette"
    },
    {
      term: "Accept my sincere apologies",
      definition: "Polite closing phrasing reiterating regret for an inconvenience.",
      example: "Once again, please accept my sincere apologies for the inconvenience.",
      category: "Formal Correspondence"
    },
    {
      term: "Further disturbance",
      definition: "Any future noise or disruption affecting a neighbour's comfort.",
      example: "Please feel free to message me at any time if there is any further disturbance.",
      category: "Problem Description"
    }
  ]
};
