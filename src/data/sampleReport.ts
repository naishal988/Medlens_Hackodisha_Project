import { LabReportResponse, SupportedLanguage } from '../types/medlens';

const REGIONAL_FALLBACK_SUMMARIES: Partial<
  Record<
    SupportedLanguage,
    {
      report_title: string;
      patient_summary: string;
      audio_script: string;
      disclaimer: string;
    }
  >
> = {
  ta: {
    report_title: 'முழு இரத்தப் பரிசோதனை & வளர்சிதை மாற்ற அறிக்கை',
    patient_summary:
      'உங்கள் சிறுநீரக செயல்பாடு சீராக உள்ளது. ஆனால் ஹீமோகுளோபின் (10.6 g/dL) மற்றும் வைட்டமின் D (18.5 ng/mL) சற்று குறைவாக உள்ளன. HbA1c (6.9%) மற்றும் கொலஸ்ட்ரால் (218 mg/dL) சற்று அதிகமாக உள்ளன; மருத்துவரின் ஆலோசனையுடன் உணவு மற்றும் உடற்பயிற்சி மூலம் இவற்றை எளிதாகக் கட்டுப்படுத்தலாம்.',
    audio_script:
      'வணக்கம். உங்கள் இரத்தப் பரிசோதனை சுருக்கம் இதோ. உங்கள் சிறுநீரக செயல்பாடு முற்றிலும் நன்றாக உள்ளது. ஆனால் ஹீமோகுளோபின் 10.6 ஆகவும், வைட்டமின் டி 18.5 ஆகவும் சற்று குறைவாக உள்ளன. சர்க்கரை அளவு எச்.பி.ஏ1சி 6.9 சதவீதமாகவும், கொலஸ்ட்ரால் 218 ஆகவும் சற்று அதிகமாக உள்ளன. கவலைப்பட வேண்டாம், மருத்துவரின் ஆலோசனையுடன் இவற்றை எளிதாகச் சரி செய்யலாம்.',
    disclaimer:
      'MedLens என்பது மருத்துவ அறிக்கைகளை எளிதில் புரிந்துகொள்ள உதவும் கல்வித் கருவியாகும். இது மருத்துவரின் நேரடி ஆலோசனைக்கு மாற்றாகாது.',
  },
  mr: {
    report_title: 'संपूर्ण रक्त तपासणी आणि मेटाबॉलिक प्रोफाइल',
    patient_summary:
      'तुमची किडनी पूर्णपणे निरोगी आहे, परंतु हिमोग्लोबिन (10.6 g/dL) आणि व्हिटॅमिन D (18.5 ng/mL) थोडे कमी आहेत. HbA1c (6.9%) आणि कोलेस्ट्रॉल (218 mg/dL) किंचित वाढलेले आहेत. डॉक्टरांच्या सल्ल्याने आहार आणि नियमित चालण्याने हे सहज नियंत्रणात येऊ शकते.',
    audio_script:
      'नमस्कार. हा तुमच्या रक्त तपासणीचा थोडक्यात सारांश आहे. तुमची किडनी पूर्णपणे सामान्य आहे. मात्र हिमोग्लोबिन 10.6 आणि व्हिटॅमिन डी 18.5 थोडे कमी आहेत. तीन महिन्यांची सरासरी साखर HbA1c 6.9 टक्के आणि कोलेस्ट्रॉल 218 आहे. काळजी करू नका, डॉक्टरांच्या मार्गदर्शनाखाली हे सहज सुधारता येते.',
    disclaimer:
      'MedLens हे भारतीय कुटुंबांना लॅब रिपोर्ट समजून घेण्यास मदत करणारे शैक्षणिक साधन आहे. कृपया उपचारांसाठी डॉक्टरांचा सल्ला घ्या.',
  },
  bn: {
    report_title: 'সম্পূর্ণ রক্ত পরীক্ষা ও মেটাবলিক প্রোফাইল',
    patient_summary:
      'আপনার কিডনি সম্পূর্ণ সুস্থ আছে, তবে হিমোগ্লোবিন (10.6 g/dL) এবং ভিটামিন D (18.5 ng/mL) কিছুটা কম। HbA1c (6.9%) এবং কোলেস্টেরল (218 mg/dL) সামান্য বেশি রয়েছে। ডাক্তারের পরামর্শ অনুযায়ী খাদ্যতালিকা ও ব্যায়ামের মাধ্যমে এগুলো সহজেই নিয়ন্ত্রণ করা যায়।',
    audio_script:
      'নমস্কার। আপনার রক্ত পরীক্ষার সংক্ষিপ্ত বিবরণ এখানে দেওয়া হলো। আপনার কিডনির কার্যকারিতা সম্পূর্ণ স্বাভাবিক। তবে হিমোগ্লোবিন ১০.৬ এবং ভিটামিন ডি ১৮.৫ কিছুটা কম আছে। গড় রক্তের শর্করা ৬.৯ শতাংশ এবং কোলেস্টেরল ২১৮। চিন্তা করবেন না, ডাক্তারের পরামর্শে এগুলো সহজেই স্বাভাবিক করা সম্ভব।',
    disclaimer:
      'MedLens একটি শিক্ষামূলক টুল যা ল্যাব রিপোর্ট বুঝতে সাহায্য করে। এটি কোনো চিকিৎসকের পরামর্শের বিকল্প নয়।',
  },
  kn: {
    report_title: 'ಸಂಪೂರ್ಣ ರಕ್ತ ಪರೀಕ್ಷೆ ಮತ್ತು ಮೆಟಬಾಲಿಕ್ ವರದಿ',
    patient_summary:
      'ನಿಮ್ಮ ಮೂತ್ರಪಿಂಡದ ಆರೋಗ್ಯ ಉತ್ತಮವಾಗಿದೆ, ಆದರೆ ಹಿಮೋಗ್ಲೋಬಿನ್ (10.6 g/dL) ಮತ್ತು ವಿಟಮಿನ್ D (18.5 ng/mL) ಸ್ವಲ್ಪ ಕಡಿಮೆಯಿದೆ. HbA1c (6.9%) ಮತ್ತು ಕೊಲೆಸ್ಟ್ರಾಲ್ (218 mg/dL) ಸ್ವಲ್ಪ ಹೆಚ್ಚಾಗಿದೆ. ವೈದ್ಯರ ಸಲಹೆಯಂತೆ ಆಹಾರ ಮತ್ತು ವ್ಯಾಯಾಮದಿಂದ ಇವನ್ನು ಸುಲಭವಾಗಿ ನಿಯಂತ್ರಿಸಬಹುದು.',
    audio_script:
      'ನಮಸ್ಕಾರ. ನಿಮ್ಮ ರಕ್ತ ಪರೀಕ್ಷೆಯ ಸಂಕ್ಷಿಪ್ತ ಸಾರಾಂಶ ಇಲ್ಲಿದೆ. ನಿಮ್ಮ ಕಿಡ್ನಿ ಕಾರ್ಯಕ್ಷಮತೆ ಸಂಪೂರ್ಣವಾಗಿ ಸಹಜವಾಗಿದೆ. ಆದರೆ ಹಿಮೋಗ್ಲೋಬಿನ್ 10.6 ಮತ್ತು ವಿಟಮಿನ್ ಡಿ 18.5 ಸ್ವಲ್ಪ ಕಡಿಮೆಯಿದೆ. ಸಕ್ಕರೆ ಪ್ರಮಾಣ 6.9 ಪ್ರತಿಶತ ಮತ್ತು ಕೊಲೆಸ್ಟ್ರಾಲ್ 218 ಇದೆ. ಆತಂಕಪಡಬೇಡಿ, ವೈದ್ಯರ ಮಾರ್ಗದರ್ಶನದಲ್ಲಿ ಇವನ್ನು ಸುಲಭವಾಗಿ ಸರಿಪಡಿಸಬಹುದು.',
    disclaimer:
      'MedLens ಎಂಬುದು ಲ್ಯಾಬ್ ವರದಿಗಳನ್ನು ಸುಲಭವಾಗಿ ಅರ್ಥಮಾಡಿಕೊಳ್ಳಲು ಸಹಾಯ ಮಾಡುವ ಶೈಕ್ಷಣಿಕ ಸಾಧನವಾಗಿದೆ. ದಯವಿಟ್ಟು ವೈದ್ಯರನ್ನು ಸಂಪರ್ಕಿಸಿ.',
  },
  ml: {
    report_title: 'സമ്പൂർണ്ണ രക്തപരിശോധന & മെറ്റബോളിക് റിപ്പോർട്ട്',
    patient_summary:
      'നിങ്ങളുടെ വൃക്കകളുടെ പ്രവർത്തനം പൂർണ്ണമായും സാധാരണമാണ്. എന്നാൽ ഹീമോഗ്ലോബിൻ (10.6 g/dL), വിറ്റാമിൻ D (18.5 ng/mL) എന്നിവ അല്പം കുറവാണ്. HbA1c (6.9%), കൊളസ്ട്രോൾ (218 mg/dL) എന്നിവ അല്പം കൂടുതലാണ്; ഡോക്ടറുടെ നിർദ്ദേശപ്രകാരം ഭക്ഷണത്തിലൂടെയും വ്യായാമത്തിലൂടെയും ഇവ നിയന്ത്രിക്കാം.',
    audio_script:
      'നമസ്കാരം. നിങ്ങളുടെ രക്തപരിശോധനാ ഫലത്തിന്റെ ചുരുക്കവിവരണം ഇതാ. വൃക്കകളുടെ പ്രവർത്തനം സാധാരണ നിലയിലാണ്. ഹീമോഗ്ലോബിൻ 10.6 ഉം വിറ്റാമിൻ ഡി 18.5 ഉം അല്പം കുറവാണ്. HbA1c 6.9 ശതമാനവും കൊളസ്ട്രോൾ 218 ഉം ആണ്. ആശങ്കപ്പെടേണ്ടതില്ല, ഡോക്ടറുടെ നിർദ്ദേശത്തോടെ ഇവ എളുപ്പത്തിൽ നിയന്ത്രിക്കാം.',
    disclaimer:
      'MedLens ലാബ് റിപ്പോർട്ടുകൾ മനസ്സിലാക്കാൻ സഹായിക്കുന്ന ഒരു വിദ്യാഭ്യാസ ഉപകരണമാണ്. ചികിത്സയ്ക്കായി എപ്പോഴും ഒരു ഡോക്ടറെ സമീപിക്കുക.',
  },
  or: {
    report_title: 'ସମ୍ପୂର୍ଣ୍ଣ ରକ୍ତ ପରୀକ୍ଷା ଏବଂ ମେଟାବୋଲିକ୍ ପ୍ରୋଫାଇଲ୍',
    patient_summary:
      'ଆପଣଙ୍କ କିଡନୀ ସମ୍ପୂର୍ଣ୍ଣ ସୁସ୍ଥ ଅଛି, କିନ୍ତୁ ହିମୋଗ୍ଲୋବିନ୍ (10.6 g/dL) ଏବଂ ଭିଟାମିନ୍ D (18.5 ng/mL) ସାମାନ୍ୟ କମ୍ ଅଛି। HbA1c (6.9%) ଏବଂ କୋଲେଷ୍ଟ୍ରଲ୍ (218 mg/dL) ସାମାନ୍ୟ ଅଧିକ ଅଛି। ଡାକ୍ତରଙ୍କ ପରାମର୍ଶ ଅନୁଯାୟୀ ଖାଦ୍ୟ ଓ ବ୍ୟାୟାମ ଦ୍ୱାରା ଏହାକୁ ସହଜରେ ନିୟନ୍ତ୍ରଣ କରାଯାଇପାରିବ।',
    audio_script:
      'ନମସ୍କାର। ଆପଣଙ୍କ ରକ୍ତ ପରୀକ୍ଷା ରିପୋର୍ଟର ସଂକ୍ଷିପ୍ତ ବିବରଣୀ ଏଠାରେ ଅଛି। ଆପଣଙ୍କ କିଡନୀ ସମ୍ପୂର୍ଣ୍ଣ ସ୍ୱାଭାବିକ ଅଛି। ତେବେ ହିମୋଗ୍ଲୋବିନ୍ ୧୦.୬ ଏବଂ ଭିଟାମିନ୍ ଡି ୧୮.୫ ସାମାନ୍ୟ କମ୍ ଅଛି। ସୁଗାର୍ ସ୍ତର ୬.୯ ପ୍ରତିଶତ ଏବଂ କୋଲେଷ୍ଟ୍ରଲ୍ ୨୧୮ ଅଛି। ଚିନ୍ତା କରନ୍ତୁ ନାହିଁ, ଡାକ୍ତରଙ୍କ ପରାମର୍ଶରେ ଏହା ସହଜରେ ଠିକ୍ ହୋଇପାରିବ।',
    disclaimer:
      'MedLens ହେଉଛି ଲ୍ୟାବ୍ ରିପୋର୍ଟ ବୁଝିବାରେ ସାହାଯ୍ୟ କରୁଥିବା ଏକ ଶିକ୍ଷାଗତ ଉପକରଣ। ଚିକିତ୍ସା ପାଇଁ ଦୟାକରି ଡାକ୍ତରଙ୍କ ପରାମର୍ଶ ନିଅନ୍ତୁ।',
  },
  pa: {
    report_title: 'ਸੰਪੂਰਨ ਖੂਨ ਦੀ ਜਾਂਚ ਅਤੇ ਮੈਟਾਬੋਲਿਕ ਰਿਪੋਰਟ',
    patient_summary:
      'ਤੁਹਾਡੀ ਕਿਡਨੀ ਬਿਲਕੁਲ ਸਿਹਤਮੰਦ ਹੈ, ਪਰ ਹੀਮੋਗਲੋਬਿਨ (10.6 g/dL) ਅਤੇ ਵਿਟਾਮਿਨ D (18.5 ng/mL) ਥੋੜ੍ਹਾ ਘੱਟ ਹਨ। HbA1c (6.9%) ਅਤੇ ਕੋਲੈਸਟ੍ਰੋਲ (218 mg/dL) ਹਲਕੇ ਵਧੇ ਹੋਏ ਹਨ। ਡਾਕਟਰ ਦੀ ਸਲਾਹ ਨਾਲ ਖੁਰਾਕ ਅਤੇ ਸੈਰ ਰਾਹੀਂ ਇਹਨਾਂ ਨੂੰ ਆਸਾਨੀ ਨਾਲ ਕੰਟਰੋਲ ਕੀਤਾ ਜਾ ਸਕਦਾ ਹੈ।',
    audio_script:
      'ਸਤਿ ਸ੍ਰੀ ਅਕਾਲ। ਇਹ ਤੁਹਾਡੀ ਖੂਨ ਦੀ ਰਿਪੋਰਟ ਦਾ ਸੰਖੇਪ ਸਾਰ ਹੈ। ਤੁਹਾਡੀ ਕਿਡਨੀ ਬਿਲਕੁਲ ਠੀਕ ਕੰਮ ਕਰ ਰਹੀ ਹੈ। ਹਾਲਾਂਕਿ ਹੀਮੋਗਲੋਬਿਨ 10.6 ਅਤੇ ਵਿਟਾਮਿਨ ਡੀ 18.5 ਥੋੜ੍ਹਾ ਘੱਟ ਹਨ। ਔਸਤ ਸ਼ੂਗਰ 6.9 ਪ੍ਰਤੀਸ਼ਤ ਅਤੇ ਕੋਲੈਸਟ੍ਰੋਲ 218 ਹੈ। ਘਬਰਾਓ ਨਾ, ਡਾਕਟਰ ਦੀ ਸਲਾਹ ਨਾਲ ਇਹ ਆਸਾਨੀ ਨਾਲ ਠੀਕ ਹੋ ਸਕਦੇ ਹਨ।',
    disclaimer:
      'MedLens ਲੈਬ ਰਿਪੋਰਟ ਸਮਝਣ ਵਿੱਚ ਮਦਦ ਕਰਨ ਵਾਲਾ ਇੱਕ ਸਿੱਖਿਆਤਮਕ ਸਾਧਨ ਹੈ। ਕਿਰਪਾ ਕਰਕੇ ਇਲਾਜ ਲਈ ਹਮੇਸ਼ਾ ਡਾਕਟਰ ਦੀ ਸਲਾਹ ਲਓ।',
  },
};

