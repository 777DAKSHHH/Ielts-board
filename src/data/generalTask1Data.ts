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
  id: "general-task1-foreign-friend-alternate-dates-informal",
  taskType: "IELTS General Training • Writing Task 1",
  letterType: "Informal",
  title: "Informal Letter: Suggesting Alternate Visit Dates to a Foreign Friend",
  questionText:
    "FRIDAY (Informal)\n\nA foreign friend of yours plans to visit your place and stay with you, but you do not have time during those dates. Give your friend other alternate dates to come.\n\nIn your letter, you should:\n1. Apologize for it\n2. Explain why you will be busy\n3. Suggest an alternate day/date to come and explain why this would be better",
  salutation: "Dear Lucas,",
  signoff: "Warm wishes,",
  senderName: "Arpit",
  wordCount: 255,

  architectureRevision: [
    {
      step: "1. Salutation & Opening (Bullet 1)",
      stage: "Warm Greeting + Sincere Apology",
      badgeColor: "#d97706",
      bgColor: "#fffbeb",
      borderColor: "#fde68a",
      textColor: "#b45309",
      summary:
        "Open warmly with first name ('Dear Lucas,') → Show genuine excitement about his visit → Apologize warmly for not being free from 10th–15th July."
    },
    {
      step: "2. Body Para 1 (Bullet 2)",
      stage: "Why You Will Be Too Busy",
      badgeColor: "#dc2626",
      bgColor: "#fef2f2",
      borderColor: "#fecaca",
      textColor: "#b91c1c",
      summary:
        "Give concrete, relatable reasons: leading a major client project rollout + late evenings + 2-day out-of-town conference (13th–14th July) so you'd hate leaving him alone."
    },
    {
      step: "3. Body Para 2 (Bullet 3a)",
      stage: "Suggest Clear Alternate Dates",
      badgeColor: "#2563eb",
      bgColor: "#eff6ff",
      borderColor: "#bfdbfe",
      textColor: "#1d4ed8",
      summary:
        "Propose specific new dates ('pushing your trip back by two weeks to 24th–30th July') → Confirm your calendar is completely clear."
    },
    {
      step: "4. Body Para 3 (Bullet 3b)",
      stage: "Why Those Dates Are Much Better",
      badgeColor: "#047857",
      bgColor: "#ecfdf5",
      borderColor: "#a7f3d0",
      textColor: "#047857",
      summary:
        "Sell the upgrade: 4 days of annual leave, airport pickup, full local tour, the city's annual summer food & music festival, plus cooler weather."
    },
    {
      step: "5. Closing & Sign-off",
      stage: "Friendly Re-Apology & Informal Sign-off",
      badgeColor: "#0f172a",
      bgColor: "#f8fafc",
      borderColor: "#cbd5e1",
      textColor: "#0f172a",
      summary:
        "Reiterate warm apology, ask him to drop a message after checking flights, and pair 'Dear Lucas,' strictly with 'Warm wishes,' + first name ('Arpit')."
    }
  ],

  pptFormatRules: [
    {
      stage: "1. Salutation",
      description: "Warm informal greeting using your friend's first name only ('Dear Lucas,').",
      specificRule:
        "Never use titles ('Mr.') or 'Dear Sir or Madam' in an Informal letter—open warmly with 'Dear [First Name],'."
    },
    {
      stage: "2. Opening (Bullet 1 — Apology)",
      description: "Friendly opener + genuine excitement + sincere apology.",
      specificRule:
        "Start with a warm personal greeting ('I hope you're doing great!'), show you're thrilled about his visit, and apologize naturally ('I'm really sorry to let you down...')."
    },
    {
      stage: "3. Body Para 1 (Bullet 2 — Why Busy)",
      description: "Explain your exact schedule conflict warmly (no stiff corporate jargon).",
      specificRule:
        "Give specific commitments (major client project rollout, late evenings, two-day conference in Mumbai) and show you care about being a good host."
    },
    {
      stage: "4. Body Para 2 (Bullet 3a — Alternate Dates)",
      description: "Propose clear, specific alternate dates casually.",
      specificRule:
        "Use natural suggestion phrasing ('Instead, how about pushing your trip back by two weeks and coming from 24th to 30th July?')."
    },
    {
      stage: "5. Body Para 3 (Bullet 3b — Why Better)",
      description: "Give 2–3 enticing reasons why the new dates beat the original ones.",
      specificRule:
        "Highlight personal availability (annual leave, airport pickup) plus a special local highlight (summer food & music festival + cooler weather)."
    },
    {
      stage: "6. Closing & Sign-off",
      description: "Friendly call-to-action + warm informal sign-off + first name only.",
      specificRule:
        "Wrap up naturally ('Drop me a message... I can't wait to catch up!') followed by 'Warm wishes,' and your first name only ('Arpit')—never 'Yours faithfully/sincerely'."
    }
  ],

  bullets: [
    {
      id: "bullet-1",
      bulletNumber: 1,
      promptText: "Apologize for it",
      targetParagraph: "Opening Paragraph",
      linkerRule: "Warm personal opening + heartfelt informal apology ('I was genuinely thrilled..., so I'm really sorry to let you down...')",
      explanation:
        "Balance genuine enthusiasm about seeing your friend with a sincere, natural apology for not being available on his original dates (10th–15th July).",
      modelExcerpt:
        "I hope you're doing great and keeping well! I was genuinely thrilled to hear that you're planning to visit me from 10th to 15th July, so I'm really sorry to let you down, but I unfortunately won't be able to host you during those exact dates.",
      keyCollocations: [
        "genuinely thrilled",
        "really sorry to let you down",
        "won't be able to host you",
        "those exact dates"
      ]
    },
    {
      id: "bullet-2",
      bulletNumber: 2,
      promptText: "Explain why you will be busy",
      targetParagraph: "Body Paragraph 1",
      linkerRule: "Conversational cause-effect ('The timing couldn't be trickier because... On top of... I'd hate for you to...')",
      explanation:
        "Give two realistic, concrete commitments (leading a major client project rollout + a two-day out-of-town conference) and explain that you don't want him left exploring alone.",
      modelExcerpt:
        "The timing couldn't be trickier because our company is launching a major client project right in the middle of that week, and I'm leading the final rollout. On top of working late evenings at the office, I also have to fly out to Mumbai for a two-day conference on the 13th and 14th. I'd hate for you to travel all this way only to be left exploring on your own.",
      keyCollocations: [
        "timing couldn't be trickier",
        "leading the final rollout",
        "on top of working late",
        "travel all this way",
        "left exploring on your own"
      ]
    },
    {
      id: "bullet-3",
      bulletNumber: 3,
      promptText: "Suggest an alternate day/date to come and explain why this would be better",
      targetParagraph: "Body Paragraphs 2 & 3",
      linkerRule: "Casual proposal + enthusiastic payoff ('Instead, how about pushing your trip back...? Coming at the end of July would actually be far better...')",
      explanation:
        "Offer specific alternate dates (24th–30th July) and justify why they are much better: 4 days of annual leave, airport pickup, full sightseeing, the annual summer food & music festival, and cooler weather.",
      modelExcerpt:
        "Instead, how about pushing your trip back by two weeks and coming from 24th to 30th July? ... Coming at the end of July would actually be far better for both of us. I've taken four days of annual leave, which means I'll be completely free to pick you up from the airport and show you around properly. Even better, our city's annual summer food and music festival runs that weekend, and the weather will be noticeably cooler too.",
      keyCollocations: [
        "pushing your trip back",
        "cleared the entire week",
        "four days of annual leave",
        "show you around properly",
        "noticeably cooler"
      ]
    }
  ],

  paragraphs: [
    {
      id: "opening",
      title: "Opening Paragraph: Warm Greeting & Sincere Apology (Bullet 1)",
      purpose: "Greet your friend warmly, show excitement about the visit, and apologize clearly",
      bulletRef: 1,
      text: "I hope you're doing great and keeping well! I was genuinely thrilled to hear that you're planning to visit me from 10th to 15th July, so I'm really sorry to let you down, but I unfortunately won't be able to host you during those exact dates.",
      wordCount: 46,
      ruleHighlight: "Authentic informal tone: natural contractions ('you're', 'I'm', 'won't') + warm idiom ('let you down')."
    },
    {
      id: "body1",
      title: "Body Paragraph 1: Why You Will Be Busy (Bullet 2)",
      purpose: "Explain the project rollout, late evenings, and out-of-town conference warmly",
      bulletRef: 2,
      text: "The timing couldn't be trickier because our company is launching a major client project right in the middle of that week, and I'm leading the final rollout. On top of working late evenings at the office, I also have to fly out to Mumbai for a two-day conference on the 13th and 14th. I'd hate for you to travel all this way only to be left exploring on your own.",
      wordCount: 70,
      ruleHighlight: "Bullet 2 fully developed: specific commitments plus thoughtful care for your guest's experience."
    },
    {
      id: "body2",
      title: "Body Paragraph 2: Alternate Dates Suggestion (Bullet 3a)",
      purpose: "Propose specific replacement dates (24th–30th July) and invite flight confirmation",
      bulletRef: 3,
      text: "Instead, how about pushing your trip back by two weeks and coming from 24th to 30th July? I've already checked my calendar and cleared the entire week so we won't have to rush anything. Just let me know if those dates work with your flights before you book.",
      wordCount: 48,
      ruleHighlight: "Conversational suggestion ('how about pushing your trip back...?') with exact, concrete dates."
    },
    {
      id: "body3",
      title: "Body Paragraph 3: Why Those Dates Would Be Better (Bullet 3b)",
      purpose: "Give compelling reasons: annual leave, airport pickup, local festival, and cooler weather",
      bulletRef: 3,
      text: "Coming at the end of July would actually be far better for both of us. I've taken four days of annual leave, which means I'll be completely free to pick you up from the airport and show you around properly. Even better, our city's annual summer food and music festival runs that weekend, and the weather will be noticeably cooler too.",
      wordCount: 61,
      ruleHighlight: "Bullet 3 fully developed: blends personal availability with exciting local attractions and weather."
    },
    {
      id: "closing",
      title: "Closing Paragraph: Warm Re-Apology & Friendly Call-to-Action",
      purpose: "Reiterate apology lightly and invite a quick reply",
      text: "Once again, I'm truly sorry for the last-minute change of plans. Drop me a message once you've checked your schedule—I can't wait to catch up!",
      wordCount: 25,
      ruleHighlight: "Warm idiomatic close ('Drop me a message', 'can't wait to catch up!') paired with 'Warm wishes, Arpit'."
    }
  ],

  modelLetter: `Dear Lucas,

I hope you're doing great and keeping well! I was genuinely thrilled to hear that you're planning to visit me from 10th to 15th July, so I'm really sorry to let you down, but I unfortunately won't be able to host you during those exact dates.

The timing couldn't be trickier because our company is launching a major client project right in the middle of that week, and I'm leading the final rollout. On top of working late evenings at the office, I also have to fly out to Mumbai for a two-day conference on the 13th and 14th. I'd hate for you to travel all this way only to be left exploring on your own.

Instead, how about pushing your trip back by two weeks and coming from 24th to 30th July? I've already checked my calendar and cleared the entire week so we won't have to rush anything. Just let me know if those dates work with your flights before you book.

Coming at the end of July would actually be far better for both of us. I've taken four days of annual leave, which means I'll be completely free to pick you up from the airport and show you around properly. Even better, our city's annual summer food and music festival runs that weekend, and the weather will be noticeably cooler too.

Once again, I'm truly sorry for the last-minute change of plans. Drop me a message once you've checked your schedule—I can't wait to catch up!

Warm wishes,
Arpit`,

  toneGuidelines: [
    {
      rule: "Pair first-name salutation ('Dear Lucas,') with a warm informal sign-off + first name only",
      doExample: "Dear Lucas, ... Warm wishes, Arpit",
      dontExample: "Dear Mr. Lucas, ... Yours faithfully, Arpit Patel"
    },
    {
      rule: "Use natural contractions throughout to sound genuinely friendly",
      doExample: "I'm really sorry to let you down... I've taken four days of annual leave...",
      dontExample: "I am writing to formally apologize because I shall not be available to accommodate you."
    },
    {
      rule: "Use natural phrasal verbs & everyday idioms instead of stiff business phrases",
      doExample: "pushing your trip back / show you around properly / drop me a message / catch up",
      dontExample: "postpone your itinerary / provide a guided tour / remit correspondence at your earliest convenience"
    },
    {
      rule: "Show warmth and genuine care for your friend's trip experience",
      doExample: "I'd hate for you to travel all this way only to be left exploring on your own.",
      dontExample: "My corporate schedule does not permit guest entertainment during those dates."
    }
  ],

  vocabList: [
    {
      term: "Let you down",
      definition: "Natural informal phrasal verb meaning to disappoint someone by changing plans.",
      example: "I'm really sorry to let you down, but I won't be free during those exact dates.",
      category: "Informal Conversational"
    },
    {
      term: "The timing couldn't be trickier",
      definition: "Warm conversational way of saying the schedule clash is very inconvenient.",
      example: "The timing couldn't be trickier because our biggest project launches that week.",
      category: "Informal Conversational"
    },
    {
      term: "Leading the final rollout",
      definition: "Being in charge of launching a major work project at its busiest stage.",
      example: "I'm leading the final rollout of a client project right in the middle of July.",
      category: "Corporate Operations"
    },
    {
      term: "On top of",
      definition: "Natural conversational linker meaning 'in addition to' when stacking commitments.",
      example: "On top of working late evenings, I also have to attend a two-day conference.",
      category: "Informal Conversational"
    },
    {
      term: "Travel all this way",
      definition: "Idiomatic expression emphasising the long journey a foreign friend is making.",
      example: "I'd hate for you to travel all this way only to be left exploring on your own.",
      category: "Personal Impressions"
    },
    {
      term: "Push your trip back",
      definition: "Natural phrasal verb meaning to reschedule a visit to slightly later dates.",
      example: "How about pushing your trip back by two weeks to the end of July?",
      category: "Constructive Solutions"
    },
    {
      term: "Cleared the entire week",
      definition: "Freed up your schedule completely so you have zero competing obligations.",
      example: "I've already checked my calendar and cleared the entire week for your visit.",
      category: "Constructive Solutions"
    },
    {
      term: "Annual leave",
      definition: "Paid holiday days booked off from work.",
      example: "I've taken four days of annual leave so I'll be completely free to hang out.",
      category: "Corporate Operations"
    },
    {
      term: "Show you around properly",
      definition: "Take a visiting friend to see all the best local spots without rushing.",
      example: "I'll pick you up from the airport and show you around properly.",
      category: "Personal Impressions"
    },
    {
      term: "Noticeably cooler",
      definition: "Clearly more comfortable and pleasant in temperature.",
      example: "By late July, the weather will be noticeably cooler for sightseeing.",
      category: "Personal Impressions"
    },
    {
      term: "Drop me a message",
      definition: "Warm, relaxed informal expression asking a friend to text or write back.",
      example: "Drop me a message once you've checked your flight options.",
      category: "Informal Conversational"
    },
    {
      term: "Can't wait to catch up",
      definition: "Enthusiastic closing idiom expressing excitement to reunite and share news.",
      example: "It's been ages since we last met—I can't wait to catch up!",
      category: "Informal Conversational"
    }
  ]
};
