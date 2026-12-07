/* ============================================================
   Paramind — Study Plan content (data only, no logic)
   Used by study-plan-new.html.

   IMPORTANT: every step "id" is permanent. Members' ticks are
   saved against these ids. Never change or reuse an id once the
   page is in use. To retire a step, delete it; to add one, give
   it a new id. Wording, minutes and order can change freely.

   CONTENT POLICY: recognition, interpretation and understanding
   only. No drug names, doses, treatment protocols or clinical
   management guidance. Refer to JRCALC for all clinical guidance.
   ============================================================ */

window.STUDY_PLAN = {
 "version": 1,
 "tools": {
  "On Placement": {
   "href": "placement-year-1.html",
   "where": "Learn › On Placement › First year",
   "how": "Open the lesson or advice page with this title and read it through.",
   "done": "you have read it to the end."
  },
  "Flash Cards": {
   "href": "flashcards.html",
   "where": "Learn › Flash Cards",
   "how": "Choose the deck named in this step. Cards come in sessions of 20. Read the question and options, tap to reveal the answer and the reason, then rate yourself: No idea, Kind of or Got it. Cards you rate low come back sooner.",
   "done": "you have done what the step says. One session is 20 cards."
  },
  "Chat": {
   "href": "chat.html",
   "where": "Learn › Chat",
   "how": "Type your question in your own words, as you would ask a tutor. Ask a follow-up if the first answer is not clear.",
   "done": "you could explain the answer to a classmate."
  },
  "Readiness Score": {
   "href": "readiness.html",
   "where": "Reflect › Readiness Score",
   "how": "Choose your level, then answer the timed questions. You have 15 seconds for each. You get a score and a breakdown by clinical area.",
   "done": "you have your score. Make a note of it."
  },
  "Scenarios": {
   "href": "scenarios.html",
   "where": "Practise › Scenarios",
   "how": "Pick an incident from the Dispatcher Screen and choose the difficulty level named in the step (Student, if the step does not name one). Work through Dispatch, En Route, On Scene and Handover, submit your working impression, then read the feedback.",
   "done": "you have finished the number of incidents in the step and read the feedback for each."
  },
  "A&P Connections": {
   "href": "connections.html",
   "where": "Learn › A&P Connections",
   "how": "Choose a body system, then pick a question from the list. Read the explanation. Tap Make it simpler or Go deeper to change the depth.",
   "done": "you could repeat each answer in a sentence."
  },
  "Differentials": {
   "href": "differentials.html",
   "where": "Practise › Differentials",
   "how": "Fill in the chief complaint, history and vital signs, then tap Get Guidance. Change the vital signs and run it again to see what moves.",
   "done": "you have done what the step says."
  },
  "Debrief Your Calls": {
   "href": "after-the-call.html",
   "where": "Reflect › Debrief Your Calls",
   "how": "Choose Speak it or Write it and describe the call, with no patient details. You are asked about your thinking and get a written debrief, kept with your CPD records.",
   "done": "you have a finished debrief for one call."
  },
  "ECG Tool": {
   "href": "ecg-monitor.html",
   "where": "Learn › ECG Tool",
   "how": "Find the rhythm in the list. Watch it on the monitor, open the 12-lead and read How to read it. Where a step says assess, tap Assess this rhythm and answer the ROIS questions: Rate, Rhythm, Origin, Intervals, ST and T.",
   "done": "you have done this for every rhythm in the step."
  },
  "History Taking": {
   "href": "history-taking.html",
   "where": "Learn › History Taking",
   "how": "Open the presentation or framework named in this step. For a presentation, read what to ask and why, the red flags, the pitfalls and how to document, then take the quick check. Passing it marks the presentation as learned.",
   "done": "a presentation shows as learned, or you have read the framework to the end."
  },
  "Clue Hunt": {
   "href": "cluehunt.html",
   "where": "Practise › Clue Hunt Game",
   "how": "Tap areas of the illustrated patient to find clues, then choose your working impression. Read the explanation of what gave it away.",
   "done": "you have finished the number of cases in the step."
  },
  "OSCE Practice": {
   "href": "osce-practice.html",
   "where": "Practise › OSCE Practice",
   "how": "Choose the system named in this step. Study Mode opens up every item to learn at your own pace. Examiner Mode lets you tick what you covered and grade each section.",
   "done": "you have worked through the sections named in the step."
  },
  "Short Answer Practice": {
   "href": "short-answer.html",
   "where": "Practise › Short Answer Practice",
   "how": "Choose the category and level named in this step. Read the case and type your answer in your own words. It is marked for you, then you see a model answer.",
   "done": "you have had the number of cases in the step marked and read each model answer."
  },
  "ePCR Practice": {
   "href": "practice-epcrs.html",
   "where": "Practise › ePCR Practice",
   "how": "Role-play a call out loud with a colleague. The app listens and writes it up. Compare the write-up with what you meant to record.",
   "done": "you have read the write-up and spotted one thing you would record better."
  },
  "ATMIST/SBAR": {
   "href": "atmist.html",
   "where": "Practise › ATMIST/SBAR",
   "how": "Choose the handover format and pre-alert type, fill in each part of the form, then say the finished pre-alert out loud as if you were on the radio.",
   "done": "you can give each one without reading it."
  },
  "Understanding Bones": {
   "href": "bone-lab.html",
   "where": "Learn › Understanding Bones",
   "how": "Take the tour the first time. Tap landmarks on the skeleton to learn them. Identify asks you to find a named bone. Fracture Finder gives you a patient and asks you to tap the injured bone.",
   "done": "you have done what the step says."
  },
  "Major Incident Training": {
   "href": "major-incident.html",
   "where": "Practise › Major Incident Training",
   "how": "Choose Ten Second Triage, then Guided (with hints) or Hard Mode (no hints). Give each casualty a priority before the timer cuts off, then read the Incident Debrief.",
   "done": "you have finished the number of incidents in the step and read each debrief."
  },
  "Cardiac Arrest Simulator": {
   "href": "arrest-scenarios.html",
   "where": "Practise › Cardiac Arrest Simulator",
   "how": "Tap Show me how to use this first if the tool is new to you. Choose the scenario type in the step, start it, and pick each action or assessment as the clock runs. Read the summary and debrief at the end.",
   "done": "you have finished the scenario and read the debrief."
  },
  "CPD Portfolio": {
   "href": "cpd.html",
   "where": "Reflect › CPD Portfolio",
   "how": "The Activity Log shows your hours and sessions for each tool. Certificates shows what you have earned. Export CPD Report makes a PDF.",
   "done": "you have done what the step says."
  },
  "Checkpoint quiz": {
   "href": "",
   "where": "At the end of each block",
   "how": "Answer the questions on this block. The pass mark is 70% and you can retake it as often as you like. Your result is saved to your CPD records.",
   "done": "you have passed the quiz.",
   "comingSoon": true
  },
  "Understanding Bloods": {
   "href": "blood-lab.html",
   "where": "Learn › Understanding Bloods",
   "how": "Choose Learn Mode and open the group or marker named in this step. Read what it is, what high and low values mean and why it matters on the road, and use Play with values to see a result change. Test Yourself gives you a clinical scenario with blood results to interpret.",
   "done": "you have done what the step says and could explain each marker in a sentence."
  },
  "Understanding Drugs": {
   "href": "drugs.html",
   "where": "Learn › Understanding Drugs",
   "how": "Browse by body system and open the group named in this step. For each medicine, read what it does, why a patient would be taking it and what is important to know on scene. This tool is for recognising what a patient takes and what that tells you about them.",
   "done": "you could say why a patient might be taking each medicine in the group."
  },
  "Lessons from Inquests": {
   "href": "lessons-from-inquests.html",
   "where": "Reflect › Lessons from Inquests",
   "how": "Open this month’s case, or one of the earlier cases. Each is a real case from a coroner’s report. Read it through, and at each pause point type what you would do before you read on, then tap Commit my answer. At the end, write a few sentences of reflection and save it.",
   "done": "you have finished the case and saved your reflection to your CPD Portfolio."
  },
  "Interview Prep": {
   "href": "interview.html",
   "where": "Practise › Interview Prep",
   "how": "Choose the interview type and the category named in this step. Answer each question as you would in the room. You get feedback on every answer and a model answer to compare. Hot Seat Mode adds a two-minute timer.",
   "done": "you have answered the number of questions in the step and read the feedback on each."
  }
 },
 "paths": [
  {
   "id": "y1",
   "badge": "1",
   "name": "Year 1",
   "tag": "Foundations and first placements",
   "welcome": {
    "lead": "Choosing a plan in your first year is one of the best decisions you can make. Most students dip in and out of their revision. You have decided to do it properly, and that will show.",
    "tips": [
     "Start with the block your course is teaching right now, so the plan backs up your lectures.",
     "Aim for three or four steps a week. Twenty minutes after a lecture or a shift is enough.",
     "Use your placements. Debriefing one call a week turns what you saw into something you keep."
    ],
    "video": "videos/study-plan-y1.mp4",
    "poster": "videos/study-plan-y1.jpg"
   },
   "blocks": [
    {
     "id": "y1_feet",
     "title": "Finding your feet",
     "when": "Suggested: weeks 1 to 4",
     "weeks": [
      {
       "title": "Week 1 · Know the job",
       "steps": [
        {
         "id": "y1_feet_w1_place1",
         "tool": "On Placement",
         "text": "The job in your head",
         "mins": 15
        },
        {
         "id": "y1_feet_w1_place2",
         "tool": "On Placement",
         "text": "Before your shift",
         "mins": 10
        },
        {
         "id": "y1_feet_w1_ready1",
         "tool": "Readiness Score",
         "text": "Take your baseline at Student Paramedic level and note the score",
         "mins": 10
        }
       ]
      },
      {
       "title": "Week 2 · Learn the language",
       "steps": [
        {
         "id": "y1_feet_w2_fc1",
         "tool": "Flash Cards",
         "text": "Medical Terminology deck: first session of 20 cards",
         "mins": 15
        },
        {
         "id": "y1_feet_w2_fc2",
         "tool": "Flash Cards",
         "text": "Medical Terminology deck: two more sessions",
         "mins": 30,
         "target": true
        },
        {
         "id": "y1_feet_w2_chat1",
         "tool": "Chat",
         "text": "Ask about three terms you did not know",
         "mins": 15
        }
       ]
      },
      {
       "title": "Week 3 · Read the scene",
       "steps": [
        {
         "id": "y1_feet_w3_place3",
         "tool": "On Placement",
         "text": "Reading the scene",
         "mins": 15
        },
        {
         "id": "y1_feet_w3_place4",
         "tool": "On Placement",
         "text": "Your first impression",
         "mins": 15
        },
        {
         "id": "y1_feet_w3_place5",
         "tool": "On Placement",
         "text": "Your first few shifts",
         "mins": 10
        },
        {
         "id": "y1_feet_w3_scen1",
         "tool": "Scenarios",
         "text": "Run one Common incident at Student level, to see how a call flows",
         "mins": 25
        }
       ]
      },
      {
       "title": "Week 4 · Settle in",
       "steps": [
        {
         "id": "y1_feet_w4_place6",
         "tool": "On Placement",
         "text": "Asking questions without feeling daft",
         "mins": 10
        },
        {
         "id": "y1_feet_w4_place7",
         "tool": "On Placement",
         "text": "When a job gets to you",
         "mins": 10
        },
        {
         "id": "y1_feet_w4_fc3",
         "tool": "Flash Cards",
         "text": "Medical Terminology deck: finish a session with 80% or more",
         "mins": 20,
         "target": true
        },
        {
         "id": "y1_feet_w4_scen2",
         "tool": "Scenarios",
         "text": "Complete 2 more Common incidents at Student level",
         "mins": 45,
         "target": true
        },
        {
         "id": "y1_feet_w4_chat2",
         "tool": "Chat",
         "text": "Ask one question from this week’s lectures",
         "mins": 10
        },
        {
         "id": "y1_feet_w4_check1",
         "quiz": "y1_feet",
         "tool": "Checkpoint quiz",
         "text": "15 questions on the job, the scene and medical terms",
         "mins": 15
        },
        {
         "id": "y1_feet_w4_cpd1",
         "tool": "CPD Portfolio",
         "text": "Open your Activity Log and see your first month",
         "mins": 10
        }
       ]
      }
     ]
    },
    {
     "id": "y1_survey",
     "title": "The primary survey",
     "when": "Suggested: weeks 5 to 8",
     "weeks": [
      {
       "title": "Week 1 · ABCDE",
       "steps": [
        {
         "id": "y1_survey_w1_place1",
         "tool": "On Placement",
         "text": "ABCDE — but actually",
         "mins": 15
        },
        {
         "id": "y1_survey_w1_fc1",
         "tool": "Flash Cards",
         "text": "Assessment Frameworks deck: first session",
         "mins": 15
        },
        {
         "id": "y1_survey_w1_scen1",
         "tool": "Scenarios",
         "text": "Complete 2 incidents, saying your primary survey out loud",
         "mins": 45,
         "target": true
        }
       ]
      },
      {
       "title": "Week 2 · Vital signs",
       "steps": [
        {
         "id": "y1_survey_w2_place2",
         "tool": "On Placement",
         "text": "The vital signs story",
         "mins": 15
        },
        {
         "id": "y1_survey_w2_fc2",
         "tool": "Flash Cards",
         "text": "Clinical Signs & Symptoms deck: first session",
         "mins": 15
        },
        {
         "id": "y1_survey_w2_ap1",
         "tool": "A&P Connections",
         "text": "Pick two questions about why vital signs change",
         "mins": 20
        },
        {
         "id": "y1_survey_w2_fc3",
         "tool": "Flash Cards",
         "text": "Assessment Frameworks deck: two more sessions",
         "mins": 30,
         "target": true
        }
       ]
      },
      {
       "title": "Week 3 · Put it together",
       "steps": [
        {
         "id": "y1_survey_w3_scen2",
         "tool": "Scenarios",
         "text": "Complete 3 incidents from different categories",
         "mins": 70,
         "target": true
        },
        {
         "id": "y1_survey_w3_diff1",
         "tool": "Differentials",
         "text": "Enter one patient from a scenario and read the guidance",
         "mins": 15
        },
        {
         "id": "y1_survey_w3_chat1",
         "tool": "Chat",
         "text": "Ask about one observation that confused you",
         "mins": 10
        }
       ]
      },
      {
       "title": "Week 4 · Prove it",
       "steps": [
        {
         "id": "y1_survey_w4_fc4",
         "tool": "Flash Cards",
         "text": "Assessment Frameworks deck: finish a session with 80% or more",
         "mins": 20,
         "target": true
        },
        {
         "id": "y1_survey_w4_fc5",
         "tool": "Flash Cards",
         "text": "Clinical Signs & Symptoms deck: two more sessions",
         "mins": 30,
         "target": true
        },
        {
         "id": "y1_survey_w4_scen3",
         "tool": "Scenarios",
         "text": "Complete 2 incidents and give your reasoning with each working impression",
         "mins": 45,
         "target": true
        },
        {
         "id": "y1_survey_w4_debrief1",
         "tool": "Debrief Your Calls",
         "text": "Debrief one call from placement or a scenario",
         "mins": 20
        },
        {
         "id": "y1_survey_w4_check1",
         "quiz": "y1_survey",
         "tool": "Checkpoint quiz",
         "text": "15 questions on the primary survey and vital signs",
         "mins": 15
        }
       ]
      }
     ]
    },
    {
     "id": "y1_heart",
     "title": "Heart and circulation",
     "when": "Suggested: weeks 9 to 14",
     "weeks": [
      {
       "title": "Week 1 · Learn the pump",
       "steps": [
        {
         "id": "y1_heart_w1_fc1",
         "tool": "Flash Cards",
         "text": "Cardiovascular A&P deck: first session, then two more",
         "mins": 40,
         "target": true
        },
        {
         "id": "y1_heart_w1_ap1",
         "tool": "A&P Connections",
         "text": "Pick three questions about the heart and circulation",
         "mins": 20
        },
        {
         "id": "y1_heart_w1_ecg1",
         "tool": "ECG Tool",
         "text": "Normal sinus rhythm: monitor, 12-lead and Heart view, then How to read it",
         "mins": 20
        }
       ]
      },
      {
       "title": "Week 2 · Learn the rhythms",
       "steps": [
        {
         "id": "y1_heart_w2_ecg2",
         "tool": "ECG Tool",
         "text": "Assess sinus bradycardia, sinus tachycardia and sinus arrhythmia",
         "mins": 30,
         "target": true
        },
        {
         "id": "y1_heart_w2_fc2",
         "tool": "Flash Cards",
         "text": "ECG Features deck: first session",
         "mins": 15
        },
        {
         "id": "y1_heart_w2_fc3",
         "tool": "Flash Cards",
         "text": "Cardiovascular A&P deck: a session on the cards you missed",
         "mins": 15
        }
       ]
      },
      {
       "title": "Week 3 · Learn the history",
       "steps": [
        {
         "id": "y1_heart_w3_ht1",
         "tool": "History Taking",
         "text": "Chest pain, including red flags and pitfalls",
         "mins": 25
        },
        {
         "id": "y1_heart_w3_ht2",
         "tool": "History Taking",
         "text": "Palpitations",
         "mins": 20
        },
        {
         "id": "y1_heart_w3_ht3",
         "tool": "History Taking",
         "text": "Fall or collapse",
         "mins": 20
        }
       ]
      },
      {
       "title": "Week 4 · Practise",
       "steps": [
        {
         "id": "y1_heart_w4_scen1",
         "tool": "Scenarios",
         "text": "Complete 3 cardiac incidents",
         "mins": 70,
         "target": true
        },
        {
         "id": "y1_heart_w4_clue1",
         "tool": "Clue Hunt",
         "text": "Solve the easy case “Chest pain”",
         "mins": 10
        },
        {
         "id": "y1_heart_w4_osce1",
         "tool": "OSCE Practice",
         "text": "Cardiovascular in Study Mode: History Taking and Examination sections",
         "mins": 30
        }
       ]
      },
      {
       "title": "Week 5 · Practise harder",
       "steps": [
        {
         "id": "y1_heart_w5_ecg3",
         "tool": "ECG Tool",
         "text": "Assess atrial fibrillation and atrial flutter",
         "mins": 25,
         "target": true
        },
        {
         "id": "y1_heart_w5_sa1",
         "tool": "Short Answer Practice",
         "text": "Complete 3 cardiovascular cases, Introduction level",
         "mins": 45,
         "target": true
        },
        {
         "id": "y1_heart_w5_scen2",
         "tool": "Scenarios",
         "text": "Complete 3 more cardiac incidents",
         "mins": 70,
         "target": true
        },
        {
         "id": "y1_heart_w5_diff1",
         "tool": "Differentials",
         "text": "Chest pain with three different sets of vital signs",
         "mins": 15
        }
       ]
      },
      {
       "title": "Week 6 · Prove it",
       "steps": [
        {
         "id": "y1_heart_w6_fc4",
         "tool": "Flash Cards",
         "text": "Cardiovascular A&P deck: finish a session with 80% or more",
         "mins": 20,
         "target": true
        },
        {
         "id": "y1_heart_w6_check1",
         "quiz": "y1_heart",
         "tool": "Checkpoint quiz",
         "text": "15 questions on heart and circulation",
         "mins": 15
        },
        {
         "id": "y1_heart_w6_debrief1",
         "tool": "Debrief Your Calls",
         "text": "Debrief one cardiac call from placement",
         "mins": 20
        },
        {
         "id": "y1_heart_w6_cpd1",
         "tool": "CPD Portfolio",
         "text": "Check this block’s sessions show in your Activity Log",
         "mins": 10
        }
       ]
      }
     ]
    },
    {
     "id": "y1_breathing",
     "title": "Breathing",
     "when": "Suggested: weeks 15 to 20",
     "weeks": [
      {
       "title": "Week 1 · Learn the lungs",
       "steps": [
        {
         "id": "y1_breathing_w1_fc1",
         "tool": "Flash Cards",
         "text": "Respiratory A&P deck: first session, then two more",
         "mins": 45,
         "target": true
        },
        {
         "id": "y1_breathing_w1_ap1",
         "tool": "A&P Connections",
         "text": "Pick three questions about breathing",
         "mins": 20
        }
       ]
      },
      {
       "title": "Week 2 · Learn the signs",
       "steps": [
        {
         "id": "y1_breathing_w2_clue1",
         "tool": "Clue Hunt",
         "text": "Solve the easy case “Difficulty in breathing”, listening to the breath sounds",
         "mins": 15
        },
        {
         "id": "y1_breathing_w2_osce1",
         "tool": "OSCE Practice",
         "text": "Respiratory in Study Mode: Examination section",
         "mins": 30
        },
        {
         "id": "y1_breathing_w2_fc2",
         "tool": "Flash Cards",
         "text": "Clinical Signs & Symptoms deck: one session",
         "mins": 15
        }
       ]
      },
      {
       "title": "Week 3 · Learn the history",
       "steps": [
        {
         "id": "y1_breathing_w3_ht1",
         "tool": "History Taking",
         "text": "Breathing difficulty",
         "mins": 25
        },
        {
         "id": "y1_breathing_w3_ht2",
         "tool": "History Taking",
         "text": "Allergic reaction",
         "mins": 20
        },
        {
         "id": "y1_breathing_w3_chat1",
         "tool": "Chat",
         "text": "Ask about two causes of breathlessness you mix up",
         "mins": 10
        }
       ]
      },
      {
       "title": "Week 4 · Practise",
       "steps": [
        {
         "id": "y1_breathing_w4_scen1",
         "tool": "Scenarios",
         "text": "Complete 3 respiratory incidents",
         "mins": 70,
         "target": true
        },
        {
         "id": "y1_breathing_w4_diff1",
         "tool": "Differentials",
         "text": "Breathlessness with three different sets of vital signs",
         "mins": 15
        },
        {
         "id": "y1_breathing_w4_clue2",
         "tool": "Clue Hunt",
         "text": "Solve the easy cases “Cough and breathlessness” and “Worsening breathlessness”",
         "mins": 20,
         "target": true
        }
       ]
      },
      {
       "title": "Week 5 · Practise harder",
       "steps": [
        {
         "id": "y1_breathing_w5_sa1",
         "tool": "Short Answer Practice",
         "text": "Complete 3 respiratory cases, Introduction level",
         "mins": 45,
         "target": true
        },
        {
         "id": "y1_breathing_w5_scen2",
         "tool": "Scenarios",
         "text": "Complete 3 more respiratory incidents",
         "mins": 70,
         "target": true
        }
       ]
      },
      {
       "title": "Week 6 · Prove it",
       "steps": [
        {
         "id": "y1_breathing_w6_fc3",
         "tool": "Flash Cards",
         "text": "Respiratory A&P deck: finish a session with 80% or more",
         "mins": 20,
         "target": true
        },
        {
         "id": "y1_breathing_w6_check1",
         "quiz": "y1_breathing",
         "tool": "Checkpoint quiz",
         "text": "15 questions on breathing",
         "mins": 15
        },
        {
         "id": "y1_breathing_w6_debrief1",
         "tool": "Debrief Your Calls",
         "text": "Debrief one call with a breathless patient",
         "mins": 20
        },
        {
         "id": "y1_breathing_w6_cpd1",
         "tool": "CPD Portfolio",
         "text": "Check this block’s sessions show in your Activity Log",
         "mins": 10
        }
       ]
      }
     ]
    },
    {
     "id": "y1_talking",
     "title": "Talking and handing over",
     "when": "Suggested: weeks 21 to 26",
     "weeks": [
      {
       "title": "Week 1 · The questions",
       "steps": [
        {
         "id": "y1_talking_w1_place1",
         "tool": "On Placement",
         "text": "SAMPLE done properly",
         "mins": 15
        },
        {
         "id": "y1_talking_w1_ht1",
         "tool": "History Taking",
         "text": "Medical model",
         "mins": 20
        },
        {
         "id": "y1_talking_w1_ht2",
         "tool": "History Taking",
         "text": "SOCRATES",
         "mins": 15
        },
        {
         "id": "y1_talking_w1_ht3",
         "tool": "History Taking",
         "text": "Review of systems",
         "mins": 15
        }
       ]
      },
      {
       "title": "Week 2 · The patient",
       "steps": [
        {
         "id": "y1_talking_w2_place2",
         "tool": "On Placement",
         "text": "Talking to patients",
         "mins": 15
        },
        {
         "id": "y1_talking_w2_scen1",
         "tool": "Scenarios",
         "text": "Complete 2 incidents, concentrating on the questions you ask",
         "mins": 45,
         "target": true
        },
        {
         "id": "y1_talking_w2_ht4",
         "tool": "History Taking",
         "text": "Pin two pocket cards you will use on placement",
         "mins": 10
        }
       ]
      },
      {
       "title": "Week 3 · The record",
       "steps": [
        {
         "id": "y1_talking_w3_epcr1",
         "tool": "ePCR Practice",
         "text": "Read the medical model: what goes under each heading",
         "mins": 15
        },
        {
         "id": "y1_talking_w3_epcr2",
         "tool": "ePCR Practice",
         "text": "Role-play one call with a classmate, then read your record and tips",
         "mins": 30
        },
        {
         "id": "y1_talking_w3_ht5",
         "tool": "History Taking",
         "text": "Chest pain: the section on how to document",
         "mins": 15
        }
       ]
      },
      {
       "title": "Week 4 · The handover",
       "steps": [
        {
         "id": "y1_talking_w4_atmist1",
         "tool": "ATMIST/SBAR",
         "text": "Build one pre-alert from a scenario you have done",
         "mins": 20
        },
        {
         "id": "y1_talking_w4_atmist2",
         "tool": "ATMIST/SBAR",
         "text": "Build 3 more and say each one out loud",
         "mins": 40,
         "target": true
        }
       ]
      },
      {
       "title": "Week 5 · Practise",
       "steps": [
        {
         "id": "y1_talking_w5_scen2",
         "tool": "Scenarios",
         "text": "Complete 3 incidents through to Handover",
         "mins": 70,
         "target": true
        },
        {
         "id": "y1_talking_w5_epcr3",
         "tool": "ePCR Practice",
         "text": "A second role-play, using the tips from the first",
         "mins": 30,
         "target": true
        },
        {
         "id": "y1_talking_w5_debrief1",
         "tool": "Debrief Your Calls",
         "text": "Debrief one call where communication was hard",
         "mins": 20
        }
       ]
      },
      {
       "title": "Week 6 · Prove it",
       "steps": [
        {
         "id": "y1_talking_w6_fc1",
         "tool": "Flash Cards",
         "text": "Professional Practice deck: first session",
         "mins": 15
        },
        {
         "id": "y1_talking_w6_check1",
         "quiz": "y1_talking",
         "tool": "Checkpoint quiz",
         "text": "15 questions on history, records and handover",
         "mins": 15
        },
        {
         "id": "y1_talking_w6_cpd1",
         "tool": "CPD Portfolio",
         "text": "Check this block’s sessions show in your Activity Log",
         "mins": 10
        }
       ]
      }
     ]
    },
    {
     "id": "y1_bones",
     "title": "Bones and injuries",
     "when": "Suggested: weeks 27 to 32",
     "weeks": [
      {
       "title": "Week 1 · Learn the skeleton",
       "steps": [
        {
         "id": "y1_bones_w1_bones1",
         "tool": "Understanding Bones",
         "text": "Take the tour, then learn the upper body landmarks",
         "mins": 30
        },
        {
         "id": "y1_bones_w1_bones2",
         "tool": "Understanding Bones",
         "text": "Learn the lower body landmarks",
         "mins": 30
        },
        {
         "id": "y1_bones_w1_bones3",
         "tool": "Understanding Bones",
         "text": "Identify: one round",
         "mins": 15
        }
       ]
      },
      {
       "title": "Week 2 · Learn the injuries",
       "steps": [
        {
         "id": "y1_bones_w2_bones4",
         "tool": "Understanding Bones",
         "text": "Fracture Finder: complete 5 patients",
         "mins": 25,
         "target": true
        },
        {
         "id": "y1_bones_w2_ht1",
         "tool": "History Taking",
         "text": "Trauma",
         "mins": 25
        },
        {
         "id": "y1_bones_w2_ht2",
         "tool": "History Taking",
         "text": "Bleeding",
         "mins": 20
        }
       ]
      },
      {
       "title": "Week 3 · Learn the history",
       "steps": [
        {
         "id": "y1_bones_w3_clue1",
         "tool": "Clue Hunt",
         "text": "Solve the easy case “Fall, can’t get up”",
         "mins": 15
        },
        {
         "id": "y1_bones_w3_fc1",
         "tool": "Flash Cards",
         "text": "Clinical Signs & Symptoms deck: one session",
         "mins": 15
        },
        {
         "id": "y1_bones_w3_chat1",
         "tool": "Chat",
         "text": "Ask one question about an injury you saw on placement",
         "mins": 10
        }
       ]
      },
      {
       "title": "Week 4 · Practise",
       "steps": [
        {
         "id": "y1_bones_w4_scen1",
         "tool": "Scenarios",
         "text": "Complete 3 trauma incidents",
         "mins": 70,
         "target": true
        },
        {
         "id": "y1_bones_w4_atmist1",
         "tool": "ATMIST/SBAR",
         "text": "Build a trauma pre-alert for one of them",
         "mins": 20
        }
       ]
      },
      {
       "title": "Week 5 · Triage",
       "steps": [
        {
         "id": "y1_bones_w5_mi1",
         "tool": "Major Incident Training",
         "text": "Ten Second Triage in Guided mode: one incident",
         "mins": 20
        },
        {
         "id": "y1_bones_w5_mi2",
         "tool": "Major Incident Training",
         "text": "Ten Second Triage in Hard Mode: complete 2 incidents",
         "mins": 30,
         "target": true
        },
        {
         "id": "y1_bones_w5_scen2",
         "tool": "Scenarios",
         "text": "Complete 3 more trauma incidents",
         "mins": 70,
         "target": true
        },
        {
         "id": "y1_bones_w5_sa1",
         "tool": "Short Answer Practice",
         "text": "Complete 2 trauma cases, Introduction level",
         "mins": 30,
         "target": true
        }
       ]
      },
      {
       "title": "Week 6 · Prove it",
       "steps": [
        {
         "id": "y1_bones_w6_bones5",
         "tool": "Understanding Bones",
         "text": "Fracture Finder: complete 5 more patients",
         "mins": 25,
         "target": true
        },
        {
         "id": "y1_bones_w6_check1",
         "quiz": "y1_bones",
         "tool": "Checkpoint quiz",
         "text": "15 questions on bones, injuries and triage",
         "mins": 15
        },
        {
         "id": "y1_bones_w6_debrief1",
         "tool": "Debrief Your Calls",
         "text": "Debrief one trauma call",
         "mins": 20
        },
        {
         "id": "y1_bones_w6_cpd1",
         "tool": "CPD Portfolio",
         "text": "Check this block’s sessions show in your Activity Log",
         "mins": 10
        }
       ]
      }
     ]
    },
    {
     "id": "y1_yearcheck",
     "title": "End of year check",
     "when": "Suggested: the 4 weeks before exams",
     "weeks": [
      {
       "title": "Week 1 · Find the gaps",
       "steps": [
        {
         "id": "y1_yearcheck_w1_ready1",
         "tool": "Readiness Score",
         "text": "Retake at Student Paramedic level and compare with your baseline",
         "mins": 10
        },
        {
         "id": "y1_yearcheck_w1_fc1",
         "tool": "Flash Cards",
         "text": "One session in each of your two weakest decks",
         "mins": 30
        },
        {
         "id": "y1_yearcheck_w1_sa1",
         "tool": "Short Answer Practice",
         "text": "One cardiovascular and one respiratory case you have not tried",
         "mins": 30,
         "target": true
        }
       ]
      },
      {
       "title": "Week 2 · Cardiac arrest",
       "steps": [
        {
         "id": "y1_yearcheck_w2_arrest1",
         "tool": "Cardiac Arrest Simulator",
         "text": "Show me how to use this first, then one Adult ALS scenario",
         "mins": 30
        },
        {
         "id": "y1_yearcheck_w2_arrest2",
         "tool": "Cardiac Arrest Simulator",
         "text": "A second Adult ALS scenario, then read the debrief",
         "mins": 25,
         "target": true
        },
        {
         "id": "y1_yearcheck_w2_ecg1",
         "tool": "ECG Tool",
         "text": "Assess the four sinus rhythms again",
         "mins": 30,
         "target": true
        }
       ]
      },
      {
       "title": "Week 3 · Mixed practice",
       "steps": [
        {
         "id": "y1_yearcheck_w3_scen1",
         "tool": "Scenarios",
         "text": "Complete 4 incidents from four different categories",
         "mins": 90,
         "target": true
        },
        {
         "id": "y1_yearcheck_w3_clue1",
         "tool": "Clue Hunt",
         "text": "Solve easy cases until you have done all 10",
         "mins": 40,
         "target": true
        }
       ]
      },
      {
       "title": "Week 4 · Prove it",
       "steps": [
        {
         "id": "y1_yearcheck_w4_osce1",
         "tool": "OSCE Practice",
         "text": "Cardiovascular in Examiner Mode, marking yourself",
         "mins": 40
        },
        {
         "id": "y1_yearcheck_w4_check1",
         "quiz": "y1_yearcheck",
         "tool": "Checkpoint quiz",
         "text": "End of year: 30 questions across all seven blocks",
         "mins": 25
        },
        {
         "id": "y1_yearcheck_w4_debrief1",
         "tool": "Debrief Your Calls",
         "text": "Debrief the call that taught you the most this year",
         "mins": 20
        },
        {
         "id": "y1_yearcheck_w4_cpd1",
         "tool": "CPD Portfolio",
         "text": "Export your CPD report for the year",
         "mins": 10
        }
       ]
      }
     ]
    }
   ]
  },
  {
   "id": "y2",
   "badge": "2",
   "name": "Year 2",
   "tag": "Building your reasoning",
   "welcome": {
    "lead": "Second year is where it starts to come together, and you have chosen to give it some structure. That says a lot about the clinician you are going to be.",
    "tips": [
     "This year is about reasoning, so do not skip the Differentials and Clue Hunt steps. They are where the thinking happens.",
     "Keep the ECG steps little and often. Ten minutes twice a week beats an hour once a month.",
     "When a step asks you to say something out loud, say it out loud. It feels odd and it works."
    ],
    "video": "videos/study-plan-y2.mp4",
    "poster": "videos/study-plan-y2.jpg"
   },
   "blocks": [
    {
     "id": "y2_abcde",
     "title": "When ABCDE breaks",
     "when": "Suggested: weeks 1 to 4",
     "weeks": [
      {
       "title": "Week 1 · Back on the road",
       "steps": [
        {
         "id": "y2_abcde_w1_place1",
         "tool": "On Placement",
         "text": "Taking more of the lead",
         "mins": 10,
         "where": "Learn › On Placement › Second year",
         "href": "placement-year-2.html"
        },
        {
         "id": "y2_abcde_w1_ready1",
         "tool": "Readiness Score",
         "text": "Take your baseline for the year at Student Paramedic level",
         "mins": 10
        },
        {
         "id": "y2_abcde_w1_fc1",
         "tool": "Flash Cards",
         "text": "Clinical Signs & Symptoms deck: two sessions",
         "mins": 30,
         "target": true
        },
        {
         "id": "y2_abcde_w1_fc2",
         "tool": "Flash Cards",
         "text": "Assessment Frameworks deck: one session to refresh",
         "mins": 15
        }
       ]
      },
      {
       "title": "Week 2 · When the framework does not fit",
       "steps": [
        {
         "id": "y2_abcde_w2_place2",
         "tool": "On Placement",
         "text": "When ABCDE breaks",
         "mins": 15,
         "where": "Learn › On Placement › Second year",
         "href": "placement-year-2.html"
        },
        {
         "id": "y2_abcde_w2_scen1",
         "tool": "Scenarios",
         "text": "Complete 3 incidents from three different categories",
         "mins": 70,
         "target": true
        },
        {
         "id": "y2_abcde_w2_chat1",
         "tool": "Chat",
         "text": "Ask about a patient where the primary survey did not go in order",
         "mins": 10
        }
       ]
      },
      {
       "title": "Week 3 · The reluctant patient",
       "steps": [
        {
         "id": "y2_abcde_w3_place3",
         "tool": "On Placement",
         "text": "The reluctant patient",
         "mins": 15,
         "where": "Learn › On Placement › Second year",
         "href": "placement-year-2.html"
        },
        {
         "id": "y2_abcde_w3_ht1",
         "tool": "History Taking",
         "text": "Mental health crisis",
         "mins": 25
        },
        {
         "id": "y2_abcde_w3_scen2",
         "tool": "Scenarios",
         "text": "Complete 2 mental health incidents",
         "mins": 45,
         "target": true
        }
       ]
      },
      {
       "title": "Week 4 · Prove it",
       "steps": [
        {
         "id": "y2_abcde_w4_fc3",
         "tool": "Flash Cards",
         "text": "Clinical Signs & Symptoms deck: finish a session with 80% or more",
         "mins": 20,
         "target": true
        },
        {
         "id": "y2_abcde_w4_debrief1",
         "tool": "Debrief Your Calls",
         "text": "Debrief one call where the patient did not want help",
         "mins": 20
        },
        {
         "id": "y2_abcde_w4_check1",
         "quiz": "y2_abcde",
         "tool": "Checkpoint quiz",
         "text": "15 questions on assessment, capacity and the reluctant patient",
         "mins": 15
        },
        {
         "id": "y2_abcde_w4_cpd1",
         "tool": "CPD Portfolio",
         "text": "Check this block’s sessions show in your Activity Log",
         "mins": 10
        }
       ]
      }
     ]
    },
    {
     "id": "y2_hist",
     "title": "Fuller histories",
     "when": "Suggested: weeks 5 to 9",
     "weeks": [
      {
       "title": "Week 1 · The pain conversation",
       "steps": [
        {
         "id": "y2_hist_w1_place1",
         "tool": "On Placement",
         "text": "SOCRATES — the pain conversation",
         "mins": 15,
         "where": "Learn › On Placement › Second year",
         "href": "placement-year-2.html"
        },
        {
         "id": "y2_hist_w1_ht1",
         "tool": "History Taking",
         "text": "SOCRATES",
         "mins": 15
        },
        {
         "id": "y2_hist_w1_ht2",
         "tool": "History Taking",
         "text": "Review of systems",
         "mins": 15
        },
        {
         "id": "y2_hist_w1_ht3",
         "tool": "History Taking",
         "text": "Abdominal pain",
         "mins": 25
        }
       ]
      },
      {
       "title": "Week 2 · Everyday presentations",
       "steps": [
        {
         "id": "y2_hist_w2_ht4",
         "tool": "History Taking",
         "text": "Back pain",
         "mins": 20
        },
        {
         "id": "y2_hist_w2_ht5",
         "tool": "History Taking",
         "text": "Headache",
         "mins": 20
        },
        {
         "id": "y2_hist_w2_ht6",
         "tool": "History Taking",
         "text": "Dizziness",
         "mins": 20
        },
        {
         "id": "y2_hist_w2_clue1",
         "tool": "Clue Hunt",
         "text": "Solve 2 intermediate cases",
         "mins": 25,
         "target": true
        }
       ]
      },
      {
       "title": "Week 3 · Practise the questions",
       "steps": [
        {
         "id": "y2_hist_w3_scen1",
         "tool": "Scenarios",
         "text": "Complete 3 abdominal incidents",
         "mins": 70,
         "target": true
        },
        {
         "id": "y2_hist_w3_diff1",
         "tool": "Differentials",
         "text": "Abdominal pain with three different sets of vital signs",
         "mins": 15
        },
        {
         "id": "y2_hist_w3_osce1",
         "tool": "OSCE Practice",
         "text": "Abdominal in Study Mode: History Taking section",
         "mins": 25
        }
       ]
      },
      {
       "title": "Week 4 · Write it up",
       "steps": [
        {
         "id": "y2_hist_w4_epcr1",
         "tool": "ePCR Practice",
         "text": "Role-play one call, then compare the record with your own notes",
         "mins": 30
        },
        {
         "id": "y2_hist_w4_epcr2",
         "tool": "ePCR Practice",
         "text": "A second role-play, using the tips from the first",
         "mins": 30,
         "target": true
        },
        {
         "id": "y2_hist_w4_ht7",
         "tool": "History Taking",
         "text": "Abdominal pain: the section on how to document",
         "mins": 15
        }
       ]
      },
      {
       "title": "Week 5 · Prove it",
       "steps": [
        {
         "id": "y2_hist_w5_scen2",
         "tool": "Scenarios",
         "text": "Complete 3 more abdominal incidents",
         "mins": 70,
         "target": true
        },
        {
         "id": "y2_hist_w5_debrief1",
         "tool": "Debrief Your Calls",
         "text": "Debrief one call where the history changed your impression",
         "mins": 20
        },
        {
         "id": "y2_hist_w5_check1",
         "quiz": "y2_hist",
         "tool": "Checkpoint quiz",
         "text": "15 questions on history taking and red flags",
         "mins": 15
        },
        {
         "id": "y2_hist_w5_cpd1",
         "tool": "CPD Portfolio",
         "text": "Check this block’s sessions show in your Activity Log",
         "mins": 10
        }
       ]
      }
     ]
    },
    {
     "id": "y2_pattern",
     "title": "Spot the pattern",
     "when": "Suggested: weeks 10 to 14",
     "weeks": [
      {
       "title": "Week 1 · Pattern recognition",
       "steps": [
        {
         "id": "y2_pattern_w1_place1",
         "tool": "On Placement",
         "text": "Spot the pattern",
         "mins": 15,
         "where": "Learn › On Placement › Second year",
         "href": "placement-year-2.html"
        },
        {
         "id": "y2_pattern_w1_clue1",
         "tool": "Clue Hunt",
         "text": "Solve 3 intermediate cases",
         "mins": 35,
         "target": true
        },
        {
         "id": "y2_pattern_w1_fc1",
         "tool": "Flash Cards",
         "text": "Things That Catch Paramedics Out deck: first session",
         "mins": 15
        }
       ]
      },
      {
       "title": "Week 2 · The differential mindset",
       "steps": [
        {
         "id": "y2_pattern_w2_place2",
         "tool": "On Placement",
         "text": "The differential mindset",
         "mins": 15,
         "where": "Learn › On Placement › Second year",
         "href": "placement-year-2.html"
        },
        {
         "id": "y2_pattern_w2_diff1",
         "tool": "Differentials",
         "text": "Chest pain with three different sets of vital signs",
         "mins": 15
        },
        {
         "id": "y2_pattern_w2_diff2",
         "tool": "Differentials",
         "text": "Breathlessness with three different sets of vital signs",
         "mins": 15
        },
        {
         "id": "y2_pattern_w2_diff3",
         "tool": "Differentials",
         "text": "Collapse with three different sets of vital signs",
         "mins": 15
        },
        {
         "id": "y2_pattern_w2_chat1",
         "tool": "Chat",
         "text": "Ask why two conditions you mix up can look alike",
         "mins": 10
        }
       ]
      },
      {
       "title": "Week 3 · Practise",
       "steps": [
        {
         "id": "y2_pattern_w3_scen1",
         "tool": "Scenarios",
         "text": "Complete 4 incidents from four categories, writing down three possible causes before your working impression",
         "mins": 90,
         "target": true
        },
        {
         "id": "y2_pattern_w3_clue2",
         "tool": "Clue Hunt",
         "text": "Solve 3 more intermediate cases",
         "mins": 35,
         "target": true
        }
       ]
      },
      {
       "title": "Week 4 · Practise harder",
       "steps": [
        {
         "id": "y2_pattern_w4_clue3",
         "tool": "Clue Hunt",
         "text": "Solve intermediate cases until you have done all 10",
         "mins": 45,
         "target": true
        },
        {
         "id": "y2_pattern_w4_sa1",
         "tool": "Short Answer Practice",
         "text": "Complete 2 cases from any category, Introduction level",
         "mins": 30,
         "target": true
        },
        {
         "id": "y2_pattern_w4_fc2",
         "tool": "Flash Cards",
         "text": "Things That Catch Paramedics Out deck: two more sessions",
         "mins": 30,
         "target": true
        }
       ]
      },
      {
       "title": "Week 5 · Prove it",
       "steps": [
        {
         "id": "y2_pattern_w5_scen2",
         "tool": "Scenarios",
         "text": "Complete 3 incidents you have not done before",
         "mins": 70,
         "target": true
        },
        {
         "id": "y2_pattern_w5_debrief1",
         "tool": "Debrief Your Calls",
         "text": "Debrief one call where your first impression was wrong",
         "mins": 20
        },
        {
         "id": "y2_pattern_w5_check1",
         "quiz": "y2_pattern",
         "tool": "Checkpoint quiz",
         "text": "15 questions on differentials and thinking traps",
         "mins": 15
        },
        {
         "id": "y2_pattern_w5_cpd1",
         "tool": "CPD Portfolio",
         "text": "Check this block’s sessions show in your Activity Log",
         "mins": 10
        }
       ]
      }
     ]
    },
    {
     "id": "y2_rhythms",
     "title": "Rhythms beyond sinus",
     "when": "Suggested: weeks 15 to 19",
     "weeks": [
      {
       "title": "Week 1 · Atrial rhythms",
       "steps": [
        {
         "id": "y2_rhythms_w1_ecg1",
         "tool": "ECG Tool",
         "text": "Assess Atrial Fibrillation and Atrial Flutter again",
         "mins": 25,
         "target": true
        },
        {
         "id": "y2_rhythms_w1_ecg2",
         "tool": "ECG Tool",
         "text": "Supraventricular Tachycardia (SVT)",
         "mins": 20
        },
        {
         "id": "y2_rhythms_w1_ecg3",
         "tool": "ECG Tool",
         "text": "Premature Atrial Complexes (PACs)",
         "mins": 15
        },
        {
         "id": "y2_rhythms_w1_fc1",
         "tool": "Flash Cards",
         "text": "ECG Features deck: two sessions",
         "mins": 30,
         "target": true
        }
       ]
      },
      {
       "title": "Week 2 · Extra beats and junctional rhythm",
       "steps": [
        {
         "id": "y2_rhythms_w2_ecg4",
         "tool": "ECG Tool",
         "text": "Premature Ventricular Complexes (PVCs)",
         "mins": 15
        },
        {
         "id": "y2_rhythms_w2_ecg5",
         "tool": "ECG Tool",
         "text": "Junctional Rhythm",
         "mins": 20
        },
        {
         "id": "y2_rhythms_w2_ht1",
         "tool": "History Taking",
         "text": "Palpitations",
         "mins": 20
        },
        {
         "id": "y2_rhythms_w2_ap1",
         "tool": "A&P Connections",
         "text": "Pick three questions about the heart’s electrical system",
         "mins": 20
        }
       ]
      },
      {
       "title": "Week 3 · Heart blocks",
       "steps": [
        {
         "id": "y2_rhythms_w3_ecg6",
         "tool": "ECG Tool",
         "text": "First Degree Heart Block",
         "mins": 15
        },
        {
         "id": "y2_rhythms_w3_ecg7",
         "tool": "ECG Tool",
         "text": "Second Degree Block: Mobitz I and Mobitz II",
         "mins": 30
        },
        {
         "id": "y2_rhythms_w3_ecg8",
         "tool": "ECG Tool",
         "text": "Third Degree (Complete) Heart Block",
         "mins": 20
        }
       ]
      },
      {
       "title": "Week 4 · Practise",
       "steps": [
        {
         "id": "y2_rhythms_w4_scen1",
         "tool": "Scenarios",
         "text": "Complete 3 cardiac incidents you have not done before",
         "mins": 70,
         "target": true
        },
        {
         "id": "y2_rhythms_w4_osce1",
         "tool": "OSCE Practice",
         "text": "Cardiovascular in Examiner Mode, marking yourself",
         "mins": 40
        },
        {
         "id": "y2_rhythms_w4_sa1",
         "tool": "Short Answer Practice",
         "text": "Complete 2 cardiovascular cases, Introduction level",
         "mins": 30,
         "target": true
        }
       ]
      },
      {
       "title": "Week 5 · Prove it",
       "steps": [
        {
         "id": "y2_rhythms_w5_ecg9",
         "tool": "ECG Tool",
         "text": "Assess all four heart blocks without your notes",
         "mins": 35,
         "target": true
        },
        {
         "id": "y2_rhythms_w5_fc2",
         "tool": "Flash Cards",
         "text": "ECG Features deck: finish a session with 80% or more",
         "mins": 20,
         "target": true
        },
        {
         "id": "y2_rhythms_w5_check1",
         "quiz": "y2_rhythms",
         "tool": "Checkpoint quiz",
         "text": "15 questions on rhythms beyond sinus",
         "mins": 15
        },
        {
         "id": "y2_rhythms_w5_cpd1",
         "tool": "CPD Portfolio",
         "text": "Check this block’s sessions show in your Activity Log",
         "mins": 10
        }
       ]
      }
     ]
    },
    {
     "id": "y2_neuro",
     "title": "The nervous system",
     "when": "Suggested: weeks 20 to 24",
     "weeks": [
      {
       "title": "Week 1 · Learn the system",
       "steps": [
        {
         "id": "y2_neuro_w1_ap1",
         "tool": "A&P Connections",
         "text": "Pick three questions about the nervous system",
         "mins": 20
        },
        {
         "id": "y2_neuro_w1_ht1",
         "tool": "History Taking",
         "text": "Stroke symptoms",
         "mins": 25
        },
        {
         "id": "y2_neuro_w1_osce1",
         "tool": "OSCE Practice",
         "text": "Neurological in Study Mode: Examination section",
         "mins": 30
        }
       ]
      },
      {
       "title": "Week 2 · Learn the histories",
       "steps": [
        {
         "id": "y2_neuro_w2_ht2",
         "tool": "History Taking",
         "text": "Seizure",
         "mins": 20
        },
        {
         "id": "y2_neuro_w2_ht3",
         "tool": "History Taking",
         "text": "Headache: read the red flags again",
         "mins": 15
        },
        {
         "id": "y2_neuro_w2_ht4",
         "tool": "History Taking",
         "text": "Dizziness: read the red flags again",
         "mins": 15
        },
        {
         "id": "y2_neuro_w2_chat1",
         "tool": "Chat",
         "text": "Ask how to tell a faint from a seizure",
         "mins": 10
        }
       ]
      },
      {
       "title": "Week 3 · Practise",
       "steps": [
        {
         "id": "y2_neuro_w3_scen1",
         "tool": "Scenarios",
         "text": "Complete 3 neurological incidents",
         "mins": 70,
         "target": true
        },
        {
         "id": "y2_neuro_w3_diff1",
         "tool": "Differentials",
         "text": "Sudden confusion with three different sets of vital signs",
         "mins": 15
        },
        {
         "id": "y2_neuro_w3_clue1",
         "tool": "Clue Hunt",
         "text": "Solve the intermediate case “Headache, hard to wake”",
         "mins": 15
        }
       ]
      },
      {
       "title": "Week 4 · Practise harder",
       "steps": [
        {
         "id": "y2_neuro_w4_sa1",
         "tool": "Short Answer Practice",
         "text": "Complete 3 neurological cases, Introduction level",
         "mins": 45,
         "target": true
        },
        {
         "id": "y2_neuro_w4_scen2",
         "tool": "Scenarios",
         "text": "Complete 3 more neurological incidents",
         "mins": 70,
         "target": true
        },
        {
         "id": "y2_neuro_w4_osce2",
         "tool": "OSCE Practice",
         "text": "Neurological in Examiner Mode, marking yourself",
         "mins": 40
        }
       ]
      },
      {
       "title": "Week 5 · Prove it",
       "steps": [
        {
         "id": "y2_neuro_w5_fc1",
         "tool": "Flash Cards",
         "text": "Clinical Signs & Symptoms deck: one session",
         "mins": 15
        },
        {
         "id": "y2_neuro_w5_debrief1",
         "tool": "Debrief Your Calls",
         "text": "Debrief one call with a neurological patient",
         "mins": 20
        },
        {
         "id": "y2_neuro_w5_check1",
         "quiz": "y2_neuro",
         "tool": "Checkpoint quiz",
         "text": "15 questions on stroke, seizure and the nervous system",
         "mins": 15
        },
        {
         "id": "y2_neuro_w5_cpd1",
         "tool": "CPD Portfolio",
         "text": "Check this block’s sessions show in your Activity Log",
         "mins": 10
        }
       ]
      }
     ]
    },
    {
     "id": "y2_bloods",
     "title": "Bloods and the patient’s medicines",
     "when": "Suggested: weeks 25 to 29",
     "weeks": [
      {
       "title": "Week 1 · The common blood tests",
       "steps": [
        {
         "id": "y2_bloods_w1_bloods1",
         "tool": "Understanding Bloods",
         "text": "Full Blood Count group in Learn Mode",
         "mins": 30
        },
        {
         "id": "y2_bloods_w1_bloods2",
         "tool": "Understanding Bloods",
         "text": "Urea & Electrolytes group in Learn Mode",
         "mins": 30
        },
        {
         "id": "y2_bloods_w1_chat1",
         "tool": "Chat",
         "text": "Ask about one blood result you have seen on a discharge letter",
         "mins": 10
        }
       ]
      },
      {
       "title": "Week 2 · Sugar, heart and inflammation",
       "steps": [
        {
         "id": "y2_bloods_w2_bloods3",
         "tool": "Understanding Bloods",
         "text": "Blood Glucose, HbA1c and Lactate",
         "mins": 25
        },
        {
         "id": "y2_bloods_w2_bloods4",
         "tool": "Understanding Bloods",
         "text": "Cardiac Markers group",
         "mins": 20
        },
        {
         "id": "y2_bloods_w2_bloods5",
         "tool": "Understanding Bloods",
         "text": "Inflammatory Markers group",
         "mins": 15
        },
        {
         "id": "y2_bloods_w2_bloods6",
         "tool": "Understanding Bloods",
         "text": "Test Yourself: one quiz",
         "mins": 15,
         "target": true
        }
       ]
      },
      {
       "title": "Week 3 · Reading a medicines list",
       "steps": [
        {
         "id": "y2_bloods_w3_drugs1",
         "tool": "Understanding Drugs",
         "text": "Take the tour, then read the Cardiovascular group",
         "mins": 30
        },
        {
         "id": "y2_bloods_w3_drugs2",
         "tool": "Understanding Drugs",
         "text": "Respiratory group",
         "mins": 20
        },
        {
         "id": "y2_bloods_w3_drugs3",
         "tool": "Understanding Drugs",
         "text": "Endocrine group",
         "mins": 20
        }
       ]
      },
      {
       "title": "Week 4 · Learn the histories",
       "steps": [
        {
         "id": "y2_bloods_w4_ht1",
         "tool": "History Taking",
         "text": "Diabetic problems",
         "mins": 25
        },
        {
         "id": "y2_bloods_w4_ht2",
         "tool": "History Taking",
         "text": "Overdose and poisoning",
         "mins": 25
        },
        {
         "id": "y2_bloods_w4_drugs4",
         "tool": "Understanding Drugs",
         "text": "Mental Health and Nervous System groups",
         "mins": 30
        },
        {
         "id": "y2_bloods_w4_diff1",
         "tool": "Differentials",
         "text": "Confusion in a patient with diabetes, with three different sets of vital signs",
         "mins": 15
        }
       ]
      },
      {
       "title": "Week 5 · Prove it",
       "steps": [
        {
         "id": "y2_bloods_w5_bloods7",
         "tool": "Understanding Bloods",
         "text": "Test Yourself: two more quizzes",
         "mins": 30,
         "target": true
        },
        {
         "id": "y2_bloods_w5_debrief1",
         "tool": "Debrief Your Calls",
         "text": "Debrief one call where the medicines list told you something",
         "mins": 20
        },
        {
         "id": "y2_bloods_w5_check1",
         "quiz": "y2_bloods",
         "tool": "Checkpoint quiz",
         "text": "15 questions on blood results and what a medicines list tells you",
         "mins": 15
        },
        {
         "id": "y2_bloods_w5_cpd1",
         "tool": "CPD Portfolio",
         "text": "Check this block’s sessions show in your Activity Log",
         "mins": 10
        }
       ]
      }
     ]
    },
    {
     "id": "y2_sepsis",
     "title": "Sepsis and the unwell patient",
     "when": "Suggested: weeks 30 to 33",
     "weeks": [
      {
       "title": "Week 1 · Red flags",
       "steps": [
        {
         "id": "y2_sepsis_w1_place1",
         "tool": "On Placement",
         "text": "Red flags and safety netting",
         "mins": 15,
         "where": "Learn › On Placement › Second year",
         "href": "placement-year-2.html"
        },
        {
         "id": "y2_sepsis_w1_ht1",
         "tool": "History Taking",
         "text": "Generally unwell older adult",
         "mins": 25
        },
        {
         "id": "y2_sepsis_w1_bloods1",
         "tool": "Understanding Bloods",
         "text": "Lactate and White Cell Count, using Go deeper",
         "mins": 20
        },
        {
         "id": "y2_sepsis_w1_bloods2",
         "tool": "Understanding Bloods",
         "text": "CRP (C-Reactive Protein)",
         "mins": 10
        }
       ]
      },
      {
       "title": "Week 2 · Practise",
       "steps": [
        {
         "id": "y2_sepsis_w2_scen1",
         "tool": "Scenarios",
         "text": "Complete 3 abdominal or respiratory incidents, noting every red flag",
         "mins": 70,
         "target": true
        },
        {
         "id": "y2_sepsis_w2_sa1",
         "tool": "Short Answer Practice",
         "text": "Complete 3 sepsis and infection cases, Introduction level",
         "mins": 45,
         "target": true
        }
       ]
      },
      {
       "title": "Week 3 · Practise harder",
       "steps": [
        {
         "id": "y2_sepsis_w3_clue1",
         "tool": "Clue Hunt",
         "text": "Solve the easy case “Confused and shaking” again, looking for every red flag",
         "mins": 15
        },
        {
         "id": "y2_sepsis_w3_diff1",
         "tool": "Differentials",
         "text": "A generally unwell older adult with three different sets of vital signs",
         "mins": 15
        },
        {
         "id": "y2_sepsis_w3_sa2",
         "tool": "Short Answer Practice",
         "text": "Complete 3 more sepsis and infection cases, Introduction level",
         "mins": 45,
         "target": true
        },
        {
         "id": "y2_sepsis_w3_fc1",
         "tool": "Flash Cards",
         "text": "Things That Catch Paramedics Out deck: one session",
         "mins": 15
        }
       ]
      },
      {
       "title": "Week 4 · Prove it",
       "steps": [
        {
         "id": "y2_sepsis_w4_scen2",
         "tool": "Scenarios",
         "text": "Complete 2 incidents and say your safety-netting advice out loud",
         "mins": 45,
         "target": true
        },
        {
         "id": "y2_sepsis_w4_debrief1",
         "tool": "Debrief Your Calls",
         "text": "Debrief one call where you gave safety-netting advice",
         "mins": 20
        },
        {
         "id": "y2_sepsis_w4_check1",
         "quiz": "y2_sepsis",
         "tool": "Checkpoint quiz",
         "text": "15 questions on sepsis, red flags and safety netting",
         "mins": 15
        },
        {
         "id": "y2_sepsis_w4_cpd1",
         "tool": "CPD Portfolio",
         "text": "Check this block’s sessions show in your Activity Log",
         "mins": 10
        }
       ]
      }
     ]
    },
    {
     "id": "y2_handover",
     "title": "Handover and your crew",
     "when": "Suggested: weeks 34 to 37",
     "weeks": [
      {
       "title": "Week 1 · The pre-alert",
       "steps": [
        {
         "id": "y2_handover_w1_place1",
         "tool": "On Placement",
         "text": "ATMIST — pre-alert and handover",
         "mins": 15,
         "where": "Learn › On Placement › Second year",
         "href": "placement-year-2.html"
        },
        {
         "id": "y2_handover_w1_atmist1",
         "tool": "ATMIST/SBAR",
         "text": "Build 3 pre-alerts from scenarios you have done",
         "mins": 40,
         "target": true
        },
        {
         "id": "y2_handover_w1_place2",
         "tool": "On Placement",
         "text": "Talking to your crew",
         "mins": 15,
         "where": "Learn › On Placement › Second year",
         "href": "placement-year-2.html"
        }
       ]
      },
      {
       "title": "Week 2 · Practise",
       "steps": [
        {
         "id": "y2_handover_w2_scen1",
         "tool": "Scenarios",
         "text": "Complete 3 incidents through to Handover, saying each handover out loud",
         "mins": 70,
         "target": true
        },
        {
         "id": "y2_handover_w2_epcr1",
         "tool": "ePCR Practice",
         "text": "Role-play one call and hand it over from the record",
         "mins": 30
        }
       ]
      },
      {
       "title": "Week 3 · Major incidents",
       "steps": [
        {
         "id": "y2_handover_w3_mi1",
         "tool": "Major Incident Training",
         "text": "Ten Second Triage in Guided mode: one incident",
         "mins": 20
        },
        {
         "id": "y2_handover_w3_mi2",
         "tool": "Major Incident Training",
         "text": "Ten Second Triage in Hard Mode: complete 2 incidents",
         "mins": 30,
         "target": true
        },
        {
         "id": "y2_handover_w3_atmist2",
         "tool": "ATMIST/SBAR",
         "text": "Build one handover from a real placement call, with no patient details",
         "mins": 15
        }
       ]
      },
      {
       "title": "Week 4 · End of year check",
       "steps": [
        {
         "id": "y2_handover_w4_ready1",
         "tool": "Readiness Score",
         "text": "Retake and compare with your baseline for the year",
         "mins": 10
        },
        {
         "id": "y2_handover_w4_debrief1",
         "tool": "Debrief Your Calls",
         "text": "Debrief the call that taught you the most this year",
         "mins": 20
        },
        {
         "id": "y2_handover_w4_check1",
         "quiz": "y2_handover",
         "tool": "Checkpoint quiz",
         "text": "End of year: 30 questions across all eight blocks",
         "mins": 25
        },
        {
         "id": "y2_handover_w4_cpd1",
         "tool": "CPD Portfolio",
         "text": "Export your CPD report for the year",
         "mins": 10
        }
       ]
      }
     ]
    }
   ]
  },
  {
   "id": "y3",
   "badge": "3",
   "name": "Year 3",
   "tag": "Decisions, pressure and NQP readiness",
   "welcome": {
    "lead": "You are nearly there, and you have chosen to finish strongly. In your final year the learning shifts from knowing things to making decisions, and this plan is built around that.",
    "tips": [
     "The scenarios step up to NQP level this year. Expect them to stretch you. That is the point.",
     "Give the human factors and inquest steps proper time. They are the ones that change how you practise.",
     "Do not leave the interview steps until the week before. Start them early and come back to them."
    ],
    "video": "videos/study-plan-y3.mp4",
    "poster": "videos/study-plan-y3.jpg"
   },
   "blocks": [
    {
     "id": "y3_missing",
     "title": "What am I missing?",
     "when": "Suggested: weeks 1 to 4",
     "weeks": [
      {
       "title": "Week 1 · Stepping up",
       "steps": [
        {
         "id": "y3_missing_w1_place1",
         "tool": "On Placement",
         "text": "Becoming the decision-maker",
         "mins": 10,
         "where": "Learn › On Placement › Third year",
         "href": "placement-year-3.html"
        },
        {
         "id": "y3_missing_w1_ready1",
         "tool": "Readiness Score",
         "text": "Take your baseline for the year at Student Paramedic level",
         "mins": 10
        },
        {
         "id": "y3_missing_w1_fc1",
         "tool": "Flash Cards",
         "text": "Things That Catch Paramedics Out deck: two sessions",
         "mins": 30,
         "target": true
        }
       ]
      },
      {
       "title": "Week 2 · What am I missing?",
       "steps": [
        {
         "id": "y3_missing_w2_place2",
         "tool": "On Placement",
         "text": "What am I missing?",
         "mins": 15,
         "where": "Learn › On Placement › Third year",
         "href": "placement-year-3.html"
        },
        {
         "id": "y3_missing_w2_clue1",
         "tool": "Clue Hunt",
         "text": "Solve 3 hard cases",
         "mins": 45,
         "target": true
        },
        {
         "id": "y3_missing_w2_diff1",
         "tool": "Differentials",
         "text": "Advanced level: chest pain with three different sets of vital signs",
         "mins": 20
        }
       ]
      },
      {
       "title": "Week 3 · Fixation",
       "steps": [
        {
         "id": "y3_missing_w3_place3",
         "tool": "On Placement",
         "text": "Fixation error",
         "mins": 15,
         "where": "Learn › On Placement › Third year",
         "href": "placement-year-3.html"
        },
        {
         "id": "y3_missing_w3_clue2",
         "tool": "Clue Hunt",
         "text": "Solve 3 more hard cases",
         "mins": 45,
         "target": true
        },
        {
         "id": "y3_missing_w3_scen1",
         "tool": "Scenarios",
         "text": "Complete 3 incidents at NQP level",
         "mins": 75,
         "target": true
        }
       ]
      },
      {
       "title": "Week 4 · Prove it",
       "steps": [
        {
         "id": "y3_missing_w4_clue3",
         "tool": "Clue Hunt",
         "text": "Solve hard cases until you have done all 10",
         "mins": 60,
         "target": true
        },
        {
         "id": "y3_missing_w4_fc2",
         "tool": "Flash Cards",
         "text": "Things That Catch Paramedics Out deck: finish a session with 80% or more",
         "mins": 20,
         "target": true
        },
        {
         "id": "y3_missing_w4_debrief1",
         "tool": "Debrief Your Calls",
         "text": "Debrief one call where you nearly missed something",
         "mins": 20
        },
        {
         "id": "y3_missing_w4_check1",
         "quiz": "y3_missing",
         "tool": "Checkpoint quiz",
         "text": "15 questions on thinking traps and presentations that mislead",
         "mins": 15
        },
        {
         "id": "y3_missing_w4_cpd1",
         "tool": "CPD Portfolio",
         "text": "Check this block’s sessions show in your Activity Log",
         "mins": 10
        }
       ]
      }
     ]
    },
    {
     "id": "y3_staygo",
     "title": "Stay or go",
     "when": "Suggested: weeks 5 to 9",
     "weeks": [
      {
       "title": "Week 1 · Owning the decision",
       "steps": [
        {
         "id": "y3_staygo_w1_place1",
         "tool": "On Placement",
         "text": "Stay or go",
         "mins": 15,
         "where": "Learn › On Placement › Third year",
         "href": "placement-year-3.html"
        },
        {
         "id": "y3_staygo_w1_place2",
         "tool": "On Placement",
         "text": "The treatment ladder",
         "mins": 15,
         "where": "Learn › On Placement › Third year",
         "href": "placement-year-3.html"
        },
        {
         "id": "y3_staygo_w1_place3",
         "tool": "On Placement",
         "text": "JRCALC as a tool, not a script",
         "mins": 15,
         "where": "Learn › On Placement › Third year",
         "href": "placement-year-3.html"
        },
        {
         "id": "y3_staygo_w1_chat1",
         "tool": "Chat",
         "text": "Ask about a decision you found hard on placement",
         "mins": 10
        }
       ]
      },
      {
       "title": "Week 2 · Practise",
       "steps": [
        {
         "id": "y3_staygo_w2_scen1",
         "tool": "Scenarios",
         "text": "Complete 4 incidents at NQP level from four categories, deciding stay or go before you read the feedback",
         "mins": 100,
         "target": true
        },
        {
         "id": "y3_staygo_w2_diff1",
         "tool": "Differentials",
         "text": "Advanced level: abdominal pain with three different sets of vital signs",
         "mins": 20
        }
       ]
      },
      {
       "title": "Week 3 · Red flags again",
       "steps": [
        {
         "id": "y3_staygo_w3_place4",
         "tool": "On Placement",
         "text": "Red flags and safety netting: read it again",
         "mins": 10,
         "where": "Learn › On Placement › Second year",
         "href": "placement-year-2.html"
        },
        {
         "id": "y3_staygo_w3_ht1",
         "tool": "History Taking",
         "text": "Generally unwell older adult: red flags and pitfalls again",
         "mins": 20
        },
        {
         "id": "y3_staygo_w3_ht2",
         "tool": "History Taking",
         "text": "Fall or collapse: red flags and pitfalls again",
         "mins": 15
        },
        {
         "id": "y3_staygo_w3_sa1",
         "tool": "Short Answer Practice",
         "text": "Complete 3 cases at Advanced level, from any clinical category",
         "mins": 50,
         "target": true
        }
       ]
      },
      {
       "title": "Week 4 · Practise harder",
       "steps": [
        {
         "id": "y3_staygo_w4_scen2",
         "tool": "Scenarios",
         "text": "Complete 4 more incidents at NQP level",
         "mins": 100,
         "target": true
        },
        {
         "id": "y3_staygo_w4_epcr1",
         "tool": "ePCR Practice",
         "text": "Role-play a call where the patient stays at home, and check the record explains why",
         "mins": 30
        }
       ]
      },
      {
       "title": "Week 5 · Prove it",
       "steps": [
        {
         "id": "y3_staygo_w5_sa2",
         "tool": "Short Answer Practice",
         "text": "Complete 2 more cases at Advanced level",
         "mins": 35,
         "target": true
        },
        {
         "id": "y3_staygo_w5_debrief1",
         "tool": "Debrief Your Calls",
         "text": "Debrief one call that ended with the patient staying at home",
         "mins": 20
        },
        {
         "id": "y3_staygo_w5_check1",
         "quiz": "y3_staygo",
         "tool": "Checkpoint quiz",
         "text": "15 questions on stay-or-go decisions and safety netting",
         "mins": 15
        },
        {
         "id": "y3_staygo_w5_cpd1",
         "tool": "CPD Portfolio",
         "text": "Check this block’s sessions show in your Activity Log",
         "mins": 10
        }
       ]
      }
     ]
    },
    {
     "id": "y3_groups",
     "title": "Children, pregnancy and mental health",
     "when": "Suggested: weeks 10 to 14",
     "weeks": [
      {
       "title": "Week 1 · Children",
       "steps": [
        {
         "id": "y3_groups_w1_ht1",
         "tool": "History Taking",
         "text": "Unwell child",
         "mins": 25
        },
        {
         "id": "y3_groups_w1_scen1",
         "tool": "Scenarios",
         "text": "Complete 3 paediatric incidents",
         "mins": 75,
         "target": true
        },
        {
         "id": "y3_groups_w1_chat1",
         "tool": "Chat",
         "text": "Ask how normal vital signs change with a child’s age",
         "mins": 10
        }
       ]
      },
      {
       "title": "Week 2 · Pregnancy",
       "steps": [
        {
         "id": "y3_groups_w2_ht2",
         "tool": "History Taking",
         "text": "Pregnancy problems",
         "mins": 25
        },
        {
         "id": "y3_groups_w2_scen2",
         "tool": "Scenarios",
         "text": "Complete 3 obstetric incidents",
         "mins": 75,
         "target": true
        },
        {
         "id": "y3_groups_w2_chat2",
         "tool": "Chat",
         "text": "Ask how pregnancy changes normal vital signs",
         "mins": 10
        }
       ]
      },
      {
       "title": "Week 3 · Mental health",
       "steps": [
        {
         "id": "y3_groups_w3_ht3",
         "tool": "History Taking",
         "text": "Mental health crisis: red flags and pitfalls again",
         "mins": 20
        },
        {
         "id": "y3_groups_w3_scen3",
         "tool": "Scenarios",
         "text": "Complete 3 mental health incidents",
         "mins": 75,
         "target": true
        }
       ]
      },
      {
       "title": "Week 4 · Practise harder",
       "steps": [
        {
         "id": "y3_groups_w4_scen4",
         "tool": "Scenarios",
         "text": "Complete 2 more paediatric and 2 more obstetric incidents",
         "mins": 100,
         "target": true
        },
        {
         "id": "y3_groups_w4_arrest1",
         "tool": "Cardiac Arrest Simulator",
         "text": "Paediatric ALS: one scenario",
         "mins": 25
        },
        {
         "id": "y3_groups_w4_arrest2",
         "tool": "Cardiac Arrest Simulator",
         "text": "Newborn Life Support: one scenario",
         "mins": 25
        }
       ]
      },
      {
       "title": "Week 5 · Prove it",
       "steps": [
        {
         "id": "y3_groups_w5_scen5",
         "tool": "Scenarios",
         "text": "Complete 2 more mental health incidents",
         "mins": 50,
         "target": true
        },
        {
         "id": "y3_groups_w5_debrief1",
         "tool": "Debrief Your Calls",
         "text": "Debrief one call with a child, a pregnant patient or a patient in crisis",
         "mins": 20
        },
        {
         "id": "y3_groups_w5_check1",
         "quiz": "y3_groups",
         "tool": "Checkpoint quiz",
         "text": "15 questions on children, pregnancy and mental health",
         "mins": 15
        },
        {
         "id": "y3_groups_w5_cpd1",
         "tool": "CPD Portfolio",
         "text": "Check this block’s sessions show in your Activity Log",
         "mins": 10
        }
       ]
      }
     ]
    },
    {
     "id": "y3_ecg",
     "title": "Time-critical ECGs",
     "when": "Suggested: weeks 15 to 19",
     "weeks": [
      {
       "title": "Week 1 · Patterns that cannot wait",
       "steps": [
        {
         "id": "y3_ecg_w1_ecg1",
         "tool": "ECG Tool",
         "text": "ST-Elevation (STEMI Pattern): the 12-lead and the real-world examples",
         "mins": 30
        },
        {
         "id": "y3_ecg_w1_ecg2",
         "tool": "ECG Tool",
         "text": "Hyperkalaemia Pattern",
         "mins": 20
        },
        {
         "id": "y3_ecg_w1_fc1",
         "tool": "Flash Cards",
         "text": "ECG Features deck: one session",
         "mins": 15
        }
       ]
      },
      {
       "title": "Week 2 · Conduction problems",
       "steps": [
        {
         "id": "y3_ecg_w2_ecg3",
         "tool": "ECG Tool",
         "text": "Left and Right Bundle Branch Block",
         "mins": 30
        },
        {
         "id": "y3_ecg_w2_ecg4",
         "tool": "ECG Tool",
         "text": "Wolff-Parkinson-White (WPW)",
         "mins": 20
        },
        {
         "id": "y3_ecg_w2_ecg5",
         "tool": "ECG Tool",
         "text": "Long QT Syndrome",
         "mins": 20
        }
       ]
      },
      {
       "title": "Week 3 · Arrest rhythms",
       "steps": [
        {
         "id": "y3_ecg_w3_ecg6",
         "tool": "ECG Tool",
         "text": "Ventricular Tachycardia (VT) and Torsades de Pointes",
         "mins": 25
        },
        {
         "id": "y3_ecg_w3_ecg7",
         "tool": "ECG Tool",
         "text": "Ventricular Fibrillation (VF), Asystole and PEA",
         "mins": 25
        },
        {
         "id": "y3_ecg_w3_arrest1",
         "tool": "Cardiac Arrest Simulator",
         "text": "Adult ALS: complete 2 scenarios",
         "mins": 50,
         "target": true
        }
       ]
      },
      {
       "title": "Week 4 · Practise",
       "steps": [
        {
         "id": "y3_ecg_w4_ecg8",
         "tool": "ECG Tool",
         "text": "Assess the STEMI pattern, the hyperkalaemia pattern and both bundle branch blocks",
         "mins": 45,
         "target": true
        },
        {
         "id": "y3_ecg_w4_sa1",
         "tool": "Short Answer Practice",
         "text": "Complete 3 cardiovascular cases, Advanced level",
         "mins": 50,
         "target": true
        },
        {
         "id": "y3_ecg_w4_scen1",
         "tool": "Scenarios",
         "text": "Complete 3 cardiac incidents at NQP level",
         "mins": 75,
         "target": true
        }
       ]
      },
      {
       "title": "Week 5 · Prove it",
       "steps": [
        {
         "id": "y3_ecg_w5_arrest2",
         "tool": "Cardiac Arrest Simulator",
         "text": "Traumatic Cardiac Arrest: one scenario",
         "mins": 25
        },
        {
         "id": "y3_ecg_w5_clue1",
         "tool": "Clue Hunt",
         "text": "Solve the hard case “Indigestion and feeling unwell” again, without missing a clue",
         "mins": 15
        },
        {
         "id": "y3_ecg_w5_check1",
         "quiz": "y3_ecg",
         "tool": "Checkpoint quiz",
         "text": "15 questions on time-critical ECGs and arrest rhythms",
         "mins": 15
        },
        {
         "id": "y3_ecg_w5_cpd1",
         "tool": "CPD Portfolio",
         "text": "Check this block’s sessions show in your Activity Log",
         "mins": 10
        }
       ]
      }
     ]
    },
    {
     "id": "y3_others",
     "title": "Working with others",
     "when": "Suggested: weeks 20 to 23",
     "weeks": [
      {
       "title": "Week 1 · Other services",
       "steps": [
        {
         "id": "y3_others_w1_place1",
         "tool": "On Placement",
         "text": "Talking to your GP, 111 and other agencies",
         "mins": 15,
         "where": "Learn › On Placement › Third year",
         "href": "placement-year-3.html"
        },
        {
         "id": "y3_others_w1_atmist1",
         "tool": "ATMIST/SBAR",
         "text": "Build 3 SBAR handovers from scenarios you have done, as if speaking to a GP",
         "mins": 40,
         "target": true
        }
       ]
      },
      {
       "title": "Week 2 · Difficult conversations",
       "steps": [
        {
         "id": "y3_others_w2_place2",
         "tool": "On Placement",
         "text": "Difficult conversations",
         "mins": 15,
         "where": "Learn › On Placement › Third year",
         "href": "placement-year-3.html"
        },
        {
         "id": "y3_others_w2_scen1",
         "tool": "Scenarios",
         "text": "Complete 2 incidents, concentrating on how you explain things to the patient and family",
         "mins": 50,
         "target": true
        },
        {
         "id": "y3_others_w2_chat1",
         "tool": "Chat",
         "text": "Ask for ways to explain a decision to a worried relative",
         "mins": 10
        }
       ]
      },
      {
       "title": "Week 3 · Records and handover",
       "steps": [
        {
         "id": "y3_others_w3_epcr1",
         "tool": "ePCR Practice",
         "text": "Role-play a call that ends in a referral, and check a GP could follow the record",
         "mins": 30
        },
        {
         "id": "y3_others_w3_epcr2",
         "tool": "ePCR Practice",
         "text": "A second role-play, using the tips from the first",
         "mins": 30,
         "target": true
        },
        {
         "id": "y3_others_w3_atmist2",
         "tool": "ATMIST/SBAR",
         "text": "Build 3 ATMIST pre-alerts, saying each one out loud",
         "mins": 30,
         "target": true
        }
       ]
      },
      {
       "title": "Week 4 · Prove it",
       "steps": [
        {
         "id": "y3_others_w4_scen2",
         "tool": "Scenarios",
         "text": "Complete 3 incidents at NQP level through to Handover",
         "mins": 75,
         "target": true
        },
        {
         "id": "y3_others_w4_debrief1",
         "tool": "Debrief Your Calls",
         "text": "Debrief one call where you worked with another service",
         "mins": 20
        },
        {
         "id": "y3_others_w4_check1",
         "quiz": "y3_others",
         "tool": "Checkpoint quiz",
         "text": "15 questions on communication and working with others",
         "mins": 15
        },
        {
         "id": "y3_others_w4_cpd1",
         "tool": "CPD Portfolio",
         "text": "Check this block’s sessions show in your Activity Log",
         "mins": 10
        }
       ]
      }
     ]
    },
    {
     "id": "y3_human",
     "title": "Human factors",
     "when": "Suggested: weeks 24 to 27",
     "weeks": [
      {
       "title": "Week 1 · How we go wrong",
       "steps": [
        {
         "id": "y3_human_w1_place1",
         "tool": "On Placement",
         "text": "Cognitive overload",
         "mins": 15,
         "where": "Learn › On Placement › Third year",
         "href": "placement-year-3.html"
        },
        {
         "id": "y3_human_w1_place2",
         "tool": "On Placement",
         "text": "The deliberate reset",
         "mins": 15,
         "where": "Learn › On Placement › Third year",
         "href": "placement-year-3.html"
        },
        {
         "id": "y3_human_w1_place3",
         "tool": "On Placement",
         "text": "Human factors on the road",
         "mins": 15,
         "where": "Learn › On Placement › Third year",
         "href": "placement-year-3.html"
        },
        {
         "id": "y3_human_w1_chat1",
         "tool": "Chat",
         "text": "Ask about one human factor you have seen affect a job",
         "mins": 10
        }
       ]
      },
      {
       "title": "Week 2 · Learning from others",
       "steps": [
        {
         "id": "y3_human_w2_inquest1",
         "tool": "Lessons from Inquests",
         "text": "Work through this month’s case and save your reflection",
         "mins": 30
        },
        {
         "id": "y3_human_w2_fc1",
         "tool": "Flash Cards",
         "text": "Professional Practice deck: two sessions",
         "mins": 30,
         "target": true
        },
        {
         "id": "y3_human_w2_debrief1",
         "tool": "Debrief Your Calls",
         "text": "Debrief one call where you felt overloaded",
         "mins": 20
        }
       ]
      },
      {
       "title": "Week 3 · Practise the reset",
       "steps": [
        {
         "id": "y3_human_w3_scen1",
         "tool": "Scenarios",
         "text": "Complete 4 incidents at NQP level, pausing once in each for a deliberate reset",
         "mins": 100,
         "target": true
        },
        {
         "id": "y3_human_w3_mi1",
         "tool": "Major Incident Training",
         "text": "MITT in Guided mode: one incident",
         "mins": 25
        }
       ]
      },
      {
       "title": "Week 4 · Prove it",
       "steps": [
        {
         "id": "y3_human_w4_inquest2",
         "tool": "Lessons from Inquests",
         "text": "Work through another case: an earlier one, or next month’s when it is released",
         "mins": 30
        },
        {
         "id": "y3_human_w4_check1",
         "quiz": "y3_human",
         "tool": "Checkpoint quiz",
         "text": "15 questions on human factors and learning from incidents",
         "mins": 15
        },
        {
         "id": "y3_human_w4_cpd1",
         "tool": "CPD Portfolio",
         "text": "Check this block’s sessions show in your Activity Log",
         "mins": 10
        }
       ]
      }
     ]
    },
    {
     "id": "y3_mi",
     "title": "Major incidents",
     "when": "Suggested: weeks 28 to 30",
     "weeks": [
      {
       "title": "Week 1 · Ten Second Triage",
       "steps": [
        {
         "id": "y3_mi_w1_mi1",
         "tool": "Major Incident Training",
         "text": "Ten Second Triage in Guided mode: complete 2 incidents",
         "mins": 30
        },
        {
         "id": "y3_mi_w1_mi2",
         "tool": "Major Incident Training",
         "text": "Ten Second Triage in Hard Mode: complete 3 incidents",
         "mins": 45,
         "target": true
        }
       ]
      },
      {
       "title": "Week 2 · MITT",
       "steps": [
        {
         "id": "y3_mi_w2_mi3",
         "tool": "Major Incident Training",
         "text": "MITT in Guided mode: complete 2 incidents",
         "mins": 40
        },
        {
         "id": "y3_mi_w2_mi4",
         "tool": "Major Incident Training",
         "text": "MITT in Hard Mode: complete 2 incidents",
         "mins": 40,
         "target": true
        },
        {
         "id": "y3_mi_w2_chat1",
         "tool": "Chat",
         "text": "Ask what a METHANE report is and when it is used",
         "mins": 10
        }
       ]
      },
      {
       "title": "Week 3 · Prove it",
       "steps": [
        {
         "id": "y3_mi_w3_mi5",
         "tool": "Major Incident Training",
         "text": "One Ten Second Triage and one MITT incident in Hard Mode, reading each Incident Debrief",
         "mins": 40,
         "target": true
        },
        {
         "id": "y3_mi_w3_atmist1",
         "tool": "ATMIST/SBAR",
         "text": "Build a pre-alert for one casualty from an incident",
         "mins": 15
        },
        {
         "id": "y3_mi_w3_check1",
         "quiz": "y3_mi",
         "tool": "Checkpoint quiz",
         "text": "15 questions on triage and major incidents",
         "mins": 15
        },
        {
         "id": "y3_mi_w3_cpd1",
         "tool": "CPD Portfolio",
         "text": "Check this block’s sessions show in your Activity Log",
         "mins": 10
        }
       ]
      }
     ]
    },
    {
     "id": "y3_signoff",
     "title": "Sign-off and your first job",
     "when": "Suggested: weeks 31 to 35",
     "weeks": [
      {
       "title": "Week 1 · Law and ethics",
       "steps": [
        {
         "id": "y3_signoff_w1_sa1",
         "tool": "Short Answer Practice",
         "text": "Complete 3 law, ethics and professional practice cases, Introduction level",
         "mins": 45,
         "target": true
        },
        {
         "id": "y3_signoff_w1_fc1",
         "tool": "Flash Cards",
         "text": "Professional Practice deck: finish a session with 80% or more",
         "mins": 20,
         "target": true
        },
        {
         "id": "y3_signoff_w1_chat1",
         "tool": "Chat",
         "text": "Ask about one professional or ethical question from placement",
         "mins": 10
        }
       ]
      },
      {
       "title": "Week 2 · Advanced cases",
       "steps": [
        {
         "id": "y3_signoff_w2_sa2",
         "tool": "Short Answer Practice",
         "text": "Complete 3 law, ethics and professional practice cases, Advanced level",
         "mins": 50,
         "target": true
        },
        {
         "id": "y3_signoff_w2_sa3",
         "tool": "Short Answer Practice",
         "text": "Complete 3 Advanced cases from the clinical category you find hardest",
         "mins": 50,
         "target": true
        }
       ]
      },
      {
       "title": "Week 3 · Interviews",
       "steps": [
        {
         "id": "y3_signoff_w3_interview1",
         "tool": "Interview Prep",
         "text": "Take the tour, then NHS Trust Interview, Values-Based: answer 5 questions",
         "mins": 30
        },
        {
         "id": "y3_signoff_w3_interview2",
         "tool": "Interview Prep",
         "text": "NHS Trust Interview, Competency: answer 5 questions",
         "mins": 30,
         "target": true
        },
        {
         "id": "y3_signoff_w3_interview3",
         "tool": "Interview Prep",
         "text": "NHS Trust Interview, Clinical: answer 5 questions",
         "mins": 30,
         "target": true
        }
       ]
      },
      {
       "title": "Week 4 · Under pressure",
       "steps": [
        {
         "id": "y3_signoff_w4_interview4",
         "tool": "Interview Prep",
         "text": "NHS Trust Interview, Random Mix in Hot Seat Mode: answer 5 questions",
         "mins": 30,
         "target": true
        },
        {
         "id": "y3_signoff_w4_osce1",
         "tool": "OSCE Practice",
         "text": "One system of your choice in Examiner Mode, marking yourself",
         "mins": 40
        },
        {
         "id": "y3_signoff_w4_ready1",
         "tool": "Readiness Score",
         "text": "Retake and compare with your baseline for the year",
         "mins": 10
        }
       ]
      },
      {
       "title": "Week 5 · End of course check",
       "steps": [
        {
         "id": "y3_signoff_w5_check1",
         "quiz": "y3_signoff",
         "tool": "Checkpoint quiz",
         "text": "End of course: 30 questions across all eight blocks",
         "mins": 25
        },
        {
         "id": "y3_signoff_w5_debrief1",
         "tool": "Debrief Your Calls",
         "text": "Debrief the call that has shaped you most as a clinician",
         "mins": 20
        },
        {
         "id": "y3_signoff_w5_cpd1",
         "tool": "CPD Portfolio",
         "text": "Export your CPD report for your portfolio",
         "mins": 10
        }
       ]
      }
     ]
    }
   ]
  },
  {
   "id": "app",
   "badge": "A",
   "name": "Apprenticeship",
   "tag": "For apprentices already working on the road",
   "note": "This path is Paramind’s own suggested order of study. It has not been mapped to the apprenticeship standard, so follow your training provider’s programme first.",
   "welcome": {
    "lead": "Studying while you are working full-time shifts takes real commitment, and you have chosen to give it a structure. That is exactly how apprentices who do well go about it.",
    "tips": [
     "You see patients every shift, so use them. Debrief a real call each week, with no patient details.",
     "Keep sessions short. One or two steps after a shift adds up faster than you would think.",
     "Your training provider’s programme comes first. Use this plan to back it up, and move blocks around to match."
    ],
    "video": "videos/study-plan-app.mp4",
    "poster": "videos/study-plan-app.jpg"
   },
   "blocks": [
    {
     "id": "app_start",
     "title": "From crew member to student clinician",
     "when": "Suggested: about 4 weeks",
     "weeks": [
      {
       "title": "Week 1 · Seeing the job differently",
       "steps": [
        {
         "id": "app_start_w1_place1",
         "tool": "On Placement",
         "text": "The job in your head",
         "mins": 15,
         "where": "Learn › On Placement › First year",
         "href": "placement-year-1.html"
        },
        {
         "id": "app_start_w1_place2",
         "tool": "On Placement",
         "text": "Reading the scene",
         "mins": 15,
         "where": "Learn › On Placement › First year",
         "href": "placement-year-1.html"
        },
        {
         "id": "app_start_w1_ready1",
         "tool": "Readiness Score",
         "text": "Take your baseline at Student Paramedic level and note the score",
         "mins": 10
        },
        {
         "id": "app_start_w1_fc1",
         "tool": "Flash Cards",
         "text": "Medical Terminology deck: two sessions",
         "mins": 30,
         "target": true
        }
       ]
      },
      {
       "title": "Week 2 · Taking the lead",
       "steps": [
        {
         "id": "app_start_w2_place3",
         "tool": "On Placement",
         "text": "Your first impression",
         "mins": 15,
         "where": "Learn › On Placement › First year",
         "href": "placement-year-1.html"
        },
        {
         "id": "app_start_w2_scen1",
         "tool": "Scenarios",
         "text": "Complete 2 incidents at Student level, thinking as the lead clinician",
         "mins": 50,
         "target": true
        },
        {
         "id": "app_start_w2_chat1",
         "tool": "Chat",
         "text": "Ask about something you have seen done on the road but never had explained",
         "mins": 10
        }
       ]
      },
      {
       "title": "Week 3 · Building the habit",
       "steps": [
        {
         "id": "app_start_w3_fc2",
         "tool": "Flash Cards",
         "text": "Medical Terminology deck: finish a session with 80% or more",
         "mins": 20,
         "target": true
        },
        {
         "id": "app_start_w3_fc3",
         "tool": "Flash Cards",
         "text": "Professional Practice deck: first session",
         "mins": 15
        },
        {
         "id": "app_start_w3_debrief1",
         "tool": "Debrief Your Calls",
         "text": "Debrief one call from your own shifts, concentrating on what you were thinking",
         "mins": 20
        }
       ]
      },
      {
       "title": "Week 4 · Prove it",
       "steps": [
        {
         "id": "app_start_w4_scen2",
         "tool": "Scenarios",
         "text": "Complete 2 more incidents at Student level",
         "mins": 50,
         "target": true
        },
        {
         "id": "app_start_w4_check1",
         "quiz": "app_start",
         "tool": "Checkpoint quiz",
         "text": "15 questions on terminology, the scene and your new role",
         "mins": 15
        },
        {
         "id": "app_start_w4_cpd1",
         "tool": "CPD Portfolio",
         "text": "Check this block’s sessions show in your Activity Log",
         "mins": 10
        }
       ]
      }
     ]
    },
    {
     "id": "app_assess",
     "title": "Assessment foundations",
     "when": "Suggested: about 5 weeks",
     "weeks": [
      {
       "title": "Week 1 · The primary survey",
       "steps": [
        {
         "id": "app_assess_w1_place1",
         "tool": "On Placement",
         "text": "ABCDE — but actually",
         "mins": 15,
         "where": "Learn › On Placement › First year",
         "href": "placement-year-1.html"
        },
        {
         "id": "app_assess_w1_fc1",
         "tool": "Flash Cards",
         "text": "Assessment Frameworks deck: two sessions",
         "mins": 30,
         "target": true
        },
        {
         "id": "app_assess_w1_scen1",
         "tool": "Scenarios",
         "text": "Complete 2 incidents, saying your primary survey out loud",
         "mins": 50,
         "target": true
        }
       ]
      },
      {
       "title": "Week 2 · Vital signs",
       "steps": [
        {
         "id": "app_assess_w2_place2",
         "tool": "On Placement",
         "text": "The vital signs story",
         "mins": 15,
         "where": "Learn › On Placement › First year",
         "href": "placement-year-1.html"
        },
        {
         "id": "app_assess_w2_fc2",
         "tool": "Flash Cards",
         "text": "Clinical Signs & Symptoms deck: two sessions",
         "mins": 30,
         "target": true
        },
        {
         "id": "app_assess_w2_ap1",
         "tool": "A&P Connections",
         "text": "Pick two questions about why vital signs change",
         "mins": 20
        }
       ]
      },
      {
       "title": "Week 3 · When it does not fit",
       "steps": [
        {
         "id": "app_assess_w3_place3",
         "tool": "On Placement",
         "text": "When ABCDE breaks",
         "mins": 15,
         "where": "Learn › On Placement › Second year",
         "href": "placement-year-2.html"
        },
        {
         "id": "app_assess_w3_osce1",
         "tool": "OSCE Practice",
         "text": "One system of your choice in Study Mode: Examination section",
         "mins": 30
        },
        {
         "id": "app_assess_w3_diff1",
         "tool": "Differentials",
         "text": "Enter a patient like one from a recent shift, with no patient details, and read the guidance",
         "mins": 15
        }
       ]
      },
      {
       "title": "Week 4 · Practise",
       "steps": [
        {
         "id": "app_assess_w4_scen2",
         "tool": "Scenarios",
         "text": "Complete 3 incidents from different categories",
         "mins": 75,
         "target": true
        },
        {
         "id": "app_assess_w4_fc3",
         "tool": "Flash Cards",
         "text": "Assessment Frameworks deck: finish a session with 80% or more",
         "mins": 20,
         "target": true
        }
       ]
      },
      {
       "title": "Week 5 · Prove it",
       "steps": [
        {
         "id": "app_assess_w5_scen3",
         "tool": "Scenarios",
         "text": "Complete 2 incidents and give your reasoning with each working impression",
         "mins": 50,
         "target": true
        },
        {
         "id": "app_assess_w5_debrief1",
         "tool": "Debrief Your Calls",
         "text": "Debrief one call where the observations told the story",
         "mins": 20
        },
        {
         "id": "app_assess_w5_check1",
         "quiz": "app_assess",
         "tool": "Checkpoint quiz",
         "text": "15 questions on assessment and vital signs",
         "mins": 15
        },
        {
         "id": "app_assess_w5_cpd1",
         "tool": "CPD Portfolio",
         "text": "Check this block’s sessions show in your Activity Log",
         "mins": 10
        }
       ]
      }
     ]
    },
    {
     "id": "app_heart",
     "title": "Heart and circulation",
     "when": "Suggested: about 6 weeks",
     "weeks": [
      {
       "title": "Week 1 · Learn the pump",
       "steps": [
        {
         "id": "app_heart_w1_fc1",
         "tool": "Flash Cards",
         "text": "Cardiovascular A&P deck: first session, then two more",
         "mins": 40,
         "target": true
        },
        {
         "id": "app_heart_w1_ap1",
         "tool": "A&P Connections",
         "text": "Pick three questions about the heart and circulation",
         "mins": 20
        },
        {
         "id": "app_heart_w1_ecg1",
         "tool": "ECG Tool",
         "text": "Normal sinus rhythm: monitor, 12-lead and Heart view, then How to read it",
         "mins": 20
        }
       ]
      },
      {
       "title": "Week 2 · Learn the rhythms",
       "steps": [
        {
         "id": "app_heart_w2_ecg2",
         "tool": "ECG Tool",
         "text": "Assess sinus bradycardia, sinus tachycardia and sinus arrhythmia",
         "mins": 30,
         "target": true
        },
        {
         "id": "app_heart_w2_fc2",
         "tool": "Flash Cards",
         "text": "ECG Features deck: first session",
         "mins": 15
        },
        {
         "id": "app_heart_w2_fc3",
         "tool": "Flash Cards",
         "text": "Cardiovascular A&P deck: a session on the cards you missed",
         "mins": 15
        }
       ]
      },
      {
       "title": "Week 3 · Learn the history",
       "steps": [
        {
         "id": "app_heart_w3_ht1",
         "tool": "History Taking",
         "text": "Chest pain, including red flags and pitfalls",
         "mins": 25
        },
        {
         "id": "app_heart_w3_ht2",
         "tool": "History Taking",
         "text": "Palpitations",
         "mins": 20
        },
        {
         "id": "app_heart_w3_ht3",
         "tool": "History Taking",
         "text": "Fall or collapse",
         "mins": 20
        }
       ]
      },
      {
       "title": "Week 4 · Practise",
       "steps": [
        {
         "id": "app_heart_w4_scen1",
         "tool": "Scenarios",
         "text": "Complete 3 cardiac incidents",
         "mins": 70,
         "target": true
        },
        {
         "id": "app_heart_w4_clue1",
         "tool": "Clue Hunt",
         "text": "Solve the easy case “Chest pain”",
         "mins": 10
        },
        {
         "id": "app_heart_w4_osce1",
         "tool": "OSCE Practice",
         "text": "Cardiovascular in Study Mode: History Taking and Examination sections",
         "mins": 30
        }
       ]
      },
      {
       "title": "Week 5 · Practise harder",
       "steps": [
        {
         "id": "app_heart_w5_ecg3",
         "tool": "ECG Tool",
         "text": "Assess atrial fibrillation and atrial flutter",
         "mins": 25,
         "target": true
        },
        {
         "id": "app_heart_w5_sa1",
         "tool": "Short Answer Practice",
         "text": "Complete 3 cardiovascular cases, Introduction level",
         "mins": 45,
         "target": true
        },
        {
         "id": "app_heart_w5_scen2",
         "tool": "Scenarios",
         "text": "Complete 3 more cardiac incidents",
         "mins": 70,
         "target": true
        },
        {
         "id": "app_heart_w5_diff1",
         "tool": "Differentials",
         "text": "Chest pain with three different sets of vital signs",
         "mins": 15
        }
       ]
      },
      {
       "title": "Week 6 · Prove it",
       "steps": [
        {
         "id": "app_heart_w6_fc4",
         "tool": "Flash Cards",
         "text": "Cardiovascular A&P deck: finish a session with 80% or more",
         "mins": 20,
         "target": true
        },
        {
         "id": "app_heart_w6_check1",
         "quiz": "app_heart",
         "tool": "Checkpoint quiz",
         "text": "15 questions on heart and circulation",
         "mins": 15
        },
        {
         "id": "app_heart_w6_debrief1",
         "tool": "Debrief Your Calls",
         "text": "Debrief one cardiac call from your shifts",
         "mins": 20
        },
        {
         "id": "app_heart_w6_cpd1",
         "tool": "CPD Portfolio",
         "text": "Check this block’s sessions show in your Activity Log",
         "mins": 10
        }
       ]
      }
     ]
    },
    {
     "id": "app_breathing",
     "title": "Breathing",
     "when": "Suggested: about 6 weeks",
     "weeks": [
      {
       "title": "Week 1 · Learn the lungs",
       "steps": [
        {
         "id": "app_breathing_w1_fc1",
         "tool": "Flash Cards",
         "text": "Respiratory A&P deck: first session, then two more",
         "mins": 45,
         "target": true
        },
        {
         "id": "app_breathing_w1_ap1",
         "tool": "A&P Connections",
         "text": "Pick three questions about breathing",
         "mins": 20
        }
       ]
      },
      {
       "title": "Week 2 · Learn the signs",
       "steps": [
        {
         "id": "app_breathing_w2_clue1",
         "tool": "Clue Hunt",
         "text": "Solve the easy case “Difficulty in breathing”, listening to the breath sounds",
         "mins": 15
        },
        {
         "id": "app_breathing_w2_osce1",
         "tool": "OSCE Practice",
         "text": "Respiratory in Study Mode: Examination section",
         "mins": 30
        },
        {
         "id": "app_breathing_w2_fc2",
         "tool": "Flash Cards",
         "text": "Clinical Signs & Symptoms deck: one session",
         "mins": 15
        }
       ]
      },
      {
       "title": "Week 3 · Learn the history",
       "steps": [
        {
         "id": "app_breathing_w3_ht1",
         "tool": "History Taking",
         "text": "Breathing difficulty",
         "mins": 25
        },
        {
         "id": "app_breathing_w3_ht2",
         "tool": "History Taking",
         "text": "Allergic reaction",
         "mins": 20
        },
        {
         "id": "app_breathing_w3_chat1",
         "tool": "Chat",
         "text": "Ask about two causes of breathlessness you mix up",
         "mins": 10
        }
       ]
      },
      {
       "title": "Week 4 · Practise",
       "steps": [
        {
         "id": "app_breathing_w4_scen1",
         "tool": "Scenarios",
         "text": "Complete 3 respiratory incidents",
         "mins": 70,
         "target": true
        },
        {
         "id": "app_breathing_w4_diff1",
         "tool": "Differentials",
         "text": "Breathlessness with three different sets of vital signs",
         "mins": 15
        },
        {
         "id": "app_breathing_w4_clue2",
         "tool": "Clue Hunt",
         "text": "Solve the easy cases “Cough and breathlessness” and “Worsening breathlessness”",
         "mins": 20,
         "target": true
        }
       ]
      },
      {
       "title": "Week 5 · Practise harder",
       "steps": [
        {
         "id": "app_breathing_w5_sa1",
         "tool": "Short Answer Practice",
         "text": "Complete 3 respiratory cases, Introduction level",
         "mins": 45,
         "target": true
        },
        {
         "id": "app_breathing_w5_scen2",
         "tool": "Scenarios",
         "text": "Complete 3 more respiratory incidents",
         "mins": 70,
         "target": true
        }
       ]
      },
      {
       "title": "Week 6 · Prove it",
       "steps": [
        {
         "id": "app_breathing_w6_fc3",
         "tool": "Flash Cards",
         "text": "Respiratory A&P deck: finish a session with 80% or more",
         "mins": 20,
         "target": true
        },
        {
         "id": "app_breathing_w6_check1",
         "quiz": "app_breathing",
         "tool": "Checkpoint quiz",
         "text": "15 questions on breathing",
         "mins": 15
        },
        {
         "id": "app_breathing_w6_debrief1",
         "tool": "Debrief Your Calls",
         "text": "Debrief one call with a breathless patient",
         "mins": 20
        },
        {
         "id": "app_breathing_w6_cpd1",
         "tool": "CPD Portfolio",
         "text": "Check this block’s sessions show in your Activity Log",
         "mins": 10
        }
       ]
      }
     ]
    },
    {
     "id": "app_hist",
     "title": "Histories and handover",
     "when": "Suggested: about 5 weeks",
     "weeks": [
      {
       "title": "Week 1 · The questions",
       "steps": [
        {
         "id": "app_hist_w1_place1",
         "tool": "On Placement",
         "text": "SAMPLE done properly",
         "mins": 15,
         "where": "Learn › On Placement › First year",
         "href": "placement-year-1.html"
        },
        {
         "id": "app_hist_w1_place2",
         "tool": "On Placement",
         "text": "SOCRATES — the pain conversation",
         "mins": 15,
         "where": "Learn › On Placement › Second year",
         "href": "placement-year-2.html"
        },
        {
         "id": "app_hist_w1_ht1",
         "tool": "History Taking",
         "text": "Medical model",
         "mins": 20
        },
        {
         "id": "app_hist_w1_ht2",
         "tool": "History Taking",
         "text": "SOCRATES",
         "mins": 15
        },
        {
         "id": "app_hist_w1_ht3",
         "tool": "History Taking",
         "text": "Review of systems",
         "mins": 15
        }
       ]
      },
      {
       "title": "Week 2 · Everyday presentations",
       "steps": [
        {
         "id": "app_hist_w2_ht4",
         "tool": "History Taking",
         "text": "Abdominal pain",
         "mins": 25
        },
        {
         "id": "app_hist_w2_ht5",
         "tool": "History Taking",
         "text": "Back pain",
         "mins": 20
        },
        {
         "id": "app_hist_w2_ht6",
         "tool": "History Taking",
         "text": "Headache",
         "mins": 20
        },
        {
         "id": "app_hist_w2_place3",
         "tool": "On Placement",
         "text": "Talking to patients",
         "mins": 15,
         "where": "Learn › On Placement › First year",
         "href": "placement-year-1.html"
        }
       ]
      },
      {
       "title": "Week 3 · The record",
       "steps": [
        {
         "id": "app_hist_w3_epcr1",
         "tool": "ePCR Practice",
         "text": "Role-play one call, then compare the record with your own notes",
         "mins": 30
        },
        {
         "id": "app_hist_w3_epcr2",
         "tool": "ePCR Practice",
         "text": "A second role-play, using the tips from the first",
         "mins": 30,
         "target": true
        },
        {
         "id": "app_hist_w3_ht7",
         "tool": "History Taking",
         "text": "Abdominal pain: the section on how to document",
         "mins": 15
        }
       ]
      },
      {
       "title": "Week 4 · The handover",
       "steps": [
        {
         "id": "app_hist_w4_place4",
         "tool": "On Placement",
         "text": "ATMIST — pre-alert and handover",
         "mins": 15,
         "where": "Learn › On Placement › Second year",
         "href": "placement-year-2.html"
        },
        {
         "id": "app_hist_w4_atmist1",
         "tool": "ATMIST/SBAR",
         "text": "Build 3 pre-alerts from scenarios you have done",
         "mins": 40,
         "target": true
        },
        {
         "id": "app_hist_w4_scen1",
         "tool": "Scenarios",
         "text": "Complete 3 incidents through to Handover",
         "mins": 75,
         "target": true
        }
       ]
      },
      {
       "title": "Week 5 · Prove it",
       "steps": [
        {
         "id": "app_hist_w5_scen2",
         "tool": "Scenarios",
         "text": "Complete 3 abdominal incidents",
         "mins": 75,
         "target": true
        },
        {
         "id": "app_hist_w5_debrief1",
         "tool": "Debrief Your Calls",
         "text": "Debrief one handover you gave or heard on shift",
         "mins": 20
        },
        {
         "id": "app_hist_w5_check1",
         "quiz": "app_hist",
         "tool": "Checkpoint quiz",
         "text": "15 questions on history, records and handover",
         "mins": 15
        },
        {
         "id": "app_hist_w5_cpd1",
         "tool": "CPD Portfolio",
         "text": "Check this block’s sessions show in your Activity Log",
         "mins": 10
        }
       ]
      }
     ]
    },
    {
     "id": "app_reason",
     "title": "Reasoning and differentials",
     "when": "Suggested: about 5 weeks",
     "weeks": [
      {
       "title": "Week 1 · Pattern recognition",
       "steps": [
        {
         "id": "app_reason_w1_place1",
         "tool": "On Placement",
         "text": "Spot the pattern",
         "mins": 15,
         "where": "Learn › On Placement › Second year",
         "href": "placement-year-2.html"
        },
        {
         "id": "app_reason_w1_place2",
         "tool": "On Placement",
         "text": "The differential mindset",
         "mins": 15,
         "where": "Learn › On Placement › Second year",
         "href": "placement-year-2.html"
        },
        {
         "id": "app_reason_w1_fc1",
         "tool": "Flash Cards",
         "text": "Things That Catch Paramedics Out deck: first session",
         "mins": 15
        },
        {
         "id": "app_reason_w1_clue1",
         "tool": "Clue Hunt",
         "text": "Solve 3 easy cases",
         "mins": 30,
         "target": true
        }
       ]
      },
      {
       "title": "Week 2 · The differential mindset",
       "steps": [
        {
         "id": "app_reason_w2_diff1",
         "tool": "Differentials",
         "text": "Chest pain with three different sets of vital signs",
         "mins": 15
        },
        {
         "id": "app_reason_w2_diff2",
         "tool": "Differentials",
         "text": "Breathlessness with three different sets of vital signs",
         "mins": 15
        },
        {
         "id": "app_reason_w2_diff3",
         "tool": "Differentials",
         "text": "Collapse with three different sets of vital signs",
         "mins": 15
        },
        {
         "id": "app_reason_w2_clue2",
         "tool": "Clue Hunt",
         "text": "Solve easy cases until you have done all 10",
         "mins": 60,
         "target": true
        }
       ]
      },
      {
       "title": "Week 3 · Practise",
       "steps": [
        {
         "id": "app_reason_w3_scen1",
         "tool": "Scenarios",
         "text": "Complete 4 incidents from four categories, writing down three possible causes before your working impression",
         "mins": 100,
         "target": true
        },
        {
         "id": "app_reason_w3_clue3",
         "tool": "Clue Hunt",
         "text": "Solve 3 intermediate cases",
         "mins": 35,
         "target": true
        }
       ]
      },
      {
       "title": "Week 4 · Practise harder",
       "steps": [
        {
         "id": "app_reason_w4_clue4",
         "tool": "Clue Hunt",
         "text": "Solve 3 more intermediate cases",
         "mins": 35,
         "target": true
        },
        {
         "id": "app_reason_w4_sa1",
         "tool": "Short Answer Practice",
         "text": "Complete 2 cases from any category, Introduction level",
         "mins": 30,
         "target": true
        },
        {
         "id": "app_reason_w4_fc2",
         "tool": "Flash Cards",
         "text": "Things That Catch Paramedics Out deck: two more sessions",
         "mins": 30,
         "target": true
        }
       ]
      },
      {
       "title": "Week 5 · Prove it",
       "steps": [
        {
         "id": "app_reason_w5_scen2",
         "tool": "Scenarios",
         "text": "Complete 3 incidents you have not done before",
         "mins": 75,
         "target": true
        },
        {
         "id": "app_reason_w5_debrief1",
         "tool": "Debrief Your Calls",
         "text": "Debrief one call where your first impression was wrong",
         "mins": 20
        },
        {
         "id": "app_reason_w5_check1",
         "quiz": "app_reason",
         "tool": "Checkpoint quiz",
         "text": "15 questions on reasoning and thinking traps",
         "mins": 15
        },
        {
         "id": "app_reason_w5_cpd1",
         "tool": "CPD Portfolio",
         "text": "Check this block’s sessions show in your Activity Log",
         "mins": 10
        }
       ]
      }
     ]
    },
    {
     "id": "app_clinical",
     "title": "Neurological, sepsis and special groups",
     "when": "Suggested: about 6 weeks",
     "weeks": [
      {
       "title": "Week 1 · The nervous system",
       "steps": [
        {
         "id": "app_clinical_w1_ht1",
         "tool": "History Taking",
         "text": "Stroke symptoms",
         "mins": 25
        },
        {
         "id": "app_clinical_w1_ht2",
         "tool": "History Taking",
         "text": "Seizure",
         "mins": 20
        },
        {
         "id": "app_clinical_w1_scen1",
         "tool": "Scenarios",
         "text": "Complete 3 neurological incidents",
         "mins": 75,
         "target": true
        }
       ]
      },
      {
       "title": "Week 2 · Sepsis",
       "steps": [
        {
         "id": "app_clinical_w2_place1",
         "tool": "On Placement",
         "text": "Red flags and safety netting",
         "mins": 15,
         "where": "Learn › On Placement › Second year",
         "href": "placement-year-2.html"
        },
        {
         "id": "app_clinical_w2_ht3",
         "tool": "History Taking",
         "text": "Generally unwell older adult",
         "mins": 25
        },
        {
         "id": "app_clinical_w2_bloods1",
         "tool": "Understanding Bloods",
         "text": "Lactate and White Cell Count",
         "mins": 20
        },
        {
         "id": "app_clinical_w2_sa1",
         "tool": "Short Answer Practice",
         "text": "Complete 3 sepsis and infection cases, Introduction level",
         "mins": 45,
         "target": true
        }
       ]
      },
      {
       "title": "Week 3 · Children",
       "steps": [
        {
         "id": "app_clinical_w3_ht4",
         "tool": "History Taking",
         "text": "Unwell child",
         "mins": 25
        },
        {
         "id": "app_clinical_w3_scen2",
         "tool": "Scenarios",
         "text": "Complete 3 paediatric incidents",
         "mins": 75,
         "target": true
        }
       ]
      },
      {
       "title": "Week 4 · Pregnancy",
       "steps": [
        {
         "id": "app_clinical_w4_ht5",
         "tool": "History Taking",
         "text": "Pregnancy problems",
         "mins": 25
        },
        {
         "id": "app_clinical_w4_scen3",
         "tool": "Scenarios",
         "text": "Complete 3 obstetric incidents",
         "mins": 75,
         "target": true
        }
       ]
      },
      {
       "title": "Week 5 · Mental health",
       "steps": [
        {
         "id": "app_clinical_w5_ht6",
         "tool": "History Taking",
         "text": "Mental health crisis",
         "mins": 25
        },
        {
         "id": "app_clinical_w5_place2",
         "tool": "On Placement",
         "text": "The reluctant patient",
         "mins": 15,
         "where": "Learn › On Placement › Second year",
         "href": "placement-year-2.html"
        },
        {
         "id": "app_clinical_w5_scen4",
         "tool": "Scenarios",
         "text": "Complete 2 mental health incidents",
         "mins": 50,
         "target": true
        }
       ]
      },
      {
       "title": "Week 6 · Prove it",
       "steps": [
        {
         "id": "app_clinical_w6_sa2",
         "tool": "Short Answer Practice",
         "text": "Complete 3 neurological cases, Introduction level",
         "mins": 45,
         "target": true
        },
        {
         "id": "app_clinical_w6_debrief1",
         "tool": "Debrief Your Calls",
         "text": "Debrief one call from this block’s patient groups",
         "mins": 20
        },
        {
         "id": "app_clinical_w6_check1",
         "quiz": "app_clinical",
         "tool": "Checkpoint quiz",
         "text": "15 questions on neurological patients, sepsis and special groups",
         "mins": 15
        },
        {
         "id": "app_clinical_w6_cpd1",
         "tool": "CPD Portfolio",
         "text": "Check this block’s sessions show in your Activity Log",
         "mins": 10
        }
       ]
      }
     ]
    },
    {
     "id": "app_decide",
     "title": "Decisions, human factors and major incidents",
     "when": "Suggested: about 5 weeks",
     "weeks": [
      {
       "title": "Week 1 · Owning the decision",
       "steps": [
        {
         "id": "app_decide_w1_place1",
         "tool": "On Placement",
         "text": "Becoming the decision-maker",
         "mins": 10,
         "where": "Learn › On Placement › Third year",
         "href": "placement-year-3.html"
        },
        {
         "id": "app_decide_w1_place2",
         "tool": "On Placement",
         "text": "Stay or go",
         "mins": 15,
         "where": "Learn › On Placement › Third year",
         "href": "placement-year-3.html"
        },
        {
         "id": "app_decide_w1_place3",
         "tool": "On Placement",
         "text": "What am I missing?",
         "mins": 15,
         "where": "Learn › On Placement › Third year",
         "href": "placement-year-3.html"
        },
        {
         "id": "app_decide_w1_place4",
         "tool": "On Placement",
         "text": "Fixation error",
         "mins": 15,
         "where": "Learn › On Placement › Third year",
         "href": "placement-year-3.html"
        }
       ]
      },
      {
       "title": "Week 2 · Practise",
       "steps": [
        {
         "id": "app_decide_w2_scen1",
         "tool": "Scenarios",
         "text": "Complete 4 incidents at NQP level, deciding stay or go before you read the feedback",
         "mins": 100,
         "target": true
        },
        {
         "id": "app_decide_w2_clue1",
         "tool": "Clue Hunt",
         "text": "Solve 3 hard cases",
         "mins": 45,
         "target": true
        }
       ]
      },
      {
       "title": "Week 3 · Human factors",
       "steps": [
        {
         "id": "app_decide_w3_place5",
         "tool": "On Placement",
         "text": "Cognitive overload",
         "mins": 15,
         "where": "Learn › On Placement › Third year",
         "href": "placement-year-3.html"
        },
        {
         "id": "app_decide_w3_place6",
         "tool": "On Placement",
         "text": "The deliberate reset",
         "mins": 15,
         "where": "Learn › On Placement › Third year",
         "href": "placement-year-3.html"
        },
        {
         "id": "app_decide_w3_place7",
         "tool": "On Placement",
         "text": "Human factors on the road",
         "mins": 15,
         "where": "Learn › On Placement › Third year",
         "href": "placement-year-3.html"
        },
        {
         "id": "app_decide_w3_inquest1",
         "tool": "Lessons from Inquests",
         "text": "Work through this month’s case and save your reflection",
         "mins": 30
        }
       ]
      },
      {
       "title": "Week 4 · Major incidents",
       "steps": [
        {
         "id": "app_decide_w4_mi1",
         "tool": "Major Incident Training",
         "text": "Ten Second Triage in Guided mode: complete 2 incidents",
         "mins": 30
        },
        {
         "id": "app_decide_w4_mi2",
         "tool": "Major Incident Training",
         "text": "Ten Second Triage in Hard Mode: complete 2 incidents",
         "mins": 30,
         "target": true
        },
        {
         "id": "app_decide_w4_mi3",
         "tool": "Major Incident Training",
         "text": "MITT in Guided mode: one incident",
         "mins": 25
        }
       ]
      },
      {
       "title": "Week 5 · Prove it",
       "steps": [
        {
         "id": "app_decide_w5_scen2",
         "tool": "Scenarios",
         "text": "Complete 3 more incidents at NQP level",
         "mins": 75,
         "target": true
        },
        {
         "id": "app_decide_w5_debrief1",
         "tool": "Debrief Your Calls",
         "text": "Debrief one decision you would make differently now",
         "mins": 20
        },
        {
         "id": "app_decide_w5_check1",
         "quiz": "app_decide",
         "tool": "Checkpoint quiz",
         "text": "15 questions on decisions, human factors and major incidents",
         "mins": 15
        },
        {
         "id": "app_decide_w5_cpd1",
         "tool": "CPD Portfolio",
         "text": "Check this block’s sessions show in your Activity Log",
         "mins": 10
        }
       ]
      }
     ]
    },
    {
     "id": "app_epa",
     "title": "Evidence and end-point assessment",
     "when": "Suggested: about 5 weeks",
     "weeks": [
      {
       "title": "Week 1 · Law, ethics and your record",
       "steps": [
        {
         "id": "app_epa_w1_cpd1",
         "tool": "CPD Portfolio",
         "text": "Open your Activity Log and Certificates and note what you have for each area of practice",
         "mins": 15
        },
        {
         "id": "app_epa_w1_sa1",
         "tool": "Short Answer Practice",
         "text": "Complete 3 law, ethics and professional practice cases, Introduction level",
         "mins": 45,
         "target": true
        },
        {
         "id": "app_epa_w1_fc1",
         "tool": "Flash Cards",
         "text": "Professional Practice deck: finish a session with 80% or more",
         "mins": 20,
         "target": true
        }
       ]
      },
      {
       "title": "Week 2 · Advanced cases",
       "steps": [
        {
         "id": "app_epa_w2_sa2",
         "tool": "Short Answer Practice",
         "text": "Complete 3 law, ethics and professional practice cases, Advanced level",
         "mins": 50,
         "target": true
        },
        {
         "id": "app_epa_w2_sa3",
         "tool": "Short Answer Practice",
         "text": "Complete 3 Advanced cases from the clinical category you find hardest",
         "mins": 50,
         "target": true
        }
       ]
      },
      {
       "title": "Week 3 · Talking through your practice",
       "steps": [
        {
         "id": "app_epa_w3_interview1",
         "tool": "Interview Prep",
         "text": "Take the tour, then NHS Trust Interview, Competency: answer 5 questions out loud",
         "mins": 30
        },
        {
         "id": "app_epa_w3_interview2",
         "tool": "Interview Prep",
         "text": "NHS Trust Interview, Clinical: answer 5 questions out loud",
         "mins": 30,
         "target": true
        },
        {
         "id": "app_epa_w3_osce1",
         "tool": "OSCE Practice",
         "text": "One system of your choice in Examiner Mode, marking yourself",
         "mins": 40
        }
       ]
      },
      {
       "title": "Week 4 · Pulling it together",
       "steps": [
        {
         "id": "app_epa_w4_debrief1",
         "tool": "Debrief Your Calls",
         "text": "Debrief 2 calls you could talk about as examples of your practice",
         "mins": 40,
         "target": true
        },
        {
         "id": "app_epa_w4_scen1",
         "tool": "Scenarios",
         "text": "Complete 3 incidents at NQP level",
         "mins": 75,
         "target": true
        },
        {
         "id": "app_epa_w4_ready1",
         "tool": "Readiness Score",
         "text": "Retake and compare with your baseline",
         "mins": 10
        }
       ]
      },
      {
       "title": "Week 5 · End of programme check",
       "steps": [
        {
         "id": "app_epa_w5_check1",
         "quiz": "app_epa",
         "tool": "Checkpoint quiz",
         "text": "End of programme: 30 questions across all nine blocks",
         "mins": 25
        },
        {
         "id": "app_epa_w5_debrief2",
         "tool": "Debrief Your Calls",
         "text": "Debrief the call that has shaped you most as a clinician",
         "mins": 20
        },
        {
         "id": "app_epa_w5_cpd2",
         "tool": "CPD Portfolio",
         "text": "Export your CPD report for your portfolio",
         "mins": 10
        }
       ]
      }
     ]
    }
   ]
  },
  {
   "id": "nqp",
   "badge": "N",
   "name": "NQP",
   "tag": "Your first two years on the road",
   "welcome": {
    "lead": "You have qualified, and you have chosen to keep learning with a plan. The first two years on the road shape the clinician you become, and this is a strong way to spend them.",
    "tips": [
     "Make a weekly habit of debriefing one call. It is the single most useful step on this path.",
     "Every checkpoint quiz you pass is saved to your CPD Portfolio, so it doubles as evidence for your preceptorship.",
     "Start with the block that matches what is worrying you most. Nothing is locked."
    ],
    "video": "videos/study-plan-nqp.mp4",
    "poster": "videos/study-plan-nqp.jpg"
   },
   "blocks": [
    {
     "id": "nqp_lead",
     "title": "Your first shifts as the lead",
     "when": "Suggested: about 4 weeks",
     "weeks": [
      {
       "title": "Week 1 · The decision is yours",
       "steps": [
        {
         "id": "nqp_lead_w1_place1",
         "tool": "On Placement",
         "text": "Becoming the decision-maker",
         "mins": 10,
         "where": "Learn › On Placement › Third year",
         "href": "placement-year-3.html"
        },
        {
         "id": "nqp_lead_w1_ready1",
         "tool": "Readiness Score",
         "text": "Take your baseline at Newly Qualified level and note the score",
         "mins": 10
        },
        {
         "id": "nqp_lead_w1_fc1",
         "tool": "Flash Cards",
         "text": "Things That Catch Paramedics Out deck: two sessions",
         "mins": 30,
         "target": true
        }
       ]
      },
      {
       "title": "Week 2 · Lead the call",
       "steps": [
        {
         "id": "nqp_lead_w2_scen1",
         "tool": "Scenarios",
         "text": "Complete 3 incidents at NQP level",
         "mins": 75,
         "target": true
        },
        {
         "id": "nqp_lead_w2_debrief1",
         "tool": "Debrief Your Calls",
         "text": "Debrief the first call you led from start to finish",
         "mins": 20
        }
       ]
      },
      {
       "title": "Week 3 · What am I missing?",
       "steps": [
        {
         "id": "nqp_lead_w3_place2",
         "tool": "On Placement",
         "text": "What am I missing?",
         "mins": 15,
         "where": "Learn › On Placement › Third year",
         "href": "placement-year-3.html"
        },
        {
         "id": "nqp_lead_w3_clue1",
         "tool": "Clue Hunt",
         "text": "Solve 3 intermediate cases",
         "mins": 35,
         "target": true
        },
        {
         "id": "nqp_lead_w3_chat1",
         "tool": "Chat",
         "text": "Ask about something you were unsure of on a recent shift",
         "mins": 10
        }
       ]
      },
      {
       "title": "Week 4 · Prove it",
       "steps": [
        {
         "id": "nqp_lead_w4_scen2",
         "tool": "Scenarios",
         "text": "Complete 3 incidents at NQP level from the categories you meet least",
         "mins": 75,
         "target": true
        },
        {
         "id": "nqp_lead_w4_fc2",
         "tool": "Flash Cards",
         "text": "Things That Catch Paramedics Out deck: finish a session with 80% or more",
         "mins": 20,
         "target": true
        },
        {
         "id": "nqp_lead_w4_check1",
         "quiz": "nqp_lead",
         "tool": "Checkpoint quiz",
         "text": "15 questions on leading a call and being accountable",
         "mins": 15
        },
        {
         "id": "nqp_lead_w4_cpd1",
         "tool": "CPD Portfolio",
         "text": "Check this block’s sessions show in your Activity Log",
         "mins": 10
        }
       ]
      }
     ]
    },
    {
     "id": "nqp_decide",
     "title": "Decisions you now own",
     "when": "Suggested: about 4 weeks",
     "weeks": [
      {
       "title": "Week 1 · Stay or go",
       "steps": [
        {
         "id": "nqp_decide_w1_place1",
         "tool": "On Placement",
         "text": "Stay or go",
         "mins": 15,
         "where": "Learn › On Placement › Third year",
         "href": "placement-year-3.html"
        },
        {
         "id": "nqp_decide_w1_place2",
         "tool": "On Placement",
         "text": "JRCALC as a tool, not a script",
         "mins": 15,
         "where": "Learn › On Placement › Third year",
         "href": "placement-year-3.html"
        },
        {
         "id": "nqp_decide_w1_place3",
         "tool": "On Placement",
         "text": "The treatment ladder",
         "mins": 15,
         "where": "Learn › On Placement › Third year",
         "href": "placement-year-3.html"
        },
        {
         "id": "nqp_decide_w1_diff1",
         "tool": "Differentials",
         "text": "Enter a patient like one from a recent shift, with no patient details, and read the guidance",
         "mins": 15
        }
       ]
      },
      {
       "title": "Week 2 · Practise",
       "steps": [
        {
         "id": "nqp_decide_w2_scen1",
         "tool": "Scenarios",
         "text": "Complete 4 incidents at NQP level, deciding stay or go before you read the feedback",
         "mins": 100,
         "target": true
        },
        {
         "id": "nqp_decide_w2_place4",
         "tool": "On Placement",
         "text": "Red flags and safety netting",
         "mins": 15,
         "where": "Learn › On Placement › Second year",
         "href": "placement-year-2.html"
        }
       ]
      },
      {
       "title": "Week 3 · Check your thinking",
       "steps": [
        {
         "id": "nqp_decide_w3_place5",
         "tool": "On Placement",
         "text": "Fixation error",
         "mins": 15,
         "where": "Learn › On Placement › Third year",
         "href": "placement-year-3.html"
        },
        {
         "id": "nqp_decide_w3_clue1",
         "tool": "Clue Hunt",
         "text": "Solve 3 hard cases",
         "mins": 45,
         "target": true
        },
        {
         "id": "nqp_decide_w3_sa1",
         "tool": "Short Answer Practice",
         "text": "Complete 3 Introduction cases from the category you find hardest",
         "mins": 45,
         "target": true
        }
       ]
      },
      {
       "title": "Week 4 · Prove it",
       "steps": [
        {
         "id": "nqp_decide_w4_scen2",
         "tool": "Scenarios",
         "text": "Complete 3 incidents at Paramedic level",
         "mins": 75,
         "target": true
        },
        {
         "id": "nqp_decide_w4_debrief1",
         "tool": "Debrief Your Calls",
         "text": "Debrief one stay-or-go decision from your shifts",
         "mins": 20
        },
        {
         "id": "nqp_decide_w4_check1",
         "quiz": "nqp_decide",
         "tool": "Checkpoint quiz",
         "text": "15 questions on decisions, risk and safety netting",
         "mins": 15
        },
        {
         "id": "nqp_decide_w4_cpd1",
         "tool": "CPD Portfolio",
         "text": "Check this block’s sessions show in your Activity Log",
         "mins": 10
        }
       ]
      }
     ]
    },
    {
     "id": "nqp_docs",
     "title": "Documentation and handover",
     "when": "Suggested: about 4 weeks",
     "weeks": [
      {
       "title": "Week 1 · The record",
       "steps": [
        {
         "id": "nqp_docs_w1_epcr1",
         "tool": "ePCR Practice",
         "text": "Read the medical model: what goes under each heading",
         "mins": 15
        },
        {
         "id": "nqp_docs_w1_epcr2",
         "tool": "ePCR Practice",
         "text": "Role-play one call, then compare the record with how you would have written it",
         "mins": 30
        },
        {
         "id": "nqp_docs_w1_ht1",
         "tool": "History Taking",
         "text": "Chest pain: the section on how to document",
         "mins": 15
        }
       ]
      },
      {
       "title": "Week 2 · Records that stand up",
       "steps": [
        {
         "id": "nqp_docs_w2_epcr3",
         "tool": "ePCR Practice",
         "text": "Role-play a call where the patient stays at home, and check the record explains why",
         "mins": 30,
         "target": true
        },
        {
         "id": "nqp_docs_w2_ht2",
         "tool": "History Taking",
         "text": "A presentation you see often: the section on how to document",
         "mins": 15
        },
        {
         "id": "nqp_docs_w2_sa1",
         "tool": "Short Answer Practice",
         "text": "Complete 3 law, ethics and professional practice cases, Introduction level",
         "mins": 45,
         "target": true
        }
       ]
      },
      {
       "title": "Week 3 · The handover",
       "steps": [
        {
         "id": "nqp_docs_w3_place1",
         "tool": "On Placement",
         "text": "ATMIST — pre-alert and handover",
         "mins": 15,
         "where": "Learn › On Placement › Second year",
         "href": "placement-year-2.html"
        },
        {
         "id": "nqp_docs_w3_atmist1",
         "tool": "ATMIST/SBAR",
         "text": "Build 3 ATMIST pre-alerts, saying each one out loud",
         "mins": 30,
         "target": true
        },
        {
         "id": "nqp_docs_w3_place2",
         "tool": "On Placement",
         "text": "Talking to your GP, 111 and other agencies",
         "mins": 15,
         "where": "Learn › On Placement › Third year",
         "href": "placement-year-3.html"
        },
        {
         "id": "nqp_docs_w3_atmist2",
         "tool": "ATMIST/SBAR",
         "text": "Build 3 SBAR handovers, as if speaking to a GP",
         "mins": 30,
         "target": true
        }
       ]
      },
      {
       "title": "Week 4 · Prove it",
       "steps": [
        {
         "id": "nqp_docs_w4_scen1",
         "tool": "Scenarios",
         "text": "Complete 3 incidents at NQP level through to Handover",
         "mins": 75,
         "target": true
        },
        {
         "id": "nqp_docs_w4_debrief1",
         "tool": "Debrief Your Calls",
         "text": "Debrief one handover from your shifts, good or bad",
         "mins": 20
        },
        {
         "id": "nqp_docs_w4_check1",
         "quiz": "nqp_docs",
         "tool": "Checkpoint quiz",
         "text": "15 questions on records and handover",
         "mins": 15
        },
        {
         "id": "nqp_docs_w4_cpd1",
         "tool": "CPD Portfolio",
         "text": "Check this block’s sessions show in your Activity Log",
         "mins": 10
        }
       ]
      }
     ]
    },
    {
     "id": "nqp_learn",
     "title": "Learning from calls",
     "when": "Suggested: about 4 weeks",
     "weeks": [
      {
       "title": "Week 1 · Start the habit",
       "steps": [
        {
         "id": "nqp_learn_w1_debrief1",
         "tool": "Debrief Your Calls",
         "text": "Debrief one call from this week",
         "mins": 20
        },
        {
         "id": "nqp_learn_w1_inquest1",
         "tool": "Lessons from Inquests",
         "text": "Work through this month’s case and save your reflection",
         "mins": 30
        },
        {
         "id": "nqp_learn_w1_fc1",
         "tool": "Flash Cards",
         "text": "Professional Practice deck: two sessions",
         "mins": 30,
         "target": true
        }
       ]
      },
      {
       "title": "Week 2 · Under pressure",
       "steps": [
        {
         "id": "nqp_learn_w2_place1",
         "tool": "On Placement",
         "text": "Cognitive overload",
         "mins": 15,
         "where": "Learn › On Placement › Third year",
         "href": "placement-year-3.html"
        },
        {
         "id": "nqp_learn_w2_place2",
         "tool": "On Placement",
         "text": "The deliberate reset",
         "mins": 15,
         "where": "Learn › On Placement › Third year",
         "href": "placement-year-3.html"
        },
        {
         "id": "nqp_learn_w2_debrief2",
         "tool": "Debrief Your Calls",
         "text": "Debrief one call where you felt overloaded",
         "mins": 20
        },
        {
         "id": "nqp_learn_w2_scen1",
         "tool": "Scenarios",
         "text": "Complete 2 incidents at NQP level, pausing once in each for a deliberate reset",
         "mins": 50,
         "target": true
        }
       ]
      },
      {
       "title": "Week 3 · People",
       "steps": [
        {
         "id": "nqp_learn_w3_place3",
         "tool": "On Placement",
         "text": "Human factors on the road",
         "mins": 15,
         "where": "Learn › On Placement › Third year",
         "href": "placement-year-3.html"
        },
        {
         "id": "nqp_learn_w3_place4",
         "tool": "On Placement",
         "text": "Difficult conversations",
         "mins": 15,
         "where": "Learn › On Placement › Third year",
         "href": "placement-year-3.html"
        },
        {
         "id": "nqp_learn_w3_debrief3",
         "tool": "Debrief Your Calls",
         "text": "Debrief 2 more calls, including one that went well",
         "mins": 40,
         "target": true
        }
       ]
      },
      {
       "title": "Week 4 · Prove it",
       "steps": [
        {
         "id": "nqp_learn_w4_inquest2",
         "tool": "Lessons from Inquests",
         "text": "Work through another case: an earlier one, or next month’s when it is released",
         "mins": 30
        },
        {
         "id": "nqp_learn_w4_cpd1",
         "tool": "CPD Portfolio",
         "text": "Read back your debriefs and note two things you now do differently",
         "mins": 15
        },
        {
         "id": "nqp_learn_w4_check1",
         "quiz": "nqp_learn",
         "tool": "Checkpoint quiz",
         "text": "15 questions on reflection, reporting and learning from incidents",
         "mins": 15
        }
       ]
      }
     ]
    },
    {
     "id": "nqp_sharp",
     "title": "Keeping skills sharp",
     "when": "Suggested: about 4 weeks",
     "weeks": [
      {
       "title": "Week 1 · ECGs",
       "steps": [
        {
         "id": "nqp_sharp_w1_ecg1",
         "tool": "ECG Tool",
         "text": "Assess the STEMI pattern and the hyperkalaemia pattern",
         "mins": 30,
         "target": true
        },
        {
         "id": "nqp_sharp_w1_ecg2",
         "tool": "ECG Tool",
         "text": "The four heart blocks, first degree to third degree",
         "mins": 30
        },
        {
         "id": "nqp_sharp_w1_fc1",
         "tool": "Flash Cards",
         "text": "ECG Features deck: finish a session with 80% or more",
         "mins": 20,
         "target": true
        }
       ]
      },
      {
       "title": "Week 2 · Cardiac arrest",
       "steps": [
        {
         "id": "nqp_sharp_w2_arrest1",
         "tool": "Cardiac Arrest Simulator",
         "text": "Adult ALS: complete 2 scenarios",
         "mins": 50,
         "target": true
        },
        {
         "id": "nqp_sharp_w2_arrest2",
         "tool": "Cardiac Arrest Simulator",
         "text": "Paediatric ALS: one scenario",
         "mins": 25
        },
        {
         "id": "nqp_sharp_w2_arrest3",
         "tool": "Cardiac Arrest Simulator",
         "text": "Newborn Life Support: one scenario",
         "mins": 25
        }
       ]
      },
      {
       "title": "Week 3 · The calls you rarely get",
       "steps": [
        {
         "id": "nqp_sharp_w3_mi1",
         "tool": "Major Incident Training",
         "text": "Ten Second Triage in Hard Mode: complete 2 incidents",
         "mins": 30,
         "target": true
        },
        {
         "id": "nqp_sharp_w3_mi2",
         "tool": "Major Incident Training",
         "text": "MITT in Guided mode: one incident",
         "mins": 25
        },
        {
         "id": "nqp_sharp_w3_scen1",
         "tool": "Scenarios",
         "text": "Complete 2 paediatric and 2 obstetric incidents at NQP level",
         "mins": 100,
         "target": true
        }
       ]
      },
      {
       "title": "Week 4 · Prove it",
       "steps": [
        {
         "id": "nqp_sharp_w4_arrest4",
         "tool": "Cardiac Arrest Simulator",
         "text": "Traumatic Cardiac Arrest: one scenario",
         "mins": 25
        },
        {
         "id": "nqp_sharp_w4_bloods1",
         "tool": "Understanding Bloods",
         "text": "Test Yourself: one quiz",
         "mins": 15
        },
        {
         "id": "nqp_sharp_w4_check1",
         "quiz": "nqp_sharp",
         "tool": "Checkpoint quiz",
         "text": "15 questions on ECGs, cardiac arrest and rare calls",
         "mins": 15
        },
        {
         "id": "nqp_sharp_w4_cpd1",
         "tool": "CPD Portfolio",
         "text": "Check this block’s sessions show in your Activity Log",
         "mins": 10
        }
       ]
      }
     ]
    },
    {
     "id": "nqp_progress",
     "title": "Portfolio and progression",
     "when": "Suggested: about 4 weeks",
     "weeks": [
      {
       "title": "Week 1 · Where you are",
       "steps": [
        {
         "id": "nqp_progress_w1_cpd1",
         "tool": "CPD Portfolio",
         "text": "Open your Activity Log and Certificates and note where your record is thin",
         "mins": 15
        },
        {
         "id": "nqp_progress_w1_ready1",
         "tool": "Readiness Score",
         "text": "Retake at Newly Qualified level and compare with your baseline",
         "mins": 10
        },
        {
         "id": "nqp_progress_w1_sa1",
         "tool": "Short Answer Practice",
         "text": "Complete 3 Advanced cases from the category you find hardest",
         "mins": 50,
         "target": true
        }
       ]
      },
      {
       "title": "Week 2 · Your evidence",
       "steps": [
        {
         "id": "nqp_progress_w2_debrief1",
         "tool": "Debrief Your Calls",
         "text": "Debrief 2 calls that show how you have developed since qualifying",
         "mins": 40,
         "target": true
        },
        {
         "id": "nqp_progress_w2_fc1",
         "tool": "Flash Cards",
         "text": "Professional Practice deck: finish a session with 80% or more",
         "mins": 20,
         "target": true
        },
        {
         "id": "nqp_progress_w2_cpd2",
         "tool": "CPD Portfolio",
         "text": "Check this block’s sessions show in your Activity Log",
         "mins": 10
        }
       ]
      },
      {
       "title": "Week 3 · The next step",
       "steps": [
        {
         "id": "nqp_progress_w3_interview1",
         "tool": "Interview Prep",
         "text": "Take the tour, then NHS Trust Interview, Competency: answer 5 questions",
         "mins": 30
        },
        {
         "id": "nqp_progress_w3_interview2",
         "tool": "Interview Prep",
         "text": "NHS Trust Interview, Clinical: answer 5 questions",
         "mins": 30,
         "target": true
        },
        {
         "id": "nqp_progress_w3_interview3",
         "tool": "Interview Prep",
         "text": "NHS Trust Interview, Random Mix in Hot Seat Mode: answer 5 questions",
         "mins": 30,
         "target": true
        }
       ]
      },
      {
       "title": "Week 4 · End of path check",
       "steps": [
        {
         "id": "nqp_progress_w4_check1",
         "quiz": "nqp_progress",
         "tool": "Checkpoint quiz",
         "text": "End of path: 30 questions across all six blocks",
         "mins": 25
        },
        {
         "id": "nqp_progress_w4_debrief2",
         "tool": "Debrief Your Calls",
         "text": "Debrief the call that has shaped you most since qualifying",
         "mins": 20
        },
        {
         "id": "nqp_progress_w4_cpd3",
         "tool": "CPD Portfolio",
         "text": "Export your CPD report for your portfolio",
         "mins": 10
        }
       ]
      }
     ]
    }
   ]
  },
  {
   "id": "reg",
   "badge": "R",
   "name": "Registered paramedic",
   "tag": "Advanced level, built around your CPD",
   "welcome": {
    "lead": "Choosing structured learning when nobody is making you is the mark of a professional. This path is built for experienced clinicians, at Advanced level, around the time you actually have.",
    "tips": [
     "Set the level to Advanced, or tap Go deeper, on every step tagged Advanced. That is where the stretch is.",
     "Pick the block where you feel least sharp and start there. You do not need to work through them in order.",
     "Export your CPD report when you finish a block. It is ready-made evidence for your renewal."
    ],
    "video": "videos/study-plan-reg.mp4",
    "poster": "videos/study-plan-reg.jpg"
   },
   "blocks": [
    {
     "id": "reg_cardiac",
     "title": "Cardiac: beyond the basics",
     "when": "Suggested: about 4 weeks, around 90 minutes a week",
     "weeks": [
      {
       "title": "Week 1 · Sharpen the basics",
       "steps": [
        {
         "id": "reg_cardiac_w1_fc1",
         "tool": "Flash Cards",
         "text": "Things That Catch Paramedics Out deck: one session, using Go deeper on any card you miss",
         "mins": 25,
         "adv": true
        },
        {
         "id": "reg_cardiac_w1_ap1",
         "tool": "A&P Connections",
         "text": "Advanced level: pick three questions about the heart and circulation",
         "mins": 25,
         "adv": true
        },
        {
         "id": "reg_cardiac_w1_ecg1",
         "tool": "ECG Tool",
         "text": "The four heart blocks, using Go deeper on each",
         "mins": 40,
         "adv": true
        }
       ]
      },
      {
       "title": "Week 2 · Harder rhythms",
       "steps": [
        {
         "id": "reg_cardiac_w2_ecg2",
         "tool": "ECG Tool",
         "text": "Both bundle branch blocks, WPW and Long QT Syndrome, using Go deeper on each",
         "mins": 40,
         "adv": true
        },
        {
         "id": "reg_cardiac_w2_ecg3",
         "tool": "ECG Tool",
         "text": "ST-Elevation (STEMI Pattern) and Hyperkalaemia Pattern: the 12-lead and the real-world examples",
         "mins": 30
        },
        {
         "id": "reg_cardiac_w2_bloods1",
         "tool": "Understanding Bloods",
         "text": "Potassium and Troponin, using Go deeper",
         "mins": 20,
         "adv": true
        }
       ]
      },
      {
       "title": "Week 3 · Reasoning under pressure",
       "steps": [
        {
         "id": "reg_cardiac_w3_diff1",
         "tool": "Differentials",
         "text": "Advanced level: chest pain with three different sets of vital signs",
         "mins": 20,
         "adv": true
        },
        {
         "id": "reg_cardiac_w3_clue1",
         "tool": "Clue Hunt",
         "text": "Solve the hard cases “Indigestion and feeling unwell” and “Back pain, collapsed”",
         "mins": 25,
         "target": true
        },
        {
         "id": "reg_cardiac_w3_sa1",
         "tool": "Short Answer Practice",
         "text": "Complete 3 cardiovascular cases, Advanced level",
         "mins": 50,
         "target": true,
         "adv": true
        }
       ]
      },
      {
       "title": "Week 4 · Reflect and evidence",
       "steps": [
        {
         "id": "reg_cardiac_w4_scen1",
         "tool": "Scenarios",
         "text": "Complete 2 cardiac incidents at Paramedic level",
         "mins": 50,
         "target": true
        },
        {
         "id": "reg_cardiac_w4_debrief1",
         "tool": "Debrief Your Calls",
         "text": "Debrief one recent cardiac call",
         "mins": 20
        },
        {
         "id": "reg_cardiac_w4_check1",
         "quiz": "reg_cardiac",
         "tool": "Checkpoint quiz",
         "text": "15 Advanced questions on cardiac presentations and ECGs",
         "mins": 15
        },
        {
         "id": "reg_cardiac_w4_cpd1",
         "tool": "CPD Portfolio",
         "text": "Check this block’s sessions show in your Activity Log",
         "mins": 10
        }
       ]
      }
     ]
    },
    {
     "id": "reg_resp",
     "title": "Respiratory: beyond the basics",
     "when": "Suggested: about 4 weeks, around 90 minutes a week",
     "weeks": [
      {
       "title": "Week 1 · Gas exchange and blood gases",
       "steps": [
        {
         "id": "reg_resp_w1_ap1",
         "tool": "A&P Connections",
         "text": "Advanced level: pick three questions about breathing",
         "mins": 25,
         "adv": true
        },
        {
         "id": "reg_resp_w1_bloods1",
         "tool": "Understanding Bloods",
         "text": "Blood Gases group: PaO₂, PaCO₂ and Bicarbonate, using Go deeper",
         "mins": 30,
         "adv": true
        },
        {
         "id": "reg_resp_w1_fc1",
         "tool": "Flash Cards",
         "text": "Respiratory A&P deck: one session, using Go deeper on any card you miss",
         "mins": 25,
         "adv": true
        }
       ]
      },
      {
       "title": "Week 2 · Reasoning",
       "steps": [
        {
         "id": "reg_resp_w2_diff1",
         "tool": "Differentials",
         "text": "Advanced level: breathlessness with three different sets of vital signs",
         "mins": 20,
         "adv": true
        },
        {
         "id": "reg_resp_w2_clue1",
         "tool": "Clue Hunt",
         "text": "Solve the hard case “COPD, struggling to breathe” and the intermediate case “Sudden breathlessness”",
         "mins": 25,
         "target": true
        },
        {
         "id": "reg_resp_w2_drugs1",
         "tool": "Understanding Drugs",
         "text": "Respiratory group",
         "mins": 20
        }
       ]
      },
      {
       "title": "Week 3 · Practise",
       "steps": [
        {
         "id": "reg_resp_w3_sa1",
         "tool": "Short Answer Practice",
         "text": "Complete 3 respiratory cases, Advanced level",
         "mins": 50,
         "target": true,
         "adv": true
        },
        {
         "id": "reg_resp_w3_scen1",
         "tool": "Scenarios",
         "text": "Complete 3 respiratory incidents at Paramedic level",
         "mins": 75,
         "target": true
        }
       ]
      },
      {
       "title": "Week 4 · Reflect and evidence",
       "steps": [
        {
         "id": "reg_resp_w4_clue2",
         "tool": "Clue Hunt",
         "text": "Solve the intermediate case “Can’t breathe, hands tingling”",
         "mins": 10
        },
        {
         "id": "reg_resp_w4_debrief1",
         "tool": "Debrief Your Calls",
         "text": "Debrief one recent call with a breathless patient",
         "mins": 20
        },
        {
         "id": "reg_resp_w4_check1",
         "quiz": "reg_resp",
         "tool": "Checkpoint quiz",
         "text": "15 Advanced questions on respiratory presentations and blood gases",
         "mins": 15
        },
        {
         "id": "reg_resp_w4_cpd1",
         "tool": "CPD Portfolio",
         "text": "Check this block’s sessions show in your Activity Log",
         "mins": 10
        }
       ]
      }
     ]
    },
    {
     "id": "reg_neuro",
     "title": "Neurological",
     "when": "Suggested: about 4 weeks, around 90 minutes a week",
     "weeks": [
      {
       "title": "Week 1 · Stroke, seizure and the mimics",
       "steps": [
        {
         "id": "reg_neuro_w1_ap1",
         "tool": "A&P Connections",
         "text": "Advanced level: pick three questions about the nervous system",
         "mins": 25,
         "adv": true
        },
        {
         "id": "reg_neuro_w1_ht1",
         "tool": "History Taking",
         "text": "Stroke symptoms: red flags and pitfalls",
         "mins": 20
        },
        {
         "id": "reg_neuro_w1_ht2",
         "tool": "History Taking",
         "text": "Seizure: red flags and pitfalls",
         "mins": 15
        }
       ]
      },
      {
       "title": "Week 2 · Reasoning",
       "steps": [
        {
         "id": "reg_neuro_w2_diff1",
         "tool": "Differentials",
         "text": "Advanced level: sudden confusion with three different sets of vital signs",
         "mins": 20,
         "adv": true
        },
        {
         "id": "reg_neuro_w2_clue1",
         "tool": "Clue Hunt",
         "text": "Solve the hard cases “Possible stroke”, “Severe headache” and “Face drooping”",
         "mins": 40,
         "target": true
        }
       ]
      },
      {
       "title": "Week 3 · Practise",
       "steps": [
        {
         "id": "reg_neuro_w3_sa1",
         "tool": "Short Answer Practice",
         "text": "Complete 3 neurological cases, Advanced level",
         "mins": 50,
         "target": true,
         "adv": true
        },
        {
         "id": "reg_neuro_w3_scen1",
         "tool": "Scenarios",
         "text": "Complete 3 neurological incidents at Paramedic level",
         "mins": 75,
         "target": true
        }
       ]
      },
      {
       "title": "Week 4 · Reflect and evidence",
       "steps": [
        {
         "id": "reg_neuro_w4_clue2",
         "tool": "Clue Hunt",
         "text": "Solve the hard case “Drunk male, hard to wake”",
         "mins": 15
        },
        {
         "id": "reg_neuro_w4_osce1",
         "tool": "OSCE Practice",
         "text": "Neurological in Examiner Mode, marking yourself",
         "mins": 40
        },
        {
         "id": "reg_neuro_w4_debrief1",
         "tool": "Debrief Your Calls",
         "text": "Debrief one recent call with a neurological patient",
         "mins": 20
        },
        {
         "id": "reg_neuro_w4_check1",
         "quiz": "reg_neuro",
         "tool": "Checkpoint quiz",
         "text": "15 Advanced questions on neurological presentations",
         "mins": 15
        },
        {
         "id": "reg_neuro_w4_cpd1",
         "tool": "CPD Portfolio",
         "text": "Check this block’s sessions show in your Activity Log",
         "mins": 10
        }
       ]
      }
     ]
    },
    {
     "id": "reg_sepsis",
     "title": "Sepsis and infection",
     "when": "Suggested: about 4 weeks, around 90 minutes a week",
     "weeks": [
      {
       "title": "Week 1 · The markers",
       "steps": [
        {
         "id": "reg_sepsis_w1_bloods1",
         "tool": "Understanding Bloods",
         "text": "Lactate, White Cell Count and CRP, using Go deeper",
         "mins": 30,
         "adv": true
        },
        {
         "id": "reg_sepsis_w1_bloods2",
         "tool": "Understanding Bloods",
         "text": "Blood Gases group: Lactate and Base Excess, using Go deeper",
         "mins": 20,
         "adv": true
        },
        {
         "id": "reg_sepsis_w1_ht1",
         "tool": "History Taking",
         "text": "Generally unwell older adult: red flags and pitfalls",
         "mins": 20
        }
       ]
      },
      {
       "title": "Week 2 · Reasoning",
       "steps": [
        {
         "id": "reg_sepsis_w2_diff1",
         "tool": "Differentials",
         "text": "Advanced level: a generally unwell older adult with three different sets of vital signs",
         "mins": 20,
         "adv": true
        },
        {
         "id": "reg_sepsis_w2_clue1",
         "tool": "Clue Hunt",
         "text": "Solve the hard case “Not herself, off her legs” and the easy case “Confused and shaking”",
         "mins": 25,
         "target": true
        },
        {
         "id": "reg_sepsis_w2_drugs1",
         "tool": "Understanding Drugs",
         "text": "Antibiotics group",
         "mins": 20
        }
       ]
      },
      {
       "title": "Week 3 · Practise",
       "steps": [
        {
         "id": "reg_sepsis_w3_sa1",
         "tool": "Short Answer Practice",
         "text": "Complete 3 sepsis and infection cases, Advanced level",
         "mins": 50,
         "target": true,
         "adv": true
        },
        {
         "id": "reg_sepsis_w3_scen1",
         "tool": "Scenarios",
         "text": "Complete 2 incidents at Paramedic level, noting every red flag",
         "mins": 50,
         "target": true
        }
       ]
      },
      {
       "title": "Week 4 · Reflect and evidence",
       "steps": [
        {
         "id": "reg_sepsis_w4_bloods3",
         "tool": "Understanding Bloods",
         "text": "Test Yourself: complete 2 quizzes",
         "mins": 30,
         "target": true
        },
        {
         "id": "reg_sepsis_w4_debrief1",
         "tool": "Debrief Your Calls",
         "text": "Debrief one recent call where infection was the cause",
         "mins": 20
        },
        {
         "id": "reg_sepsis_w4_check1",
         "quiz": "reg_sepsis",
         "tool": "Checkpoint quiz",
         "text": "15 Advanced questions on sepsis and infection",
         "mins": 15
        },
        {
         "id": "reg_sepsis_w4_cpd1",
         "tool": "CPD Portfolio",
         "text": "Check this block’s sessions show in your Activity Log",
         "mins": 10
        }
       ]
      }
     ]
    },
    {
     "id": "reg_trauma",
     "title": "Trauma",
     "when": "Suggested: about 4 weeks, around 90 minutes a week",
     "weeks": [
      {
       "title": "Week 1 · Anatomy and mechanism",
       "steps": [
        {
         "id": "reg_trauma_w1_bones1",
         "tool": "Understanding Bones",
         "text": "Fracture Finder: complete 5 patients",
         "mins": 25,
         "target": true
        },
        {
         "id": "reg_trauma_w1_bones2",
         "tool": "Understanding Bones",
         "text": "Use Go deeper on five landmarks you rarely think about",
         "mins": 25,
         "adv": true
        },
        {
         "id": "reg_trauma_w1_ht1",
         "tool": "History Taking",
         "text": "Trauma: red flags and pitfalls",
         "mins": 20
        }
       ]
      },
      {
       "title": "Week 2 · Practise",
       "steps": [
        {
         "id": "reg_trauma_w2_scen1",
         "tool": "Scenarios",
         "text": "Complete 3 trauma incidents at Paramedic level",
         "mins": 75,
         "target": true
        },
        {
         "id": "reg_trauma_w2_atmist1",
         "tool": "ATMIST/SBAR",
         "text": "Build a trauma pre-alert from one of them and say it out loud",
         "mins": 15
        }
       ]
      },
      {
       "title": "Week 3 · Triage and harder cases",
       "steps": [
        {
         "id": "reg_trauma_w3_sa1",
         "tool": "Short Answer Practice",
         "text": "Complete 3 trauma cases, Advanced level",
         "mins": 50,
         "target": true,
         "adv": true
        },
        {
         "id": "reg_trauma_w3_mi1",
         "tool": "Major Incident Training",
         "text": "Ten Second Triage in Hard Mode: complete 2 incidents",
         "mins": 30,
         "target": true
        },
        {
         "id": "reg_trauma_w3_mi2",
         "tool": "Major Incident Training",
         "text": "MITT in Hard Mode: complete 2 incidents",
         "mins": 40,
         "target": true
        }
       ]
      },
      {
       "title": "Week 4 · Reflect and evidence",
       "steps": [
        {
         "id": "reg_trauma_w4_arrest1",
         "tool": "Cardiac Arrest Simulator",
         "text": "Traumatic Cardiac Arrest: one scenario",
         "mins": 25
        },
        {
         "id": "reg_trauma_w4_ht2",
         "tool": "History Taking",
         "text": "Bleeding: red flags and pitfalls",
         "mins": 15
        },
        {
         "id": "reg_trauma_w4_debrief1",
         "tool": "Debrief Your Calls",
         "text": "Debrief one recent trauma call",
         "mins": 20
        },
        {
         "id": "reg_trauma_w4_check1",
         "quiz": "reg_trauma",
         "tool": "Checkpoint quiz",
         "text": "15 Advanced questions on trauma",
         "mins": 15
        },
        {
         "id": "reg_trauma_w4_cpd1",
         "tool": "CPD Portfolio",
         "text": "Check this block’s sessions show in your Activity Log",
         "mins": 10
        }
       ]
      }
     ]
    },
    {
     "id": "reg_law",
     "title": "Law, ethics and professional practice",
     "when": "Suggested: about 4 weeks, around 90 minutes a week",
     "weeks": [
      {
       "title": "Week 1 · The framework",
       "steps": [
        {
         "id": "reg_law_w1_fc1",
         "tool": "Flash Cards",
         "text": "Professional Practice deck: two sessions, using Go deeper on any card you miss",
         "mins": 30,
         "target": true,
         "adv": true
        },
        {
         "id": "reg_law_w1_sa1",
         "tool": "Short Answer Practice",
         "text": "Complete 3 law, ethics and professional practice cases, Introduction level",
         "mins": 45,
         "target": true
        },
        {
         "id": "reg_law_w1_chat1",
         "tool": "Chat",
         "text": "Advanced level: ask about a professional dilemma you have faced, with no patient details",
         "mins": 15,
         "adv": true
        }
       ]
      },
      {
       "title": "Week 2 · Advanced cases",
       "steps": [
        {
         "id": "reg_law_w2_sa2",
         "tool": "Short Answer Practice",
         "text": "Complete 3 law, ethics and professional practice cases, Advanced level",
         "mins": 50,
         "target": true,
         "adv": true
        },
        {
         "id": "reg_law_w2_inquest1",
         "tool": "Lessons from Inquests",
         "text": "Work through this month’s case and save your reflection",
         "mins": 30
        }
       ]
      },
      {
       "title": "Week 3 · Records and refusals",
       "steps": [
        {
         "id": "reg_law_w3_sa3",
         "tool": "Short Answer Practice",
         "text": "Complete 3 more law, ethics and professional practice cases, Advanced level",
         "mins": 50,
         "target": true,
         "adv": true
        },
        {
         "id": "reg_law_w3_epcr1",
         "tool": "ePCR Practice",
         "text": "Role-play a refusal of care, and check the record shows the capacity assessment",
         "mins": 30
        }
       ]
      },
      {
       "title": "Week 4 · Reflect and evidence",
       "steps": [
        {
         "id": "reg_law_w4_inquest2",
         "tool": "Lessons from Inquests",
         "text": "Work through another case: an earlier one, or next month’s when it is released",
         "mins": 30
        },
        {
         "id": "reg_law_w4_debrief1",
         "tool": "Debrief Your Calls",
         "text": "Debrief one call that raised a legal or ethical question",
         "mins": 20
        },
        {
         "id": "reg_law_w4_check1",
         "quiz": "reg_law",
         "tool": "Checkpoint quiz",
         "text": "15 Advanced questions on law, ethics and professional practice",
         "mins": 15
        },
        {
         "id": "reg_law_w4_cpd1",
         "tool": "CPD Portfolio",
         "text": "Check this block’s sessions show in your Activity Log",
         "mins": 10
        }
       ]
      }
     ]
    },
    {
     "id": "reg_human",
     "title": "Human factors and decision-making",
     "when": "Suggested: about 4 weeks, around 90 minutes a week",
     "weeks": [
      {
       "title": "Week 1 · How we go wrong",
       "steps": [
        {
         "id": "reg_human_w1_place1",
         "tool": "On Placement",
         "text": "Fixation error",
         "mins": 15,
         "where": "Learn › On Placement › Third year",
         "href": "placement-year-3.html"
        },
        {
         "id": "reg_human_w1_place2",
         "tool": "On Placement",
         "text": "Cognitive overload",
         "mins": 15,
         "where": "Learn › On Placement › Third year",
         "href": "placement-year-3.html"
        },
        {
         "id": "reg_human_w1_place3",
         "tool": "On Placement",
         "text": "The deliberate reset",
         "mins": 15,
         "where": "Learn › On Placement › Third year",
         "href": "placement-year-3.html"
        },
        {
         "id": "reg_human_w1_place4",
         "tool": "On Placement",
         "text": "Human factors on the road",
         "mins": 15,
         "where": "Learn › On Placement › Third year",
         "href": "placement-year-3.html"
        }
       ]
      },
      {
       "title": "Week 2 · Practise the reset",
       "steps": [
        {
         "id": "reg_human_w2_scen1",
         "tool": "Scenarios",
         "text": "Complete 3 incidents at Paramedic level, pausing once in each for a deliberate reset",
         "mins": 75,
         "target": true
        },
        {
         "id": "reg_human_w2_clue1",
         "tool": "Clue Hunt",
         "text": "Solve 2 hard cases you have not done yet",
         "mins": 30,
         "target": true
        }
       ]
      },
      {
       "title": "Week 3 · Learn from others",
       "steps": [
        {
         "id": "reg_human_w3_inquest1",
         "tool": "Lessons from Inquests",
         "text": "Work through this month’s case, looking for the human factors",
         "mins": 30
        },
        {
         "id": "reg_human_w3_debrief1",
         "tool": "Debrief Your Calls",
         "text": "Debrief one call where you felt overloaded",
         "mins": 20
        },
        {
         "id": "reg_human_w3_debrief2",
         "tool": "Debrief Your Calls",
         "text": "Debrief one call where the team worked well, and why",
         "mins": 20
        }
       ]
      },
      {
       "title": "Week 4 · Reflect and evidence",
       "steps": [
        {
         "id": "reg_human_w4_fc1",
         "tool": "Flash Cards",
         "text": "Things That Catch Paramedics Out deck: finish a session with 80% or more",
         "mins": 20,
         "target": true
        },
        {
         "id": "reg_human_w4_cpd1",
         "tool": "CPD Portfolio",
         "text": "Read back your debriefs and note two things you now do differently",
         "mins": 15
        },
        {
         "id": "reg_human_w4_check1",
         "quiz": "reg_human",
         "tool": "Checkpoint quiz",
         "text": "15 Advanced questions on human factors and decision-making",
         "mins": 15
        }
       ]
      }
     ]
    },
    {
     "id": "reg_promo",
     "title": "Preparing for promotion",
     "when": "Suggested: about 4 weeks, around 90 minutes a week",
     "weeks": [
      {
       "title": "Week 1 · Your evidence",
       "steps": [
        {
         "id": "reg_promo_w1_cpd1",
         "tool": "CPD Portfolio",
         "text": "Open your Activity Log and Certificates and note where your record is thin",
         "mins": 15
        },
        {
         "id": "reg_promo_w1_debrief1",
         "tool": "Debrief Your Calls",
         "text": "Debrief 2 calls that show you leading or teaching",
         "mins": 40,
         "target": true
        }
       ]
      },
      {
       "title": "Week 2 · Interview practice",
       "steps": [
        {
         "id": "reg_promo_w2_interview1",
         "tool": "Interview Prep",
         "text": "Take the tour, then Promotion & Progression, Leadership & Management: answer 5 questions",
         "mins": 30
        },
        {
         "id": "reg_promo_w2_interview2",
         "tool": "Interview Prep",
         "text": "Promotion & Progression, Clinical Governance: answer 5 questions",
         "mins": 30,
         "target": true
        }
       ]
      },
      {
       "title": "Week 3 · Under pressure",
       "steps": [
        {
         "id": "reg_promo_w3_interview3",
         "tool": "Interview Prep",
         "text": "Promotion & Progression, Mentoring & Education: answer 5 questions",
         "mins": 30,
         "target": true
        },
        {
         "id": "reg_promo_w3_interview4",
         "tool": "Interview Prep",
         "text": "Promotion & Progression, Patient Safety & Quality in Hot Seat Mode: answer 5 questions",
         "mins": 30,
         "target": true
        },
        {
         "id": "reg_promo_w3_sa1",
         "tool": "Short Answer Practice",
         "text": "Complete 3 Advanced cases from the category you find hardest",
         "mins": 50,
         "target": true,
         "adv": true
        }
       ]
      },
      {
       "title": "Week 4 · End of path check",
       "steps": [
        {
         "id": "reg_promo_w4_check1",
         "quiz": "reg_promo",
         "tool": "Checkpoint quiz",
         "text": "End of path: 30 questions across all eight blocks",
         "mins": 25
        },
        {
         "id": "reg_promo_w4_debrief2",
         "tool": "Debrief Your Calls",
         "text": "Debrief the call you would use to show who you are as a clinician",
         "mins": 20
        },
        {
         "id": "reg_promo_w4_cpd2",
         "tool": "CPD Portfolio",
         "text": "Export your CPD report for your portfolio",
         "mins": 10
        }
       ]
      }
     ]
    }
   ]
  }
 ]
};