function createFallbackReport(lang: SupportedLanguage): LabReportResponse {
  const localized = REGIONAL_FALLBACK_SUMMARIES[lang];
  return {
    report_title: localized?.report_title || "Complete Blood Count & Metabolic Profile",
    patient_summary: localized?.patient_summary || "Your report shows strong kidney health, but reveals mild iron deficiency (anemia) and slightly elevated blood sugar and cholesterol levels. Your Vitamin D is also significantly low. These are common and highly manageable through doctor-guided dietary adjustments, mild exercise, and appropriate supplements.",
    audio_script: localized?.audio_script || "Hello. Here is a brief 30-second summary of your blood tests. Your kidney function is completely normal. However, your hemoglobin is slightly low at 10.6, which might cause mild fatigue. Your three-month blood sugar HbA1c is at 6.9 percent and total cholesterol is 218, which require healthy lifestyle steps. Your Vitamin D is low at 18.5. We have prepared three clear questions for you to consult with your physician. Please stay calm; these findings are very routine and treatable.",
    language: lang,
    engine_used: 'demo',
    biomarkers: [
      {
        name: "Hemoglobin (Hb)",
        category: "Complete Blood Count",
        value: 10.6,
        unit: "g/dL",
        reference_min: 12.0,
        reference_max: 15.5,
        status: "LOW",
        simple_explanation: "Hemoglobin carries oxygen throughout your body. Your level is slightly below the standard range, which can cause mild tiredness or low energy.",
        action_tip: "Consider adding iron-rich foods like spinach, beetroot, pomegranate, jaggery, or lentils to your diet, and discuss an iron supplement with your doctor."
      },
      {
        name: "HbA1c (Average Sugar)",
        category: "Glycemic / Diabetes Screening",
        value: 6.9,
        unit: "%",
        reference_min: 4.0,
        reference_max: 5.6,
        status: "HIGH",
        simple_explanation: "HbA1c measures your average blood glucose over the past 3 months. A value of 6.9% suggests early pre-diabetes/mild diabetes range.",
        action_tip: "Reduce refined carbohydrates, sweets, and sweetened tea. Regular 30-minute brisk walking post-meals can significantly help regulate your glucose levels."
      },
      {
        name: "Total Cholesterol",
        category: "Lipid / Heart Profile",
        value: 218.0,
        unit: "mg/dL",
        reference_min: 125.0,
        reference_max: 200.0,
        status: "HIGH",
        simple_explanation: "Cholesterol is a fat-like substance in your blood. Levels slightly above 200 mg/dL indicate a mild surplus of circulating fats.",
        action_tip: "Switch from deep-fried snacks to roasted grains, increase soluble fiber (oats, methi seeds, vegetables), and consult your doctor regarding lipid monitoring."
      },
      {
        name: "Vitamin D (25-OH)",
        category: "Vitamins & Bone Health",
        value: 18.5,
        unit: "ng/mL",
        reference_min: 30.0,
        reference_max: 100.0,
        status: "LOW",
        simple_explanation: "Vitamin D is essential for calcium absorption, strong bones, and immune resilience. Levels under 20 ng/mL indicate a deficiency.",
        action_tip: "Spend 15–20 minutes in morning sunlight (before 9 AM). Ask your physician about a weekly Vitamin D3 supplement regimen."
      },
      {
        name: "Serum Creatinine",
        category: "Renal / Kidney Profile",
        value: 0.85,
        unit: "mg/dL",
        reference_min: 0.6,
        reference_max: 1.2,
        status: "NORMAL",
        simple_explanation: "Creatinine is a waste product filtered by healthy kidneys. Your level is well within the healthy benchmark, showing excellent kidney filtration.",
        action_tip: "Maintain good hydration by drinking 2 to 2.5 liters of clean water daily, and avoid excessive reliance on over-the-counter painkiller pills."
      }
    ],
    doctor_questions: [
      "My hemoglobin is 10.6 and Vitamin D is 18.5 — do you recommend specific prescription supplements or dietary changes?",
      "My HbA1c is 6.9% — should we monitor this through home glucometer checks, and what target range should I aim for?",
      "Given my total cholesterol is 218 mg/dL, should we do a complete lipid panel (HDL/LDL/Triglycerides) before considering treatment?"
    ],
    disclaimer: localized?.disclaimer || "MedLens is an AI-assisted educational tool designed to assist Indian families in understanding laboratory documentation. It does NOT provide a medical diagnosis, clinical prognosis, or prescription. Always consult a certified MBBS physician or specialist for medical decisions."
  };
}

