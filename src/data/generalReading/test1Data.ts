import type {
  GeneralReadingTest,
  ReadingQuestion,
  ReadingSection
} from "../../types/generalReading";

const SECTIONS: ReadingSection[] = [
  {
    id: "section-1",
    sectionNumber: 1,
    title: "Hospital Directory, Notices & Student Accommodation",
    subtitle: "You should spend about 20 minutes on questions 1–14.",
    questionRange: [1, 14],
    passages: [
      {
        id: "p1a",
        title: "Hospital Floor Directory & Patient Notices",
        subtitle: "First Floor & Second Floor Room Directory + Hospital Notices",
        questionRangeLabel: "Questions 1–7",
        paragraphs: [
          {
            id: "s1-p1a-emergency",
            label: "1F",
            heading: "First Floor — Emergency Services",
            sentences: [
              { id: "s1-p1a-em-1", text: "Reception — Room 101." },
              { id: "s1-p1a-em-2", text: "Treatment Rooms — Rooms 102–110." },
              { id: "s1-p1a-em-3", text: "Waiting Room — Rooms 111–113." }
            ]
          },
          {
            id: "s1-p1a-internal",
            label: "1F",
            heading: "First Floor — Internal Medicine",
            sentences: [
              { id: "s1-p1a-im-1", text: "Reception — Room 114." },
              { id: "s1-p1a-im-2", text: "Waiting Room — Room 115." },
              {
                id: "s1-p1a-im-3",
                text: "Dr. Ben Keran (116), Dr. Janet Goldsmith (117), Dr. Christopher Sherin (118), Dr. Rashmi Pandi (119), Dr. Mabel Chew (120), Dr. Donald Tuffy (121)."
              }
            ]
          },
          {
            id: "s1-p1a-gp",
            label: "1F",
            heading: "First Floor — General Practice",
            sentences: [
              { id: "s1-p1a-gp-1", text: "Reception — Room 122." },
              {
                id: "s1-p1a-gp-2",
                text: "Dr. Mary Garcia (123), Dr. Helena Ho (124), Dr. Jackie Jimenez (125), Dr. Tania Cherrin (126), Dr. Toshio Nishima (127), Dr. Ross Smith (128)."
              },
              { id: "s1-p1a-gp-3", text: "Waiting Room — Room 129." }
            ]
          },
          {
            id: "s1-p1a-services",
            label: "1F",
            heading: "First Floor — Services",
            sentences: [
              { id: "s1-p1a-sv-1", text: "Toilets — Rooms 130 and 131." },
              { id: "s1-p1a-sv-2", text: "Cafeteria — Room 132." },
              { id: "s1-p1a-sv-3", text: "Banking and Telephoning Service — Room 133." },
              { id: "s1-p1a-sv-4", text: "Children's Play Room — Room 134." },
              { id: "s1-p1a-sv-5", text: "Florist and Gift Shop — Room 140." }
            ]
          },
          {
            id: "s1-p1a-ophth",
            label: "2F",
            heading: "Second Floor — Ophthalmology",
            sentences: [
              { id: "s1-p1a-op-1", text: "Reception — Room 200." },
              {
                id: "s1-p1a-op-2",
                text: "Dr. Ana Boto (201), Dr. Jina Williams (202), Dr. Geoff Foreman (203), Dr. Susan Widden (204)."
              },
              { id: "s1-p1a-op-3", text: "Waiting Room — Room 205." }
            ]
          },
          {
            id: "s1-p1a-tropical",
            label: "2F",
            heading: "Second Floor — Tropical Diseases",
            sentences: [
              { id: "s1-p1a-tr-1", text: "Reception — Room 211." },
              { id: "s1-p1a-tr-2", text: "Waiting Room — Room 212." },
              { id: "s1-p1a-tr-3", text: "Quarantine — Room 213." },
              {
                id: "s1-p1a-tr-4",
                text: "Dr. Viet Nguyen (214), Dr. Pongsambulnar Cutler (215), Dr. Luisa Doyle (216), Dr. Lea Kynaston (217)."
              }
            ]
          },
          {
            id: "s1-p1a-heart",
            label: "2F",
            heading: "Second Floor — Heart Disease Unit",
            sentences: [
              { id: "s1-p1a-hd-1", text: "Reception — Room 221." },
              {
                id: "s1-p1a-hd-2",
                text: "Dr. David Parker (222), Dr. Neil Kennedy (223), Dr. Julian Crosby (224), Dr. Alison Cussons (225), Dr. Fiona Darby (226)."
              },
              { id: "s1-p1a-hd-3", text: "Waiting Room — Room 227." }
            ]
          },
          {
            id: "s1-p1a-surgical",
            label: "2F",
            heading: "Second Floor — Surgical Unit",
            sentences: [
              { id: "s1-p1a-su-1", text: "Reception — Room 230." },
              { id: "s1-p1a-su-2", text: "Surgeries — Rooms 231–238." },
              { id: "s1-p1a-su-3", text: "Recovery Room — Room 239." },
              { id: "s1-p1a-su-4", text: "Waiting Room — Room 240." }
            ]
          },
          {
            id: "s1-p1a-notices-1",
            label: "N1",
            heading: "Notices — Arrival & Registration",
            sentences: [
              {
                id: "s1-p1a-n1-1",
                text: "When you arrive at the hospital, please go to reception in the relevant specialty area and register with the receptionist."
              },
              {
                id: "s1-p1a-n1-2",
                text: "You will then be shown to the waiting room where you will be asked to wait until your name is called."
              },
              {
                id: "s1-p1a-n1-3",
                text: "The waiting time varies according to the number of patients, and we ask for your patience and understanding."
              },
              {
                id: "s1-p1a-n1-4",
                text: "The reception staff will be able to give you information regarding how many people are ahead of you, but will not be able to give you an exact time for seeing the doctor."
              }
            ]
          },
          {
            id: "s1-p1a-notices-2",
            label: "N2",
            heading: "Notices — Long Waits & Pagers",
            sentences: [
              {
                id: "s1-p1a-n2-1",
                text: "If you have ten or more people ahead of you, you may wish to leave the waiting room and relax in other areas of the hospital (cafeteria, gardens or children's play room)."
              },
              {
                id: "s1-p1a-n2-2",
                text: "In this case, ask the receptionist for a pager; you will be paged when there are fewer people ahead of you."
              },
              {
                id: "s1-p1a-n2-3",
                text: "Please come straight back to the reception area when paged."
              }
            ]
          },
          {
            id: "s1-p1a-notices-3",
            label: "N3",
            heading: "Notices — Waiting Room Rules & Conduct",
            sentences: [
              {
                id: "s1-p1a-n3-1",
                text: "While in the waiting room, please switch off your mobile phone, keep noise to a minimum, refrain from eating and drinking (except water from the coolers provided), do not smoke and ensure that children are kept close at all times (you may wish to take them to the play room)."
              },
              {
                id: "s1-p1a-n3-2",
                text: "Any discourteous or aggressive treatment of hospital staff or other patients will be dealt with immediately."
              }
            ]
          }
        ]
      },
      {
        id: "p1b",
        title: "Student Accommodation",
        subtitle: "Select the best accommodation (A–H) for each student (NB: More offers than students)",
        questionRangeLabel: "Questions 8–14",
        paragraphs: [
          {
            id: "s1-p1b-a",
            label: "A",
            sentences: [
              {
                id: "s1-p1b-a-1",
                text: "Four students living in five-bedroom house, looking for one more student to share."
              },
              {
                id: "s1-p1b-a-2",
                text: "We are all serious, hard-working students who don't have much time for fun."
              },
              {
                id: "s1-p1b-a-3",
                text: "We usually work in our rooms or in the library, but we have dinner together most nights."
              },
              {
                id: "s1-p1b-a-4",
                text: "Share cooking and cleaning work."
              }
            ]
          },
          {
            id: "s1-p1b-b",
            label: "B",
            sentences: [
              {
                id: "s1-p1b-b-1",
                text: "Homestay—Family with two children want student to live with them, share family meals, etc."
              },
              {
                id: "s1-p1b-b-2",
                text: "Own room and access to family areas of house."
              },
              {
                id: "s1-p1b-b-3",
                text: "International student preferred so that children can learn about another culture."
              }
            ]
          },
          {
            id: "s1-p1b-c",
            label: "C",
            sentences: [
              {
                id: "s1-p1b-c-1",
                text: "St. Michael's College has vacancies for about 20 students."
              },
              {
                id: "s1-p1b-c-2",
                text: "All-male college. All meals provided. Cleaning service included."
              },
              {
                id: "s1-p1b-c-3",
                text: "First-year students share room; all others, own room."
              }
            ]
          },
          {
            id: "s1-p1b-d",
            label: "D",
            sentences: [
              {
                id: "s1-p1b-d-1",
                text: "Single female looking for female flatmate."
              },
              {
                id: "s1-p1b-d-2",
                text: "Vegetarian, relaxed approach. Share cooking and cleaning."
              }
            ]
          },
          {
            id: "s1-p1b-e",
            label: "E",
            sentences: [
              {
                id: "s1-p1b-e-1",
                text: "Rex Student Hostel—Rooms available for students."
              },
              {
                id: "s1-p1b-e-2",
                text: "Dinner provided on request; also kitchen and dining room where students can prepare own meals."
              },
              {
                id: "s1-p1b-e-3",
                text: "Option of own or shared room. Non-smoking. Quiet, hard-working atmosphere. Weekly cleaning service provided."
              }
            ]
          },
          {
            id: "s1-p1b-f",
            label: "F",
            sentences: [
              {
                id: "s1-p1b-f-1",
                text: "Three-bedroom house, one bedroom available."
              },
              {
                id: "s1-p1b-f-2",
                text: "Three students in 20s share large, comfortable living space, meals, and housework."
              },
              {
                id: "s1-p1b-f-3",
                text: "Want someone sociable who likes sharing meals, watching TV, listening to music, etc."
              }
            ]
          },
          {
            id: "s1-p1b-g",
            label: "G",
            sentences: [
              {
                id: "s1-p1b-g-1",
                text: "Two-bedroom flat with one large double bedroom available."
              },
              {
                id: "s1-p1b-g-2",
                text: "Owners are Mike and Sue—student and dentist—looking for single or couple to share."
              },
              {
                id: "s1-p1b-g-3",
                text: "$150 a week. Non-smokers."
              }
            ]
          },
          {
            id: "s1-p1b-h",
            label: "H",
            sentences: [
              {
                id: "s1-p1b-h-1",
                text: "Small one-bedroom flat available for rent, $300 a week."
              },
              {
                id: "s1-p1b-h-2",
                text: "Suits single or couple, no kids or pets."
              },
              {
                id: "s1-p1b-h-3",
                text: "Access to communal garden and washing area."
              }
            ]
          }
        ]
      }
    ]
  },
  {
    id: "section-2",
    sectionNumber: 2,
    title: "University of Northwestern Australia — Service Guide & Course Info",
    subtitle: "You should spend about 20 minutes on questions 15–27.",
    questionRange: [15, 27],
    passages: [
      {
        id: "p2a",
        title: "University of Northwestern Australia Service Guide",
        subtitle: "Full range of services offered to students at Northwestern (www.northwestern.co.edu.au)",
        questionRangeLabel: "Questions 15–21",
        paragraphs: [
          {
            id: "s2-p2a-health",
            label: "HS",
            heading: "Health Services",
            sentences: [
              {
                id: "s2-p2a-hs-1",
                text: "Located on the Hartley campus, there is a clinic available to all students."
              },
              {
                id: "s2-p2a-hs-2",
                text: "It is open only during term time (during holiday periods, you must go to Casualty in town)."
              },
              {
                id: "s2-p2a-hs-3",
                text: "To use the service, please ensure that you have both your student card and your Medicare card with you at all times."
              },
              {
                id: "s2-p2a-hs-4",
                text: "On presentation of these cards, treatment is free."
              },
              {
                id: "s2-p2a-hs-5",
                text: "There is a doctor and a nurse in attendance from 7 A.M. to 9 P.M. on weekdays and from 7 A.M. to 12.30 P.M. on Saturdays."
              },
              {
                id: "s2-p2a-hs-6",
                text: "At all other times, please use the town hospital."
              }
            ]
          },
          {
            id: "s2-p2a-transport",
            label: "TR",
            heading: "Transport",
            sentences: [
              {
                id: "s2-p2a-tr-1",
                text: "At first, Northwestern may feel a little isolated—especially if you are used to living in the centre of town."
              },
              {
                id: "s2-p2a-tr-2",
                text: "The site, chosen for its natural beauty and the peacefulness of the area, is one of our most important assets."
              },
              {
                id: "s2-p2a-tr-3",
                text: "However, if you wish to enjoy the attractions of the local towns, don't despair—the public bus service is frequent and reliable, and additional university shuttle buses are available at peak times."
              },
              {
                id: "s2-p2a-tr-4",
                text: "To go to Thurile, catch the 45 bus from outside the Hartley main gates."
              },
              {
                id: "s2-p2a-tr-5",
                text: "It runs every 30 minutes on weekdays."
              },
              {
                id: "s2-p2a-tr-6",
                text: "If you wish to go to Gundini, catch the 67 bus from the Little campus—the stop is just near the football field."
              },
              {
                id: "s2-p2a-tr-7",
                text: "Both towns also have mini-cab services that offer competitive rates—so don't worry if you miss the buses once in a while!"
              }
            ]
          },
          {
            id: "s2-p2a-centre",
            label: "SC",
            heading: "Student Centre",
            sentences: [
              {
                id: "s2-p2a-sc-1",
                text: "The student centre is the heart of the university."
              },
              {
                id: "s2-p2a-sc-2",
                text: "Located on the Hartley campus, it comprises three buildings, and it is here that you will find a great variety of student services and leisure facilities."
              },
              {
                id: "s2-p2a-sc-3",
                text: "There is a career and job advisory service, where you can obtain advice regarding your chosen degree field; this service will also help you to find a part-time job."
              },
              {
                id: "s2-p2a-sc-4",
                text: "The two restaurants and three cafés in the student centre, as well as a reading room and games room, make it a comfortable home-from-home between classes."
              },
              {
                id: "s2-p2a-sc-5",
                text: "For those who wish to combine leisure with work, there is a computer centre for student use; additional computers are available in the library."
              },
              {
                id: "s2-p2a-sc-6",
                text: "And finally, the student centre is where the Students' Union has its offices and information boards."
              },
              {
                id: "s2-p2a-sc-7",
                text: "All students automatically become members of the union when they pay their fees, so it's worth paying a visit to the union to find out more about what it can offer you."
              }
            ]
          },
          {
            id: "s2-p2a-intl",
            label: "ISO",
            heading: "International Student Office",
            sentences: [
              {
                id: "s2-p2a-iso-1",
                text: "Not to be confused with the student centre, this is where international students can go for information and advice regarding their academic or residential status."
              },
              {
                id: "s2-p2a-iso-2",
                text: "A team of academic experts here can help with solutions to such problems as difficulties with English or essay writing; they can also offer advice about future courses of study."
              },
              {
                id: "s2-p2a-iso-3",
                text: "A lawyer is also available three days a week to help with visa and immigration solutions."
              }
            ]
          },
          {
            id: "s2-p2a-shop",
            label: "SH",
            heading: "Shopping Information",
            sentences: [
              {
                id: "s2-p2a-sh-1",
                text: "Every item basic to a student's needs can be found here at the shops on the Hartley campus."
              },
              {
                id: "s2-p2a-sh-2",
                text: "There is a stationer's, which sells computer software as well as the usual pens, notebooks, etc., and there is also a mini-market where you will find a wide range of food and drink, as well as cleaning products and basic medical supplies."
              },
              {
                id: "s2-p2a-sh-3",
                text: "For other consumer needs, you may need to go into the nearest towns."
              },
              {
                id: "s2-p2a-sh-4",
                text: "Thurile has the biggest range of shops, most of them located on the main street."
              },
              {
                id: "s2-p2a-sh-5",
                text: "There you will find a supermarket, a boutique, an Asian food store and several good, reasonably priced restaurants."
              },
              {
                id: "s2-p2a-sh-6",
                text: "Gundini, too, has a small supermarket, as well as a book store and video store."
              },
              {
                id: "s2-p2a-sh-7",
                text: "On Saturday mornings there is a wonderful farmers' market in Gundini, where you can find all sorts of fresh produce from the local farms and gardens."
              }
            ]
          }
        ]
      },
      {
        id: "p2b",
        title: "Course Information and Entry Requirements for Studying Veterinary Science at Northwestern Australia University",
        subtitle: "Degree Details, Prerequisites, Visa Rules, Fees & Admission Dates",
        questionRangeLabel: "Questions 22–27",
        paragraphs: [
          {
            id: "s2-p2b-overview",
            label: "1",
            heading: "Course Overview",
            sentences: [
              { id: "s2-p2b-ov-1", text: "Course duration: 5 years full-time." },
              { id: "s2-p2b-ov-2", text: "Units: 96. Campus: Hartley. Course code: VTR101." }
            ]
          },
          {
            id: "s2-p2b-prereq",
            label: "2",
            heading: "Minimum Education Requirements, Prerequisites",
            sentences: [
              {
                id: "s2-p2b-pr-1",
                text: "Western Australia year 12 or equivalent, English, mathematics, chemistry, physics."
              },
              {
                id: "s2-p2b-pr-2",
                text: "International students must also meet English language requirements (see international student website) and may be required to complete a foundation year at this or a related university."
              }
            ]
          },
          {
            id: "s2-p2b-visa",
            label: "3",
            heading: "Visa Requirements",
            sentences: [
              {
                id: "s2-p2b-vs-1",
                text: "To be eligible for an Australian student visa, you must enrol in this programme full-time on campus at NWAU."
              },
              {
                id: "s2-p2b-vs-2",
                text: "A student visa requires a minimum attendance rate of 80%."
              }
            ]
          },
          {
            id: "s2-p2b-fees",
            label: "4",
            heading: "Fees",
            sentences: [
              {
                id: "s2-p2b-fe-1",
                text: "Enrolment fee of $220 (non-refundable). Total course cost $37,800."
              }
            ]
          },
          {
            id: "s2-p2b-closing",
            label: "5",
            heading: "Closing Date",
            sentences: [
              {
                id: "s2-p2b-cl-1",
                text: "Applications must be lodged through the Western Australian Tertiary Admissions Centre."
              },
              {
                id: "s2-p2b-cl-2",
                text: "In order to commence study in Semester 1, 2010, the closing date for admission is September 30, 2009."
              }
            ]
          },
          {
            id: "s2-p2b-enquiries",
            label: "6",
            heading: "Enquiries",
            sentences: [
              {
                id: "s2-p2b-en-1",
                text: "For further information, please call the admissions office at (61) 8 96873954 or see our website www.nwau.edu.au/int/enquiry."
              }
            ]
          }
        ]
      }
    ]
  },
  {
    id: "section-3",
    sectionNumber: 3,
    title: "Reading Passage 3 — Food for Thought",
    subtitle: "You should spend about 20 minutes on questions 28–40, which are based on Reading Passage 3 below.",
    questionRange: [28, 40],
    passages: [
      {
        id: "p3",
        title: "Food for Thought",
        subtitle: "Fugu (Puffer Fish): Delicacy, Venom, Law & Survival",
        questionRangeLabel: "Questions 28–40",
        paragraphs: [
          {
            id: "s3-p3-a",
            label: "A",
            sentences: [
              {
                id: "s3-p3-a-1",
                text: "Have you ever eaten a food that might kill you?"
              },
              {
                id: "s3-p3-a-2",
                text: "That's what thousands of Japanese and Koreans do every year when they sit down to a delicious meal of fugu fish."
              }
            ]
          },
          {
            id: "s3-p3-b",
            label: "B",
            sentences: [
              {
                id: "s3-p3-b-1",
                text: "Fugu is known in English as puffer fish, and there are over 120 species of puffers in the world's oceans."
              },
              {
                id: "s3-p3-b-2",
                text: "They are relatively small, generally grey—sometimes with spots—and they have spikes that pop up when they sense danger."
              },
              {
                id: "s3-p3-b-3",
                text: "Through these spikes they can inject a deadly venom into their attackers, and it is this venom which makes the fugu such a potentially dangerous dish."
              }
            ]
          },
          {
            id: "s3-p3-c",
            label: "C",
            sentences: [
              {
                id: "s3-p3-c-1",
                text: "The venom, called tetrodotoxin, is mainly concentrated in the internal organs of the fish, though it is also found in the ovaries and the skin."
              },
              {
                id: "s3-p3-c-2",
                text: "Ingesting this poison causes damage to the nervous system, leading to symptoms ranging from numbness of the mouth to total paralysis."
              },
              {
                id: "s3-p3-c-3",
                text: "'The first sensation is numbness of the tongue and lips', says Dr. Yuko Honda, a biologist at the Kansai Marine Institute."
              },
              {
                id: "s3-p3-c-4",
                text: "'This is soon followed by headache and dizziness, and often nausea and fatigue."
              },
              {
                id: "s3-p3-c-5",
                text: "The next symptom—and the most serious—is difficulty breathing, leading to paralysis'."
              }
            ]
          },
          {
            id: "s3-p3-d",
            label: "D",
            sentences: [
              {
                id: "s3-p3-d-1",
                text: "It is in Japan that fugu fish is most prized."
              },
              {
                id: "s3-p3-d-2",
                text: "Japanese law decrees that it must be prepared by a specially licensed fugu chef, who is legally bound to taste every dish before it is served."
              },
              {
                id: "s3-p3-d-3",
                text: "The chef is also required to dispose of the poisonous waste in a locked box."
              },
              {
                id: "s3-p3-d-4",
                text: "However, fugu is not as rare a dish as some people might think—in Tokyo alone it is served in some 3,000 restaurants, and it is also available at many supermarkets, sold in special trays with a security seal guaranteeing its safety."
              }
            ]
          },
          {
            id: "s3-p3-e",
            label: "E",
            sentences: [
              {
                id: "s3-p3-e-1",
                text: "Fugu is usually eaten as sashimi, very thinly sliced and accompanied by rice and sake."
              },
              {
                id: "s3-p3-e-2",
                text: "It can also be eaten in nabe or hotpots—a kind of fish soup—and even battered and fried."
              },
              {
                id: "s3-p3-e-3",
                text: "'Fugu is a fish with quite a delicate flavour', says Hiroshi Takamura, fugu chef at the popular Kintatsu restaurant in Tokyo, 'so it's perfect for making sushi, which allows the flavour to be savoured."
              },
              {
                id: "s3-p3-e-4",
                text: "It needs to be cut very thinly, because it has quite firm flesh—I like to cut it so thin that the light shines right through it, though there are some chefs who cut it thicker'."
              },
              {
                id: "s3-p3-e-5",
                text: "Asked about the dangers of eating fugu, Takamura becomes quite serious."
              },
              {
                id: "s3-p3-e-6",
                text: "'Obviously fugu must be prepared by a chef who knows how to do it', he says. 'If the chef is licensed and careful, then there is no danger at all'."
              },
              {
                id: "s3-p3-e-7",
                text: "And the poisonings we hear of sometimes? 'That's when people buy the fish and try to prepare it themselves. Sometimes people are even sold fugu disguised as salmon or trout, which is a very dangerous practice'."
              }
            ]
          },
          {
            id: "s3-p3-f",
            label: "F",
            sentences: [
              {
                id: "s3-p3-f-1",
                text: "While the poison of fugu is known to be extremely toxic, there are still those who wish to try it."
              },
              {
                id: "s3-p3-f-2",
                text: "And why do people want to try such a dangerous toxin?"
              },
              {
                id: "s3-p3-f-3",
                text: "Japanese food writer Naotaro Kageyama explains that it is 'because of the sensation they get on their lips and tongue from the poison."
              },
              {
                id: "s3-p3-f-4",
                text: "It's a kind of tingling numbness that is really quite strange . . . not unpleasant at all."
              },
              {
                id: "s3-p3-f-5",
                text: "This is one of the aspects of fugu that is most attractive to the true connoisseur'."
              }
            ]
          },
          {
            id: "s3-p3-g",
            label: "G",
            sentences: [
              {
                id: "s3-p3-g-1",
                text: "While there are those who wish to try the poison, every year many people are sickened or killed by the poison accidentally."
              },
              {
                id: "s3-p3-g-2",
                text: "Kazuko Nishimura is one such victim."
              },
              {
                id: "s3-p3-g-3",
                text: "'Yes, I tried fugu just once. I didn't really want to, but my uncle had caught the fish and prepared it as a special treat, so we all sat down to a meal."
              },
              {
                id: "s3-p3-g-4",
                text: "At first, it was just my mouth, but then my head started to ache, and then I couldn't breathe."
              },
              {
                id: "s3-p3-g-5",
                text: "They took me to hospital where I was in intensive care for a few days and they treated me for the poisoning, helping my body to breathe while I was paralysed'."
              },
              {
                id: "s3-p3-g-6",
                text: "'Kazuko was very lucky to survive', says Doctor Harumi Matsui at the Kansai University hospital."
              },
              {
                id: "s3-p3-g-7",
                text: "'Fewer than 50 per cent of victims of fugu poisoning survive, and it is not a very pleasant death. But Kazuko's family brought her to the hospital immediately, and we were able to keep her breathing while the poison wore off'."
              },
              {
                id: "s3-p3-g-8",
                text: "Luckily no one else who shared the meal was affected—a single fugu has enough poison to kill up to 30 people, so the situation could have been much worse."
              },
              {
                id: "s3-p3-g-9",
                text: "It seems that Kazuko was the only one to eat a portion that contained the poison."
              }
            ]
          },
          {
            id: "s3-p3-h",
            label: "H",
            sentences: [
              {
                id: "s3-p3-h-1",
                text: "If, after reading all this, you still wish to try fugu, you may have to travel a long way: Japan, Hong Kong, Korea and the US are the only places that allow licensed chefs to prepare the dish."
              },
              {
                id: "s3-p3-h-2",
                text: "Fugu is completely illegal in Europe and the rest of Asia and America."
              },
              {
                id: "s3-p3-h-3",
                text: "But if you can't travel that far to try it, you're in good company—the emperor of Japan is not allowed to eat it either, forbidden by royal decree."
              }
            ]
          }
        ]
      }
    ]
  }
];

