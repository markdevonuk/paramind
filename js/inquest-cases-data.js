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
    }
];
