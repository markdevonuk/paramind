/* ============================================================
   Paramind — Study Plan checkpoint quizzes (data only, no logic)
   Used by study-checkpoint-new.html.

   Only quizzes Mark has approved are listed here. Each quiz is
   keyed by its block id from js/study-plan-data.js, and "stepId"
   is the checkpoint step that is ticked when the member passes.

   "answer" is the position of the correct option, counting from 0.

   CONTENT POLICY: recognition, interpretation and understanding
   only. No drug names, doses, treatment protocols or clinical
   management guidance. Refer to JRCALC for all clinical guidance.
   ============================================================ */

window.STUDY_CHECKPOINTS = {
 "y1_heart": {
  "title": "Heart and circulation",
  "path": "Year 1",
  "stepId": "y1_heart_w6_check1",
  "questions": [
   {
    "q": "Which chamber pumps oxygenated blood into the aorta?",
    "options": [
     "Right atrium",
     "Right ventricle",
     "Left atrium",
     "Left ventricle"
    ],
    "answer": 3,
    "why": "The left ventricle has the thickest wall because it pumps blood to the whole body."
   },
   {
    "q": "Blood returning from the body enters which chamber first?",
    "options": [
     "Right atrium",
     "Left atrium",
     "Right ventricle",
     "Left ventricle"
    ],
    "answer": 0,
    "why": "Deoxygenated blood arrives through the venae cavae into the right atrium."
   },
   {
    "q": "Where does a normal heartbeat start?",
    "options": [
     "Atrioventricular (AV) node",
     "Sinoatrial (SA) node",
     "Bundle of His",
     "Purkinje fibres"
    ],
    "answer": 1,
    "why": "The SA node in the right atrium is the heart’s natural pacemaker."
   },
   {
    "q": "Cardiac output is worked out as:",
    "options": [
     "Heart rate × stroke volume",
     "Heart rate × blood pressure",
     "Stroke volume × respiratory rate",
     "Systolic pressure − diastolic pressure"
    ],
    "answer": 0,
    "why": "Cardiac output is the volume of blood the heart pumps each minute."
   },
   {
    "q": "A patient’s blood pressure starts to fall. What does a healthy heart usually do first?",
    "options": [
     "Slows down to rest",
     "Stops filling",
     "Beats faster to keep cardiac output up",
     "Nothing changes"
    ],
    "answer": 2,
    "why": "A rising heart rate is an early sign of compensation, often before blood pressure drops further."
   },
   {
    "q": "On an ECG, what does the P wave show?",
    "options": [
     "The ventricles contracting",
     "The ventricles relaxing",
     "The atria depolarising",
     "Blood flowing through the valves"
    ],
    "answer": 2,
    "why": "The P wave is the electrical signal spreading across the atria."
   },
   {
    "q": "On an ECG, what does the QRS complex show?",
    "options": [
     "The atria depolarising",
     "The ventricles depolarising",
     "The ventricles repolarising",
     "The SA node firing"
    ],
    "answer": 1,
    "why": "The QRS is the signal spreading through the ventricles, just before they contract."
   },
   {
    "q": "Which description fits normal sinus rhythm in a resting adult?",
    "options": [
     "Irregular, no P waves, rate 110",
     "Regular, a P wave before every QRS, rate 60 to 100",
     "Regular, no P waves, rate 40",
     "Regular, a P wave before every QRS, rate 130"
    ],
    "answer": 1,
    "why": "Sinus rhythm is regular, starts in the SA node, and sits between 60 and 100 at rest."
   },
   {
    "q": "A rhythm is regular, has a P wave before every QRS, and the rate is 124. What is it?",
    "options": [
     "Sinus bradycardia",
     "Atrial fibrillation",
     "Sinus tachycardia",
     "Atrial flutter"
    ],
    "answer": 2,
    "why": "It is still a sinus rhythm; the only change is a rate above 100."
   },
   {
    "q": "A rhythm is irregularly irregular with no clear P waves. What is the most likely rhythm?",
    "options": [
     "Atrial fibrillation",
     "Sinus arrhythmia",
     "Sinus tachycardia",
     "Normal sinus rhythm"
    ],
    "answer": 0,
    "why": "Chaotic atrial activity gives no organised P waves and an unpredictable ventricular rhythm."
   },
   {
    "q": "A “sawtooth” baseline between the QRS complexes suggests:",
    "options": [
     "Sinus bradycardia",
     "Atrial fibrillation",
     "Normal sinus rhythm",
     "Atrial flutter"
    ],
    "answer": 3,
    "why": "Flutter waves give the baseline its regular sawtooth pattern."
   },
   {
    "q": "In the ROIS method, what does “Origin” ask you to work out?",
    "options": [
     "How fast the heart is beating",
     "Whether the rhythm is regular",
     "Where the rhythm is starting from",
     "How long the patient has had symptoms"
    ],
    "answer": 2,
    "why": "Origin asks where the beat begins, for example by looking for a P wave before each QRS."
   },
   {
    "q": "Which chest pain history is the most worrying?",
    "options": [
     "Sharp pain lasting a second or two",
     "Pain only when pressing on one spot of the chest wall",
     "Central, heavy pain spreading to the arm or jaw, with sweating",
     "Pain only when swallowing"
    ],
    "answer": 2,
    "why": "Heavy central pain with radiation and sweating is a red flag for a cardiac cause."
   },
   {
    "q": "In SOCRATES, what does the “R” stand for?",
    "options": [
     "Rate",
     "Radiation",
     "Rhythm",
     "Relieving factors"
    ],
    "answer": 1,
    "why": "R asks whether the pain spreads anywhere. Relieving factors come under E, exacerbating and relieving factors."
   },
   {
    "q": "A patient collapsed and recovered quickly. Which detail most suggests a cardiac cause?",
    "options": [
     "They felt hot and sick for a minute beforehand",
     "They had been standing in a queue for a long time",
     "It happened during exertion with no warning",
     "They had just had blood taken"
    ],
    "answer": 2,
    "why": "Collapse on exertion or without warning is a red flag for the heart. The other three point towards a simple faint."
   }
  ]
 }
};

/* Pass mark for every checkpoint, as a percentage. */
window.STUDY_CHECKPOINT_PASS = 70;
