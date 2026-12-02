/* ==================== LESSONS FROM INQUESTS — CASE DATA ====================
 * Used only by lessons-from-inquests(-new).html.
 *
 * HOW TO ADD A CASE
 *   1. Copy a whole case object below and paste it at the END of the list.
 *   2. Give it a new id, code, title and releaseDate (YYYY-MM-DD).
 *   3. The case appears by itself on its releaseDate (UK time). Nothing else to change.
 *
 * CONTENT RULES
 *   - Facts come from the coroner's report (and HSSIB where stated). No invented detail.
 *   - No names of the deceased, places or ambulance services inside the case text.
 *   - Recognition and decision-making only. No drug names, doses or treatment guidance.
 *
 * BLOCK TYPES (each step has a list of blocks)
 *   lead, p, small        { t, text }
 *   card                  { t:'card', title?, paras:[..], small? }
 *   facts                 { t:'facts', rows:[[label, value], ..], small? }
 *   duo                   { t:'duo', items:[[who, says], [who, says]] }
 *   respect               { t:'respect', strong, text }
 *   outcome               { t:'outcome', paras:[..], final }
 *   numbered              { t:'numbered', items:[..] }
 *   lessons               { t:'lessons', items:[[tag, text], ..] }
 *   pause                 { t:'pause', key, recap, mode:'single'|'multi', q, hint?,
 *                           options:[ 'text' | {text, key} ],
 *                           compare?: { keys:[..], none, one, many },   // many may contain {n}
 *                           reveal: { label, blocks:[ p | small | list ] } }
 * ========================================================================== */
