import { SupportedLanguage } from '../types/medlens';

export interface UIStrings {
  header: {
    subtitle: string;
    newScan: string;
    demoBadge: string;
  };
  upload: {
    badge: string;
    headlinePrefix: string;
    headlineAccent: string;
    subtitle: string;
    safetyBold: string;
    safetyRest: string;
    privacyPill: string;
    dropTitle: string;
    dropSubtitlePrefix: string;
    dropSubtitleFormats: string;
    dropSubtitleSuffix: string;
    photoHint: string;
    readyToAnalyze: string;
    analyzeBtn: string;
    orTestInstantly: string;
    trySampleBtn: string;
    sampleCaption: string;
    whyHeading: string;
    why1Title: string;
    why1Desc: string;
    why2Title: string;
    why2Desc: string;
    why3Title: string;
    why3Desc: string;
  };
  scanning: {
    badge: string;
    verificationLabel: string;
    privacyFooter: string;
    cancelBtn: string;
    steps: {
      title: string;
      subtitle: string;
    }[];
  };
  results: {
    uploadAnother: string;
    privacyPill: string;
    printPdf: string;
    translatingPrefix: string;
    biomarkersTitle: string;
    testsSuffix: string;
    biomarkersSubtitle: string;
    filterAll: string;
    filterAttention: string;
    filterNormal: string;
    emptyFilter: string;
  };
  audio: {
    overviewBadge: string;
    engineLabel: string;
    sampleVerified: string;
    needAttentionSuffix: string;
    normalSuffix: string;
    listenIn: string;
    durationBadge: string;
    playingBrowser: string;
    playingServer: string;
    audioSubtitle: string;
    stopAudio: string;
    shareWhatsApp: string;
  };
  biomarker: {
    statusNormal: string;
    statusLow: string;
    statusHigh: string;
    normalRangePrefix: string;
    doctorTipPrefix: string;
  };
  questions: {
    title: string;
    subtitle: string;
    copyBtn: string;
    copiedBtn: string;
    whatsappBtn: string;
  };
  disclaimer: {
    heading: string;
    privacyLabel: string;
    notDiagnosisLabel: string;
    versionLabel: string;
  };
}