const enReport: LabReportResponse = {
  report_title: "Complete Blood Count & Metabolic Profile",
  patient_summary: "Your report shows strong kidney health, but reveals mild iron deficiency (anemia) and slightly elevated blood sugar and cholesterol levels. Your Vitamin D is also significantly low. These are common and highly manageable through doctor-guided dietary adjustments, mild exercise, and appropriate supplements.",
  audio_script: "Hello. Here is a brief 30-second summary of your blood tests. Your kidney function is completely normal. However, your hemoglobin is slightly low at 10.6, which might cause mild fatigue. Your three-month blood sugar HbA1c is at 6.9 percent and total cholesterol is 218, which require healthy lifestyle steps. Your Vitamin D is low at 18.5. We have prepared three clear questions for you to consult with your physician. Please stay calm; these findings are very routine and treatable.",
  language: 'en',
  engine_used: 'demo',
  biomarkers: [
    {
      name: "Hemoglobin (Hb)",
      category: "Complete Blood Count",
      value: 10.6,
      unit: "g/dL",
      reference_min: 12.0,
      reference_max: 15.5,
      status: "LOW",
      simple_explanation: "Hemoglobin carries oxygen throughout your body. Your level is slightly below the standard range, which can cause mild tiredness or low energy.",
      action_tip: "Consider adding iron-rich foods like spinach, beetroot, pomegranate, jaggery, or lentils to your diet, and discuss an iron supplement with your doctor."
    },
    {
      name: "HbA1c (Average Sugar)",
      category: "Glycemic / Diabetes Screening",
      value: 6.9,
      unit: "%",
      reference_min: 4.0,
      reference_max: 5.6,
      status: "HIGH",
      simple_explanation: "HbA1c measures your average blood glucose over the past 3 months. A value of 6.9% suggests early pre-diabetes/mild diabetes range.",
      action_tip: "Reduce refined carbohydrates, sweets, and sweetened tea. Regular 30-minute brisk walking post-meals can significantly help regulate your glucose levels."
    },
    {
      name: "Total Cholesterol",
      category: "Lipid / Heart Profile",
      value: 218.0,
      unit: "mg/dL",
      reference_min: 125.0,
      reference_max: 200.0,
      status: "HIGH",
      simple_explanation: "Cholesterol is a fat-like substance in your blood. Levels slightly above 200 mg/dL indicate a mild surplus of circulating fats.",
      action_tip: "Switch from deep-fried snacks to roasted grains, increase soluble fiber (oats, methi seeds, vegetables), and consult your doctor regarding lipid monitoring."
    },
    {
      name: "Vitamin D (25-OH)",
      category: "Vitamins & Bone Health",
      value: 18.5,
      unit: "ng/mL",
      reference_min: 30.0,
      reference_max: 100.0,
      status: "LOW",
      simple_explanation: "Vitamin D is essential for calcium absorption, strong bones, and immune resilience. Levels under 20 ng/mL indicate a deficiency.",
      action_tip: "Spend 15–20 minutes in morning sunlight (before 9 AM). Ask your physician about a weekly Vitamin D3 supplement regimen."
    },
    {
      name: "Serum Creatinine",
      category: "Renal / Kidney Profile",
      value: 0.85,
      unit: "mg/dL",
      reference_min: 0.6,
      reference_max: 1.2,
      status: "NORMAL",
      simple_explanation: "Creatinine is a waste product filtered by healthy kidneys. Your level is well within the healthy benchmark, showing excellent kidney filtration.",
      action_tip: "Maintain good hydration by drinking 2 to 2.5 liters of clean water daily, and avoid excessive reliance on over-the-counter painkiller pills."
    }
  ],
  doctor_questions: [
    "My hemoglobin is 10.6 and Vitamin D is 18.5 — do you recommend specific prescription supplements or dietary changes?",
    "My HbA1c is 6.9% — should we monitor this through home glucometer checks, and what target range should I aim for?",
    "Given my total cholesterol is 218 mg/dL, should we do a complete lipid panel (HDL/LDL/Triglycerides) before considering treatment?"
  ],
  disclaimer: "MedLens is an AI-assisted educational tool designed to assist Indian families in understanding laboratory documentation. It does NOT provide a medical diagnosis, clinical prognosis, or prescription. Always consult a certified MBBS physician or specialist for medical decisions."
};