window.INQUEST_CASES = [
    {
        id: 'she-looked-well',
        code: 'LFI-001',
        title: 'She looked well',
        releaseDate: '2026-12-01',
        minutes: 8,
        themes: ['False reassurance', 'Anchoring', 'ECG interpretation', 'Informed decisions'],
        reflectionPrompt: 'What will you do differently on your next chest pain?',
        followUp: { label: 'Practise 12-lead ECGs', href: 'ecg-monitor.html' },
        sources: [
            {
                label: 'Prevention of Future Deaths report, ref 2023-0454',
                publisher: 'Courts and Tribunals Judiciary',
                href: 'https://www.judiciary.uk/prevention-of-future-death-reports/lauren-smith-prevention-of-future-deaths-report/'
            },
            {
                label: '12-lead ECGs in ambulance services: paramedic education, training and competence',
                publisher: 'HSSIB, March 2025',
                href: 'https://www.hssib.org.uk/patient-safety-investigations/12-lead-electrocardiograms-in-ambulance-services/investigation-report/'
            }
        ],
        steps: [
            {
                title: 'Introduction',
                eyebrow: 'About 8 minutes',
                heading: 'She looked well',
                blocks: [
                    { t: 'lead', text: 'This is a real case, taken from a coroner\'s Prevention of Future Deaths report. You will see what the crew saw, in the order they saw it, and decide what you would be thinking at each point.' },
                    { t: 'card', title: 'How it works', paras: [
                        'There are four pause points. Commit to an answer before you move on. There are no scores, and nobody else sees what you choose.',
                        'Choose what you would honestly think on the day, not the answer you think we are looking for. That is where the value of this lies.',
                        'At the end you can write a short reflection and save it to your CPD Portfolio.'
                    ] },
                    { t: 'respect', strong: 'A real person died, and her family took part in the inquest.', text: 'Her name, the place and the ambulance service have been left out of this case. Please read it with that in mind.' }
                ]
            },
            {
                title: 'The call',
                eyebrow: 'Morning shift',
                heading: 'The call',
                blocks: [
                    { t: 'lead', text: 'You are sent to a Category 2 call.' },
                    { t: 'facts', rows: [
                        ['Category', '2'],
                        ['Patient', 'Female, 29'],
                        ['Reported', 'Vomiting, chest pain, arm pain']
                    ] },
                    { t: 'pause', key: 'worry', recap: 'At the door, how worried were you?', mode: 'single',
                      q: 'Before you walk in, how worried are you?',
                      options: [
                          'Not very. She is 29.',
                          'Somewhat. I want to see her first.',
                          'Very. Chest and arm pain is cardiac until shown otherwise.'
                      ],
                      reveal: { label: 'Hold that thought', blocks: [
                          { t: 'p', text: 'Remember how worried you were at the door. See whether the next two minutes move you.' }
                      ] }
                    }
                ]
            },
            {
                title: 'On scene',
                eyebrow: 'On scene',
                heading: 'What you find',
                blocks: [
                    { t: 'lead', text: 'She appears well.' },
                    { t: 'facts', rows: [
                        ['Blood pressure', 'Recorded as normal'],
                        ['Pulse', 'Recorded as normal'],
                        ['Respiratory rate', 'Recorded as normal'],
                        ['History', 'Another ongoing medical issue']
                    ], small: 'The other medical issue offers a ready explanation for how she feels today.' },
                    { t: 'pause', key: 'reassure', recap: 'What reassured you on scene?', mode: 'multi',
                      q: 'What is reassuring you right now?',
                      hint: 'Tap all that apply.',
                      options: [
                          { text: 'Her age', key: 'age' },
                          { text: 'She looks well', key: 'well' },
                          { text: 'Her observations are normal', key: 'obs' },
                          { text: 'There is another explanation', key: 'other' },
                          { text: 'Nothing yet', key: 'none' }
                      ],
                      compare: {
                          keys: ['age', 'well', 'other'],
                          none: 'You picked none of the three. Ask yourself whether you would have been as careful at the end of a long shift.',
                          one: 'You picked one of the same three things. That is how most of us would think.',
                          many: 'You picked {n} of the same three things. That is how most of us would think.'
                      },
                      reveal: { label: 'What the trust\'s review found', blocks: [
                          { t: 'p', text: 'The crew felt reassured by her age and by how well she appeared. They also linked her symptoms to the other medical issue.' },
                          { t: 'compare' },
                          { t: 'p', text: 'None of those three things rules anything out. Each one makes it a little easier to stop looking.' }
                      ] }
                    }
                ]
            },
            {
                title: 'The ECG',
                eyebrow: '08:56',
                heading: 'The 12-lead',
                blocks: [
                    { t: 'lead', text: 'A 12-lead ECG is recorded. Two readings of it are now in front of you.' },
                    { t: 'duo', items: [
                        ['Your read', 'Looks normal'],
                        ['Monitor\'s report', 'Abnormal. Anterior infarct.']
                    ] },
                    { t: 'pause', key: 'machine', recap: 'When the monitor disagreed with you', mode: 'single',
                      q: 'You and the monitor disagree. What goes through your mind?',
                      options: [
                          'These machines over-read. I trust my own eyes.',
                          'The monitor is probably right.',
                          'A disagreement is a reason to look again, slowly.'
                      ],
                      reveal: { label: 'What the trace showed, as set out at the inquest', blocks: [
                          { t: 'list', items: [
                              'Sinus rhythm',
                              'Pathological Q waves in V1, V2 and V3',
                              'ST elevation in V2',
                              'A positive deflection in aVR'
                          ] },
                          { t: 'p', text: 'Both members of the crew read it as normal. The coroner noted that neither appeared to have registered the monitor\'s report or acted on it.' },
                          { t: 'small', text: 'The trace itself was not published, so it is not reproduced here.' }
                      ] }
                    }
                ]
            },
            {
                title: 'The decision',
                eyebrow: 'Still on scene',
                heading: 'The decision',
                blocks: [
                    { t: 'lead', text: 'She is worried about hospital waiting times and does not want to go. She says she will be all right as long as it is not a heart attack.' },
                    { t: 'card', paras: [
                        'The crew tell her that her observations and her ECG are normal. She decides to stay at home.'
                    ], small: 'Her words are as the crew described them in their evidence to the inquest.' },
                    { t: 'pause', key: 'decision', recap: 'Whose decision was it?', mode: 'single',
                      q: 'Whose decision was that?',
                      options: [
                          'Hers. She has capacity and she declined.',
                          'Hers, but only as sound as what she was told.',
                          'In practice, the crew\'s.'
                      ],
                      reveal: { label: 'What the coroner found', blocks: [
                          { t: 'p', text: 'She was given incorrect information, and she probably based her decision to stay at home on it.' },
                          { t: 'p', text: 'Her choice rested on one question, and she had asked it out loud. The answer she was given was wrong.' },
                          { t: 'p', text: 'A patient can only make an informed choice if what you tell them is right. Your reading of the ECG became her reason for staying.' }
                      ] }
                    }
                ]
            },
            {
                title: 'What happened',
                eyebrow: 'Later that day',
                heading: 'What happened',
                blocks: [
                    { t: 'outcome', paras: [
                        'Several hours later a second crew found her in cardiac arrest. She could not be saved.',
                        'The post-mortem found a blood clot in her left anterior descending artery. It had caused an acute myocardial infarction.'
                    ], final: 'She was 29.' },
                    { t: 'small', text: 'Take a moment before you carry on.' }
                ]
            },
            {
                title: 'The coroner',
                eyebrow: 'The inquest',
                heading: 'What the coroner said',
                blocks: [
                    { t: 'lead', text: 'The coroner wrote to the ambulance service, the regulator, the university and the national safety investigators. These were the main concerns.' },
                    { t: 'numbered', items: [
                        'The ECG was abnormal and was read as normal. The coroner called this a gross failure.',
                        'The monitor had flagged the problem, and its report was there for the crew to see.',
                        'Reading a 12-lead is a fundamental part of the job. Neither clinician recognised the Q waves or the ST elevation.',
                        'ECG training took place every year, but nobody could show that anyone had checked it worked.',
                        'Neither clinician was given further training after the death.'
                    ] },
                    { t: 'card', title: 'What it led to', paras: [
                        'The national safety body, HSSIB, opened an investigation into 12-lead ECGs in ambulance services. Its 2025 report found that ECG teaching varies widely between universities, and that no national standard says how a paramedic\'s ECG competence should be assessed.',
                        'It recommended that the HCPC and the College of Paramedics set out what is expected.'
                    ] }
                ]
            },
            {
                title: 'Take away',
                eyebrow: 'Take away',
                heading: 'Four things to carry onto your next shift',
                final: true,
                blocks: [
                    { t: 'lessons', items: [
                        ['False reassurance', 'Young and well-looking lowers your guard. It does not lower the risk far enough to stop looking.'],
                        ['Anchoring', 'An existing condition is a ready-made explanation. Ask what else would have to be true for you to be wrong.'],
                        ['The second opinion in the room', 'When the monitor disagrees with you, that is information. Look again before you overrule it.'],
                        ['Informed decisions', 'What you tell a patient becomes the basis of their choice. Say what you know, and say what you are unsure of.']
                    ] }
                ]
            }
        ]
    },
    /* ===================== CASE 2 ===================== */
    {
        id: "the-ear-infection",
        code: "LFI-002",
        title: "The ear infection",
        releaseDate: "2027-01-01",
        minutes: 8,
        themes: ["Anchoring", "Early warning scores", "Informed decisions", "Documentation"],
        reflectionPrompt: "How do you make sure a patient knows they are going against your advice?",
        followUp: { label: "Revisit History Taking", href: "history-taking.html" },
        sources: [
            { label: "Prevention of Future Deaths report, ref 2019-0384", publisher: "Courts and Tribunals Judiciary", href: "https://www.judiciary.uk/wp-content/uploads/2019/12/Emma-Langley-2019-0384.pdf" }
        ],
        steps: [
            { title: "Introduction", eyebrow: "About 8 minutes", heading: "The ear infection", blocks: [
                { t: "lead", text: "This is a real case, taken from a coroner's Prevention of Future Deaths report. You will see what the clinician saw, in the order they saw it, and decide what you would be thinking at each point." },
                { t: "card", title: "How it works", paras: [
                    "There are four pause points. Commit to an answer before you move on. There are no scores, and nobody else sees what you choose.",
                    "Choose what you would honestly think on the day, not the answer you think we are looking for. That is where the value of this lies.",
                    "At the end you can write a short reflection and save it to your CPD Portfolio."
                ] },
                { t: "respect", strong: "A real person died, and her family took part in the inquest.", text: "Her name, the place and the ambulance service have been left out of this case. Please read it with that in mind." }
            ] },
            { title: "The call", eyebrow: "Late afternoon", heading: "The call", blocks: [
                { t: "lead", text: "A family has rung 111 and an ambulance has been sent. You arrive at 16:22." },
                { t: "facts", rows: [
                    ["Patient", "Adult woman, at home"],
                    ["Today", "Headache and vomiting"],
                    ["Yesterday", "GP diagnosed an ear infection"]
                ] },
                { t: "pause", key: "first", recap: "Your first thought about the cause", mode: "single",
                  q: "What is your first thought about the cause?",
                  options: [
                      "The ear infection explains it.",
                      "Probably the ear, but headache and vomiting together deserve a proper look.",
                      "A known infection plus a new headache and vomiting. What else could this be?"
                  ],
                  reveal: { label: "What happened on scene", blocks: [
                      { t: "p", text: "The paramedic took the ear infection to be the likely source of her symptoms. Meningitis was not considered." },
                      { t: "p", text: "A diagnosis made yesterday is very easy to carry into today." }
                  ] }
                }
            ] },
            { title: "The observations", eyebrow: "On scene", heading: "The observations", blocks: [
                { t: "lead", text: "Two sets of observations are taken. On the NEWS2 scale, both say she needs to go to hospital." },
                { t: "duo", items: [["Your working diagnosis", "Ear infection"], ["NEWS2", "Hospital"]] },
                { t: "pause", key: "score", recap: "When your diagnosis and the score disagreed", mode: "single",
                  q: "Your working diagnosis and the score point different ways. Which do you go with?",
                  options: [
                      "My assessment. Scores over-trigger.",
                      "The score, unless I can show why it is wrong.",
                      "Neither yet. I would repeat the observations and screen for sepsis."
                  ],
                  reveal: { label: "What the inquest heard", blocks: [
                      { t: "p", text: "A third chance to take observations was missed. The sepsis screening tool was not used." },
                      { t: "p", text: "Had it been used, it would have raised an amber warning that she needed hospital." }
                  ] }
                }
            ] },
            { title: "The conversation", eyebrow: "Still on scene", heading: "The conversation", blocks: [
                { t: "lead", text: "You think she should go to hospital. She is unwell, her partner is upset, and the room is full of family." },
                { t: "pause", key: "advice", recap: "How you put it to her and her family", mode: "single",
                  q: "How do you put it to her and her family?",
                  options: [
                      "I would suggest hospital, to be on the safe side.",
                      "I would say her observations score high enough that she needs hospital, and explain why.",
                      "I would summarise everything I found and let them choose."
                  ],
                  reveal: { label: "What the coroner found", blocks: [
                      { t: "p", text: "The paramedic wanted her to go to hospital, but did not fully pass on the clinical findings. She and her family could not make a fully informed decision." },
                      { t: "p", text: "The coroner recorded that she and her family had wanted her to be admitted." }
                  ] }
                }
            ] },
            { title: "The signature", eyebrow: "1 hour 45 minutes in", heading: "The signature", blocks: [
                { t: "lead", text: "The electronic record is summarised to her partner. He signs the non-conveyance statement on the tablet." },
                { t: "pause", key: "signature", recap: "What the signature meant", mode: "single",
                  q: "What does that signature tell you?",
                  options: [
                      "They have declined hospital against my advice.",
                      "They agree with the plan.",
                      "Only what he understood he was signing."
                  ],
                  reveal: { label: "What the coroner found", blocks: [
                      { t: "p", text: "Her partner did not realise he was rejecting a recommendation to go to hospital. He was distressed, and the advice was diluted by the other details in the summary." },
                      { t: "p", text: "No discharge form was left with her or her family." },
                      { t: "p", text: "The coroner's view was that signing a tablet screen after a general summary does not make clear to a distressed family that they are turning down hospital." }
                  ] }
                }
            ] },
            { title: "What happened", eyebrow: "That evening", heading: "What happened", blocks: [
                { t: "outcome", paras: [
                    "The ambulance left at about 18:09. A doctor was arranged through 111 to telephone her.",
                    "At 21:26 her family found her collapsed in bed and started CPR. A crew arrived at 21:34. She was confirmed dead at 22:02.",
                    "The cause was acute meningitis. The post-mortem found a pneumococcal infection, which can progress very quickly. Diabetes was recorded as a contributing condition."
                ] },
                { t: "small", text: "Take a moment before you carry on." }
            ] },
            { title: "The coroner", eyebrow: "The inquest", heading: "What the coroner said", blocks: [
                { t: "lead", text: "The inquest concluded that she died of natural causes. The coroner wrote to the ambulance service about one thing in particular." },
                { t: "numbered", items: [
                    "The way non-conveyance was signed for did not make clear to the family that they were rejecting advice to go to hospital.",
                    "The partner was asked to sign after a summary of a 1 hour 45 minute attendance, in a busy room, while distressed."
                ] },
                { t: "card", title: "An honest note on the outcome", paras: [
                    "The coroner found it hard to say how she would have responded if she had reached hospital at about 18:00, and thought treatment then was unlikely to have changed the outcome.",
                    "The lessons below are about the assessment and the conversation. They are worth learning whether or not they would have saved her."
                ] }
            ] },
            { title: "Take away", eyebrow: "Take away", heading: "Four things to carry onto your next shift", final: true, blocks: [
                { t: "lessons", items: [
                    ["Anchoring", "Yesterday's diagnosis explains yesterday. Ask what today's new symptoms add."],
                    ["Let the score argue with you", "An early warning score is most useful at the moment it disagrees with your working diagnosis."],
                    ["Say the finding", "Tell the patient what you found and what it means. A gentle suggestion is easy to turn down."],
                    ["A signature is not understanding", "Check they can say back what they are declining, and leave something in writing."]
                ] }
            ] }
        ]
    },
    /* ===================== CASE 3 ===================== */
    {
        id: "a-score-of-five",
        code: "LFI-003",
        title: "A score of five",
        releaseDate: "2027-02-01",
        minutes: 7,
        themes: ["Early warning scores", "Explaining away", "Second opinions", "Frailty"],
        reflectionPrompt: "When did you last adjust a score, and what did you base it on?",
        sources: [
            { label: "Prevention of Future Deaths report, ref 2026-0063", publisher: "Courts and Tribunals Judiciary", href: "https://www.judiciary.uk/prevention-of-future-death-reports/della-calvey-prevention-of-future-deaths-report/" }
        ],
        steps: [
            { title: "Introduction", eyebrow: "About 7 minutes", heading: "A score of five", blocks: [
                { t: "lead", text: "This is a real case, taken from a coroner's Prevention of Future Deaths report. You will see what the clinician saw, in the order they saw it, and decide what you would be thinking at each point." },
                { t: "card", title: "How it works", paras: [
                    "There are three pause points. Commit to an answer before you move on. There are no scores, and nobody else sees what you choose.",
                    "Choose what you would honestly think on the day, not the answer you think we are looking for. That is where the value of this lies.",
                    "At the end you can write a short reflection and save it to your CPD Portfolio."
                ] },
                { t: "respect", strong: "A real person died, and her family took part in the inquest.", text: "Her name, the place and the ambulance service have been left out of this case. Please read it with that in mind." }
            ] },
            { title: "The call", eyebrow: "Early afternoon", heading: "The call", blocks: [
                { t: "lead", text: "A daughter has called 999. Her mother has collapsed at home. You arrive at 13:13." },
                { t: "facts", rows: [
                    ["Patient", "Female, 78"],
                    ["Just over two weeks ago", "Back pain began"],
                    ["Three days ago", "Urine sample positive, treatment started"],
                    ["Since then", "Confused, eating poorly, getting worse"]
                ] }
            ] },
            { title: "On scene", eyebrow: "On scene", heading: "What you find", blocks: [
                { t: "facts", rows: [
                    ["NEWS", "5"],
                    ["Infection", "Not resolving"],
                    ["Hydration", "Dehydrated"],
                    ["Compared with normal", "Considerably below her baseline"],
                    ["Safety at home", "Not safe to be left alone"],
                    ["Falls", "Two already, new incontinence"],
                    ["History", "COPD. Usual oxygen saturations not known"]
                ] },
                { t: "pause", key: "copd", recap: "Whether COPD changed how you read the score", mode: "single",
                  q: "She has COPD. Does that change how you read a NEWS of 5?",
                  options: [
                      "Yes. People with COPD run lower saturations, so I would mark it down.",
                      "Only if I know what her saturations usually are.",
                      "No. I would take the score as it stands."
                  ],
                  reveal: { label: "What happened on scene", blocks: [
                      { t: "p", text: "The paramedic, and the health board staff they consulted, agreed the score could safely be reduced from 5 to 3 because she had COPD." },
                      { t: "p", text: "Nobody knew her usual saturations. The court heard that the raised score could have had other causes, such as the early signs of a chest infection." }
                  ] }
                }
            ] },
            { title: "The number", eyebrow: "Still on scene", heading: "What the number decides", blocks: [
                { t: "lead", text: "At 5, she must go to an acute hospital. At 3, other options open up." },
                { t: "pause", key: "changed", recap: "What changed when the score was reduced", mode: "single",
                  q: "The score has gone from 5 to 3. What has changed about her?",
                  options: [
                      "Her risk. She is lower risk than the number first suggested.",
                      "Nothing. Only the number has changed.",
                      "The destination. It opens up a local hospital, or home."
                  ],
                  reveal: { label: "What the inquest found", blocks: [
                      { t: "p", text: "In the end she was persuaded against going to hospital at all, and was advised to see her GP." },
                      { t: "p", text: "The same assessment had recorded that she was well below her baseline and not safe to be left alone." }
                  ] }
                }
            ] },
            { title: "The advice", eyebrow: "Still on scene", heading: "The second opinion", blocks: [
                { t: "lead", text: "You asked for advice, and the staff you consulted agreed with you." },
                { t: "pause", key: "advice", recap: "How much weight the second opinion carried", mode: "single",
                  q: "How much weight does that agreement carry?",
                  options: [
                      "A lot. Two clinicians reached the same view.",
                      "Some. They only know what I told them.",
                      "Little. They agreed with the picture I painted."
                  ],
                  reveal: { label: "What the coroner found", blocks: [
                      { t: "p", text: "It was not unusual for scores to be marked down for patients with COPD, even when their usual saturations were unknown. A clinical lead with a training role supported the practice." },
                      { t: "p", text: "The coroner considered that applying this to everyone with COPD is unsafe." },
                      { t: "p", text: "When two people share the same habit, agreement between them is not a check." }
                  ] }
                }
            ] },
            { title: "What happened", eyebrow: "Six days later", heading: "What happened", blocks: [
                { t: "outcome", paras: [
                    "She stayed at home. Six days later she died there, from sepsis caused by a urinary tract infection."
                ], final: "She was 78." },
                { t: "small", text: "Take a moment before you carry on." }
            ] },
            { title: "The coroner", eyebrow: "The inquest", heading: "What the coroner said", blocks: [
                { t: "lead", text: "The inquest recorded natural causes. It also found that she should have been taken to hospital." },
                { t: "numbered", items: [
                    "Marking down a NEWS score for COPD without knowing the patient's usual saturations is unsafe when applied to every patient with COPD.",
                    "The ambulance service and the health board were asked whether the practice was acceptable, and how assessments would be made more robust."
                ] },
                { t: "card", title: "An honest note on the outcome", paras: [
                    "Given how severe her infection was, the inquest could not say that going to hospital would have prevented her death."
                ] }
            ] },
            { title: "Take away", eyebrow: "Take away", heading: "Four things to carry onto your next shift", final: true, blocks: [
                { t: "lessons", items: [
                    ["Explaining away", "A long-term condition is a reason to look harder at a score. It is rarely a reason to shrink it."],
                    ["Unknown means unknown", "If you do not know her usual saturations, you cannot adjust for them."],
                    ["Read the whole picture", "Below baseline, not safe alone, treatment not working. The number was the least of it."],
                    ["Advice hears your framing", "The person you consult can only weigh what you tell them. Give the findings before your conclusion."]
                ] }
            ] }
        ]
    },
    /* ===================== CASE 4 ===================== */
    {
        id: "under-arrest",
        code: "LFI-004",
        title: "Under arrest",
        releaseDate: "2027-03-01",
        minutes: 8,
        themes: ["Bias from circumstances", "Seizures", "Reassuring trends", "Crew roles"],
        reflectionPrompt: "When has the setting of a job changed how seriously you took the patient?",
        sources: [
            { label: "Prevention of Future Deaths report, ref 2022-0131", publisher: "Courts and Tribunals Judiciary", href: "https://www.judiciary.uk/prevention-of-future-death-reports/raphael-gill-prevention-of-future-deaths-report/" },
            { label: "Ambulance service response to report 2022-0131", publisher: "Courts and Tribunals Judiciary", href: "https://www.judiciary.uk/wp-content/uploads/2022/05/2022-0131-Response-from-London-Ambulance-Service.pdf" }
        ],
        steps: [
            { title: "Introduction", eyebrow: "About 8 minutes", heading: "Under arrest", blocks: [
                { t: "lead", text: "This is a real case, taken from a coroner's Prevention of Future Deaths report and the ambulance service's reply to it. You will see what the crew saw, in the order they saw it, and decide what you would be thinking at each point." },
                { t: "card", title: "How it works", paras: [
                    "There are three pause points. Commit to an answer before you move on. There are no scores, and nobody else sees what you choose.",
                    "Choose what you would honestly think on the day, not the answer you think we are looking for. That is where the value of this lies.",
                    "At the end you can write a short reflection and save it to your CPD Portfolio."
                ] },
                { t: "respect", strong: "A real person died, and his family took part in the inquest.", text: "His name, the place and the ambulance service have been left out of the case itself. Please read it with that in mind." }
            ] },
            { title: "The call", eyebrow: "Roadside", heading: "The call", blocks: [
                { t: "lead", text: "Police have called for an ambulance. A man they stopped for speeding and then arrested is having seizure-like episodes in their care." },
                { t: "facts", rows: [
                    ["Patient", "Adult male, under arrest"],
                    ["Arrested for", "Drug-related offences"],
                    ["Police report", "Repeated episodes, arms and legs going stiff"],
                    ["Each episode", "About a minute, recovers in between"]
                ] },
                { t: "pause", key: "first", recap: "Your first thought on the way", mode: "single",
                  q: "On the way there, what is your first thought?",
                  options: [
                      "He may be putting it on to get out of custody.",
                      "Could be real, could be not. I will see when I get there.",
                      "Repeated seizures are an emergency until I have shown otherwise."
                  ],
                  reveal: { label: "What the coroner said", blocks: [
                      { t: "p", text: "The coroner accepted it was reasonable for the crew to suspect a link between the arrest and the episodes." },
                      { t: "p", text: "The coroner also found that the arrest unduly influenced how urgent they judged it to be." }
                  ] }
                }
            ] },
            { title: "On scene", eyebrow: "On scene", heading: "What you find", blocks: [
                { t: "lead", text: "He is fully conscious, alert and talking. You see episodes of muscular rigidity." },
                { t: "facts", rows: [
                    ["Heart rate", "127"],
                    ["Respiratory rate", "28"],
                    ["Blood pressure", "157/82"],
                    ["NEWS2", "5"],
                    ["Tongue biting, incontinence", "None recorded"],
                    ["History", "Previous seizures, no regular medication for them"],
                    ["He tells you", "No drugs today. A stimulant drug yesterday."]
                ] },
                { t: "pause", key: "weight", recap: "Which finding carried most weight", mode: "single",
                  q: "Which of these carries most weight for you?",
                  options: [
                      "He is alert and talking between episodes.",
                      "There is no tongue biting or incontinence.",
                      "A NEWS2 of 5, repeated episodes and recent stimulant use, all together."
                  ],
                  reveal: { label: "What the jury found", blocks: [
                      { t: "p", text: "His condition was not seen as a medical emergency. The jury found the crew were unaware that seizures combined with the drug he had taken were a medical emergency." },
                      { t: "small", text: "The source reports name the drug. It is described in general terms here." }
                  ] }
                }
            ] },
            { title: "The journey", eyebrow: "Leaving scene", heading: "The journey", blocks: [
                { t: "lead", text: "You are a paramedic crewed with a technician. He can walk. It is time to go to hospital." },
                { t: "pause", key: "travel", recap: "How you chose to travel", mode: "single",
                  q: "How do you travel?",
                  options: [
                      "Normal road speed, technician in the back, paramedic driving.",
                      "Normal road speed, paramedic in the back.",
                      "Emergency conditions with a pre-alert, paramedic in the back."
                  ],
                  reveal: { label: "What happened", blocks: [
                      { t: "p", text: "The paramedic drove and the technician travelled with him. There were no blue lights and no pre-alert. He had a further seizure in the ambulance." },
                      { t: "p", text: "His observations improved on the way, which the service said offered some reassurance. He walked into the department." },
                      { t: "p", text: "The ambulance service later concluded that the paramedic should have been in the back with him." }
                  ] }
                }
            ] },
            { title: "What happened", eyebrow: "At hospital", heading: "What happened", blocks: [
                { t: "outcome", paras: [
                    "He was triaged as category three and waited 96 minutes in the waiting room. He was not seen by a doctor until he had a fifth seizure.",
                    "He was moved to a cubicle, where he had a sixth seizure. He died.",
                    "The cause of death was multiple seizures, on a background of a seizure disorder, the drug he had taken and his prescribed medication."
                ] },
                { t: "small", text: "Take a moment before you carry on." }
            ] },
            { title: "The coroner", eyebrow: "The inquest", heading: "What the coroner said", blocks: [
                { t: "numbered", items: [
                    "The crew did not recognise the combination of seizures and the drug as a medical emergency.",
                    "He travelled without blue lights, and the most senior clinician was driving, so was not there to give emergency care.",
                    "The fact that he was under arrest unduly influenced the crew's sense of urgency."
                ] },
                { t: "card", title: "An honest note on the outcome", paras: [
                    "A medical expert told the inquest he was so unwell by the time he reached hospital that earlier treatment there would probably not have saved him.",
                    "Afterwards the ambulance service reviewed its guidance on which clinician travels with the patient, and planned a refresher on the risks of this drug."
                ] }
            ] },
            { title: "Take away", eyebrow: "Take away", heading: "Four things to carry onto your next shift", final: true, blocks: [
                { t: "lessons", items: [
                    ["Bias from circumstances", "Handcuffs, alcohol or a difficult manner change how a patient looks to you. They do not change the physiology."],
                    ["Alert between episodes", "Recovering between seizures tells you it is not one continuous seizure. It does not tell you he is safe."],
                    ["Senior clinician, sickest patient", "If you are worried enough to convey, ask who should be in the back."],
                    ["Improving on the way", "Better numbers during a journey are a snapshot. The story so far still counts."]
                ] }
            ] }
        ]
    },
    /* ===================== CASE 5 ===================== */
    {
        id: "two-assessments",
        code: "LFI-005",
        title: "Two assessments",
        releaseDate: "2027-04-01",
        minutes: 8,
        themes: ["The unwell child", "Listening to parents", "Escalation", "False reassurance"],
        reflectionPrompt: "What will you ask a parent the next time they say their child is not themselves?",
        sources: [
            { label: "Prevention of Future Deaths report, ref 2025-0481", publisher: "Courts and Tribunals Judiciary", href: "https://www.judiciary.uk/prevention-of-future-death-reports/zara-cheesman-prevention-of-future-deaths-report/" }
        ],
        steps: [
            { title: "Introduction", eyebrow: "About 8 minutes", heading: "Two assessments", blocks: [
                { t: "lead", text: "This is a real case, taken from a coroner's Prevention of Future Deaths report. You will see what the crew saw, in the order they saw it, and decide what you would be thinking at each point." },
                { t: "card", title: "How it works", paras: [
                    "There are four pause points. Commit to an answer before you move on. There are no scores, and nobody else sees what you choose.",
                    "Choose what you would honestly think on the day, not the answer you think we are looking for. That is where the value of this lies.",
                    "At the end you can write a short reflection and save it to your CPD Portfolio."
                ] },
                { t: "respect", strong: "This case is about a young person who died, and her parents took part in the inquest.", text: "Her name, the place and the ambulance service have been left out of this case. Please read it with that in mind." }
            ] },
            { title: "The call", eyebrow: "Day three, lunchtime", heading: "The call", blocks: [
                { t: "lead", text: "A family has rung 111 for the second time in two days. 111 has asked for an urgent ambulance." },
                { t: "facts", rows: [
                    ["Patient", "A young person, at home with her parents"],
                    ["Day one", "Vomiting and fever, then headache and tiredness"],
                    ["Day two", "Seen in a children's emergency department. Vomiting bug."],
                    ["Overnight", "Severe headache, which seemed to settle"],
                    ["Today", "Incoherent, confused, incontinent at times, still vomiting"]
                ] },
                { t: "pause", key: "yesterday", recap: "How much weight you gave yesterday's diagnosis", mode: "single",
                  q: "How much weight do you give yesterday's hospital diagnosis?",
                  options: [
                      "A lot. Hospital clinicians examined her yesterday.",
                      "Some. It tells me what she was like yesterday.",
                      "Very little. I have been called because something has changed."
                  ],
                  reveal: { label: "What the inquest found", blocks: [
                      { t: "p", text: "The hospital assessment the day before was thorough and reasonable. Her illness was in its early phase and her symptoms then were non-specific." },
                      { t: "p", text: "The confusion and incontinence came afterwards. They were new." }
                  ] }
                }
            ] },
            { title: "The parents", eyebrow: "At the house", heading: "What her parents tell you", blocks: [
                { t: "lead", text: "Her parents describe clearly what has changed since yesterday, and they tell you they are worried." },
                { t: "pause", key: "parents", recap: "Where the parents' account sat in your assessment", mode: "single",
                  q: "Where does what her parents say sit in your assessment?",
                  options: [
                      "It is useful background. I go on what I find.",
                      "It is a finding in its own right.",
                      "It is the most important thing I have been told so far."
                  ],
                  reveal: { label: "What the coroner found", blocks: [
                      { t: "p", text: "The attending technician did not recognise her new confusion or how unwell she was, even though the family described her symptoms and their concerns clearly." },
                      { t: "p", text: "There was no adequate review of the history of her illness, and no adequate examination." }
                  ] }
                }
            ] },
            { title: "The decision", eyebrow: "Still at the house", heading: "Before you leave", blocks: [
                { t: "lead", text: "You are a technician crew with no registered clinician on scene. You are thinking of leaving her at home." },
                { t: "pause", key: "escalate", recap: "What had to happen before leaving her at home", mode: "single",
                  q: "What has to happen before you do?",
                  options: [
                      "Nothing more, if her observations score low.",
                      "I write down my reasoning carefully.",
                      "I talk it through with a registered clinician."
                  ],
                  reveal: { label: "What the coroner found", blocks: [
                      { t: "p", text: "The crew did not recognise the need to discuss her with a clinician. The wrong physiological scoring system was used." },
                      { t: "p", text: "She was not taken to hospital. The coroner found she should have been." }
                  ] }
                }
            ] },
            { title: "The reassurance", eyebrow: "As you leave", heading: "What you leave behind", blocks: [
                { t: "lead", text: "She has now been assessed twice in two days, and neither assessment has led to admission." },
                { t: "pause", key: "reassure", recap: "What two assessments meant to the family", mode: "single",
                  q: "What does that mean to her parents?",
                  options: [
                      "That she has been checked and they should keep an eye on her.",
                      "That two sets of professionals think it is a bug.",
                      "That calling again would be making a fuss."
                  ],
                  reveal: { label: "What the inquest heard", blocks: [
                      { t: "p", text: "She kept getting worse. Her family were reassured it was a vomiting bug, because she had now had two assessments and neither had led to admission." },
                      { t: "p", text: "A decision to leave someone at home also tells the family how worried they should be." }
                  ] }
                }
            ] },
            { title: "What happened", eyebrow: "The next morning", heading: "What happened", blocks: [
                { t: "outcome", paras: [
                    "Early the next morning she was critically unwell, with swelling of the brain. Ambulance and air ambulance crews came quickly, and she was taken to intensive care.",
                    "She died the following day. The cause was meningococcal meningoencephalitis."
                ] },
                { t: "small", text: "Take a moment before you carry on." }
            ] },
            { title: "The coroner", eyebrow: "The inquest", heading: "What the coroner said", blocks: [
                { t: "lead", text: "The coroner found that if she had been admitted on the day the ambulance crew attended, she would probably have survived. The conclusion recorded that her death was contributed to by neglect." },
                { t: "numbered", items: [
                    "The assessment of a child was very limited, the wrong physiological scoring system was relied on, and she was not conveyed.",
                    "Senior clinical staff were not auditing and monitoring front-line staff enough to know that key guidelines were understood and followed.",
                    "Front-line staff had too little training on assessing unwell children and young people."
                ] },
                { t: "card", title: "What the guideline already said", paras: [
                    "The coroner pointed to three things the service's own guideline for children and young people covers: the importance of listening to parents, the scoring systems to use in children, and the significance of a change in a child's mental state."
                ] }
            ] },
            { title: "Take away", eyebrow: "Take away", heading: "Four things to carry onto your next shift", final: true, blocks: [
                { t: "lessons", items: [
                    ["Change is the finding", "New confusion in a child is a red flag by itself, whatever the observations say."],
                    ["Listen to parents", "They know what normal looks like. When they say she is not herself, that is clinical information."],
                    ["Know when you must ask", "If your role or your guideline says to get advice before leaving a child at home, get it every time."],
                    ["Reassurance travels", "A family told twice that it is nothing will wait longer before calling a third time."]
                ] }
            ] }
        ]
    },
    /* ===================== CASE 6 ===================== */
    {
        id: "she-said-no",
        code: "LFI-006",
        title: "She said no",
        releaseDate: "2027-05-01",
        minutes: 8,
        themes: ["Mental capacity", "Deciding alone", "Communication between services", "Safety-netting"],
        reflectionPrompt: "How will you test whether a patient is weighing the information, the next time someone refuses?",
        sources: [
            { label: "Prevention of Future Deaths report, ref 2025-0416", publisher: "Courts and Tribunals Judiciary", href: "https://www.judiciary.uk/prevention-of-future-death-reports/tracey-ostler-prevention-of-future-deaths-report/" }
        ],
        steps: [
            { title: "Introduction", eyebrow: "About 8 minutes", heading: "She said no", blocks: [
                { t: "lead", text: "This is a real case, taken from a coroner's Prevention of Future Deaths report. You will see what the crew saw, in the order they saw it, and decide what you would be thinking at each point." },
                { t: "card", title: "Before you start", paras: [
                    "This case involves an overdose and a death. If today is not the day for it, leave it and come back another time.",
                    "There are three pause points, no scores, and nobody else sees what you choose.",
                    "Choose what you would honestly think on the day, not the answer you think we are looking for. That is where the value of this lies.",
                    "At the end you can save a short reflection to your CPD Portfolio."
                ] },
                { t: "respect", strong: "A real person died, and her family took part in the inquest.", text: "Her name, the place and the organisations involved have been left out of this case. Please read it with that in mind." }
            ] },
            { title: "The call", eyebrow: "Early afternoon", heading: "The call", blocks: [
                { t: "lead", text: "Police are doing a welfare check and an ambulance has been called." },
                { t: "facts", rows: [
                    ["Patient", "Adult woman, at home"],
                    ["This morning", "Assessed in hospital and allowed home at noon"],
                    ["13:08", "Rang the hospital, very upset, threatening an overdose"],
                    ["Police found", "Her in bed, with empty medicine packaging"],
                    ["She says", "She has taken them"],
                    ["Hospital", "She refuses to go"]
                ] }
            ] },
            { title: "Capacity", eyebrow: "On scene", heading: "The refusal", blocks: [
                { t: "lead", text: "She is refusing hospital. She will not discuss why she wants to die." },
                { t: "pause", key: "weigh", recap: "What you still needed to know", mode: "single",
                  q: "She has told you her decision. What do you still need to know?",
                  options: [
                      "Nothing more. She understands the risk and she has refused.",
                      "Whether she can take in the risks and say them back to me.",
                      "How she is weighing it. I need to hear her reasoning."
                  ],
                  reveal: { label: "What the coroner found", blocks: [
                      { t: "p", text: "The attending paramedic recorded that she would not discuss her reasons. A senior paramedic who reviewed the record thought this showed an appropriate assessment." },
                      { t: "p", text: "The coroner disagreed. Without her explaining her reasoning, she had not shown how she was weighing the information, so the capacity assessment could not be completed." }
                  ] }
                }
            ] },
            { title: "Deciding", eyebrow: "Still on scene", heading: "Whose call is it?", blocks: [
                { t: "lead", text: "Her life is at risk and she is saying no. You have not met her before and know nothing of her history." },
                { t: "pause", key: "alone", recap: "Whether this was a decision to make alone", mode: "single",
                  q: "Is this a decision you make by yourself?",
                  options: [
                      "Yes. Capacity is assessed by the clinician in the room.",
                      "I would like advice, but it is still my call.",
                      "No. I get clinical advice before I conclude she has capacity."
                  ],
                  reveal: { label: "What the inquest heard", blocks: [
                      { t: "p", text: "The service's policy called for collaborative decisions in life-threatening circumstances. The crew decided she had capacity without clinical advice." },
                      { t: "p", text: "They did not know she had a severe, long-standing mental health diagnosis, or how it could affect her ability to make decisions in a crisis." },
                      { t: "p", text: "The psychiatric evidence was that she was likely to have lacked capacity." }
                  ] }
                }
            ] },
            { title: "The phone call", eyebrow: "Before leaving", heading: "The phone call", blocks: [
                { t: "lead", text: "You ring her community mental health team for safety-netting advice." },
                { t: "pause", key: "tell", recap: "The one thing the mental health team needed to hear", mode: "single",
                  q: "What is the one thing they must hear from you?",
                  options: [
                      "How she is presenting right now.",
                      "That I have assessed her as having capacity.",
                      "That she says she has taken an overdose and I am about to leave her at home."
                  ],
                  reveal: { label: "What happened", blocks: [
                      { t: "p", text: "The crew did not tell the team they intended to leave her at home. The team did not tell the crew that her condition might affect her capacity to refuse." },
                      { t: "p", text: "The crew left at 15:00. At 16:12 her care coordinator rang her about something else, got no answer, assumed she was in hospital and took no further action." }
                  ] }
                }
            ] },
            { title: "What happened", eyebrow: "The next day", heading: "What happened", blocks: [
                { t: "outcome", paras: [
                    "She was found unconscious at home the next day and taken to hospital. She died there the day after, despite appropriate treatment.",
                    "The coroner found that if she had reached hospital before 20:00 on the day the crew attended, she would have had effective treatment and would not have died."
                ] },
                { t: "small", text: "Take a moment before you carry on." }
            ] },
            { title: "The coroner", eyebrow: "The inquest", heading: "What the coroner said", blocks: [
                { t: "numbered", items: [
                    "The capacity assessment was not adequate, because it did not establish whether she could weigh the information.",
                    "The crew did not follow the policy on collaborative decisions when life is at risk, and did not seek clinical advice.",
                    "Nobody was told that she was being left at home in a life-threatening position.",
                    "The coroner was concerned that paramedics' training in capacity assessment, as students and afterwards, was inadequate."
                ] },
                { t: "card", title: "The system around the crew", paras: [
                    "She was well known to mental health services and often needed an ambulance. There was no joint plan telling front-line crews who she was, how her condition affected her decisions, or who to ring.",
                    "The coroner found that the failure of communication between mental health and ambulance services contributed to her death."
                ] },
                { t: "small", text: "If this case has stirred something up for you, talk to someone you trust or use your employer's or university's staff support." }
            ] },
            { title: "Take away", eyebrow: "Take away", heading: "Four things to carry onto your next shift", final: true, blocks: [
                { t: "lessons", items: [
                    ["Weighing is the hard part", "Understanding and remembering are easy to test. Weighing needs her reasoning. If she will not give it, you have not finished."],
                    ["Do not decide alone", "When a refusal could cost a life, get clinical advice before you conclude there is capacity."],
                    ["Say the plan out loud", "When you ring another service, tell them what you are about to do. It is the part they most need to hear."],
                    ["Ask what is known", "A patient known to services has a history someone can tell you. Ask for it."]
                ] }
            ] }
        ]
    },
    /* ===================== CASE 7 ===================== */
    {
        id: "no-red-flags",
        code: "LFI-007",
        title: "No red flags",
        releaseDate: "2027-06-01",
        minutes: 7,
        themes: ["Atypical presentation", "Past medical history", "False reassurance", "Repeat callers"],
        reflectionPrompt: "Which of your patients' histories should lower your threshold, whatever you find on the day?",
        sources: [
            { label: "Prevention of Future Deaths report, ref 2025-0339", publisher: "Courts and Tribunals Judiciary", href: "https://www.judiciary.uk/prevention-of-future-death-reports/david-gifford-prevention-of-future-deaths-report/" }
        ],
        steps: [
            { title: "Introduction", eyebrow: "About 7 minutes", heading: "No red flags", blocks: [
                { t: "lead", text: "This is a real case, taken from a coroner's Prevention of Future Deaths report. You will see what the crew knew, in the order they knew it, and decide what you would be thinking at each point." },
                { t: "card", title: "How it works", paras: [
                    "There are three pause points. Commit to an answer before you move on. There are no scores, and nobody else sees what you choose.",
                    "Choose what you would honestly think on the day, not the answer you think we are looking for. That is where the value of this lies.",
                    "At the end you can write a short reflection and save it to your CPD Portfolio."
                ] },
                { t: "respect", strong: "A real person died, and his family took part in the inquest.", text: "His name, the place and the ambulance service have been left out of this case. Please read it with that in mind." }
            ] },
            { title: "The call", eyebrow: "Evening", heading: "The call", blocks: [
                { t: "lead", text: "A man rang 999 this afternoon. You reach him in the evening." },
                { t: "facts", rows: [
                    ["Patient", "Adult male, at home"],
                    ["Complaint", "Right-sided neck pain, spreading down his back to his flank"],
                    ["How long", "About three months"]
                ] },
                { t: "pause", key: "first", recap: "Your first thought", mode: "single",
                  q: "What is your first thought?",
                  options: [
                      "Musculoskeletal. It has been going on for months.",
                      "Long-standing pain, so why has he rung 999 today?",
                      "I want his medical history before I think anything."
                  ],
                  reveal: { label: "His history", blocks: [
                      { t: "list", items: [
                          "A previous aortic dissection, first operated on years ago",
                          "Multiple aortic aneurysms",
                          "Several further operations to stent and graft the aorta",
                          "Heart failure"
                      ] }
                  ] }
                }
            ] },
            { title: "The picture", eyebrow: "On scene", heading: "Not the textbook picture", blocks: [
                { t: "lead", text: "The coroner's concern was about patients who do not show the classic signs of an aortic emergency. Assume that is what you see." },
                { t: "small", text: "The coroner's report does not record what the crew found on examination, so no findings are given here." },
                { t: "pause", key: "flags", recap: "What the absence of red flags told you", mode: "single",
                  q: "What does the absence of red flags tell you?",
                  options: [
                      "That an aortic cause is unlikely.",
                      "Less than I would like. Not everyone presents classically.",
                      "With his history, almost nothing."
                  ],
                  reveal: { label: "What the coroner said", blocks: [
                      { t: "p", text: "Training concentrates on the classic signs and symptoms. Some patients do not present that way, and a crew that does not see the classic picture may be wrongly reassured." },
                      { t: "p", text: "Where a patient has an extensive aortic history, the coroner said, aortic disease should be considered." }
                  ] }
                }
            ] },
            { title: "The plan", eyebrow: "Still on scene", heading: "Already being looked into", blocks: [
                { t: "lead", text: "He has seen his GP surgery several times in recent weeks, and has been referred for investigations." },
                { t: "pause", key: "threshold", recap: "Whether the GP visits changed your threshold", mode: "single",
                  q: "Does that change your threshold for taking him in?",
                  options: [
                      "Yes. He is already in the system.",
                      "No. Tonight's call is a new event.",
                      "It lowers it. Repeated contacts mean this is not settling."
                  ],
                  reveal: { label: "What happened", blocks: [
                      { t: "p", text: "After assessing him, the crew did not think he needed to go to hospital. They gave worsening advice and left." },
                      { t: "p", text: "Later that evening he rang 999 again." }
                  ] }
                }
            ] },
            { title: "What happened", eyebrow: "The early hours", heading: "What happened", blocks: [
                { t: "outcome", paras: [
                    "A second ambulance reached him in the early hours and took him to hospital. He was transferred to another hospital, where he lost cardiac output while still on the trolley. He died.",
                    "The cause was a ruptured aortic aneurysm. One of his stents had fractured and begun to leak at some point in the weeks before."
                ] },
                { t: "small", text: "Take a moment before you carry on." }
            ] },
            { title: "The coroner", eyebrow: "The inquest", heading: "What the coroner said", blocks: [
                { t: "lead", text: "The inquest recorded natural causes. The coroner wrote to the national body for ambulance chief executives, describing this as a national issue." },
                { t: "numbered", items: [
                    "Training focuses on the classic signs of an aortic aneurysm. Patients who present differently are hard to recognise.",
                    "Ambulance staff had not had training or education on vascular emergencies for a long time.",
                    "National guidelines mention patients without the traditional red flags, but give no further guidance on them."
                ] },
                { t: "card", title: "An honest note on the outcome", paras: [
                    "It was unclear when the stent fractured or how long it had been leaking. The report makes no finding that going to hospital earlier that evening would have saved him."
                ] }
            ] },
            { title: "Take away", eyebrow: "Take away", heading: "Four things to carry onto your next shift", final: true, blocks: [
                { t: "lessons", items: [
                    ["History outweighs absence", "A missing sign is weak evidence. A past dissection and repaired aneurysms are strong evidence."],
                    ["Atypical is common", "For some conditions, the textbook picture is only one of the ways people present."],
                    ["Under investigation is not a diagnosis", "Pending tests mean nobody knows yet. They do not make tonight safer."],
                    ["Why today?", "When someone with months of pain dials 999, find out what changed."]
                ] }
            ] }
        ]
    }
];
