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
   STUDENT IDEA BANK: WHY IS THIS HAPPENING? (BODY PARA 1 — CAUSES)
   ========================================================================== */
export const ADVANTAGES_IDEA_BANK: IdeaBankItem[] = [
  {
    id: "cause-1",
    badge: "Cause 01 • Globalisation & International Influence",
    title: "Globalisation and International Exposure",
    mainIdea:
      "Greater international interaction has exposed people to Western fashion through travel, multinational workplaces, international brands and popular culture.",
    supportingReason:
      "Cross-border commerce, global tourism, and the widespread footprint of multinational clothing retailers have made Western garments a standard feature of modern consumer landscapes worldwide.",
    example:
      "Young people who follow international celebrities and fashion influencers often adopt similar clothing styles.",
    collocations: [
      "global fashion trends",
      "Westernisation of lifestyles",
      "growing influence of popular culture",
      "international brands"
    ]
  },
  {
    id: "cause-2",
    badge: "Cause 02 • Comfort & Practicality",
    title: "Everyday Comfort and Utilitarian Convenience",
    mainIdea:
      "Jeans, T-shirts and other Western outfits are often perceived as convenient for everyday activities, commuting and informal social occasions.",
    supportingReason:
      "Unlike complex, layered, or delicate traditional garments, Western casual wear requires minimal maintenance, allows unrestricted physical movement, and easily withstands daily commutes.",
    example:
      "Students prefer jeans and T-shirts because they are easy to wear for university classes, public transit, and informal outings with friends.",
    collocations: [
      "practical convenience",
      "everyday activities",
      "casual garments",
      "informal social occasions"
    ]
  },
  {
    id: "cause-3",
    badge: "Cause 03 • Social Media & Entertainment",
    title: "Influence of Social Media and Entertainment",
    mainIdea:
      "Films, television, celebrities and social media platforms frequently present Western clothing as fashionable, modern and desirable.",
    supportingReason:
      "Continuous algorithmic exposure to global digital media creates aspirational associations, framing Western fashion as a benchmark of cosmopolitan sophistication and coolness.",
    example:
      "Young consumers frequently imitate the casual and street-wear outfits popularized by actors, musicians, and digital content creators.",
    collocations: [
      "fashion-conscious younger generations",
      "popular culture",
      "social media platforms",
      "aspirational fashion"
    ]
  },
  {
    id: "cause-4",
    badge: "Cause 04 • Workplace Requirements",
    title: "Standardization of Corporate Workplace Attire",
    mainIdea:
      "Many multinational companies and professional environments favour Western-style formal clothing, making suits, shirts and trousers common workplace attire.",
    supportingReason:
      "In an interconnected corporate economy, formal business suits and tailored trousers are treated as the universal protocol for neutrality, executive decorum, and professional credibility.",
    example:
      "Employees working in commercial banks, law firms, and multinational corporate headquarters are required to adhere to formal Western dress codes.",
    collocations: [
      "workplace requirements",
      "professional environments",
      "formal dress code",
      "corporate attire"
    ]
  },
  {
    id: "cause-5",
    badge: "Cause 05 • Availability & Affordability",
    title: "Mass Production, Availability and Cost-Effectiveness",
    mainIdea:
      "Mass-produced Western clothing is widely available through retail stores and online shopping platforms, giving consumers a broad range of affordable options.",
    supportingReason:
      "Industrialized supply chains and fast-fashion manufacturing generate high volumes of inexpensive ready-to-wear apparel, contrasting with hand-stitched traditional garments that are costly and time-consuming to procure.",
    example:
      "Ready-made denim jeans and cotton shirts can be purchased instantly at budget-friendly prices from neighborhood shopping malls and online storefronts.",
    collocations: [
      "mass-produced clothing",
      "affordable options",
      "commercial dominance of global brands",
      "ready-made apparel"
    ]
  },
  {
    id: "cause-6",
    badge: "Cause 06 • Changing Lifestyles & Personal Expression",
    title: "Urbanisation, Evolving Lifestyles and Individual Expression",
    mainIdea:
      "Urbanisation, changing social expectations and evolving fashion preferences have encouraged younger generations to experiment with different styles.",
    supportingReason:
      "As societies urbanize, traditional communal norms loosen, empowering individuals to express personal identity and autonomy through eclectic wardrobe choices rather than adhering strictly to ancestral dress.",
    example:
      "Young urban professionals choose clothing that reflects their individual personality and lifestyle rather than conforming strictly to family traditions.",
    collocations: [
      "changing consumer preferences",
      "individual expression",
      "cultural diversity and expression",
      "urban lifestyles"
    ]
  }
];

/* ==========================================================================
   STUDENT IDEA BANK: NEGATIVE ASPECTS (BODY PARAS 2 & 3 — OPINION SIDE)
   ========================================================================== */
export const DISADVANTAGES_IDEA_BANK: IdeaBankItem[] = [
  {
    id: "neg-1",
    badge: "Negative 01 • Loss of Cultural Identity",
    title: "Gradual Loss of Cultural Identity and Regional Heritage",
    mainIdea:
      "Traditional clothing represents a community's history, customs and cultural identity. If younger generations stop wearing it, these cultural symbols may gradually lose their relevance.",
    supportingReason:
      "Native clothing communicates historical heritage, regional identity, and community belonging. When Western apparel completely displaces indigenous garments in daily routines, the tangible markers of cultural distinctiveness fade.",
    example:
      "Traditional Indian garments such as sarees, dhotis, and regional turbans are rapidly disappearing from everyday life, being relegated strictly to weddings.",
    collocations: [
      "cultural identity and heritage",
      "erosion of traditional practices",
      "preservation of cultural heritage",
      "cultural distinctiveness"
    ]
  },
  {
    id: "neg-2",
    badge: "Negative 02 • Decline of Traditional Textile Industries",
    title: "Economic Collapse of Artisanal and Handloom Industries",
    mainIdea:
      "Reduced demand for traditional garments severely harms local weavers, artisans and small-scale textile businesses that depend on these products for their livelihood.",
    supportingReason:
      "Traditional textile creation relies on intricate hand-weaving, embroidery, and natural dyeing techniques passed down across generations. A shrinking consumer base plunges artisan communities into financial ruin and forces them to abandon ancestral crafts.",
    example:
      "Handloom weavers and rural textile co-operatives struggle to survive financially as domestic consumers overwhelmingly favor cheap, factory-made Western clothing.",
    collocations: [
      "traditional craftsmanship",
      "regional textile industries",
      "handloom workers",
      "ancestral crafts"
    ]
  },
  {
    id: "neg-3",
    badge: "Negative 03 • Weakening of Cultural Traditions & Rituals",
    title: "Weakening of Ceremonial Significance and Social Traditions",
    mainIdea:
      "Clothing is intimately linked with festivals, religious rituals and important social rites of passage. Reduced familiarity with traditional attire weakens its spiritual and cultural role.",
    supportingReason:
      "When younger citizens rarely wear ethnic clothing, they lose the practical knowledge and emotional reverence associated with dressing for communal ceremonies, reducing sacred garments to mere ornamental costumes.",
    example:
      "Ancestral garments worn during national celebrations and religious rites are increasingly treated by youth as theatrical props rather than revered heritage.",
    collocations: [
      "intergenerational traditions",
      "ceremonial significance",
      "cultural continuity",
      "social occasions"
    ]
  },
  {
    id: "neg-4",
    badge: "Negative 04 • Fast-Fashion Consumerism & Superficial Trends",
    title: "Escalating Consumerism and Fast-Fashion Pressures",
    mainIdea:
      "Constant exposure to international fashion cycles encourages wasteful consumerism, compelling people to buy new clothes frequently to keep up with transient trends.",
    supportingReason:
      "Unlike traditional garments designed for longevity, heirloom value, and regional durability, mass-market Western apparel promotes a throwaway mentality where garments are discarded after only a handful of wears.",
    example:
      "Young consumers repeatedly purchase cheap, synthetic outfits promoted by social media influencers, abandoning perfectly wearable clothes to chase fleeting micro-trends.",
    collocations: [
      "transient fashion trends",
      "commercialisation of fashion",
      "unsustainable consumerism",
      "throwaway mentality"
    ]
  }
];

