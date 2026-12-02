// Disease and symptom dataset
// Each condition lists common symptoms, a brief overview, and general next steps.

const DISEASES = [
  {
    name: "Common Cold",
    symptoms: ["runny nose", "sneezing", "sore throat", "mild cough", "nasal congestion", "mild headache", "fatigue"],
    description: "A mild viral infection of the nose and throat, usually resolving within 7 to 10 days.",
    advice: "Rest, stay hydrated, and use saline nasal sprays or throat lozenges for comfort."
  },
  {
    name: "Influenza (Flu)",
    symptoms: ["high fever", "body aches", "chills", "fatigue", "dry cough", "headache", "sore throat"],
    description: "A contagious respiratory illness caused by influenza viruses that comes on suddenly.",
    advice: "Get plenty of rest and fluids. Seek medical care if breathing becomes difficult or fever persists."
  },
  {
    name: "COVID-19",
    symptoms: ["fever", "dry cough", "fatigue", "loss of taste or smell", "sore throat", "body aches", "shortness of breath", "headache"],
    description: "A respiratory viral infection caused by SARS-CoV-2 with symptoms ranging from mild to severe.",
    advice: "Consider taking a COVID-19 test, isolate from others, and consult a doctor if symptoms worsen."
  },
  {
    name: "Allergic Rhinitis (Hay Fever)",
    symptoms: ["sneezing", "runny nose", "itchy eyes", "watery eyes", "nasal congestion", "itchy throat"],
    description: "An allergic response to airborne triggers such as pollen, dust mites, or pet dander.",
    advice: "Avoid known allergens when possible; over-the-counter antihistamines may help relieve symptoms."
  },
  {
    name: "Migraine",
    symptoms: ["throbbing headache", "headache", "nausea", "vomiting", "sensitivity to light", "sensitivity to sound", "blurred vision"],
    description: "A neurological condition causing moderate to severe recurring headaches, often on one side of the head.",
    advice: "Rest in a quiet, dark room and stay hydrated. Speak with a physician about targeted migraine treatments."
  },
  {
    name: "Gastroenteritis (Stomach Flu)",
    symptoms: ["nausea", "vomiting", "diarrhea", "stomach cramps", "abdominal pain", "mild fever", "loss of appetite"],
    description: "Inflammation of the stomach and intestines, commonly caused by viral or bacterial infections.",
    advice: "Focus on oral rehydration with water or electrolyte solutions and eat bland foods gradually."
  },
  {
    name: "Food Poisoning",
    symptoms: ["nausea", "vomiting", "diarrhea", "stomach cramps", "abdominal pain", "fever", "weakness"],
    description: "Illness caused by eating contaminated food, typically starting within hours of ingestion.",
    advice: "Stay hydrated and rest. Seek medical attention if you have a high fever, bloody stools, or signs of dehydration."
  },
  {
    name: "Strep Throat",
    symptoms: ["severe sore throat", "sore throat", "painful swallowing", "fever", "swollen lymph nodes", "red tonsils", "headache"],
    description: "A bacterial throat infection caused by group A Streptococcus, typically without a cough.",
    advice: "See a doctor for a rapid strep test, as bacterial infections require prescription antibiotics."
  },
  {
    name: "Sinusitis (Sinus Infection)",
    symptoms: ["facial pain", "nasal congestion", "thick nasal discharge", "headache", "reduced sense of smell", "cough", "fatigue"],
    description: "Inflammation or swelling of the tissue lining the sinuses, often following a cold.",
    advice: "Steam inhalation, warm compresses, and saline rinses can ease pressure; see a doctor if it lasts over 10 days."
  },
  {
    name: "Urinary Tract Infection (UTI)",
    symptoms: ["burning urination", "frequent urination", "cloudy urine", "pelvic pain", "lower abdominal pain", "strong urine odor"],
    description: "An infection in any part of the urinary system, most commonly affecting the bladder.",
    advice: "Drink plenty of water and visit a healthcare provider for a urine test and appropriate antibiotics."
  },
  {
    name: "Dengue Fever",
    symptoms: ["high fever", "severe headache", "pain behind eyes", "joint pain", "muscle pain", "skin rash", "nausea", "fatigue"],
    description: "A mosquito-borne viral infection common in tropical and subtropical regions.",
    advice: "Seek prompt medical evaluation. Stay hydrated and use acetaminophen/paracetamol rather than aspirin or ibuprofen."
  },
  {
    name: "Typhoid Fever",
    symptoms: ["prolonged fever", "fever", "weakness", "stomach pain", "headache", "loss of appetite", "constipation", "diarrhea"],
    description: "A bacterial infection spread through contaminated food and water.",
    advice: "Consult a doctor promptly for blood/stool testing and antibiotic therapy."
  },
  {
    name: "Asthma Flare-Up",
    symptoms: ["shortness of breath", "wheezing", "chest tightness", "dry cough", "cough"],
    description: "Narrowing and swelling of the airways that makes breathing difficult.",
    advice: "Use a prescribed rescue inhaler if available and seek urgent medical help if breathing does not improve."
  },
  {
    name: "Acid Reflux (GERD)",
    symptoms: ["heartburn", "chest discomfort", "sour taste", "difficulty swallowing", "mild cough", "nausea"],
    description: "Stomach acid frequently flowing back into the tube connecting your mouth and stomach.",
    advice: "Avoid trigger foods, eat smaller meals, and avoid lying down right after eating."
  }
];