const hiReport: LabReportResponse = {
  report_title: "कम्प्लीट ब्लड काउंट एवं मेटाबॉलिक प्रोफाइल",
  patient_summary: "आपकी रिपोर्ट दर्शाती है कि आपकी किडनी का स्वास्थ्य पूरी तरह सामान्य है। हालांकि, हीमोग्लोबिन में थोड़ी कमी (हल्का एनीमिया), तीन महीने की औसत शुगर (HbA1c) और कोलेस्ट्रॉल में हल्की वृद्धि देखी गई है। विटामिन डी भी कम है। ये सामान्य स्थितियां हैं जिन्हें डॉक्टर की सलाह, संतुलित खान-पान और सही सप्लीमेंट्स से आसानी से नियंत्रित किया जा सकता है।",
  audio_script: "नमस्ते। आपकी खून की जांच का 30 सेकंड का सरल सारांश प्रस्तुत है। आपकी किडनी की कार्यक्षमता बिल्कुल ठीक है। आपका हीमोग्लोबिन 10.6 है, जो थोड़ा कम है और सुस्ती का कारण बन सकता है। 3 महीने की शुगर 6.9 प्रतिशत और कुल कोलेस्ट्रॉल 218 है, जिसके लिए खानपान में सावधानी जरूरी है। आपका विटामिन डी 18.5 है जो कम है। डॉक्टर से परामर्श के लिए हमने 3 जरूरी सवाल तैयार किए हैं। घबराने की कोई बात नहीं है, ये बिल्कुल सामान्य और नियंत्रण योग्य हैं।",
  language: 'hi',
  engine_used: 'demo',
  biomarkers: [
    {
      name: "हीमोग्लोबिन (Hb)",
      category: "कम्प्लीट ब्लड काउंट (CBC)",
      value: 10.6,
      unit: "g/dL",
      reference_min: 12.0,
      reference_max: 15.5,
      status: "LOW",
      simple_explanation: "हीमोग्लोबिन शरीर के सभी अंगों तक ऑक्सीजन पहुंचाता है। आपका स्तर सामान्य से थोड़ा कम है, जिससे हल्की कमजोरी या थकान महसूस हो सकती है।",
      action_tip: "आहार में पालक, चुकंदर, अनार, गुड़ और दालों को शामिल करें, एवं डॉक्टर से आयरन की गोली के बारे में बात करें।"
    },
    {
      name: "HbA1c (औसत शुगर)",
      category: "डायबिटीज स्क्रीनिंग",
      value: 6.9,
      unit: "%",
      reference_min: 4.0,
      reference_max: 5.6,
      status: "HIGH",
      simple_explanation: "यह पिछले 3 महीनों के औसत शुगर स्तर को मापता है। 6.9% का स्तर पूर्व-मधुमेह या हल्की डायबिटीज की ओर संकेत करता है।",
      action_tip: "सफेद चीनी, मीठी चाय और मैदे से परहेज करें। भोजन के बाद 20 से 30 मिनट हल्की सैर शुगर नियंत्रित रखने में मददगार साबित होती है।"
    },
    {
      name: "टोटल कोलेस्ट्रॉल",
      category: "लिपिड / दिल की प्रोफाइल",
      value: 218.0,
      unit: "mg/dL",
      reference_min: 125.0,
      reference_max: 200.0,
      status: "HIGH",
      simple_explanation: "कोलेस्ट्रॉल रक्त में मौजूद एक वसा जैसा तत्व है। 200 से अधिक मान रक्त नलिकाओं में वसा के थोड़े जमाव का संकेत देता है।",
      action_tip: "तले-भुने भोजन, समोसे व रिफाइंड तेल का सेवन कम करें। मेथी दाना, ओट्स और हरी पत्तेदार सब्जियां आहार में बढ़ाएं।"
    },
    {
      name: "विटामिन डी (25-OH)",
      category: "हड्डी एवं रोग प्रतिरोधक क्षमता",
      value: 18.5,
      unit: "ng/mL",
      reference_min: 30.0,
      reference_max: 100.0,
      status: "LOW",
      simple_explanation: "विटामिन डी हड्डियों की मजबूती और कैल्शियम के अवशोषण के लिए अनिवार्य है। 20 से नीचे का मान कमी दर्शाता है।",
      action_tip: "सुबह 9 बजे से पहले 15-20 मिनट हल्की धूप लें। डॉक्टर से साप्ताहिक विटामिन डी3 पाउच या कैप्सूल के बारे में सलाह लें।"
    },
    {
      name: "सीरम क्रिएटिनिन",
      category: "किडनी प्रोफाइल (KFT)",
      value: 0.85,
      unit: "mg/dL",
      reference_min: 0.6,
      reference_max: 1.2,
      status: "NORMAL",
      simple_explanation: "क्रिएटिनिन स्वस्थ किडनी द्वारा छाना जाने वाला एक अपशिष्ट पदार्थ है। आपकी रिपोर्ट पूर्णतः सामान्य है, जो स्वस्थ गुर्दे दर्शाती है।",
      action_tip: "प्रतिदिन 2 से 2.5 लीटर स्वच्छ पानी पिएं और बिना डॉक्टर की सलाह के अधिक दर्द निवारक दवाइयां न लें।"
    }
  ],
  doctor_questions: [
    "मेरा हीमोग्लोबिन 10.6 और विटामिन डी 18.5 है — क्या मुझे सप्लीमेंट्स लेने की जरूरत है?",
    "मेरा HbA1c स्तर 6.9% है — क्या इसे केवल खानपान और व्यायाम से नियंत्रित किया जा सकता है या दवा आवश्यक है?",
    "कोलेस्ट्रॉल 218 mg/dL होने पर क्या मुझे संपूर्ण लिपिड प्रोफाइल (HDL/LDL) टेस्ट दोबारा कराना चाहिए?"
  ],
  disclaimer: "मेडलेन्स (MedLens) भारतीय परिवारों को लैब रिपोर्ट समझने में सहायता करने वाला एक शैक्षणिक डिजिटल उपकरण है। यह किसी डॉक्टर की जांच, निदान या दवा का विकल्प नहीं है। कृपया स्वास्थ्य से जुड़े हर निर्णय के लिए योग्य एमबीबीएस चिकित्सक से संपर्क करें।"
};