// Aliases for compatibility
export const CAUSES_IDEA_BANK = ADVANTAGES_IDEA_BANK;
export const OPINION_IDEA_BANK = DISADVANTAGES_IDEA_BANK;
export const NON_OPINION_IDEA_BANK = ADVANTAGES_IDEA_BANK;
export const SOLUTIONS_IDEA_BANK = DISADVANTAGES_IDEA_BANK;

/* ==========================================================================
   STUDENT IDEA BANK: POSITIVE ASPECTS OF WESTERN CLOTHING (6 POINTS)
   ========================================================================== */
export const POSITIVE_ASPECTS_IDEA_BANK: IdeaBankItem[] = [
  {
    id: "pos-1",
    badge: "Positive 01 • Personal Expression",
    title: "Greater freedom of personal expression",
    mainIdea:
      "Western fashion offers people a wider variety of styles, allowing them to express their personalities, preferences and individuality rather than feeling restricted by traditional dress expectations.",
    supportingReason:
      "Unlike strict traditional clothing expectations that enforce uniformity, modern Western fashion provides a diverse array of cuts, colors, and garments for individual styling.",
    example:
      "Young adults can experiment with different combinations of jeans, shirts, jackets and accessories to develop their own appearance.",
    collocations: [
      "freedom of personal expression",
      "express individuality",
      "wider variety of styles",
      "traditional dress expectations"
    ]
  },
  {
    id: "pos-2",
    badge: "Positive 02 • Professional Environments",
    title: "Better compatibility with modern professional environments",
    mainIdea:
      "Western formal clothing is widely recognised in international workplaces, making it easier for employees to follow professional dress codes and adapt to corporate environments.",
    supportingReason:
      "Standardized corporate attire provides a neutral, globally accepted aesthetic standard across multinational teams and cross-border commercial meetings.",
    example:
      "Business suits, shirts and formal trousers are commonly accepted in multinational companies and international business meetings.",
    collocations: [
      "professional environments",
      "international workplaces",
      "professional dress codes",
      "corporate environments"
    ]
  },
  {
    id: "pos-3",
    badge: "Positive 03 • Practicality & Mobility",
    title: "Practicality for increasingly mobile lifestyles",
    mainIdea:
      "As people travel more frequently, commute longer distances and live in dynamic urban settings, Western clothing tends to be more practical, versatile and easier to wear during daily routines.",
    supportingReason:
      "Fast-paced urban commutes and active schedules demand durable, machine-washable clothes that withstand weather and movement without cumbersome maintenance.",
    example:
      "Jeans, casual jackets and comfortable footwear are suitable for commuting, cycling and long-distance travel without requiring frequent changes.",
    collocations: [
      "mobile lifestyles",
      "practical and versatile",
      "daily routines",
      "long-distance travel"
    ]
  },
  {
    id: "pos-4",
    badge: "Positive 04 • Cultural Exchange",
    title: "Encourages cultural exchange and global integration",
    mainIdea:
      "Wearing similar styles can create a sense of global connection, making people feel part of an international community and encouraging greater openness to other cultures.",
    supportingReason:
      "A shared visual aesthetic helps dissolve international barriers and foster a welcoming, inclusive environment in diverse colleges and global workspaces.",
    example:
      "International university students or young professionals from diverse backgrounds often share similar casual fashion aesthetics, fostering a common sense of belonging.",
    collocations: [
      "cultural exchange",
      "global integration",
      "international community",
      "sense of belonging"
    ]
  },
  {
    id: "pos-5",
    badge: "Positive 05 • Affordability & Accessibility",
    title: "Greater affordability and accessibility",
    mainIdea:
      "Mass production and competitive global retail markets make Western clothing widely available across various price ranges, allowing consumers to purchase durable and stylish garments economically.",
    supportingReason:
      "Modern automated manufacturing lines and efficient distribution supply chains keep retail costs affordable, ensuring everyday families can dress comfortably without heavy expenses.",
    example:
      "High-street retail brands offer ready-to-wear shirts, denim, and knitwear that are substantially more accessible than hand-tailored regional attire.",
    collocations: [
      "affordability and accessibility",
      "mass production",
      "ready-to-wear apparel",
      "competitive retail markets"
    ]
  },
  {
    id: "pos-6",
    badge: "Positive 06 • Flexibility in Choices",
    title: "Greater flexibility in clothing choices",
    mainIdea:
      "Western casual styles can easily adapt to different occasions, seasons and personal preferences, giving people more flexibility compared with rigid traditional clothing rules.",
    supportingReason:
      "A versatile wardrobe of interchangeable staples allows people to transition effortlessly between domestic tasks, commercial work, and social engagements.",
    example:
      "People can wear the same basic jeans or t-shirt at home, while shopping, or when meeting friends, simply changing a jacket or shoes to suit the situation.",
    collocations: [
      "flexibility in clothing choices",
      "adapt to different occasions",
      "casual styles",
      "modular wardrobe"
    ]
  }
];

/* ==========================================================================
   FACULTY IDEA BANKS: 6 POSITIVE ASPECTS & SOPHISTICATED PERSPECTIVES
   ========================================================================== */
export const FACULTY_DEEPER_PROBLEMS: FacultyDeeperItem[] = [
  {
    name: "Greater freedom of personal expression",
    development:
      "Western fashion offers a wide variety of styles, allowing individuals to express their personalities, preferences and individuality rather than feeling restricted by traditional dress expectations (e.g. young adults experimenting with combinations of jeans, shirts and jackets)."
  },
  {
    name: "Better compatibility with modern professional environments",
    development:
      "Western formal clothing is widely recognised in international workplaces, making it easier for employees to follow professional dress codes and adapt to corporate environments (e.g. business suits and shirts in multinational companies)."
  },
  {
    name: "Practicality for increasingly mobile lifestyles",
    development:
      "As people commute longer distances and travel frequently, Western clothing is versatile, durable and easier to wear during daily routines without requiring frequent changes (e.g. jeans and comfortable footwear for commuting and cycling)."
  },
  {
    name: "Encourages cultural exchange and global integration",
    development:
      "Wearing similar styles creates a sense of global connection, making people feel part of an international community and encouraging greater openness to other cultures (e.g. international students sharing common aesthetics)."
  },
  {
    name: "Greater affordability and accessibility",
    development:
      "Mass production and global retail markets make durable, stylish garments available across various price ranges, offering ready-to-wear items that are far more accessible than hand-tailored regional attire."
  },
  {
    name: "Greater flexibility in clothing choices",
    development:
      "Western casual wear easily adapts to varied occasions and seasons, granting people practical flexibility where basic jeans or t-shirts can transition effortlessly between home, shopping, and social gatherings."
  }
];

