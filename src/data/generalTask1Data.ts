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
  id: "general-task1-destination-wedding-gift-informal",
  taskType: "IELTS General Training • Writing Task 1",
  letterType: "Informal",
  title: "Informal Letter: Appreciating an Old Friend's Destination Wedding & Return Gift",
  questionText:
    "FRIDAY (Informal)\n\nYou attended an old friend’s wedding in another city, a week ago. It was an outdoor destination wedding, by the end of which everyone was given a return gift.\nWrite a letter to your friend appreciating the gesture. In your letter,\n\n1. Congratulate him/her\n2. Describe what all you did and enjoyed during the function\n3. Explain why you liked the gift and express appreciation.",
  salutation: "Dear Rohan,",
  signoff: "Warm wishes,",
  senderName: "Arpit",
  wordCount: 222,

  architectureRevision: [
    {
      step: "1. Salutation & Opening (Bullet 1)",
      stage: "Warm Greeting + Heartfelt Congratulations",
      badgeColor: "#d97706",
      bgColor: "#fffbeb",
      borderColor: "#fde68a",
      textColor: "#b45309",
      summary:
        "Greet your old friend by first name ('Dear Rohan,') → Open warmly referencing last weekend's destination wedding in Udaipur → Congratulate him and his partner on tying the knot."
    },
    {
      step: "2. Body Para 1 (Bullet 2)",
      stage: "Activities & Favourite Moments at the Outdoor Function",
      badgeColor: "#2563eb",
      bgColor: "#eff6ff",
      borderColor: "#bfdbfe",
      textColor: "#1d4ed8",
      summary:
        "Paint vivid, specific scenes from the outdoor celebration: catching up with the old college crowd by the lakeside garden, enjoying the fairy-lit open-air reception, dancing to the live acoustic band, and savouring the local dinner buffet."
    },
    {
      step: "3. Body Para 2 (Bullet 3)",
      stage: "Why You Loved the Return Gift + Appreciation",
      badgeColor: "#047857",
      bgColor: "#ecfdf5",
      borderColor: "#a7f3d0",
      textColor: "#047857",
      summary:
        "Name the exact gift (handcrafted brass lantern + spiced local tea in a wooden keepsake box), explain why it stands out as practical and personal rather than sitting unused in a drawer, and thank him warmly."
    },
    {
      step: "4. Closing & Sign-off",
      stage: "Warm Wishes, Dinner Invite & Informal Sign-off",
      badgeColor: "#0f172a",
      bgColor: "#f8fafc",
      borderColor: "#cbd5e1",
      textColor: "#0f172a",
      summary:
        "Thank him once more for a memorable weekend, wish the couple a lifetime of happiness, invite them over for dinner after their honeymoon, and close cleanly with 'Warm wishes, Arpit'."
    }
  ],

  pptFormatRules: [
    {
      stage: "1. Salutation",
      description: "Friendly first-name greeting ('Dear Rohan,').",
      specificRule:
        "An old friend always takes a relaxed first-name greeting ('Dear [First Name],')—never use surnames or titles like Mr./Ms."
    },
    {
      stage: "2. Opening (Bullet 1 — Congratulate Him/Her)",
      description: "Check in warmly after the wedding weekend and offer genuine congratulations straight away.",
      specificRule:
        "Use natural contractions ('I'm') and friendly idioms ('tying the knot', 'special milestone') to set an authentic informal tone immediately."
    },
    {
      stage: "3. Body Para 1 (Bullet 2 — What You Did & Enjoyed)",
      description: "Share specific activities and personal highlights from the outdoor destination wedding.",
      specificRule:
        "Include both what you DID (catching up with college friends, dancing, trying the buffet) and what you ENJOYED (lakeside garden setting, fairy-lit open sky, live acoustic band)."
    },
    {
      stage: "4. Body Para 2 (Bullet 3 — Why You Liked the Gift & Appreciation)",
      description: "Describe the return gift specifically, explain why it feels meaningful, and thank your friend sincerely.",
      specificRule:
        "Contrast it with generic favours ('sit in a drawer') and show how you are actually using it on your balcony so your appreciation feels genuine."
    },
    {
      stage: "5. Closing & Sign-off",
      description: "Warm farewell, future catch-up invitation, and first-name informal sign-off.",
      specificRule:
        "Close naturally ('do drop by for dinner once you're back from your honeymoon!') and pair with 'Warm wishes,' + first name only ('Arpit')."
    }
  ],

  bullets: [
    {
      id: "bullet-1",
      bulletNumber: 1,
      promptText: "Congratulate him/her",
      targetParagraph: "Opening Paragraph",
      linkerRule: "Warm conversational opener ('I hope you and Meera are finally getting some well-deserved rest... Huge congratulations to both of you on tying the knot...')",
      explanation:
        "Open in an upbeat, friendly voice referencing last week's wedding in another city (Udaipur) and offer heartfelt congratulations to the newlyweds.",
      modelExcerpt:
        "I hope you and Meera are finally getting some well-deserved rest after last weekend's celebrations in Udaipur! Huge congratulations to both of you on tying the knot—I'm so glad I could make the trip to celebrate such a special milestone with you.",
      keyCollocations: [
        "well-deserved rest",
        "huge congratulations",
        "tying the knot",
        "special milestone"
      ]
    },
    {
      id: "bullet-2",
      bulletNumber: 2,
      promptText: "Describe what all you did and enjoyed during the function",
      targetParagraph: "Body Paragraph 1",
      linkerRule: "Enthusiastic storytelling ('Honestly, the whole outdoor wedding felt magical... I loved catching up with... were easily my favourite highlights...')",
      explanation:
        "Mention multiple enjoyable activities during the outdoor destination wedding: reuniting with old college friends at the lakeside garden, enjoying the fairy-lit reception under the open sky, dancing to a live acoustic band, and trying the local dinner buffet.",
      modelExcerpt:
        "Honestly, the whole outdoor wedding felt magical from start to finish. I loved catching up with our old college crowd by the lakeside garden during the afternoon tea, and the fairy-lit evening reception under the open sky was unforgettable. Dancing with everyone to the live acoustic band and tucking into that incredible local dinner buffet were easily my favourite highlights of the night.",
      keyCollocations: [
        "from start to finish",
        "catching up with",
        "fairy-lit evening reception",
        "tucking into"
      ]
    },
    {
      id: "bullet-3",
      bulletNumber: 3,
      promptText: "Explain why you liked the gift and express appreciation",
      targetParagraph: "Body Paragraph 2",
      linkerRule: "Personal appreciation ('I also wanted to say a massive thank you for... Unlike typical wedding favours... brings back lovely memories...')",
      explanation:
        "Identify the return gift (handcrafted brass lantern and spiced local tea in a wooden keepsake box), explain why it feels thoughtful and practical, and express genuine gratitude.",
      modelExcerpt:
        "I also wanted to say a massive thank you for the return gift you gave all the guests at the end of the evening. The handcrafted brass lantern and the little tin of spiced local tea inside the wooden keepsake box were such a thoughtful, personal touch. Unlike typical wedding favours that just sit in a drawer, I've already put the lantern out on my balcony—it lights up my evenings and brings back lovely memories of your big day.",
      keyCollocations: [
        "say a massive thank you",
        "thoughtful, personal touch",
        "wedding favours",
        "brings back lovely memories"
      ]
    }
  ],

  paragraphs: [
    {
      id: "opening",
      title: "Opening Paragraph: Warm Check-In & Congratulations (Bullet 1)",
      purpose: "Greet your old friend warmly and congratulate the couple on their destination wedding",
      bulletRef: 1,
      text: "I hope you and Meera are finally getting some well-deserved rest after last weekend's celebrations in Udaipur! Huge congratulations to both of you on tying the knot—I'm so glad I could make the trip to celebrate such a special milestone with you.",
      wordCount: 42,
      ruleHighlight: "Bullet 1 mastered immediately: warm contractions ('I'm'), natural idiom ('tying the knot'), and clear destination context."
    },
    {
      id: "body1",
      title: "Body Paragraph 1: Activities & Highlights at the Outdoor Wedding (Bullet 2)",
      purpose: "Describe what you did and loved most throughout the outdoor destination function",
      bulletRef: 2,
      text: "Honestly, the whole outdoor wedding felt magical from start to finish. I loved catching up with our old college crowd by the lakeside garden during the afternoon tea, and the fairy-lit evening reception under the open sky was unforgettable. Dancing with everyone to the live acoustic band and tucking into that incredible local dinner buffet were easily my favourite highlights of the night.",
      wordCount: 63,
      ruleHighlight: "Bullet 2 mastered: blends specific activities (catching up, dancing, dining) with vivid outdoor atmosphere."
    },
    {
      id: "body2",
      title: "Body Paragraph 2: Why the Return Gift Stood Out & Thank You (Bullet 3)",
      purpose: "Explain what made the return gift special and express sincere appreciation",
      bulletRef: 3,
      text: "I also wanted to say a massive thank you for the return gift you gave all the guests at the end of the evening. The handcrafted brass lantern and the little tin of spiced local tea inside the wooden keepsake box were such a thoughtful, personal touch. Unlike typical wedding favours that just sit in a drawer, I've already put the lantern out on my balcony—it lights up my evenings and brings back lovely memories of your big day.",
      wordCount: 79,
      ruleHighlight: "Bullet 3 mastered: concrete gift details + contrast with generic favours + heartfelt gratitude."
    },
    {
      id: "closing",
      title: "Closing Paragraph: Final Thanks, Best Wishes & Dinner Invite",
      purpose: "Wrap up warmly with appreciation, best wishes, and a friendly plan to meet again",
      text: "Thanks again for your warmth and generosity in putting together such a wonderful weekend. Wishing you both a lifetime of happiness, and do drop by for dinner once you're back from your honeymoon!",
      wordCount: 33,
      ruleHighlight: "Warm, relaxed informal close paired cleanly with 'Warm wishes, Arpit' (first name only)."
    }
  ],

  modelLetter: `Dear Rohan,

I hope you and Meera are finally getting some well-deserved rest after last weekend's celebrations in Udaipur! Huge congratulations to both of you on tying the knot—I'm so glad I could make the trip to celebrate such a special milestone with you.

Honestly, the whole outdoor wedding felt magical from start to finish. I loved catching up with our old college crowd by the lakeside garden during the afternoon tea, and the fairy-lit evening reception under the open sky was unforgettable. Dancing with everyone to the live acoustic band and tucking into that incredible local dinner buffet were easily my favourite highlights of the night.

I also wanted to say a massive thank you for the return gift you gave all the guests at the end of the evening. The handcrafted brass lantern and the little tin of spiced local tea inside the wooden keepsake box were such a thoughtful, personal touch. Unlike typical wedding favours that just sit in a drawer, I've already put the lantern out on my balcony—it lights up my evenings and brings back lovely memories of your big day.

Thanks again for your warmth and generosity in putting together such a wonderful weekend. Wishing you both a lifetime of happiness, and do drop by for dinner once you're back from your honeymoon!

Warm wishes,
Arpit`,

  toneGuidelines: [
    {
      rule: "Pair a first-name greeting ('Dear Rohan,') with a warm informal sign-off and first name only",
      doExample: "Dear Rohan, ... Warm wishes, Arpit",
      dontExample: "Dear Mr. Sharma, ... Yours sincerely, Arpit Patel"
    },
    {
      rule: "Use natural contractions and lively phrasal verbs appropriate for an old friend",
      doExample: "I'm so glad I could make the trip... I loved catching up with our old college crowd... do drop by for dinner once you're back!",
      dontExample: "I am writing to express my profound gratitude regarding the matrimonial ceremony I recently attended."
    },
    {
      rule: "Be specific about BOTH what you did and what made the outdoor wedding special",
      doExample: "Dancing to the live acoustic band and tucking into the local dinner buffet under the fairy-lit open sky.",
      dontExample: "The wedding was very nice and I enjoyed all the food and music very much."
    },
    {
      rule: "Explain WHY the return gift felt meaningful instead of only saying 'it was nice'",
      doExample: "Unlike typical wedding favours that just sit in a drawer, I've already put the brass lantern on my balcony.",
      dontExample: "Thank you for the return gift. It was very good and I liked it a lot."
    }
  ],

  vocabList: [
    {
      term: "Well-deserved rest",
      definition: "Relaxation genuinely earned after a busy, tiring event like planning a wedding.",
      example: "I hope you and Meera are finally getting some well-deserved rest after last weekend.",
      category: "Informal Conversational"
    },
    {
      term: "Tying the knot",
      definition: "Warm, natural informal idiom meaning getting married.",
      example: "Huge congratulations to both of you on tying the knot!",
      category: "Festive Traditions"
    },
    {
      term: "Special milestone",
      definition: "A major, memorable life event worth celebrating with close friends.",
      example: "I'm so glad I could make the trip to celebrate such a special milestone with you.",
      category: "Personal Impressions"
    },
    {
      term: "From start to finish",
      definition: "Natural phrase meaning throughout the entire duration of an event.",
      example: "Honestly, the whole outdoor wedding felt magical from start to finish.",
      category: "Informal Conversational"
    },
    {
      term: "Catching up with",
      definition: "Informal phrasal verb meaning talking with old friends you haven't seen recently.",
      example: "I loved catching up with our old college crowd by the lakeside garden.",
      category: "Informal Conversational"
    },
    {
      term: "Fairy-lit reception",
      definition: "An outdoor celebration decorated warmly with strings of small glowing lights.",
      example: "The fairy-lit evening reception under the open sky was unforgettable.",
      category: "Festive Traditions"
    },
    {
      term: "Tucking into",
      definition: "Lively informal phrasal verb meaning eating delicious food enthusiastically.",
      example: "Tucking into that incredible local dinner buffet was one of my favourite highlights.",
      category: "Informal Conversational"
    },
    {
      term: "Say a massive thank you",
      definition: "Warm, enthusiastic informal expression of sincere gratitude.",
      example: "I also wanted to say a massive thank you for the return gift.",
      category: "Informal Conversational"
    },
    {
      term: "Thoughtful, personal touch",
      definition: "A considerate, carefully chosen detail that shows genuine care for guests.",
      example: "The handcrafted brass lantern and spiced tea were such a thoughtful, personal touch.",
      category: "Personal Impressions"
    },
    {
      term: "Wedding favours",
      definition: "Small return gifts given by the couple to guests as a thank-you keepsake.",
      example: "Unlike typical wedding favours that just sit in a drawer, I use your lantern every evening.",
      category: "Festive Traditions"
    },
    {
      term: "Brings back lovely memories",
      definition: "Reminds you warmly of a happy past experience.",
      example: "The lantern lights up my balcony and brings back lovely memories of your big day.",
      category: "Personal Impressions"
    },
    {
      term: "Drop by for dinner",
      definition: "Friendly informal invitation asking someone to visit casually for a meal.",
      example: "Do drop by for dinner once you're back from your honeymoon!",
      category: "Informal Conversational"
    }
  ]
};