export const UI_STRINGS: Partial<Record<SupportedLanguage, UIStrings>> & { en: UIStrings } = {
  en: {
    header: {
      subtitle: 'Spatial Lab Decoder',
      newScan: 'New Scan',
      demoBadge: 'DEMO',
    },
    upload: {
      badge: 'Spatial AI Medical Lab Reader',
      headlinePrefix: 'Understand Your Lab Reports in ',
      headlineAccent: 'Seconds',
      subtitle:
        'Decodes complex medical jargon into calm, visual, multilingual summaries and doctor questions for Indian families.',
      safetyBold: 'Printed Lab Reports Only',
      safetyRest: '(PDF / Photo) • No Handwritten Prescriptions',
      privacyPill: '100% Private • Personal Details Auto-Masked & Zero Storage',
      dropTitle: 'Drop your printed lab report here',
      dropSubtitlePrefix: 'Supports ',
      dropSubtitleFormats: 'PDF, JPG, PNG, WEBP',
      dropSubtitleSuffix: ' up to 15MB. Tap or drag from your files.',
      photoHint: 'Clear photo or exported lab PDF',
      readyToAnalyze: 'Ready to analyze',
      analyzeBtn: 'Analyze Report',
      orTestInstantly: 'OR TEST INSTANTLY',
      trySampleBtn: 'Try Sample Blood Report (Instant Demo)',
      sampleCaption:
        'Zero upload required • Medically realistic 5-biomarker sample in English, Hindi, Telugu, Gujarati',
      whyHeading: 'Why MedLens Over Generic AI?',
      why1Title: 'Auto-Masked Privacy',
      why1Desc: 'Strips your name & phone number locally before AI analysis. Zero data stored.',
      why2Title: 'Zero-Hallucination Math',
      why2Desc: 'Deterministic range-bar verification instead of confusing text walls.',
      why3Title: 'Built for Indian Families',
      why3Desc: '30-second regional neural voice & 1-click WhatsApp summary for parents.',
    },
    scanning: {
      badge: 'ANALYZING REPORT',
      verificationLabel: 'Clinical Verification',
      privacyFooter: 'Private & HIPAA/ABDM Compliant Client Architecture',
      cancelBtn: 'Cancel scan',
      steps: [
        {
          title: 'Extracting lab values safely...',
          subtitle: 'Digitizing biomarkers, numerical values, and lab units with clinical accuracy',
        },
        {
          title: 'Comparing against clinical reference ranges...',
          subtitle: 'Evaluating standard diagnostic benchmarks (NABL / ICMR reference guidelines)',
        },
        {
          title: 'Translating into simple language...',
          subtitle: 'Synthesizing plain explanations, lifestyle tips, and audio summary in your language',
        },
      ],
    },
    results: {
      uploadAnother: 'Upload Another Report',
      privacyPill: '100% Private • Personal Details Auto-Masked & Zero Storage',
      printPdf: 'Print / Save PDF',
      translatingPrefix: 'Translating report & preparing voice summary in',
      biomarkersTitle: 'Biomarkers Breakdown',
      testsSuffix: 'Tests',
      biomarkersSubtitle: 'Clear clinical ranges with personalized non-alarmist explanations',
      filterAll: 'All',
      filterAttention: 'Needs Attention',
      filterNormal: 'Normal',
      emptyFilter: 'No biomarkers match the selected filter.',
    },
    audio: {
      overviewBadge: 'Spatial Clinical Overview',
      engineLabel: 'Engine',
      sampleVerified: 'Sample Verified',
      needAttentionSuffix: 'Need Attention',
      normalSuffix: 'Normal',
      listenIn: 'Listen in',
      durationBadge: '~30s',
      playingBrowser: 'Playing crystal clear speech summary...',
      playingServer: 'Playing studio neural audio summary...',
      audioSubtitle: 'Spoken summary designed for elderly parents & family',
      stopAudio: 'Stop Audio',
      shareWhatsApp: 'Share on WhatsApp',
    },
    biomarker: {
      statusNormal: 'NORMAL',
      statusLow: 'LOW',
      statusHigh: 'HIGH',
      normalRangePrefix: 'Normal:',
      doctorTipPrefix: 'Doctor-Guided Tip:',
    },
    questions: {
      title: 'Questions to Ask Your Doctor',
      subtitle: 'Clear, non-alarmist questions for your next clinic visit',
      copyBtn: 'Copy Questions',
      copiedBtn: 'Copied!',
      whatsappBtn: 'WhatsApp',
    },
    disclaimer: {
      heading: 'Mandatory Medical & Clinical Disclaimer',
      privacyLabel: '100% Client-Side Privacy',
      notDiagnosisLabel: 'Not a Medical Diagnosis',
      versionLabel: 'MedLens v1.0 Spatial PWA',
    },
  },
  hi: {
    header: {
      subtitle: 'स्पेशल लैब डिकोडर',
      newScan: 'नया स्कैन',
      demoBadge: 'डेमो',
    },
    upload: {
      badge: 'स्पेशल एआई मेडिकल लैब रीडर',
      headlinePrefix: 'अपनी लैब रिपोर्ट को समझें ',
      headlineAccent: 'सेकंडों में',
      subtitle:
        'भारतीय परिवारों के लिए जटिल मेडिकल रिपोर्ट को सरल, विज़ुअल, बहुभाषी सारांश और डॉक्टर के सवालों में बदलता है।',
      safetyBold: 'केवल प्रिंटेड लैब रिपोर्ट',
      safetyRest: '(PDF / फोटो) • हाथ से लिखे पर्चे नहीं',
      privacyPill: '100% गोपनीय • व्यक्तिगत विवरण ऑटो-मास्क और शून्य स्टोरेज',
      dropTitle: 'अपनी प्रिंटेड लैब रिपोर्ट यहाँ डालें',
      dropSubtitlePrefix: 'सपोर्टेड फॉर्मेट: ',
      dropSubtitleFormats: 'PDF, JPG, PNG, WEBP',
      dropSubtitleSuffix: ' (15MB तक)। चुनने के लिए टैप या ड्रैग करें।',
      photoHint: 'स्पष्ट फोटो या एक्सपोर्ट की गई लैब PDF',
      readyToAnalyze: 'विश्लेषण के लिए तैयार',
      analyzeBtn: 'रिपोर्ट का विश्लेषण करें',
      orTestInstantly: 'या तुरंत टेस्ट करें',
      trySampleBtn: 'सैंपल ब्लड रिपोर्ट आज़माएं (तुरंत डेमो)',
      sampleCaption:
        'अपलोड की जरूरत नहीं • अंग्रेजी, हिंदी, तेलुगु, गुजराती में 5 बायोमार्कर का सैंपल',
      whyHeading: 'सामान्य AI से बेहतर MedLens क्यों?',
      why1Title: 'ऑटो-मास्क्ड प्राइवेसी',
      why1Desc: 'AI विश्लेषण से पहले आपका नाम और फोन नंबर स्थानीय रूप से हटा देता है। कोई डेटा सेव नहीं होता।',
      why2Title: 'सटीक रेंज गणित',
      why2Desc: 'भ्रामक टेक्स्ट के बजाय सटीक विज़ुअल रेंज-बार सत्यापन।',
      why3Title: 'भारतीय परिवारों के लिए',
      why3Desc: 'माता-पिता के लिए 30-सेकंड क्षेत्रीय आवाज़ और 1-क्लिक व्हाट्सएप सारांश।',
    },
    scanning: {
      badge: 'रिपोर्ट का विश्लेषण जारी',
      verificationLabel: 'क्लिनिकल सत्यापन',
      privacyFooter: 'गोपनीय और HIPAA/ABDM अनुकूल आर्किटेक्चर',
      cancelBtn: 'स्कैन रद्द करें',
      steps: [
        {
          title: 'लैब मान सुरक्षित रूप से निकाले जा रहे हैं...',
          subtitle: 'क्लिनिकल सटीकता के साथ बायोमार्कर, संख्यात्मक मान और यूनिट्स पढ़े जा रहे हैं',
        },
        {
          title: 'क्लिनिकल रेफरेंस रेंज से तुलना हो रही है...',
          subtitle: 'मानक डायग्नोस्टिक बेंचमार्क (NABL / ICMR दिशानिर्देश) का मूल्यांकन',
        },
        {
          title: 'सरल भाषा में अनुवाद किया जा रहा है...',
          subtitle: 'आपकी भाषा में सरल व्याख्या, जीवनशैली सुझाव और ऑडियो सारांश तैयार हो रहा है',
        },
      ],
    },
    results: {
      uploadAnother: 'दूसरी रिपोर्ट अपलोड करें',
      privacyPill: '100% गोपनीय • व्यक्तिगत विवरण ऑटो-मास्क और शून्य स्टोरेज',
      printPdf: 'प्रिंट / PDF सेव करें',
      translatingPrefix: 'रिपोर्ट का अनुवाद और वॉइस सारांश तैयार हो रहा है:',
      biomarkersTitle: 'बायोमार्कर विवरण',
      testsSuffix: 'टेस्ट',
      biomarkersSubtitle: 'स्पष्ट क्लिनिकल रेंज और शांत, सरल व्याख्या',
      filterAll: 'सभी',
      filterAttention: 'ध्यान दें',
      filterNormal: 'सामान्य',
      emptyFilter: 'चयनित फ़िल्टर से कोई बायोमार्कर मेल नहीं खाता।',
    },
    audio: {
      overviewBadge: 'क्लिनिकल सारांश',
      engineLabel: 'इंजन',
      sampleVerified: 'सैंपल सत्यापित',
      needAttentionSuffix: 'ध्यान दें',
      normalSuffix: 'सामान्य',
      listenIn: 'सुनें:',
      durationBadge: '~30s',
      playingBrowser: 'स्पष्ट वॉइस सारांश चल रहा है...',
      playingServer: 'स्टूडियो न्यूरल ऑडियो सारांश चल रहा है...',
      audioSubtitle: 'बुजुर्ग माता-पिता और परिवार के लिए सरल ऑडियो सारांश',
      stopAudio: 'ऑडियो रोकें',
      shareWhatsApp: 'WhatsApp पर शेयर करें',
    },
    biomarker: {
      statusNormal: 'सामान्य',
      statusLow: 'कम',
      statusHigh: 'अधिक',
      normalRangePrefix: 'सामान्य रेंज:',
      doctorTipPrefix: 'डॉक्टर-निर्देशित सुझाव:',
    },
    questions: {
      title: 'डॉक्टर से पूछने योग्य प्रश्न',
      subtitle: 'अपनी अगली क्लिनिक विज़िट के लिए स्पष्ट और शांत प्रश्न',
      copyBtn: 'प्रश्न कॉपी करें',
      copiedBtn: 'कॉपी हो गया!',
      whatsappBtn: 'WhatsApp',
    },
    disclaimer: {
      heading: 'अनिवार्य चिकित्सा और क्लिनिकल अस्वीकरण',
      privacyLabel: '100% क्लाइंट-साइड गोपनीयता',
      notDiagnosisLabel: 'चिकित्सा निदान नहीं',
      versionLabel: 'MedLens v1.0 स्पेशल PWA',
    },
  },
  te: {
    header: {
      subtitle: 'స్పేషియల్ ల్యాబ్ డీకోడర్',
      newScan: 'కొత్త స్కాన్',
      demoBadge: 'డెమో',
    },
    upload: {
      badge: 'స్పేషియల్ AI మెడికల్ ల్యాబ్ రీడర్',
      headlinePrefix: 'మీ ల్యాబ్ రిపోర్టులను అర్థం చేసుకోండి ',
      headlineAccent: 'క్షణాల్లో',
      subtitle:
        'భారతీయ కుటుంబాల కోసం క్లిష్టమైన వైద్య నివేదికలను సులభమైన, దృశ్యమాన, బహుభాషా సారాంశాలు మరియు డాక్టర్ ప్రశ్నలుగా మారుస్తుంది.',
      safetyBold: 'ప్రింట్ చేసిన ల్యాబ్ రిపోర్టులు మాత్రమే',
      safetyRest: '(PDF / ఫోటో) • చేతిరాత ప్రిస్క్రిప్షన్లు కాదు',
      privacyPill: '100% ప్రైవేట్ • వ్యక్తిగత వివరాలు ఆటో-మాస్క్ & జీరో స్టోరేజ్',
      dropTitle: 'మీ ప్రింట్ చేసిన ల్యాబ్ రిపోర్ట్‌ను ఇక్కడ వేయండి',
      dropSubtitlePrefix: 'సపోర్ట్ చేసే ఫార్మాట్లు: ',
      dropSubtitleFormats: 'PDF, JPG, PNG, WEBP',
      dropSubtitleSuffix: ' (15MB వరకు). ఎంచుకోవడానికి ట్యాప్ లేదా డ్రాగ్ చేయండి.',
      photoHint: 'స్పష్టమైన ఫోటో లేదా ఎక్స్‌పోర్ట్ చేసిన ల్యాబ్ PDF',
      readyToAnalyze: 'విశ్లేషణకు సిద్ధంగా ఉంది',
      analyzeBtn: 'రిపోర్ట్ విశ్లేషించండి',
      orTestInstantly: 'లేదా తక్షణమే పరీక్షించండి',
      trySampleBtn: 'నమూనా బ్లడ్ రిపోర్ట్ ప్రయత్నించండి (తక్షణ డెమో)',
      sampleCaption:
        'అప్‌లోడ్ అవసరం లేదు • ఇంగ్లీష్, హిందీ, తెలుగు, గుజరాతీ భాషల్లో 5 బయోమార్కర్ల నమూనా',
      whyHeading: 'సాధారణ AI కంటే MedLens ఎందుకు మెరుగైనది?',
      why1Title: 'ఆటో-మాస్క్డ్ ప్రైవసీ',
      why1Desc: 'AI విశ్లేషణకు ముందే మీ పేరు మరియు ఫోన్ నంబర్‌ను స్థానికంగా తొలగిస్తుంది. డేటా సేవ్ చేయబడదు.',
      why2Title: 'ఖచ్చితమైన రేంజ్ గణితం',
      why2Desc: 'గందరగోళ టెక్స్ట్‌కు బదులుగా ఖచ్చితమైన రేంజ్-బార్ నిర్ధారణ.',
      why3Title: 'భారతీయ కుటుంబాల కోసం',
      why3Desc: 'తల్లిదండ్రుల కోసం 30-సెకన్ల ప్రాంతీయ వాయిస్ & 1-క్లిక్ WhatsApp సారాంశం.',
    },
    scanning: {
      badge: 'రిపోర్ట్ విశ్లేషిస్తోంది',
      verificationLabel: 'క్లినికల్ నిర్ధారణ',
      privacyFooter: 'ప్రైవేట్ & HIPAA/ABDM అనుకూల ఆర్కిటెక్చర్',
      cancelBtn: 'స్కాన్ రద్దు చేయండి',
      steps: [
        {
          title: 'ల్యాబ్ విలువలను సురక్షితంగా సేకరిస్తోంది...',
          subtitle: 'క్లినికల్ ఖచ్చితత్వంతో బయోమార్కర్లు, విలువలు మరియు యూనిట్లను చదువుతోంది',
        },
        {
          title: 'క్లినికల్ రిఫరెన్స్ పరిధులతో పోలుస్తోంది...',
          subtitle: 'ప్రామాణిక డయాగ్నస్టిక్ బెంచ్‌మార్క్‌లను (NABL / ICMR) పరిశీలిస్తోంది',
        },
        {
          title: 'సులభమైన భాషలోకి అనువదిస్తోంది...',
          subtitle: 'మీ భాషలో సరళమైన వివరణ, ఆరోగ్య సూచనలు మరియు ఆడియో సారాంశం సిద్ధం చేస్తోంది',
        },
      ],
    },
    results: {
      uploadAnother: 'మరో రిపోర్ట్ అప్‌లోడ్ చేయండి',
      privacyPill: '100% ప్రైవేట్ • వ్యక్తిగత వివరాలు ఆటో-మాస్క్ & జీరో స్టోరేజ్',
      printPdf: 'ప్రింట్ / PDF సేవ్ చేయండి',
      translatingPrefix: 'రిపోర్ట్ అనువదించి వాయిస్ సారాంశం సిద్ధం చేస్తోంది:',
      biomarkersTitle: 'బయోమార్కర్ల వివరణ',
      testsSuffix: 'పరీక్షలు',
      biomarkersSubtitle: 'స్పష్టమైన క్లినికల్ పరిధులు మరియు ఆందోళన లేని వివరణలు',
      filterAll: 'అన్నీ',
      filterAttention: 'శ్రద్ధ అవసరం',
      filterNormal: 'సాధారణం',
      emptyFilter: 'ఎంచుకున్న ఫిల్టర్‌కు సరిపోయే బయోమార్కర్లు లేవు.',
    },
    audio: {
      overviewBadge: 'క్లినికల్ సారాంశం',
      engineLabel: 'ఇంజిన్',
      sampleVerified: 'నమూనా నిర్ధారించబడింది',
      needAttentionSuffix: 'శ్రద్ధ అవసరం',
      normalSuffix: 'సాధారణం',
      listenIn: 'వినండి:',
      durationBadge: '~30s',
      playingBrowser: 'స్పష్టమైన వాయిస్ సారాంశం ప్లే అవుతోంది...',
      playingServer: 'స్టూడియో న్యూరల్ ఆడియో సారాంశం ప్లే అవుతోంది...',
      audioSubtitle: 'పెద్దలు మరియు కుటుంబ సభ్యుల కోసం సులభమైన ఆడియో సారాంశం',
      stopAudio: 'ఆడియో ఆపండి',
      shareWhatsApp: 'WhatsApp లో షేర్ చేయండి',
    },
    biomarker: {
      statusNormal: 'సాధారణం',
      statusLow: 'తక్కువ',
      statusHigh: 'ఎక్కువ',
      normalRangePrefix: 'సాధారణ పరిధి:',
      doctorTipPrefix: 'డాక్టర్ సూచన:',
    },
    questions: {
      title: 'డాక్టర్‌ని అడగవలసిన ప్రశ్నలు',
      subtitle: 'మీ తదుపరి క్లినిక్ సందర్శన కోసం స్పష్టమైన ప్రశ్నలు',
      copyBtn: 'ప్రశ్నలు కాపీ చేయండి',
      copiedBtn: 'కాపీ అయింది!',
      whatsappBtn: 'WhatsApp',
    },
    disclaimer: {
      heading: 'తప్పనిసరి వైద్య మరియు క్లినికల్ గమనిక',
      privacyLabel: '100% క్లయింట్-సైడ్ ప్రైవసీ',
      notDiagnosisLabel: 'వైద్య నిర్ధారణ కాదు',
      versionLabel: 'MedLens v1.0 స్పేషియల్ PWA',
    },
  },
  gu: {
    header: {
      subtitle: 'સ્પેશિયલ લેબ ડિકોડર',
      newScan: 'નવું સ્કેન',
      demoBadge: 'ડેમો',
    },
    upload: {
      badge: 'સ્પેશિયલ AI મેડિકલ લેબ રીડર',
      headlinePrefix: 'તમારા લેબ રિપોર્ટ્સને સમજો ',
      headlineAccent: 'સેકન્ડોમાં',
      subtitle:
        'ભારતીય પરિવારો માટે જટિલ મેડિકલ રિપોર્ટને સરળ, વિઝ્યુઅલ, બહુભાષી સારાંશ અને ડૉક્ટરના પ્રશ્નોમાં ફેરવે છે.',
      safetyBold: 'ફક્ત પ્રિન્ટેડ લેબ રિપોર્ટ્સ',
      safetyRest: '(PDF / ફોટો) • હાથથી લખેલા પ્રિસ્ક્રિપ્શન નહીં',
      privacyPill: '100% ખાનગી • વ્યક્તિગત વિગતો ઓટો-માસ્ક અને ઝીરો સ્ટોરેજ',
      dropTitle: 'તમારો પ્રિન્ટેડ લેબ રિપોર્ટ અહીં મૂકો',
      dropSubtitlePrefix: 'સપોર્ટેડ ફોર્મેટ: ',
      dropSubtitleFormats: 'PDF, JPG, PNG, WEBP',
      dropSubtitleSuffix: ' (15MB સુધી). પસંદ કરવા ટૅપ અથવા ડ્રેગ કરો.',
      photoHint: 'સ્પષ્ટ ફોટો અથવા એક્સપોર્ટ કરેલ લેબ PDF',
      readyToAnalyze: 'વિશ્લેષણ માટે તૈયાર',
      analyzeBtn: 'રિપોર્ટનું વિશ્લેષણ કરો',
      orTestInstantly: 'અથવા તરત જ ટેસ્ટ કરો',
      trySampleBtn: 'સેમ્પલ બ્લડ રિપોર્ટ અજમાવો (તરત ડેમો)',
      sampleCaption:
        'અપલોડની જરૂર નથી • અંગ્રેજી, હિન્દી, તેલુગુ, ગુજરાતીમાં 5 બાયોમાર્કરનું સેમ્પલ',
      whyHeading: 'સામાન્ય AI કરતાં MedLens કેમ શ્રેષ્ઠ છે?',
      why1Title: 'ઓટો-માસ્ક્ડ પ્રાઈવસી',
      why1Desc: 'AI વિશ્લેષણ પહેલાં તમારું નામ અને ફોન નંબર સ્થાનિક રીતે દૂર કરે છે. કોઈ ડેટા સેવ થતો નથી.',
      why2Title: 'સચોટ રેન્જ ગણિત',
      why2Desc: 'ગૂંચવણભર્યા લખાણને બદલે સચોટ વિઝ્યુઅલ રેન્જ-બાર ચકાસણી.',
      why3Title: 'ભારતીય પરિવારો માટે',
      why3Desc: 'માતા-પિતા માટે 30-સેકન્ડ પ્રાદેશિક અવાજ અને 1-ક્લિક WhatsApp સારાંશ.',
    },
    scanning: {
      badge: 'રિપોર્ટનું વિશ્લેષણ ચાલુ છે',
      verificationLabel: 'ક્લિનિકલ ચકાસણી',
      privacyFooter: 'ખાનગી અને HIPAA/ABDM સુસંગત આર્કિટેક્ચર',
      cancelBtn: 'સ્કેન રદ કરો',
      steps: [
        {
          title: 'લેબ મૂલ્યો સુરક્ષિત રીતે મેળવવામાં આવી રહ્યા છે...',
          subtitle: 'ક્લિનિકલ ચોકસાઈ સાથે બાયોમાર્કર્સ, મૂલ્યો અને યુનિટ્સ વાંચવામાં આવી રહ્યા છે',
        },
        {
          title: 'ક્લિનિકલ રેફરન્સ રેન્જ સાથે સરખામણી થઈ રહી છે...',
          subtitle: 'માનક ડાયગ્નોસ્ટિક બેન્ચમાર્ક (NABL / ICMR) ની ચકાસણી',
        },
        {
          title: 'સરળ ભાષામાં અનુવાદ થઈ રહ્યો છે...',
          subtitle: 'તમારી ભાષામાં સરળ સમજૂતી, જીવનશૈલી ટિપ્સ અને ઓડિયો સારાંશ તૈયાર થઈ રહ્યો છે',
        },
      ],
    },
    results: {
      uploadAnother: 'બીજો રિપોર્ટ અપલોડ કરો',
      privacyPill: '100% ખાનગી • વ્યક્તિગત વિગતો ઓટો-માસ્ક અને ઝીરો સ્ટોરેજ',
      printPdf: 'પ્રિન્ટ / PDF સેવ કરો',
      translatingPrefix: 'રિપોર્ટનો અનુવાદ અને વૉઇસ સારાંશ તૈયાર થઈ રહ્યો છે:',
      biomarkersTitle: 'બાયોમાર્કર્સની વિગત',
      testsSuffix: 'ટેસ્ટ',
      biomarkersSubtitle: 'સ્પષ્ટ ક્લિનિકલ રેન્જ અને શાંત, સરળ સમજૂતી',
      filterAll: 'બધા',
      filterAttention: 'ધ્યાન આપો',
      filterNormal: 'સામાન્ય',
      emptyFilter: 'પસંદ કરેલ ફિલ્ટર સાથે કોઈ બાયોમાર્કર મેળ ખાતું નથી.',
    },
    audio: {
      overviewBadge: 'ક્લિનિકલ સારાંશ',
      engineLabel: 'એન્જિન',
      sampleVerified: 'સેમ્પલ ચકાસાયેલ',
      needAttentionSuffix: 'ધ્યાન આપો',
      normalSuffix: 'સામાન્ય',
      listenIn: 'સાંભળો:',
      durationBadge: '~30s',
      playingBrowser: 'સ્પષ્ટ વૉઇસ સારાંશ ચાલી રહ્યો છે...',
      playingServer: 'સ્ટુડિયો ન્યુરલ ઓડિયો સારાંશ ચાલી રહ્યો છે...',
      audioSubtitle: 'વડીલો અને પરિવાર માટે સરળ ઓડિયો સારાંશ',
      stopAudio: 'ઓડિયો બંધ કરો',
      shareWhatsApp: 'WhatsApp પર શેર કરો',
    },
    biomarker: {
      statusNormal: 'સામાન્ય',
      statusLow: 'ઓછું',
      statusHigh: 'વધુ',
      normalRangePrefix: 'સામાન્ય રેન્જ:',
      doctorTipPrefix: 'ડૉક્ટર-માર્ગદર્શિત ટિપ:',
    },
    questions: {
      title: 'ડૉક્ટરને પૂછવાના પ્રશ્નો',
      subtitle: 'તમારી આગામી ક્લિનિક મુલાકાત માટે સ્પષ્ટ અને શાંત પ્રશ્નો',
      copyBtn: 'પ્રશ્નો કૉપિ કરો',
      copiedBtn: 'કૉપિ થઈ ગયું!',
      whatsappBtn: 'WhatsApp',
    },
    disclaimer: {
      heading: 'ફરજિયાત મેડિકલ અને ક્લિનિકલ ડિસ્ક્લેમર',
      privacyLabel: '100% ક્લાયન્ટ-સાઇડ પ્રાઈવસી',
      notDiagnosisLabel: 'મેડિકલ નિદાન નથી',
      versionLabel: 'MedLens v1.0 સ્પેશિયલ PWA',
    },
  },
};

export function useTranslation(language: SupportedLanguage): UIStrings {
  return UI_STRINGS[language] || UI_STRINGS.en;
}