export const FACULTY_DEEPER_SOLUTIONS: FacultyDeeperItem[] = [
  {
    name: "Cultural homogenisation",
    development:
      "The ubiquitous adoption of identical Western apparel flattens visual diversity, causing global cities to look indistinguishable from one another."
  },
  {
    name: "Intergenerational disconnect",
    development:
      "A growing divide emerges when youth disregard ancestral clothing, alienating them from the cultural traditions and memories of their elders."
  },
  {
    name: "Commercial dominance of global conglomerates",
    development:
      "Multi-billion-dollar Western fashion empires out-market local artisans, monopolizing shopping malls and marginalizing regional textile economies."
  },
  {
    name: "Loss of symbolic and spiritual meaning",
    development:
      "Traditional garments encode regional folklore, marital status, and seasonal cycles; replacing them strips clothing of its profound symbolic depth."
  },
  {
    name: "Cultural adaptation vs cultural replacement",
    development:
      "Borrowing practical Western items can enrich daily style, but wholesale abandonment of native attire completely severs cultural continuity."
  },
  {
    name: "Distorted perceptions of modernity",
    development:
      "Colonial or Eurocentric mindsets falsely equate Western suits with progress and intelligence, while unjustly stigmatizing traditional attire as backward."
  },
  {
    name: "Extinction of irreplaceable artisanal skills",
    development:
      "Hand-spinning, natural indigo vat-dyeing, and intricate loom weaving cannot survive without steady patronage, risking permanent cultural extinction."
  },
  {
    name: "Fashion as soft imperialist influence",
    development:
      "Globalized entertainment and digital advertising subtly condition youth to accept Western aesthetic hegemony as universally superior."
  }
];

export const CAUSE_AND_EFFECT_CHAINS: CauseAndEffectChain[] = [
  {
    id: "chain-a",
    title: "Chain A — Cultural Homogenisation",
    subtitle: "From media exposure to erosion of visible heritage",
    steps: [
      "Global media & influencers promote Western fashion as modern",
      "Younger generations adopt jeans, t-shirts & corporate suits",
      "Traditional garments abandoned in everyday public life",
      "Cultural homogenisation and erosion of distinct regional heritage"
    ]
  },
  {
    id: "chain-b",
    title: "Chain B — Artisanal & Economic Collapse",
    subtitle: "From fast-fashion convenience to artisanal ruin",
    steps: [
      "Inexpensive, mass-produced Western apparel saturates retail markets",
      "Consumer demand for handmade traditional attire sharply declines",
      "Traditional handloom weavers & craftspeople suffer financial distress",
      "Loss of intergenerational craftsmanship and sustainable local industries"
    ]
  }
];

export const USEFUL_LINKERS_BY_FUNCTION: FunctionalLinkerCategory[] = [
  {
    purpose: "Introducing Reasons for Western Fashion Adoption (Why is this?)",
    expressions: [
      "One major explanation for this global shift is…",
      "This worldwide trend can largely be attributed to…",
      "Foremost among the drivers behind this transition is…",
      "A primary catalyst for the widespread adoption of Western attire is…"
    ]
  },
  {
    purpose: "Explaining Global & Media Influence",
    expressions: [
      "The growing influence of international media and entertainment has…",
      "Greater exposure to transnational lifestyle marketing encourages…",
      "Through the pervasive reach of global fashion campaigns, consumers are…",
      "Celebrities and digital influencers consistently popularise Western aesthetics by…"
    ]
  },
  {
    purpose: "Introducing Additional Contributing Factors",
    expressions: [
      "Another contributing factor is the sheer utilitarian practicality of…",
      "Equally important is the standardization of corporate workplace dress codes, which…",
      "Compounding this trend, mass-production has made ready-made Western clothing…",
      "Furthermore, the rapid pace of urbanisation has accelerated the demand for…"
    ]
  },
  {
    purpose: "Acknowledging Practical Advantages (Concession)",
    expressions: [
      "From a practical perspective, modern Western clothing affords undeniable convenience…",
      "It must be acknowledged that jeans and casual wear offer superior comfort for…",
      "Undoubtedly, adhering to common business dress standards simplifies…",
      "There is no denying that ready-made apparel provides an accessible, cost-effective option for…"
    ]
  },
  {
    purpose: "Introducing the Predominantly Negative Opinion (Thesis & Topic Shift)",
    expressions: [
      "Despite these practical advantages, I contend that this shift is predominantly negative because…",
      "However, a far more concerning repercussion is the gradual erosion of…",
      "Notwithstanding the utilitarian benefits, the wholesale replacement of traditional wear constitutes…",
      "On balance, I would regard this trajectory as predominantly detrimental due to…"
    ]
  },
  {
    purpose: "Explaining Cultural Impact & Identity Loss",
    expressions: [
      "This gradual displacement inevitably leads to the weakening of cultural identity…",
      "Over time, such practices contribute to irreversible cultural homogenisation…",
      "By abandoning indigenous attire, younger generations risk severing their connection to…",
      "When traditional garments are relegated exclusively to festivals, they lose their organic relevance…"
    ]
  },
  {
    purpose: "Explaining Economic & Artisanal Repercussions",
    expressions: [
      "Compounding this cultural crisis is the severe financial distress inflicted upon…",
      "The plummeting demand for indigenous handlooms threatens the livelihoods of…",
      "Unlike mass-manufactured fast fashion, traditional craftsmanship relies upon…",
      "This shift fosters an unsustainable consumer culture characterized by transient fashion cycles…"
    ]
  },
  {
    purpose: "Delivering a Balanced Synthesis & Concluding Recommendation",
    expressions: [
      "While adopting contemporary styles is understandable, it should not come at the expense of…",
      "Cultural modernisation does not necessitate cultural abandonment…",
      "A harmonious balance must be struck where modern fashion complements rather than displaces…",
      "Society ought to celebrate the practicality of modern attire while actively patronizing ancestral craftsmanship."
    ]
  }
];

/* ==========================================================================
   MASTER TASK 2 DATASET: WESTERN CLOTHING VS TRADITIONAL CLOTHING
   ========================================================================== */