const teReport: LabReportResponse = {
  report_title: "కంప్లీట్ బ్లడ్ కౌంట్ & మెటాబాలిక్ ప్రొఫైల్",
  patient_summary: "మీ కిడ్నీ పనితీరు చాలా ఆరోగ్యకరంగా ఉంది. అయితే, హిమోగ్లోబిన్ స్వల్పంగా తగ్గింది (తేలికపాటి రక్తహీనత), అలాగే మూడు నెలల సగటు చక్కెర (HbA1c) మరియు కొలెస్ట్రాల్ స్వల్పంగా పెరిగాయి. విటమిన్ డి కూడా తక్కువగా ఉంది. ఆహార నియమాలు మరియు వైద్యుల సలహాలతో వీటిని సులభంగా నియంత్రించవచ్చు.",
  audio_script: "నమస్కారం. మీ రక్త పరీక్షల ముఖ్యమైన వివరాలు ఇక్కడ ఉన్నాయి. మీ కిడ్నీల ఆరోగ్యం చాలా బాగుంది. మీ హిమోగ్లోబిన్ 10.6 గా ఉంది, ఇది స్వల్పంగా తక్కువగా ఉండటం వల్ల అలసటగా అనిపించవచ్చు. 3 నెలల సగటు చక్కెర 6.9 శాతం, కొలెస్టrał 218 గా నమోదయ్యాయి. విటమిన్ డి 18.5 మాత్రమే ఉంది. ఆందోళన చెందవలసిన అవసరం లేదు; డాక్టర్‌తో చర్చించడానికి 3 ముఖ్యమైన ప్రశ్నలను సిద్ధం చేశాము.",
  language: 'te',
  engine_used: 'demo',
  biomarkers: [
    {
      name: "హిమోగ్లోబిన్ (Hb)",
      category: "కంప్లీట్ బ్లడ్ కౌంట్ (CBC)",
      value: 10.6,
      unit: "g/dL",
      reference_min: 12.0,
      reference_max: 15.5,
      status: "LOW",
      simple_explanation: "హిమోగ్లోబిన్ శరీరమంతటా ఆక్సిజన్‌ను మోసుకెళుతుంది. ఇది కొద్దిగా తగ్గడం వల్ల నీరసం లేదా ఆయాసం కలగవచ్చు.",
      action_tip: "పాలకూర, దానిమ్మ, బీట్‌రూట్, బెల్లం మరియు పప్పుధాన్యాలను ఆహారంలో చేర్చుకోండి; డాక్టర్‌తో మాట్లాడి ఐరన్ టానిక్ లేదా టాబ్లెట్లు తీసుకోండి."
    },
    {
      name: "HbA1c (సగటు షుగర్)",
      category: "డయాబెటిస్ స్క్రీనింగ్",
      value: 6.9,
      unit: "%",
      reference_min: 4.0,
      reference_max: 5.6,
      status: "HIGH",
      simple_explanation: "గత 3 నెలల సగటు గ్లూకోజ్ స్థాయి. 6.9% అనేది ప్రీ-డయాబెటిస్ లేదా స్వల్ప చక్కెర వ్యాధి పరిధిని సూచిస్తుంది.",
      action_tip: "స్వీట్లు, తీపి టీ మరియు అంతా వాడకాన్ని తగ్గించండి. రోజూ భోజనం తర్వాత 30 నిమిషాలు నడవడం చాలా మంచిది."
    },
    {
      name: "టోటల్ కొలెస్ట్రాల్",
      category: "లిపిడ్ / గుండె ప్రొఫైల్",
      value: 218.0,
      unit: "mg/dL",
      reference_min: 125.0,
      reference_max: 200.0,
      status: "HIGH",
      simple_explanation: "రక్తంలో కొవ్వు పరిమాణం. 200 mg/dL దాటితే గుండె మరియు రక్తనాళాల ترجمamarcaights.",
      action_tip: "నూనెలో వేయించిన పదార్థాలను తగ్గించండి, మెంతులు మరియు పీచు పదార్థాలు (ఫైబర్) ఎక్కువగా ఉండే కూరగాయలను తినండి."
    },
    {
      name: "విటమిన్ డి (25-OH)",
      category: "ఎముకల బలం & విటమిన్లు",
      value: 18.5,
      unit: "ng/mL",
      reference_min: 30.0,
      reference_max: 100.0,
      status: "LOW",
      simple_explanation: "ఎముకల బలానికి మరియు రోగనిరోధక శక్తికి విటమిన్ డి అత్యవసరం. 20 కంటే తక్కువగా ఉండటం లోపాన్ని సూచిస్తుంది.",
      action_tip: "ఉదయం ఎండలో 15–20 నిమిషాలు గడపండి. డాక్టర్ సూచనతో వారానికోసారి విటమిన్ డి3 సప్లిమెంట్ తీసుకోండి."
    },
    {
      name: "సీరం క్రియాటినిన్",
      category: "కిడ్నీ ప్రొఫైల్ (KFT)",
      value: 0.85,
      unit: "mg/dL",
      reference_min: 0.6,
      reference_max: 1.2,
      status: "NORMAL",
      simple_explanation: "కిడ్నీల ద్వారా మే చేయబడే బureద పదార్థం. ఈ స్థాయి పూర్తిగా स्वస్తలకరంగా ఉంది, కిడ్నీలు చక్కగా పనిచేస్తున్నారు.",
      action_tip: "రోజూ తగినంతleaders (2-2.5 లీటర్లు) త్రాగండి మరియు డాక్టర్ ప్రిస్క్రిప్షన్ లేకుండా పెయిన్ కిల్లర్ మాత్రలు వాడకండి."
    }
  ],
  doctor_questions: [
    "నా హిమోగ్లోబిన్ 10.6 మరియు విటమిన్ డి 18.5 ఉన్నాయి — వీటికి ఏదైనా ప్రత్యేక సప్లిమెంట్ వాడాలా?",
    "నా HbA1c 6.9% ఉంది — కేవలం జీవనశైలి మార్పులతోనే దీనిని తగ్గించవచ్చా లేదా మందులు మొదుపెట్టాలా?",
    "కొలెస్ట్రాల్ 218 mg/dL ఉన్నందున పూర్తి లిపిడ్ ప్రొఫైల్ టెస్ట్ అవసరమా?"
  ],
  disclaimer: "మెడ్‌లెన్స్ (MedLens) అనేది సమాచారం మరియు అవగాహన కోసం మాత్రమే రూపొందించబడిన విద్యా వేదిక. ఇది వైద్యుడి प्रत्यక్ష రోగ నిర్ధారణ లేదా చికిత్సకు বিকల్పం కాదు. ఏవైనా ఆరోగ్య సమస్యల కోసం అర్హతగల వైద్యుడిని సంప్రదించండి."
};