const QUESTIONS: ReadingQuestion[] = [
  /* =========================================================================
     SECTION 1 — QUESTIONS 1–7 (HOSPITAL DIRECTORY & NOTICES)
     ========================================================================= */
  {
    number: 1,
    sectionId: "section-1",
    passageId: "p1a",
    groupInstruction:
      "Questions 1–6: Read the questions below and write the appropriate room number in boxes 1–6 on your answer sheet. Which room will you go to when you...",
    questionType: "SHORT_ANSWER",
    questionTypeLabel: "Room Number Match",
    prompt: "want a cup of coffee?",
    officialAnswer: "132",
    officialParagraphId: "s1-p1a-services",
    officialLocationLabel: "First Floor · Services · Cafeteria",
    officialEvidenceIds: ["s1-p1a-sv-2"],
    officialEvidenceQuote: "Cafeteria — Room 132.",
    officialExplanation: "This is the cafeteria."
  },
  {
    number: 2,
    sectionId: "section-1",
    passageId: "p1a",
    questionType: "SHORT_ANSWER",
    questionTypeLabel: "Room Number Match",
    prompt: "are waiting to see Dr. Kynaston?",
    officialAnswer: "212",
    officialParagraphId: "s1-p1a-tropical",
    officialLocationLabel: "Second Floor · Tropical Diseases · Waiting Room",
    officialEvidenceIds: ["s1-p1a-tr-2", "s1-p1a-tr-4"],
    officialEvidenceQuote: "Waiting Room — Room 212. / Dr. Lea Kynaston (217).",
    officialExplanation:
      "This is the waiting room for the Tropical Diseases Unit, where Dr. Kynaston works.",
    distractorNote: "Watch out: Room 217 is Dr. Kynaston's office, NOT the waiting room (212)."
  },
  {
    number: 3,
    sectionId: "section-1",
    passageId: "p1a",
    questionType: "SHORT_ANSWER",
    questionTypeLabel: "Room Number Match",
    prompt: "need treatment in an emergency?",
    officialAnswer: "101",
    officialParagraphId: "s1-p1a-emergency",
    officialLocationLabel: "First Floor · Emergency Services · Reception + Notices N1",
    officialEvidenceIds: ["s1-p1a-em-1", "s1-p1a-n1-1"],
    officialEvidenceQuote:
      "Reception — Room 101. / When you arrive at the hospital, please go to reception in the relevant specialty area and register with the receptionist.",
    officialExplanation: "This is the reception room of the Emergency Services Department.",
    distractorNote: "Rooms 102–110 are Treatment Rooms; the Notices say to report to Reception (101) first."
  },
  {
    number: 4,
    sectionId: "section-1",
    passageId: "p1a",
    questionType: "SHORT_ANSWER",
    questionTypeLabel: "Room Number Match",
    prompt: "want to see a doctor about your heart condition?",
    officialAnswer: "221",
    officialParagraphId: "s1-p1a-heart",
    officialLocationLabel: "Second Floor · Heart Disease Unit · Reception + Notices N1",
    officialEvidenceIds: ["s1-p1a-hd-1", "s1-p1a-n1-1"],
    officialEvidenceQuote:
      "Reception — Room 221. / When you arrive at the hospital, please go to reception in the relevant specialty area and register with the receptionist.",
    officialExplanation: "This is the reception room of the Heart Disease Unit."
  },
  {
    number: 5,
    sectionId: "section-1",
    passageId: "p1a",
    questionType: "SHORT_ANSWER",
    questionTypeLabel: "Room Number Match",
    prompt: "have bored, noisy children with you?",
    officialAnswer: "134",
    officialParagraphId: "s1-p1a-services",
    officialLocationLabel: "First Floor · Services · Children's Play Room + Notices N3",
    officialEvidenceIds: ["s1-p1a-sv-4", "s1-p1a-n3-1"],
    officialEvidenceQuote:
      "Children's Play Room — Room 134. / ...ensure that children are kept close at all times (you may wish to take them to the play room).",
    officialExplanation: "This is the children's play room."
  },
  {
    number: 6,
    sectionId: "section-1",
    passageId: "p1a",
    questionType: "SHORT_ANSWER",
    questionTypeLabel: "Room Number Match",
    prompt: "have an appointment with a general practitioner?",
    officialAnswer: "122",
    officialParagraphId: "s1-p1a-gp",
    officialLocationLabel: "First Floor · General Practice · Reception + Notices N1",
    officialEvidenceIds: ["s1-p1a-gp-1", "s1-p1a-n1-1"],
    officialEvidenceQuote:
      "Reception — Room 122. / When you arrive at the hospital, please go to reception in the relevant specialty area and register with the receptionist.",
    officialExplanation:
      "This is the reception room of the General Practice Unit; the text says to report to the reception area."
  },
  {
    number: 7,
    sectionId: "section-1",
    passageId: "p1a",
    groupInstruction:
      "Question 7: Which of these things can you do in the waiting room? Write the words in box 7 on your answer sheet.",
    questionType: "MCQ",
    questionTypeLabel: "Select Allowed Action",
    prompt: "Which of these things can you do in the waiting room?",
    options: ["Page a doctor", "Drink coffee", "Eat snacks", "Drink water", "Use your phone"],
    officialAnswer: "Drink water",
    officialParagraphId: "s1-p1a-notices-3",
    officialLocationLabel: "Notices · Waiting Room Rules (N3)",
    officialEvidenceIds: ["s1-p1a-n3-1"],
    officialEvidenceQuote:
      "While in the waiting room, please switch off your mobile phone, keep noise to a minimum, refrain from eating and drinking (except water from the coolers provided)...",
    officialExplanation:
      "Water is provided in coolers. The rules ask visitors not to eat or drink (except the water provided) and not to use their phones."
  },

  /* =========================================================================
     SECTION 1 — QUESTIONS 8–14 (STUDENT ACCOMMODATION A–H)
     ========================================================================= */
  {
    number: 8,
    sectionId: "section-1",
    passageId: "p1b",
    groupInstruction:
      "Questions 8–14: Select the best accommodation (A–H) for each student on the list below. NB: There are more offers of accommodation than there are students.",
    questionType: "MATCHING_FEATURES",
    questionTypeLabel: "Matching (A–H)",
    prompt:
      "Jenny, non-smoker, vegetarian. Looking to share a flat with just one other. Likes jazz and blues, walking and going to the beach.",
    officialAnswer: "D",
    officialParagraphId: "s1-p1b-d",
    officialLocationLabel: "Student Accommodation · Offer D",
    officialEvidenceIds: ["s1-p1b-d-1", "s1-p1b-d-2"],
    officialEvidenceQuote:
      "Single female looking for female flatmate. Vegetarian, relaxed approach. Share cooking and cleaning.",
    officialExplanation:
      "This is the best answer because D is looking for a female flatmate, and 8 only wants to share with one other person. Both are vegetarians."
  },
  {
    number: 9,
    sectionId: "section-1",
    passageId: "p1b",
    questionType: "MATCHING_FEATURES",
    questionTypeLabel: "Matching (A–H)",
    prompt:
      "Paul, 22-year-old engineering student, likes parties. Doesn't know how to cook and clean and doesn't want to learn! Only studies at exam time. Works in a gym part-time.",
    officialAnswer: "C",
    officialParagraphId: "s1-p1b-c",
    officialLocationLabel: "Student Accommodation · Offer C",
    officialEvidenceIds: ["s1-p1b-c-1", "s1-p1b-c-2"],
    officialEvidenceQuote:
      "St. Michael's College has vacancies for about 20 students. All-male college. All meals provided. Cleaning service included.",
    officialExplanation:
      "This is the best answer because in the college, 9 will not have to cook or clean and will have the company of other students."
  },
  {
    number: 10,
    sectionId: "section-1",
    passageId: "p1b",
    questionType: "MATCHING_FEATURES",
    questionTypeLabel: "Matching (A–H)",
    prompt:
      "Ella, 20 years old, international student. Doesn't know anyone yet, would like to meet people. Wants accommodation where she can cook for herself. Has never shared housing with anyone except her parents.",
    officialAnswer: "E",
    officialParagraphId: "s1-p1b-e",
    officialLocationLabel: "Student Accommodation · Offer E",
    officialEvidenceIds: ["s1-p1b-e-1", "s1-p1b-e-2", "s1-p1b-e-3"],
    officialEvidenceQuote:
      "Rex Student Hostel—Rooms available for students. Dinner provided on request; also kitchen and dining room where students can prepare own meals. Option of own or shared room.",
    officialExplanation:
      "This is the best answer, as in the hostel, 10 will be meeting other students but not flat sharing, which she has no experience of and may find difficult."
  },
  {
    number: 11,
    sectionId: "section-1",
    passageId: "p1b",
    questionType: "MATCHING_FEATURES",
    questionTypeLabel: "Matching (A–H)",
    prompt:
      "Henry, 40-year-old mature student. Studying medicine, so has to study most of the time. Works part-time from home (on computer, consulting) and likes cooking in his free time. Budget: $100 a week. Smoker.",
    officialAnswer: "A",
    officialParagraphId: "s1-p1b-a",
    officialLocationLabel: "Student Accommodation · Offer A",
    officialEvidenceIds: ["s1-p1b-a-2", "s1-p1b-a-3", "s1-p1b-a-4"],
    officialEvidenceQuote:
      "We are all serious, hard-working students who don't have much time for fun. We usually work in our rooms or in the library, but we have dinner together most nights. Share cooking and cleaning work.",
    officialExplanation:
      "This is the best answer because 11 needs accommodation where he can work hard; he can't afford the other two options where this would be possible (G and H)."
  },
  {
    number: 12,
    sectionId: "section-1",
    passageId: "p1b",
    questionType: "MATCHING_FEATURES",
    questionTypeLabel: "Matching (A–H)",
    prompt:
      "Cherie, 18, international student, first time away from home. Missing her family, especially younger brothers and sisters. Doesn't know how to cook or clean, etc. Will go back to China for the holidays.",
    officialAnswer: "B",
    officialParagraphId: "s1-p1b-b",
    officialLocationLabel: "Student Accommodation · Offer B",
    officialEvidenceIds: ["s1-p1b-b-1", "s1-p1b-b-3"],
    officialEvidenceQuote:
      "Homestay—Family with two children want student to live with them, share family meals, etc. International student preferred so that children can learn about another culture.",
    officialExplanation:
      "This is the best answer because 12 will be living with a family which will help her, as she is missing her own, and because she does not know how to cook or clean."
  },
  {
    number: 13,
    sectionId: "section-1",
    passageId: "p1b",
    questionType: "MATCHING_FEATURES",
    questionTypeLabel: "Matching (A–H)",
    prompt:
      "Robert, 23, master's student. Sociable, has shared flats before, likes cooking. Goes out a lot. When home, likes to play video games and watch TV—and study.",
    officialAnswer: "F",
    officialParagraphId: "s1-p1b-f",
    officialLocationLabel: "Student Accommodation · Offer F",
    officialEvidenceIds: ["s1-p1b-f-2", "s1-p1b-f-3"],
    officialEvidenceQuote:
      "Three students in 20s share large, comfortable living space, meals, and housework. Want someone sociable who likes sharing meals, watching TV, listening to music, etc.",
    officialExplanation:
      "This is the best answer because 13 has experienced flat sharing and is sociable (the only other possibility is G—but that is needed for question 14)."
  },
  {
    number: 14,
    sectionId: "section-1",
    passageId: "p1b",
    questionType: "MATCHING_FEATURES",
    questionTypeLabel: "Matching (A–H)",
    prompt:
      "Sally and Paul, young married couple from country town. Want own flat or share with another couple. Both study hard (vet science) and like to relax at home when not working—reading, dinner parties and music. Budget: $200 pw.",
    officialAnswer: "G",
    officialParagraphId: "s1-p1b-g",
    officialLocationLabel: "Student Accommodation · Offer G",
    officialEvidenceIds: ["s1-p1b-g-2", "s1-p1b-g-3"],
    officialEvidenceQuote:
      "Owners are Mike and Sue—student and dentist—looking for single or couple to share. $150 a week. Non-smokers.",
    officialExplanation:
      "This is the best answer because the only other flat which meets their requirements is too expensive."
  },

  /* =========================================================================
     SECTION 2 — QUESTIONS 15–21 (NWAU SERVICE GUIDE)
     ========================================================================= */
  {
    number: 15,
    sectionId: "section-2",
    passageId: "p2a",
    groupInstruction:
      "Questions 15–21: Look at the Service Guide for the University of Northwestern Australia and answer using NO MORE THAN THREE WORDS.",
    questionType: "SHORT_ANSWER",
    questionTypeLabel: "Short Answer (≤3 Words)",
    prompt: "Where should a student go to look for a part-time job opening?",
    officialAnswer: "student centre",
    officialParagraphId: "s2-p2a-centre",
    officialLocationLabel: "Service Guide · Student Centre · Sentence 3",
    officialEvidenceIds: ["s2-p2a-sc-3"],
    officialEvidenceQuote:
      "There is a career and job advisory service, where you can obtain advice regarding your chosen degree field; this service will also help you to find a part-time job.",
    officialExplanation:
      "The section of the text states that 'this service will also help you find a part-time job'."
  },
  {
    number: 16,
    sectionId: "section-2",
    passageId: "p2a",
    questionType: "SHORT_ANSWER",
    questionTypeLabel: "Short Answer (≤3 Words)",
    prompt: "Which bus would a student who wants to go to the bookshop take?",
    officialAnswer: "67",
    officialParagraphId: "s2-p2a-transport",
    officialLocationLabel: "Service Guide · Shopping Information + Transport",
    officialEvidenceIds: ["s2-p2a-sh-6", "s2-p2a-tr-6"],
    officialEvidenceQuote:
      "Gundini, too, has a small supermarket, as well as a book store and video store. / If you wish to go to Gundini, catch the 67 bus from the Little campus—the stop is just near the football field.",
    officialExplanation:
      "The section entitled Shopping Information tells us that Gundini has a book store, and the section entitled Transport says to catch the 67 bus to Gundini."
  },
  {
    number: 17,
    sectionId: "section-2",
    passageId: "p2a",
    questionType: "SHORT_ANSWER",
    questionTypeLabel: "Short Answer (≤3 Words)",
    prompt: "On which day can locally grown vegetables be purchased?",
    officialAnswer: "Saturday",
    officialParagraphId: "s2-p2a-shop",
    officialLocationLabel: "Service Guide · Shopping Information · Sentence 7",
    officialEvidenceIds: ["s2-p2a-sh-7"],
    officialEvidenceQuote:
      "On Saturday mornings there is a wonderful farmers' market in Gundini, where you can find all sorts of fresh produce from the local farms and gardens.",
    officialExplanation:
      "The section entitled Shopping Information states that 'on Saturday mornings there is a wonderful farmers' market in Gundini . . .'"
  },
  {
    number: 18,
    sectionId: "section-2",
    passageId: "p2a",
    questionType: "SHORT_ANSWER",
    questionTypeLabel: "Short Answer (≤3 Words)",
    prompt: "Where should a student go for help renewing a visa?",
    officialAnswer: "International Student Office",
    officialParagraphId: "s2-p2a-intl",
    officialLocationLabel: "Service Guide · International Student Office · Sentence 3",
    officialEvidenceIds: ["s2-p2a-iso-3"],
    officialEvidenceQuote:
      "A lawyer is also available three days a week to help with visa and immigration solutions.",
    officialExplanation:
      "This section of the text states that 'A lawyer is also available three days a week to help with visa and immigration solutions'."
  },
  {
    number: 19,
    sectionId: "section-2",
    passageId: "p2a",
    questionType: "SHORT_ANSWER",
    questionTypeLabel: "Short Answer (≤3 Words)",
    prompt: "Where can a student who gets sick on a Sunday go for medical help?",
    officialAnswer: "town hospital / Casualty",
    officialParagraphId: "s2-p2a-health",
    officialLocationLabel: "Service Guide · Health Services · Sentences 2, 5–6",
    officialEvidenceIds: ["s2-p2a-hs-2", "s2-p2a-hs-5", "s2-p2a-hs-6"],
    officialEvidenceQuote:
      "There is a doctor and a nurse in attendance from 7 A.M. to 9 P.M. on weekdays and from 7 A.M. to 12.30 P.M. on Saturdays. At all other times, please use the town hospital. (During holiday periods, you must go to Casualty in town.)",
    officialExplanation:
      "The section entitled Health Services states that University Health Services are available only on weekdays and Saturday mornings; 'At all other times, please use the town hospital'. This paragraph also states that 'during holiday periods you must go to Casualty in town', so this is another possible answer."
  },
  {
    number: 20,
    sectionId: "section-2",
    passageId: "p2a",
    questionType: "SHORT_ANSWER",
    questionTypeLabel: "Short Answer (≤3 Words)",
    prompt: "There is a computer room in the student centre. Where else can students find a computer to use?",
    officialAnswer: "library",
    officialParagraphId: "s2-p2a-centre",
    officialLocationLabel: "Service Guide · Student Centre · Paragraph 2, Sentence 2",
    officialEvidenceIds: ["s2-p2a-sc-5"],
    officialEvidenceQuote:
      "For those who wish to combine leisure with work, there is a computer centre for student use; additional computers are available in the library.",
    officialExplanation:
      "In the second paragraph of the section entitled Student Centre, the text states that 'additional computers are available in the library'."
  },
  {
    number: 21,
    sectionId: "section-2",
    passageId: "p2a",
    questionType: "SHORT_ANSWER",
    questionTypeLabel: "Short Answer (≤3 Words)",
    prompt: "If you wish to talk to a representative of the Students' Union, to which area should you go?",
    officialAnswer: "student centre",
    officialParagraphId: "s2-p2a-centre",
    officialLocationLabel: "Service Guide · Student Centre · Last Two Sentences",
    officialEvidenceIds: ["s2-p2a-sc-6", "s2-p2a-sc-7"],
    officialEvidenceQuote:
      "And finally, the student centre is where the Students' Union has its offices and information boards.",
    officialExplanation: "In the last two sentences of this section of the text, the union is mentioned."
  },

  /* =========================================================================
     SECTION 2 — QUESTIONS 22–27 (VETERINARY SCIENCE SUMMARY)
     ========================================================================= */
  {
    number: 22,
    sectionId: "section-2",
    passageId: "p2b",
    groupInstruction:
      "Questions 22–27: Read the course information for veterinary science and complete the summary using NO MORE THAN THREE WORDS for each answer.",
    questionType: "SUMMARY_COMPLETION",
    questionTypeLabel: "Summary Completion (≤3 Words)",
    prompt:
      "If you wish to study veterinary science at Northwestern Australian University, you need to have completed schooling until Western Australia year 12 __________.",
    officialAnswer: "or equivalent",
    officialParagraphId: "s2-p2b-prereq",
    officialLocationLabel: "Veterinary Science · Minimum Education Requirements, Prerequisites",
    officialEvidenceIds: ["s2-p2b-pr-1"],
    officialEvidenceQuote:
      "Western Australia year 12 or equivalent, English, mathematics, chemistry, physics.",
    officialExplanation:
      "This is from the beginning of the section entitled 'Minimum education requirements, prerequisites'."
  },
  {
    number: 23,
    sectionId: "section-2",
    passageId: "p2b",
    questionType: "SUMMARY_COMPLETION",
    questionTypeLabel: "Summary Completion (≤3 Words)",
    prompt:
      "You must have evidence of English language level proficiency (as outlined on the course website), and your school education must have included the following __________: English, maths, chemistry and physics.",
    officialAnswer: "subjects",
    officialParagraphId: "s2-p2b-prereq",
    officialLocationLabel: "Veterinary Science · Minimum Education Requirements, Prerequisites",
    officialEvidenceIds: ["s2-p2b-pr-1"],
    officialEvidenceQuote:
      "Western Australia year 12 or equivalent, English, mathematics, chemistry, physics.",
    officialExplanation:
      "The information is contained in the section entitled 'Minimum education requirements, prerequisites' (the word 'subjects' itself is not used directly in the text—inferred from English, maths, chemistry and physics)."
  },
  {
    number: 24,
    sectionId: "section-2",
    passageId: "p2b",
    questionType: "SUMMARY_COMPLETION",
    questionTypeLabel: "Summary Completion (≤3 Words)",
    prompt:
      "An Australian student visa is essential for this course of study—to be __________ for a student visa, you must enrol full-time for five years.",
    officialAnswer: "eligible",
    officialParagraphId: "s2-p2b-visa",
    officialLocationLabel: "Veterinary Science · Visa Requirements · Sentence 1",
    officialEvidenceIds: ["s2-p2b-vs-1"],
    officialEvidenceQuote:
      "To be eligible for an Australian student visa, you must enrol in this programme full-time on campus at NWAU.",
    officialExplanation: "From the section entitled 'Visa requirements'."
  },
  {
    number: 25,
    sectionId: "section-2",
    passageId: "p2b",
    questionType: "SUMMARY_COMPLETION",
    questionTypeLabel: "Summary Completion (≤3 Words)",
    prompt: "You must attend __________ 80% of classes on a student visa.",
    officialAnswer: "a minimum of",
    officialParagraphId: "s2-p2b-visa",
    officialLocationLabel: "Veterinary Science · Visa Requirements · Sentence 2",
    officialEvidenceIds: ["s2-p2b-vs-2"],
    officialEvidenceQuote: "A student visa requires a minimum attendance rate of 80%.",
    officialExplanation: "From the section entitled 'Visa requirements'."
  },
  {
    number: 26,
    sectionId: "section-2",
    passageId: "p2b",
    questionType: "SUMMARY_COMPLETION",
    questionTypeLabel: "Summary Completion (≤3 Words)",
    prompt:
      "You must apply to the Western Australian Tertiary Admissions Centre __________ September 30 if you wish to begin studying in Semester 1, 2010.",
    officialAnswer: "before",
    officialParagraphId: "s2-p2b-closing",
    officialLocationLabel: "Veterinary Science · Closing Date · Sentence 2",
    officialEvidenceIds: ["s2-p2b-cl-2"],
    officialEvidenceQuote:
      "In order to commence study in Semester 1, 2010, the closing date for admission is September 30, 2009.",
    officialExplanation: "From the section entitled 'Closing date'."
  },
  {
    number: 27,
    sectionId: "section-2",
    passageId: "p2b",
    questionType: "SUMMARY_COMPLETION",
    questionTypeLabel: "Summary Completion (≤3 Words)",
    prompt: "If you require __________, you can call or see the university website.",
    officialAnswer: "further information",
    officialParagraphId: "s2-p2b-enquiries",
    officialLocationLabel: "Veterinary Science · Enquiries · Sentence 1",
    officialEvidenceIds: ["s2-p2b-en-1"],
    officialEvidenceQuote:
      "For further information, please call the admissions office at (61) 8 96873954 or see our website www.nwau.edu.au/int/enquiry.",
    officialExplanation: "From the section entitled 'Enquiries'."
  },

  /* =========================================================================
     SECTION 3 — QUESTIONS 28–40 (FOOD FOR THOUGHT — FUGU FISH)
     ========================================================================= */
  {
    number: 28,
    sectionId: "section-3",
    passageId: "p3",
    groupInstruction:
      "Questions 28–32: Match each description with the correct person: A Yuko Honda | B Hiroshi Takamura | C Naotaro Kageyama | D Kazuko Nishimura | E Harumi Matsui.",
    questionType: "MATCHING_FEATURES",
    questionTypeLabel: "Matching People (A–E)",
    prompt: "fugu chef at Kintatsu",
    options: [
      "A — Yuko Honda",
      "B — Hiroshi Takamura",
      "C — Naotaro Kageyama",
      "D — Kazuko Nishimura",
      "E — Harumi Matsui"
    ],
    officialAnswer: "B",
    officialParagraphId: "s3-p3-e",
    officialLocationLabel: "Passage 3 · Paragraph E, line 4",
    officialEvidenceIds: ["s3-p3-e-3"],
    officialEvidenceQuote:
      "'Fugu is a fish with quite a delicate flavour', says Hiroshi Takamura, fugu chef at the popular Kintatsu restaurant in Tokyo, 'so it's perfect for making sushi, which allows the flavour to be savoured.",
    officialExplanation:
      "From Paragraph E, line 4: Hiroshi Takamura (B) is explicitly named as the fugu chef at the popular Kintatsu restaurant in Tokyo."
  },
  {
    number: 29,
    sectionId: "section-3",
    passageId: "p3",
    questionType: "MATCHING_FEATURES",
    questionTypeLabel: "Matching People (A–E)",
    prompt: "victim of fugu poisoning",
    options: [
      "A — Yuko Honda",
      "B — Hiroshi Takamura",
      "C — Naotaro Kageyama",
      "D — Kazuko Nishimura",
      "E — Harumi Matsui"
    ],
    officialAnswer: "D",
    officialParagraphId: "s3-p3-g",
    officialLocationLabel: "Passage 3 · Paragraph G, lines 2–3",
    officialEvidenceIds: ["s3-p3-g-1", "s3-p3-g-2"],
    officialEvidenceQuote:
      "While there are those who wish to try the poison, every year many people are sickened or killed by the poison accidentally. Kazuko Nishimura is one such victim.",
    officialExplanation:
      "From Paragraph G, lines 2–3: 'Kazuko Nishimura is one such victim' (D) who suffered accidental fugu poisoning."
  },
  {
    number: 30,
    sectionId: "section-3",
    passageId: "p3",
    questionType: "MATCHING_FEATURES",
    questionTypeLabel: "Matching People (A–E)",
    prompt: "biologist who studies fugu",
    options: [
      "A — Yuko Honda",
      "B — Hiroshi Takamura",
      "C — Naotaro Kageyama",
      "D — Kazuko Nishimura",
      "E — Harumi Matsui"
    ],
    officialAnswer: "A",
    officialParagraphId: "s3-p3-c",
    officialLocationLabel: "Passage 3 · Paragraph C, lines 5–6",
    officialEvidenceIds: ["s3-p3-c-3"],
    officialEvidenceQuote:
      "'The first sensation is numbness of the tongue and lips', says Dr. Yuko Honda, a biologist at the Kansai Marine Institute.",
    officialExplanation:
      "From Paragraph C, lines 5–6: Dr. Yuko Honda (A) is introduced as a biologist at the Kansai Marine Institute."
  },
  {
    number: 31,
    sectionId: "section-3",
    passageId: "p3",
    questionType: "MATCHING_FEATURES",
    questionTypeLabel: "Matching People (A–E)",
    prompt: "doctor who treated fugu victims",
    options: [
      "A — Yuko Honda",
      "B — Hiroshi Takamura",
      "C — Naotaro Kageyama",
      "D — Kazuko Nishimura",
      "E — Harumi Matsui"
    ],
    officialAnswer: "E",
    officialParagraphId: "s3-p3-g",
    officialLocationLabel: "Passage 3 · Paragraph G, line 9",
    officialEvidenceIds: ["s3-p3-g-6", "s3-p3-g-7"],
    officialEvidenceQuote:
      "'Kazuko was very lucky to survive', says Doctor Harumi Matsui at the Kansai University hospital. '...we were able to keep her breathing while the poison wore off'.",
    officialExplanation:
      "From Paragraph G, line 9: Doctor Harumi Matsui (E) at Kansai University hospital treated fugu poisoning victims including Kazuko."
  },
  {
    number: 32,
    sectionId: "section-3",
    passageId: "p3",
    questionType: "MATCHING_FEATURES",
    questionTypeLabel: "Matching People (A–E)",
    prompt: "food writer",
    options: [
      "A — Yuko Honda",
      "B — Hiroshi Takamura",
      "C — Naotaro Kageyama",
      "D — Kazuko Nishimura",
      "E — Harumi Matsui"
    ],
    officialAnswer: "C",
    officialParagraphId: "s3-p3-f",
    officialLocationLabel: "Passage 3 · Paragraph F, line 3",
    officialEvidenceIds: ["s3-p3-f-3"],
    officialEvidenceQuote:
      "Japanese food writer Naotaro Kageyama explains that it is 'because of the sensation they get on their lips and tongue from the poison.",
    officialExplanation:
      "From Paragraph F, line 3: Naotaro Kageyama (C) is identified as a Japanese food writer."
  },
  {
    number: 33,
    sectionId: "section-3",
    passageId: "p3",
    groupInstruction:
      "Questions 33–36: Do the following statements agree with the information in Reading Passage 3? (TRUE / FALSE / NOT GIVEN)",
    questionType: "TFNG",
    questionTypeLabel: "TRUE / FALSE / NOT GIVEN",
    prompt: "A fugu chef must taste each dish before serving it to his customers.",
    officialAnswer: "True",
    officialParagraphId: "s3-p3-d",
    officialLocationLabel: "Passage 3 · Paragraph D, lines 2–3",
    officialEvidenceIds: ["s3-p3-d-2"],
    officialEvidenceQuote:
      "Japanese law decrees that it must be prepared by a specially licensed fugu chef, who is legally bound to taste every dish before it is served.",
    officialExplanation:
      "From Paragraph D, lines 2–3: Japanese law decrees that a specially licensed fugu chef is legally bound to taste every dish before it is served.",
    paraphraseBridge: [{ questionTerm: "must taste each dish", passageTerm: "legally bound to taste every dish" }]
  },
  {
    number: 34,
    sectionId: "section-3",
    passageId: "p3",
    questionType: "TFNG",
    questionTypeLabel: "TRUE / FALSE / NOT GIVEN",
    prompt: "More than 30 people die each year from fugu poisoning.",
    officialAnswer: "Not Given",
    isNotGiven: true,
    officialParagraphId: "s3-p3-g",
    officialLocationLabel: "Passage 3 · Paragraph G (Nearest Context)",
    officialEvidenceIds: ["s3-p3-g-1", "s3-p3-g-8"],
    officialEvidenceQuote:
      "every year many people are sickened or killed by the poison accidentally. / ...a single fugu has enough poison to kill up to 30 people...",
    officialExplanation:
      "No information is given about the number of deaths each year. In Paragraph G, the text states that one fish 'has enough poison to kill up to 30 people' to describe the potential strength of the poison.",
    distractorNote: "Classic number trap: '30 people' is about one fish's potency, not annual fatalities."
  },
  {
    number: 35,
    sectionId: "section-3",
    passageId: "p3",
    questionType: "TFNG",
    questionTypeLabel: "TRUE / FALSE / NOT GIVEN",
    prompt: "Fugu is popular because it has such a strong flavour.",
    officialAnswer: "False",
    officialParagraphId: "s3-p3-e",
    officialLocationLabel: "Passage 3 · Paragraph E, lines 3–4",
    officialEvidenceIds: ["s3-p3-e-3"],
    officialEvidenceQuote:
      "'Fugu is a fish with quite a delicate flavour', says Hiroshi Takamura, fugu chef at the popular Kintatsu restaurant in Tokyo...",
    officialExplanation: "Paragraph E, lines 3 and 4, states that fugu has a delicate flavour.",
    paraphraseBridge: [{ questionTerm: "strong flavour", passageTerm: "delicate flavour (contradiction)" }]
  },
  {
    number: 36,
    sectionId: "section-3",
    passageId: "p3",
    questionType: "TFNG",
    questionTypeLabel: "TRUE / FALSE / NOT GIVEN",
    prompt: "The venom of the fugu is mainly concentrated in its skin.",
    officialAnswer: "False",
    officialParagraphId: "s3-p3-c",
    officialLocationLabel: "Passage 3 · Paragraph C, lines 1–2",
    officialEvidenceIds: ["s3-p3-c-1"],
    officialEvidenceQuote:
      "The venom, called tetrodotoxin, is mainly concentrated in the internal organs of the fish, though it is also found in the ovaries and the skin.",
    officialExplanation:
      "Paragraph C, lines 1 and 2, states that the venom is 'mainly concentrated in the internal organs of the fish'.",
    paraphraseBridge: [{ questionTerm: "mainly concentrated in its skin", passageTerm: "mainly concentrated in the internal organs (contradiction)" }]
  },
  {
    number: 37,
    sectionId: "section-3",
    passageId: "p3",
    groupInstruction:
      "Questions 37–38: Use the information given in the passage to answer questions 37–38. Use ONLY ONE WORD for each space.",
    questionType: "GAP_FILL",
    questionTypeLabel: "One-Word Answer",
    prompt: "What are the two types of places you can obtain fugu in Japan? Restaurants and __________.",
    officialAnswer: "supermarkets",
    officialParagraphId: "s3-p3-d",
    officialLocationLabel: "Passage 3 · Paragraph D, line 6",
    officialEvidenceIds: ["s3-p3-d-4"],
    officialEvidenceQuote:
      "...in Tokyo alone it is served in some 3,000 restaurants, and it is also available at many supermarkets, sold in special trays with a security seal guaranteeing its safety.",
    officialExplanation:
      "From Paragraph D, line 6: fugu is served in restaurants and is also available at many supermarkets."
  },
  {
    number: 38,
    sectionId: "section-3",
    passageId: "p3",
    questionType: "GAP_FILL",
    questionTypeLabel: "One-Word Answer",
    prompt: "In which four places are chefs licensed to prepare fugu? Japan / Hong Kong / __________ / US",
    officialAnswer: "Korea",
    officialParagraphId: "s3-p3-h",
    officialLocationLabel: "Passage 3 · Paragraph H, line 2",
    officialEvidenceIds: ["s3-p3-h-1"],
    officialEvidenceQuote:
      "...Japan, Hong Kong, Korea and the US are the only places that allow licensed chefs to prepare the dish.",
    officialExplanation:
      "From Paragraph H, line 2: 'Japan, Hong Kong, Korea and the US are the only places that allow licensed chefs to prepare the dish'."
  },
  {
    number: 39,
    sectionId: "section-3",
    passageId: "p3",
    groupInstruction:
      "Questions 39–40: From the list of headings 1–7 below, choose the most suitable heading for Paragraph E and for Paragraph G. Write the appropriate number.",
    questionType: "MATCHING_HEADINGS",
    questionTypeLabel: "Matching Headings (1–7)",
    prompt: "Choose the most suitable heading (1–7) for Paragraph E.",
    options: [
      "1. Innocent Victims of the Fugu",
      "2. Physical Reactions",
      "3. Medical Treatment",
      "4. Dishonest Fishermen",
      "5. Many Ways to Eat Fugu",
      "6. Fugu Chefs Are Well Trained",
      "7. A Dangerous Practice"
    ],
    officialAnswer: "6",
    officialParagraphId: "s3-p3-e",
    officialLocationLabel: "Passage 3 · Paragraph E (Main Topic)",
    officialEvidenceIds: ["s3-p3-e-3", "s3-p3-e-4", "s3-p3-e-6"],
    officialEvidenceQuote:
      "'Obviously fugu must be prepared by a chef who knows how to do it', he says. 'If the chef is licensed and careful, then there is no danger at all'.",
    officialExplanation:
      "This is the best answer for Paragraph E. While this paragraph also discusses different ways to eat fugu, the main topic is chefs and their training.",
    distractorNote: "Watch out: Heading 5 ('Many Ways to Eat Fugu') only covers the first two sentences—the main focus of Paragraph E is licensed chefs and their skill."
  },
  {
    number: 40,
    sectionId: "section-3",
    passageId: "p3",
    questionType: "MATCHING_HEADINGS",
    questionTypeLabel: "Matching Headings (1–7)",
    prompt: "Choose the most suitable heading (1–7) for Paragraph G.",
    options: [
      "1. Innocent Victims of the Fugu",
      "2. Physical Reactions",
      "3. Medical Treatment",
      "4. Dishonest Fishermen",
      "5. Many Ways to Eat Fugu",
      "6. Fugu Chefs Are Well Trained",
      "7. A Dangerous Practice"
    ],
    officialAnswer: "1",
    officialParagraphId: "s3-p3-g",
    officialLocationLabel: "Passage 3 · Paragraph G (Main Topic)",
    officialEvidenceIds: ["s3-p3-g-1", "s3-p3-g-2", "s3-p3-g-3"],
    officialEvidenceQuote:
      "While there are those who wish to try the poison, every year many people are sickened or killed by the poison accidentally. Kazuko Nishimura is one such victim. 'Yes, I tried fugu just once. I didn't really want to...'",
    officialExplanation:
      "This is the best answer for Paragraph G. The main topic of the paragraph is Kazuko Nishimura, an innocent victim. Although her symptoms are discussed, this is only a minor part of the paragraph."
  }
];

export const GENERAL_READING_TEST_1: GeneralReadingTest = {
  id: "gt-reading-reverse-test-1-official",
  title: "General Training Reading — Hospital, NWAU & Fugu (40 Questions)",
  subtitle: "Reverse-Engineering Proof Lab • Sections 1, 2 & 3 Complete",
  isPlaceholderDemo: false,
  totalQuestions: 40,
  recommendedMinutes: 60,
  sections: SECTIONS,
  questions: QUESTIONS
};