export const TASK2_DATA: Task2Data = {
  id: "western-clothing-vs-traditional-clothing",

  taskType: "Two-Part Question + Opinion Essay",

  title: "IELTS Writing Task 2 — Western Clothing vs Traditional Clothing",

  questionText:
    "In many countries, people now wear Western styles such as suits and jeans rather than traditional clothing.\n\n- Why is this?\n- Is this a positive or negative development?",

  audioUrl: "materials/Redesigning_High_Streets_for_Growing_Towns.mp4",

  timingSeconds: 180,

  recommendedPosition:
    "A mixed development, but predominantly negative. While Western attire offers undeniable comfort, convenience, and workplace utility, its gradual replacement of traditional garments erodes cultural identity, weakens historical heritage, and threatens the livelihoods of local textile artisans.",

  strongestArgument:
    "Cultural modernisation does not necessarily require cultural abandonment. A society can adopt contemporary lifestyles and practical clothing while preserving its traditional clothing and craftsmanship.",

  introPlanningPoints: [
    "Sentence 1 (Paraphrase Prompt): The growing popularity of Western-style clothing, such as jeans and formal suits, has become increasingly noticeable in many parts of the world.",
    "Sentence 2 (Answer Question 1 — Causes): This trend can largely be attributed to globalisation, social media and the practical convenience of modern fashion.",
    "Sentence 3 (Answer Question 2 — Direct Opinion): Although adopting Western attire offers certain advantages, I believe that its gradual replacement of traditional clothing is predominantly a negative development because it can weaken cultural identity and threaten local textile industries."
  ],

  sampleIntro:
    "The growing popularity of Western-style clothing, such as jeans and formal suits, has become increasingly noticeable in many parts of the world. This trend can largely be attributed to globalisation, social media and the practical convenience of modern fashion. Although adopting Western attire offers certain advantages, I believe that its gradual replacement of traditional clothing is predominantly a negative development because it can weaken cultural identity and threaten local textile industries.",

  sampleConclusion:
    "In conclusion, the increasing preference for Western clothing is largely driven by globalisation, media influence and practical considerations. Although this development offers greater convenience and personal choice, I believe its overall impact is negative when it leads to the gradual erosion of cultural identity and traditional craftsmanship. Therefore, modern fashion should complement rather than replace cultural attire.",

  fiveMinutePlanningMap: {
    causes: [
      {
        id: "cause-1",
        label: "Globalisation & international influence",
        note: "Global media, travel, multinational corporations, and Western fashion brand dominance."
      },
      {
        id: "cause-2",
        label: "Comfort and practicality",
        note: "Jeans and casual shirts are low-maintenance, flexible, and suited for commuting."
      },
      {
        id: "cause-3",
        label: "Influence of social media & entertainment",
        note: "Celebrities, movies, and online influencers depict Western wear as modern and aspirational."
      },
      {
        id: "cause-4",
        label: "Changing workplace requirements",
        note: "Multinational corporate dress codes require formal business suits, shirts, and trousers."
      },
      {
        id: "cause-5",
        label: "Availability and affordability",
        note: "Mass-produced fast fashion is cheap, ready-made, and instantly accessible online."
      },
      {
        id: "cause-6",
        label: "Changing lifestyles & personal preference",
        note: "Urbanisation empowers younger people to express individuality rather than ancestral customs."
      }
    ],
    solutions: [
      {
        id: "neg-1",
        label: "Gradual loss of cultural identity",
        note: "Tangible symbols of ancestral heritage fade as native dress disappears from daily life."
      },
      {
        id: "neg-2",
        label: "Decline of traditional textile industries",
        note: "Local handloom weavers and small-scale artisans face bankruptcy and unemployment."
      },
      {
        id: "neg-3",
        label: "Weakening of cultural traditions",
        note: "Ceremonial garments are treated as occasional costumes rather than living cultural symbols."
      },
      {
        id: "neg-4",
        label: "Increased consumerism & fashion pressure",
        note: "Rapid fast-fashion turnover promotes wasteful consumption and transient aesthetic trends."
      }
    ],
    teachingRecommendation:
      "Master the 5-paragraph architecture: INTRODUCTION (Paraphrase the question + Opinion), BODY 1 (Answer the First question), BODY 2 (Reasons for \"OPINION SIDE\"), BODY 3 (Reasons for \"OPINION SIDE\"), CON (Sum-up all the main points)."
  },

  causesIdeaBank: ADVANTAGES_IDEA_BANK,
  solutionsIdeaBank: DISADVANTAGES_IDEA_BANK,

  /* ==========================================================================
     MANDATORY 5-PARAGRAPH ARCHITECTURE:
     - Intro: Paraphrase + Opinion
     - Body 1: Answer Question 1 ("Why is this?")
     - Body 2: Opinion Side Reason 1 (Loss of cultural identity & homogenisation)
     - Body 3: Opinion Side Reason 2 (Decline of traditional artisans & consumerism)
     - Conclusion: Sum up main points + Final takeaway
     ========================================================================== */
  bodyParagraphs: [
    {
      paraNumber: 1,
      side: "advantages",
      title: "Body Paragraph 1 — Answering Question 1: Why is this happening?",
      theme: "Globalisation, Corporate Norms, Practicality & Mass Affordability",
      mainReason:
        "There are several compelling reasons why Western-style attire has become pervasive worldwide, principally driven by globalisation, corporate requirements, and everyday convenience.",
      supportingReasons:
        "International media and social platforms heavily popularise Western aesthetics, framing jeans and t-shirts as symbols of modern, cosmopolitan lifestyles. Simultaneously, multinational enterprises standardise business suits as mandatory professional attire. Furthermore, mass-produced ready-to-wear garments are affordable, easily washable, and far more practical for fast-paced urban commutes than intricate traditional robes.",
      example:
        "Young students and corporate employees choose ready-made jeans and business suits because they are cheap, durable, and universally accepted in modern workplaces.",
      band9Snippet:
        "“There are several compelling reasons why Western-style attire has become pervasive worldwide, principally driven by globalisation, corporate requirements, and everyday convenience.”",
      alternativeReasons: [
        {
          id: "body1-full-model",
          badge: "Body 1 • Band 9 Model Paragraph",
          title: "Answering 'Why is this?' with Causal Multi-Layering",
          category: "standard",
          mainReason:
            "Explain the social, economic and cultural drivers: international media prestige, multinational workplace codes, and the utilitarian convenience of ready-made apparel.",
          supportingReasons:
            "Globalisation exposes populations to international trends through digital media, establishing Western attire as a universal benchmark of modernity. Concurrently, fast-fashion manufacturing ensures that denim and tailored shirts are drastically cheaper and easier to maintain than handmade cultural garments.",
          example:
            "Corporate offices mandating formal suits while youth universally embrace denim for comfort and informal socialising.",
          band9Snippet:
            "“There are several compelling reasons why Western-style attire has become pervasive worldwide, principally driven by globalisation, corporate requirements, and everyday convenience.”",
          modelParagraph:
            "There are several compelling reasons why Western-style attire has become pervasive worldwide. Foremost among these is globalisation and the extensive reach of international media, which consistently portray Western fashion as modern, sophisticated, and aspirational. Popular television programmes, films, and social media influencers heavily popularise casual garments like denim jeans and t-shirts, encouraging younger demographics to emulate international aesthetic standards. Additionally, the rise of multinational corporations has established Western business suits as the universal benchmark for professional competence. Coupled with the sheer convenience, durability, and cost-effectiveness of mass-produced ready-made apparel, modern consumers naturally gravitate towards Western styles that seamlessly accommodate fast-paced urban routines.",
          examinerNotes:
            "Directly and exhaustively answers the first task prompt: addresses cultural, economic, professional, and practical dimensions with high-precision vocabulary."
        }
      ]
    },
    {
      paraNumber: 2,
      side: "disadvantages",
      title: "Body Paragraph 2 — Opinion Side Reason 1: Loss of Cultural Identity",
      theme: "Cultural Homogenisation & Weakening of Ancestral Traditions",
      mainReason:
        "Despite practical benefits, this shift is predominantly negative because it precipitates the gradual erosion of cultural identity and regional diversity.",
      supportingReasons:
        "Traditional clothing represents more than mere fabric; it embodies centuries of local customs, religious significance, and ancestral craftsmanship. When younger generations abandon their indigenous dress in everyday life, visible cultural diversity is replaced by global homogenisation, reducing meaningful heritage garments to occasional ceremonial costumes.",
      example:
        "Traditional Indian sarees and dhotis, Japanese kimonos, or African dashikis disappearing from daily use and being treated merely as festival costumes.",
      band9Snippet:
        "“Despite practical benefits, this shift is predominantly negative because it precipitates the gradual erosion of cultural identity and regional diversity.”",
      alternativeReasons: [
        {
          id: "body2-full-model",
          badge: "Body 2 • Band 9 Model Paragraph",
          title: "Developing the Cultural Erosion Argument",
          category: "standard",
          mainReason:
            "Establish that clothing is a foundational tangible symbol of cultural heritage, and that its displacement leads directly to cultural homogenisation.",
          supportingReasons:
            "When indigenous garments are discarded, the intergenerational transmission of customs is severed, causing unique cultural expressions to be swallowed by Western monoculture.",
          example:
            "Younger generations regarding ethnic clothing as an inconvenient costume rather than an authentic expression of cultural belonging.",
          band9Snippet:
            "“Despite practical benefits, this shift is predominantly negative because it precipitates the gradual erosion of cultural identity and regional diversity.”",
          modelParagraph:
            "Despite these practical advantages, I contend that this shift is predominantly negative because it precipitates the gradual erosion of cultural identity. Traditional clothing is far more than mere utility; it embodies a community's historical memory, religious customs, and regional authenticity. When successive generations abandon native garments, such as Indian sarees, Japanese kimonos, or West African dashikis, in favour of ubiquitous Western attire, cultural diversity is inevitably compromised. Furthermore, as traditional dress is relegated strictly to ceremonial occasions, it risks being perceived merely as an exotic costume rather than an active, living expression of community belonging, culminating in distressing cultural homogenisation.",
          examinerNotes:
            "Flawless development of the opinion side: demonstrates deep sociological understanding using Band 9 phrasing ('living expression of community belonging', 'distressing cultural homogenisation')."
        }
      ]
    },
    {
      paraNumber: 3,
      side: "disadvantages",
      title: "Body Paragraph 3 — Opinion Side Reason 2: Economic & Artisanal Collapse",
      theme: "Economic Ruin of Weavers, Artisanal Skills Loss & Fast-Fashion Pressures",
      mainReason:
        "Compounding this cultural loss is the severe economic devastation inflicted upon traditional textile artisans and the proliferation of unsustainable fast-fashion consumerism.",
      supportingReasons:
        "Local weavers, handloom co-operatives, and specialized textile artisans rely directly on domestic patronage. As market demand evaporates in favor of multinational fashion conglomerates, ancient craft techniques face permanent extinction. Concurrently, transient Western fashion cycles foster wasteful, disposable consumer habits.",
      example:
        "Handloom weavers struggling for survival as consumers prioritize cheap synthetic fast fashion over heirloom-quality handmade textiles.",
      band9Snippet:
        "“Compounding this cultural loss is the severe economic devastation inflicted upon traditional textile artisans and the proliferation of unsustainable fast-fashion consumerism.”",
      alternativeReasons: [
        {
          id: "body3-full-model",
          badge: "Body 3 • Band 9 Model Paragraph",
          title: "Developing the Artisanal & Fast-Fashion Economic Dilemma",
          category: "standard",
          mainReason:
            "Detail the economic ruin of traditional textile craftspeople alongside the environmental and consumerist costs of fast fashion.",
          supportingReasons:
            "Unlike durable artisanal garments, fast-fashion Western clothing creates relentless consumerist pressure to purchase transient outfits, depleting resources while starving local handloom economies.",
          example:
            "Decimation of indigenous weaving communities unable to compete with low-cost multinational synthetic clothing brands.",
          band9Snippet:
            "“Compounding this cultural loss is the severe economic devastation inflicted upon traditional textile artisans and the proliferation of unsustainable fast-fashion consumerism.”",
          modelParagraph:
            "Compounding this cultural loss is the severe economic devastation inflicted upon traditional textile artisans and regional craft industries. The plummeting domestic demand for hand-woven textiles directly undermines the livelihoods of local weavers, embroiderers, and small-scale tailors who preserve century-old techniques. Unlike mass-manufactured synthetic garments produced by global conglomerates, indigenous clothing often relies on sustainable, artisanal craftsmanship that cannot survive without a stable consumer base. Moreover, the relentless pressure to keep pace with transient Western fashion cycles fuels unsustainable consumerism, shifting societal values from lasting craftsmanship toward disposable, trend-driven consumption.",
          examinerNotes:
            "Provides a distinct second pillar of the negative opinion: bridges economic impact with environmental and societal critique, satisfying the 5-paragraph architecture."
        }
      ]
    }
  ],

  // 18 Genuine High-Band Vocabulary Items
  vocabList: [
    {
      word: "Pervasive",
      definition: "Existing in all parts of a place or thing; spreading widely throughout an area or group of people.",
      phonetic: "/pəˈveɪ.sɪv/",
      term: "Pervasive",
      meaning: "Widespread; present in all areas of society.",
      example: "Western fashion has become pervasive among younger generations.",
      sampleSentence: "Western fashion has become pervasive among younger generations.",
      collocations: ["pervasive presence", "become pervasive", "pervasive influence"]
    },
    {
      word: "Ubiquitous",
      definition: "Present, appearing, or found everywhere at the same time.",
      phonetic: "/juːˈbɪk.wɪ.təs/",
      term: "Ubiquitous",
      meaning: "Present almost everywhere.",
      example: "Western-style clothing is now ubiquitous in many urban environments.",
      sampleSentence: "Western-style clothing is now ubiquitous in many urban environments.",
      collocations: ["ubiquitous presence", "ubiquitous attire", "increasingly ubiquitous"]
    },
    {
      word: "Assimilation",
      definition: "The process of absorbing and integrating people, ideas, or culture into a wider society or group.",
      phonetic: "/əˌsɪm.ɪˈleɪ.ʃən/",
      term: "Assimilation",
      meaning: "Adoption of another culture's characteristics and practices.",
      example: "Cultural assimilation can influence people's everyday clothing choices.",
      sampleSentence: "Cultural assimilation can influence people's everyday clothing choices.",
      collocations: ["cultural assimilation", "process of assimilation", "gradual assimilation"]
    },
    {
      word: "Homogenisation",
      definition: "The process of making things uniform, similar, or of a uniform nature throughout.",
      phonetic: "/həˌmɒdʒ.ɪ.naɪˈzeɪ.ʃən/",
      term: "Homogenisation",
      meaning: "Becoming increasingly similar; loss of distinct diversity.",
      example: "Global fashion trends may contribute to cultural homogenisation.",
      sampleSentence: "Global fashion trends may contribute to cultural homogenisation.",
      collocations: ["cultural homogenisation", "global homogenisation", "aesthetic homogenisation"]
    },
    {
      word: "Erosion",
      definition: "The gradual destruction, weakening, or diminution of something over time.",
      phonetic: "/ɪˈrəʊ.ʒən/",
      term: "Erosion",
      meaning: "Gradual weakening or disappearance of values or practices.",
      example: "The decline of traditional attire may contribute to the erosion of cultural identity.",
      sampleSentence: "The decline of traditional attire may contribute to the erosion of cultural identity.",
      collocations: ["erosion of cultural identity", "gradual erosion", "erosion of traditional practices"]
    },
    {
      word: "Transient",
      definition: "Lasting only for a short time; impermanent and fleeting.",
      phonetic: "/ˈtræn.zi.ənt/",
      term: "Transient",
      meaning: "Temporary or short-lived.",
      example: "Fashion trends are often transient, changing within relatively short periods.",
      sampleSentence: "Fashion trends are often transient, changing within relatively short periods.",
      collocations: ["transient trends", "transient nature", "transient popularity"]
    },
    {
      word: "Discernible",
      definition: "Able to be detected, perceived, or recognized by the mind or eye.",
      phonetic: "/dɪˈsɜː.nə.bəl/",
      term: "Discernible",
      meaning: "Noticeable or clearly recognizable.",
      example: "There has been a discernible shift towards Western clothing among urban youth.",
      sampleSentence: "There has been a discernible shift towards Western clothing among urban youth.",
      collocations: ["discernible shift", "discernible trend", "clearly discernible"]
    },
    {
      word: "Prevalent",
      definition: "Widespread in a particular area or at a particular time; common.",
      phonetic: "/ˈprev.əl.ənt/",
      term: "Prevalent",
      meaning: "Common or widely accepted.",
      example: "Jeans and T-shirts have become prevalent forms of everyday clothing.",
      sampleSentence: "Jeans and T-shirts have become prevalent forms of everyday clothing.",
      collocations: ["prevalent style", "highly prevalent", "prevalent practice"]
    },
    {
      word: "Resilient",
      definition: "Able to withstand or recover quickly from difficult conditions or changes.",
      phonetic: "/rɪˈzɪl.i.ənt/",
      term: "Resilient",
      meaning: "Able to withstand change or adversity.",
      example: "Traditional textile industries must remain resilient amid changing consumer preferences.",
      sampleSentence: "Traditional textile industries must remain resilient amid changing consumer preferences.",
      collocations: ["remain resilient", "resilient heritage", "culturally resilient"]
    },
    {
      word: "Predominantly",
      definition: "Mainly; for the most part; with overwhelming frequency.",
      phonetic: "/prɪˈdɒm.ɪ.nənt.li/",
      term: "Predominantly",
      meaning: "Mainly or primarily.",
      example: "Western clothing is predominantly worn in many modern corporate environments.",
      sampleSentence: "Western clothing is predominantly worn in many modern corporate environments.",
      collocations: ["predominantly negative", "predominantly worn", "predominantly urban"]
    },
    {
      word: "Cultural heritage",
      definition: "The traditions, monuments, objects, and culture passed down through generations.",
      phonetic: "/ˈkʌl.tʃər.əl ˈher.ɪ.tɪdʒ/",
      term: "Cultural heritage",
      meaning: "Traditions and practices passed down through history.",
      example: "Traditional garments form an important part of a nation's cultural heritage.",
      sampleSentence: "Traditional garments form an important part of a nation's cultural heritage.",
      collocations: ["preserve cultural heritage", "intangible cultural heritage", "rich cultural heritage"]
    },
    {
      word: "Intergenerational",
      definition: "Relating to, involving, or affecting several generations of people.",
      phonetic: "/ˌɪn.təˌdʒen.əˈreɪ.ʃən.əl/",
      term: "Intergenerational",
      meaning: "Occurring between different generations.",
      example: "Fashion preferences can create an intergenerational divide between youth and elders.",
      sampleSentence: "Fashion preferences can create an intergenerational divide between youth and elders.",
      collocations: ["intergenerational divide", "intergenerational transmission", "intergenerational traditions"]
    },
    {
      word: "Marginalisation",
      definition: "Treatment of a person, group, or concept as insignificant or peripheral.",
      phonetic: "/ˌmɑː.dʒɪ.nəl.aɪˈzeɪ.ʃən/",
      term: "Marginalisation",
      meaning: "Being pushed to the edge or made unimportant.",
      example: "The popularity of global brands may contribute to the marginalisation of local designers.",
      sampleSentence: "The popularity of global brands may contribute to the marginalisation of local designers.",
      collocations: ["marginalisation of artisans", "economic marginalisation", "cultural marginalisation"]
    },
    {
      word: "Authenticity",
      definition: "The quality of being real, true, or what someone claims to be; genuineness.",
      phonetic: "/ˌɔː.θenˈtɪs.ə.ti/",
      term: "Authenticity",
      meaning: "Genuineness, originality, and cultural fidelity.",
      example: "Handcrafted traditional clothing preserves a sense of cultural authenticity.",
      sampleSentence: "Handcrafted traditional clothing preserves a sense of cultural authenticity.",
      collocations: ["cultural authenticity", "historical authenticity", "preserve authenticity"]
    },
    {
      word: "Commercialisation",
      definition: "The process of managing or exploiting something primarily for financial gain.",
      phonetic: "/kəˌmɜː.ʃəl.aɪˈzeɪ.ʃən/",
      term: "Commercialisation",
      meaning: "Turning cultural heritage or apparel into mass-market commodities.",
      example: "The commercialisation of fashion can encourage constant, wasteful consumer purchases.",
      sampleSentence: "The commercialisation of fashion can encourage constant, wasteful consumer purchases.",
      collocations: ["commercialisation of culture", "rapid commercialisation", "commercial dominance"]
    },
    {
      word: "Assimilate",
      definition: "To absorb and integrate people, concepts, or customs into a wider society or culture.",
      phonetic: "/əˈsɪm.ɪ.leɪt/",
      term: "Assimilate",
      meaning: "Absorb or adopt into another cultural system.",
      example: "Younger generations readily assimilate international fashion trends into their wardrobes.",
      sampleSentence: "Younger generations readily assimilate international fashion trends into their wardrobes.",
      collocations: ["assimilate trends", "assimilate into society", "rapidly assimilate"]
    },
    {
      word: "Conformity",
      definition: "Behavior in accordance with socially accepted conventions, rules, or standards.",
      phonetic: "/kənˈfɔː.mə.ti/",
      term: "Conformity",
      meaning: "Behaving to match accepted social expectations.",
      example: "Workplace dress codes demand strict conformity to Western business attire.",
      sampleSentence: "Workplace dress codes demand strict conformity to Western business attire.",
      collocations: ["social conformity", "conformity to trends", "demand conformity"]
    },
    {
      word: "Cultural continuity",
      definition: "The uninterrupted transmission and preservation of cultural values across generations.",
      phonetic: "/ˈkʌl.tʃər.əl ˌkɒn.tɪˈnjuː.ə.ti/",
      term: "Cultural continuity",
      meaning: "Preserving historical traditions across successive generations.",
      example: "Wearing traditional garments helps maintain cultural continuity across generations.",
      sampleSentence: "Wearing traditional garments helps maintain cultural continuity across generations.",
      collocations: ["maintain cultural continuity", "ensure cultural continuity", "vital cultural continuity"]
    }
  ],

  vocabHunt: [
    "pervasive",
    "ubiquitous",
    "assimilation",
    "homogenisation",
    "erosion",
    "transient",
    "discernible",
    "prevalent",
    "resilient",
    "predominantly",
    "cultural heritage",
    "intergenerational",
    "marginalisation",
    "authenticity",
    "commercialisation",
    "assimilate",
    "conformity",
    "cultural continuity"
  ],

  connectorsTier: {
    sTier: [
      "This worldwide trend can largely be attributed to...",
      "Despite these practical advantages, I contend that this shift is predominantly negative because...",
      "Traditional clothing is far more than mere utility; it embodies...",
      "Compounding this cultural loss is the severe economic devastation inflicted upon..."
    ],
    aTier: [
      "Foremost among the drivers behind this transition is...",
      "Equally important is the standardization of corporate workplace dress codes, which...",
      "Furthermore, as traditional dress is relegated strictly to ceremonial occasions, it risks...",
      "Unlike mass-manufactured synthetic garments produced by global conglomerates, indigenous clothing..."
    ],
    bTier: [
      "Another contributing factor is the sheer utilitarian practicality of...",
      "From a practical perspective, modern Western clothing affords...",
      "Over time, such practices contribute to irreversible cultural homogenisation...",
      "Therefore, modern fashion should complement rather than replace cultural attire."
    ]
  },

  // 14 Particularly Useful Collocations
  powerExpressions: [
    {
      expression: "Cultural identity and heritage",
      meaning: "The distinct customs, historical traditions, and values that define a community.",
      example: "Traditional clothing plays an indispensable role in safeguarding cultural identity and heritage."
    },
    {
      expression: "Traditional craftsmanship",
      meaning: "Skilled hand techniques passed down through generations to create textiles and garments.",
      example: "The decline of ethnic clothing threatens the survival of centuries-old traditional craftsmanship."
    },
    {
      expression: "Global fashion trends",
      meaning: "Worldwide aesthetic styles promoted by international brands, media, and designers.",
      example: "Young urban consumers are heavily swayed by fast-changing global fashion trends."
    },
    {
      expression: "Westernisation of lifestyles",
      meaning: "The widespread adoption of Western consumer habits, clothing, and social norms.",
      example: "The rapid Westernisation of lifestyles has transformed city dress codes across Asia and Africa."
    },
    {
      expression: "Cultural homogenisation",
      meaning: "The process whereby diverse local cultures become uniform and indistinguishable.",
      example: "The universal popularity of denim and suits has contributed to visible cultural homogenisation."
    },
    {
      expression: "Changing consumer preferences",
      meaning: "Shifts in what buyers choose to purchase due to lifestyle changes or marketing.",
      example: "Changing consumer preferences have caused demand for custom-tailored garments to decline."
    },
    {
      expression: "Intergenerational traditions",
      meaning: "Practices and rituals passed down from grandparents and parents to children.",
      example: "Dressing in native garments for ceremonies reinforces valuable intergenerational traditions."
    },
    {
      expression: "Regional textile industries",
      meaning: "Local manufacturers, weavers, and craft cooperatives producing indigenous fabrics.",
      example: "Governments must offer subsidies to protect struggling regional textile industries."
    },
    {
      expression: "Preservation of cultural heritage",
      meaning: "Active efforts to protect and sustain historical customs and tangible arts.",
      example: "Wearing native attire on public holidays is vital for the preservation of cultural heritage."
    },
    {
      expression: "Fashion-conscious younger generations",
      meaning: "Youth who pay keen attention to modern aesthetic trends and style prestige.",
      example: "Fashion-conscious younger generations frequently look to social media for style cues."
    },
    {
      expression: "Growing influence of popular culture",
      meaning: "The expanding impact of movies, music, and streaming on public tastes.",
      example: "The growing influence of popular culture has made Western streetwear aspirational worldwide."
    },
    {
      expression: "Commercial dominance of global brands",
      meaning: "The overwhelming market power of multinational retail clothing chains.",
      example: "The commercial dominance of global brands has pushed local tailors to the margins."
    },
    {
      expression: "Erosion of traditional practices",
      meaning: "The gradual loss and weakening of age-old social rituals and customs.",
      example: "The abandonment of cultural dress accelerates the erosion of traditional practices."
    },
    {
      expression: "Cultural diversity and expression",
      meaning: "The rich variety of human cultural identities and their visible manifestations.",
      example: "Preserving national dress codes enriches global cultural diversity and expression."
    }
  ],

  // Guided Brainstorm Cards matching the Lesson Plan
  brainstormCards: [
    {
      id: "card-1",
      stepNum: 1,
      badge: "Cause 01 • Globalisation & Media",
      title: "Globalisation & Celebrity Influence",
      question:
        "Why has Western casual fashion like denim and T-shirts spread so rapidly among international youth?",
      thinkingLens:
        "Examine how digital entertainment, music videos, and social media influencers portray Western clothing as cool, modern, and aspirational.",
      selfCheck:
        "Did you mention international media, celebrity influence, and aspirational associations with modernity?",
      idea:
        "Greater international interaction and digital media exposure present Western clothing as stylish and modern, prompting youth to emulate global trends.",
      promptInsight:
        "Global entertainment and influencers condition consumers to associate Western styles with modernity and prestige.",
      collocations: [
        "global fashion trends",
        "Westernisation of lifestyles",
        "popular culture"
      ],
      example:
        "Young people following international celebrities and fashion influencers on social media adopting similar streetwear."
    },
    {
      id: "card-2",
      stepNum: 2,
      badge: "Cause 02 • Workplace & Practicality",
      title: "Corporate Decorum & Everyday Convenience",
      question:
        "How do modern corporate workplace norms and urban commuting drive the adoption of Western garments?",
      thinkingLens:
        "Analyze the requirements of multinational firms for standardized suits alongside the utilitarian comfort of ready-made apparel.",
      selfCheck:
        "Did you connect corporate dress codes with the practical ease of washing, wearing, and commuting in Western clothes?",
      idea:
        "Multinational corporate workplaces require formal Western suits for professional neutrality, while casual Western apparel offers unmatched convenience for busy commutes.",
      promptInsight:
        "Suits provide universal corporate compatibility, while ready-made apparel is far more practical for fast-paced urban life.",
      collocations: [
        "workplace requirements",
        "professional environments",
        "practical convenience"
      ],
      example:
        "Employees in international banking offices wearing suits to project executive decorum and students wearing jeans for ease."
    },
    {
      id: "card-3",
      stepNum: 3,
      badge: "Negative Reason 01 • Cultural Identity",
      title: "Loss of Cultural Identity & Heritage",
      question:
        "Why is the displacement of traditional clothing considered predominantly negative for cultural diversity?",
      thinkingLens:
        "Reflect on how clothing acts as a living, visual carrier of community history, religious customs, and regional identity.",
      selfCheck:
        "Did you emphasize that traditional garments lose their everyday relevance and become reduced to mere ceremonial costumes?",
      idea:
        "Traditional clothing embodies a nation's history, customs, and community identity; abandoning it leads to cultural homogenisation and loss of heritage.",
      promptInsight:
        "When traditional garments disappear from daily use, visible cultural distinctiveness fades into global uniformity.",
      collocations: [
        "cultural identity and heritage",
        "cultural homogenisation",
        "erosion of traditional practices"
      ],
      example:
        "Traditional garments like sarees, kimonos, or dhotis becoming rare in daily life and treated solely as festival attire."
    },
    {
      id: "card-4",
      stepNum: 4,
      badge: "Negative Reason 02 • Artisanal Collapse",
      title: "Decline of Artisans & Fast-Fashion Waste",
      question:
        "What economic and societal damage occurs when domestic populations stop purchasing traditional textiles?",
      thinkingLens:
        "Contrast the sustainable, generational skills of handloom weavers with the cheap, disposable consumerism of multinational fast fashion.",
      selfCheck:
        "Did you address the economic collapse of artisanal weavers alongside the rise of wasteful, trend-driven consumerism?",
      idea:
        "Plummeting demand for traditional garments financially devastates local weavers and tailors, while fast fashion promotes wasteful, transient consumption.",
      promptInsight:
        "Handloom textile industries collapse without consumer patronage, while transient fashion cycles fuel unsustainable shopping habits.",
      collocations: [
        "traditional craftsmanship",
        "regional textile industries",
        "transient fashion trends"
      ],
      example:
        "Handloom workers struggling financially as youth purchase cheap synthetic clothes from international fast-fashion brands."
    }
  ],

  fluidVocab: [
    {
      word: "Cultural homogenisation",
      pos: "noun phrase",
      meaning: "The process whereby diverse local cultures become uniform and indistinguishable under global influence.",
      naturalCollocation: "contribute to cultural homogenisation",
      organicExample: "The universal proliferation of denim and corporate suits has accelerated global cultural homogenisation.",
      mechanicalPitfall: "Avoid 'making all cultures the same'; use the recognized sociological term 'cultural homogenisation'.",
      examinerInsight: "A high-register sociological concept that directly addresses the prompt's evaluation question."
    },
    {
      word: "Cultural assimilation",
      pos: "noun phrase",
      meaning: "The absorption of individuals or groups into a dominant, prevailing cultural framework.",
      naturalCollocation: "pressures of cultural assimilation",
      organicExample: "Young urban professionals frequently experience cultural assimilation through multinational corporate dress codes.",
      mechanicalPitfall: "Do not confuse assimilation (becoming absorbed) with accommodation (making room for both).",
      examinerInsight: "Demonstrates advanced grasp of sociology and intercultural dynamics."
    },
    {
      word: "Intergenerational divide",
      pos: "noun phrase",
      meaning: "A significant divergence in values, habits, or aesthetic preferences between older and younger generations.",
      naturalCollocation: "widen the intergenerational divide",
      organicExample: "The abandonment of heirloom garments by youth threatens to widen the intergenerational divide within families.",
      mechanicalPitfall: "Avoid 'gap between old and young people'; 'intergenerational divide' is the academic standard.",
      examinerInsight: "Captures the emotional and social rift created by shifting cultural habits."
    },
    {
      word: "Cultural continuity",
      pos: "noun phrase",
      meaning: "The preservation and uninterrupted transmission of cultural traditions and identity across generations.",
      naturalCollocation: "maintain vital cultural continuity",
      organicExample: "Regularly wearing traditional attire during community gatherings maintains vital cultural continuity.",
      mechanicalPitfall: "Do not write 'keeping culture going'; 'cultural continuity' is the precise academic collocate.",
      examinerInsight: "High-value lexical asset for Task 2 essays discussing tradition versus modernity."
    }
  ],

  consequences: [
    {
      type: "positive",
      title: "Factor 01: Globalisation & Media Prestige",
      category: "standard",
      desc: "International media, streaming services, and social platforms portray Western fashion as modern, aspirational, and cosmopolitan.",
      example: "Young consumers following international influencers and musicians adopting similar casual outfits.",
      level: "Adoption Driver",
      simpleTakeaway: "Global media and celebrity culture make Western clothing look stylish, modern, and desirable.",
      collocation: "global fashion trends"
    },
    {
      type: "positive",
      title: "Factor 02: Utilitarian Comfort & Practicality",
      category: "standard",
      desc: "Jeans, T-shirts, and sneakers require minimal maintenance and allow effortless mobility in daily urban routines.",
      example: "Students preferring denim and cotton shirts for university transit and social activities.",
      level: "Adoption Driver",
      simpleTakeaway: "Western casual wear is comfortable, easy to wash, and practical for busy daily routines.",
      collocation: "practical convenience"
    },
    {
      type: "positive",
      title: "Factor 03: Corporate Workplace Protocols",
      category: "standard",
      desc: "Multinational companies establish business suits and tailored shirts as standard neutral attire for professional decorum.",
      example: "Corporate employees in global banking and commercial law wearing formal suits to maintain professional standards.",
      level: "Adoption Driver",
      simpleTakeaway: "International business standards require formal Western suits for workplace credibility.",
      collocation: "workplace requirements"
    },
    {
      type: "positive",
      title: "Factor 04: Mass Availability & Affordability",
      category: "standard",
      desc: "Fast-fashion retailers mass-produce ready-made garments at prices accessible to all socioeconomic brackets.",
      example: "Affordable ready-made jeans and shirts readily available in retail malls and e-commerce apps.",
      level: "Adoption Driver",
      simpleTakeaway: "Factory-made clothes are cheap, readily available, and easy to replace.",
      collocation: "mass-produced clothing"
    },
    {
      type: "positive",
      title: "Factor 05: Evolving Lifestyles & Individuality",
      category: "standard",
      desc: "Urbanisation empowers younger generations to express individual taste rather than adhering to community traditions.",
      example: "Young professionals curating eclectic wardrobes to reflect their personal personality.",
      level: "Adoption Driver",
      simpleTakeaway: "Urban life encourages personal expression and freedom of choice in style.",
      collocation: "changing consumer preferences"
    }
  ],

  evaluationArguments: [
    {
      title: "Negative Reason 01: Erosion of Cultural Identity",
      category: "standard",
      reason:
        "Traditional clothing represents a community's historical roots, customs, and unique heritage; discarding it erodes distinct cultural identity.",
      development:
        "When traditional clothing is replaced by ubiquitous Western wear, societies lose their visible distinctiveness, resulting in cultural homogenisation.",
      example:
        "Traditional garments such as sarees, dhotis, and kimonos disappearing from daily life.",
      type: "argument",
      level: "Core Opinion Pillar",
      simpleTakeaway: "When people stop wearing cultural clothes, tangible markers of heritage and identity disappear.",
      collocation: "cultural identity and heritage"
    },
    {
      title: "Negative Reason 02: Economic Collapse of Local Artisans",
      category: "standard",
      reason:
        "Shrinking demand for handwoven garments pushes traditional weavers, tailors, and textile cooperatives into severe financial crisis.",
      development:
        "Handloom craftsmanship cannot survive without steady domestic buyers; its decline forces artisans to abandon ancestral trades.",
      example:
        "Handloom workers facing poverty as fast fashion replaces artisanal fabrics.",
      type: "argument",
      level: "Core Opinion Pillar",
      simpleTakeaway: "Cheap factory clothes ruin traditional weavers and artisans who depend on handmade textiles.",
      collocation: "traditional craftsmanship"
    },
    {
      title: "Negative Reason 03: Weakening of Ceremonial Significance",
      category: "standard",
      reason:
        "Relegating traditional garments strictly to weddings reduces sacred heritage clothing to occasional decorative costumes.",
      development:
        "Youth lose touch with the symbolism and respect tied to traditional attire, treating ancestral dress as theatrical props.",
      example:
        "Ethnic garments worn only on holidays being viewed by youth as uncomfortable ceremonial costumes.",
      type: "argument",
      level: "Core Opinion Pillar",
      simpleTakeaway: "Treating cultural dress only as a party costume weakens genuine traditions and respect.",
      collocation: "intergenerational traditions"
    },
    {
      title: "Negative Reason 04: Unsustainable Fast-Fashion Consumerism",
      category: "standard",
      reason:
        "Constant exposure to Western micro-trends encourages hyper-consumerism and disposable clothing habits.",
      development:
        "Traditional garments are built for lifetime wear and repair, whereas fast-fashion promotes constant buying and rapid disposal.",
      example:
        "Young consumers discarding wearable clothes to chase influencer-promoted trends.",
      type: "argument",
      level: "Core Opinion Pillar",
      simpleTakeaway: "Chasing Western fashion trends creates wasteful consumerism and disposable habits.",
      collocation: "transient fashion trends"
    }
  ],

  facultyAngles: [
    {
      title: "Cultural Modernisation vs Cultural Abandonment (Core Argument)",
      development:
        "Cultural modernisation does not necessarily require cultural abandonment. A society can adopt contemporary lifestyles and practical clothing while preserving its traditional clothing and craftsmanship."
    },
    {
      title: "Cultural Adaptation vs Cultural Replacement",
      development:
        "Borrowing elements of Western fashion can enrich personal style, but completely abandoning local attire weakens cultural continuity. The concern arises when Western fashion replaces traditional clothing rather than coexisting with it."
    }
  ],

  causeAndEffectChains: CAUSE_AND_EFFECT_CHAINS,
  facultyDeeperProblems: FACULTY_DEEPER_PROBLEMS,
  facultyDeeperSolutions: FACULTY_DEEPER_SOLUTIONS,
  usefulLinkersByFunction: USEFUL_LINKERS_BY_FUNCTION,

  smartboardBrainstormMap: {
    title: "Western Clothing vs Traditional Clothing: Causes → Repercussions",
    problems: [
      "Globalisation & media",
      "Workplace suit standards",
      "Utilitarian convenience",
      "Fast-fashion affordability",
      "Urban individualism"
    ],
    solutions: [
      "Loss of cultural identity",
      "Artisan industry collapse",
      "Cultural homogenisation",
      "Intergenerational divide",
      "Fast-fashion consumerism"
    ],
    centralMessage:
      "Modern fashion should complement rather than replace traditional garments and artisanal craftsmanship."
  },

  fiveMinuteClassroomChallenge: {
    questions: [
      "Why do so many international companies mandate Western business suits rather than traditional attire?",
      "How does the widespread use of denim and t-shirts affect local handloom weavers and artisans?",
      "In your country, are traditional garments worn in everyday life, or only during special ceremonies?",
      "Can a country modernize its economy and infrastructure without abandoning its traditional dress?"
    ],
    discussionQuestion:
      "If Western clothing is more practical and affordable for daily life, why is its dominance considered predominantly negative?",
    discussionContext:
      "This question prompts students to balance practical utilitarian benefits against the deeper losses of cultural identity, heritage, and local artisanal livelihoods."
  },

  teachingRecommendation: {
    bestProblems: "Globalisation + Workplace norms + Utilitarian convenience",
    bestSolutions: "Erosion of cultural identity + Collapse of artisanal handloom industries",
    recyclingVsReducingDistinction:
      "Cultural modernisation does not require cultural abandonment. Adopting Western clothing is not harmful in itself; the crisis emerges when it completely displaces native dress rather than coexisting with it."
  }
};