const guReport: LabReportResponse = {
  report_title: "કમ્પ્લીટ બ્લડ કાઉન્ટ અને મેટાબોલિક પ્રોફાઇલ",
  patient_summary: "તમારો રિપોર્ટ દર્શાવે છે કે કિડનીનું સ્વાસ્થ્ય ઉત્તમ છે. જોકે, હિમોગ્લોબિનમાં થોડી કમી (સાધારણ એનિમિયા), ૩ મહિનાની એવરેજ સુગર (HbA1c) અને કોલેસ્ટ્રોલમાં સામાન્ય વધારો જોવા મળ્યો છે. વિટામિન ડી પણ ઓછું છે. ડૉક્ટરની યોગ્ય સલાહ અને આહારમાં નાના ફેરફારોથી આ સરળતાથી નિયંત્રિત થઈ શકે છે.",
  audio_script: "નમસ્તે. તમારા બ્લડ ટેસ્ટનો ૩૦ સેકન્ડનો સરળ સારાંશ અહીં છે. તમારી કિડની બિલકુલ સ્વસ્થ રીતે કામ કરી રહી છે. તમારું હિમોગ્લોબિન ૧૦.૬ છે, જે થોડું ઓછું હોવાથી થાક લાગી શકે છે. ૩ મહિનાની સુગર ૬.૯ ટકા અને કોલેસ્ટ્રોલ ૨૧૮ છે, જેના માટે ખોરાકમાં થોડી કાળજી રાખવી જરૂરી છે. વિટામિન ડી ૧૮.૫ છે. ચિંતા કરવાની જરૂર નથી, ડૉક્ટર સાથે ચર્ચા કરવા માટે અમે ૩ પ્રશ્નો તૈયાર કર્યા છે.",
  language: 'gu',
  engine_used: 'demo',
  biomarkers: [
    {
      name: "હિમોગ્લોબિન (Hb)",
      category: "કમ્પ્લીટ બ્લડ કાઉન્ટ (CBC)",
      value: 10.6,
      unit: "g/dL",
      reference_min: 12.0,
      reference_max: 15.5,
      status: "LOW",
      simple_explanation: "હિમોગ્લોબિન આખા શરીરમાં ઓક્સિજન પહોંચાડે છે. આ સ્તર સામાન્ય કરતાં સહેજ ઓછું છે, જેનાથી અશક્તિ અથવા થાક અનુભવાય શકે છે.",
      action_tip: "પાલક, બીટ, દાડમ, ગોળ અને કઠોળનો ખોરાકમાં સમાવેશ કરો અને ડૉક્ટરની સલાહ મુજબ આયર્નની દવા લો."
    },
    {
      name: "HbA1c (સરેરાશ સુગર)",
      category: "ડાયાબિટીસ સ્ક્રીનિંગ",
      value: 6.9,
      unit: "%",
      reference_min: 4.0,
      reference_max: 5.6,
      status: "HIGH",
      simple_explanation: "આ છેલ્લા ૩ મહિનાના એવરેજ સુગર લેવલને દર્શાવે છે. ૬.૯% નું સ્તર પ્રી-ડાયાબિટીસ અથવા સામાન્ય ડાયાબિટીસ સૂચવે છે.",
      action_tip: "મીઠાઈ, ગળી ચા અને મેંદાની વાનગીઓ ઓછી કરો. જમ્યા પછી રોજ ૩૦ મિનિટ હળવી ચાલવાની ટેવ સુગર કાબૂમાં રાખશે."
    },
    {
      name: "ટોટલ કોલેસ્ટ્રોલ",
      category: "લિપિડ / હૃદય પ્રોફાઇલ",
      value: 218.0,
      unit: "mg/dL",
      reference_min: 125.0,
      reference_max: 200.0,
      status: "HIGH",
      simple_explanation: "કોલેસ્ટ્રોલ એ લોહીમાં રહેલું એક પ્રકારનું ચરબીનું તત્વ છે. ૨૦૦ થી વધુ પ્રમાણ લોહીની નળીઓમાં સામાન્ય ચરબી દર્શાવે છે.",
      action_tip: "તળેલા નાસ્તા અને વધુ પડતા તેલવાળા ખોરાકથી દૂર રહો. મેથીના દાણા અને તાજા લીલા શાકભાજી વધારો."
    },
    {
      name: "વિટામિન ડી (25-OH)",
      category: "હાડકાં અને વિટામિન્સ",
      value: 18.5,
      unit: "ng/mL",
      reference_min: 30.0,
      reference_max: 100.0,
      status: "LOW",
      simple_explanation: "વિટામિન ડી હાડકાંની મજબૂતી અને કેલ્શિયમના શોષણ માટે જરૂરી છે. ૨૦ થી ઓછું પ્રમાણ ઉણપ દર્શાવે છે.",
      action_tip: "સવારે ૯ વાગ્યા પહેલાં ૧૫-૨૦ મિનિટ હળવા તડકામાં બેસો. ડૉક્ટરની સલાહ મુજબ વિટામિન ડી3 સપ્લિમેન્ટ લો."
    },
    {
      name: "સીરમ ક્રિએટિનાઇન",
      category: "કિડની પ્રોફાઇલ (KFT)",
      value: 0.85,
      unit: "mg/dL",
      reference_min: 0.6,
      reference_max: 1.2,
      status: "NORMAL",
      simple_explanation: "ક્રિએટિનાઇન એ કિડની દ્વારા ફિલ્ટર થતો કચરો છે. તમારો રિપોર્ટ સંપૂર્ણપણે નોર્મલ છે, જે સ્વસ્થ કિડની દર્શાવે છે.",
      action_tip: "દરરોજ ૨ થી ૨.૫ લિટર શુદ્ધ પાણી પીવો અને ડૉક્ટરની સલાહ વગર દુખાવાની ગોળીઓ (પેઈનકિલર) વારંવાર ન લો."
    }
  ],
  doctor_questions: [
    "મારું હિમોગ્લોબિન ૧૦.૬ અને વિટામિન ડી ૧૮.૫ છે — શું મારે કોઈ સ્પેશિયલ સપ્લિમેન્ટ લેવાની જરૂર છે?",
    "મારું HbA1c ૬.૯% છે — શું માત્ર આહાર અને કસરતથી નિયંત્રિત થશે કે દવા શરૂ કરવી પડશે?",
    "કોલેસ્ટ્રોલ ૨૧૮ mg/dL હોવાથી શું મારે સંપૂર્ણ લિપિડ પ્રોફાઇલ કરાવવી જોઈએ?"
  ],
  disclaimer: "મેડલેન્સ (MedLens) એ ભારતીય પરિવારોને લેબ રિપોર્ટ સરળતાથી સમજવામાં મદદ કરતું શૈક્ષણિક ટૂલ છે. આ કોઈ ડૉક્ટરના સીધા નિદાન કે ઇલાજનો વિકલ્પ નથી. કોઈપણ સ્વાસ્થ્ય સંબંધી નિર્ણય માટે હંમેશા યોગ્ય એમ.બી.બી.એસ. ડૉક્ટરની સલાહ લો."
};

export const SAMPLE_REPORTS: Record<SupportedLanguage, LabReportResponse> = {
  en: enReport,
  hi: hiReport,
  te: teReport,
  gu: guReport,
  ta: createFallbackReport('ta'),
  mr: createFallbackReport('mr'),
  bn: createFallbackReport('bn'),
  kn: createFallbackReport('kn'),
  ml: createFallbackReport('ml'),
  or: createFallbackReport('or'),
  pa: createFallbackReport('pa'),
};