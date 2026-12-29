/**
 * Government of Odisha Public Health Knowledge Base
 * Supports English (en), Odia (or), and Hindi (hi).
 */
window.HEALTH_KB = (() => {
  const UI_STRINGS = {
    en: {
      ribbonTitle: 'Government of Odisha • Department of Health & Family Welfare Initiative',
      helpline104: '104 Health Helpline',
      helpline108: '108 Ambulance',
      appTitle: 'Swasthya Mitra',
      liveStatus: '24×7 Real-Time Desk',
      appSubtitle: 'AI Public Health Assistant • Disease Awareness & Citizen Guidance',
      newChat: 'New Chat',
      sidebarTitle: 'Public Health Hub',
      advisoryBadge: 'Odisha Health Advisory',
      advisoryTitle: 'Vector & Monsoon Vigilance',
      advisoryText:
        'Prevent Dengue & Malaria: empty stagnant water weekly, use LLIN bed nets, and test early for fever at your nearest PHC/CHC.',
      advisoryAction: 'Check Prevention Steps →',
      topicsHeading: 'Disease Awareness',
      topicVector: 'Dengue & Malaria',
      topicVectorSub: 'Vector-borne fever care',
      topicWater: 'Diarrhea & ORS',
      topicWaterSub: 'Safe water & hydration',
      topicVaccine: 'Immunization Schedule',
      topicVaccineSub: 'Child & maternal vaccines',
      topicResp: 'TB & Respiratory Care',
      topicRespSub: 'Free screening & DOTS',
      topicHeat: 'Heatwave Safety',
      topicHeatSub: 'Sunstroke first-aid',
      topicSchemes: 'Odisha Health Schemes',
      topicSchemesSub: 'BSKY, Niramaya, Mamata',
      engineHeading: 'System Status',
      metricLatency: 'Response',
      metricTopics: 'Indexed Intents',
      metricMode: 'Engine',
      sendBtn: 'Ask',
      placeholder: 'Ask about symptoms, dengue, ORS, vaccination, or Odisha health schemes...',
      disclaimer:
        'Public health awareness tool only — not a substitute for a doctor\'s diagnosis. For emergencies, dial 108 or 104.',
      welcomeEyebrow: 'Odisha Citizen Health Desk • Instant Guidance',
      welcomeTitle: 'Namaskar! How can Swasthya Mitra help you today?',
      welcomeBody:
        'Ask any question about seasonal diseases, vaccination schedules, clean water & ORS, maternal care, or free Government of Odisha health services.',
      copy: 'Copy',
      copied: 'Copied',
      listen: 'Listen',
      stop: 'Stop',
      you: 'PATIENT',
      botName: 'AI DOCTOR',
      samplePatient: 'PATIENT',
      samplePatientText: '"Have a fever and cough, what should I do?"',
      sampleDoctor: 'AI DOCTOR',
      sampleDoctorText: '"Monitor temperature, stay hydrated with ORS/clean fluids, and visit your nearest PHC/CHC or call 104 if fever persists."'
    },
    or: {
      ribbonTitle: 'ଓଡ଼ିଶା ସରକାର • ସ୍ୱାସ୍ଥ୍ୟ ଓ ପରିବାର କଲ୍ୟାଣ ବିଭାଗ ପଦକ୍ଷେପ',
      helpline104: '୧୦୪ ସ୍ୱାସ୍ଥ୍ୟ ହେଲ୍ପଲାଇନ୍',
      helpline108: '୧୦୮ ଆମ୍ବୁଲାନ୍ସ',
      appTitle: 'ସ୍ୱାସ୍ଥ୍ୟ ମିତ୍ର',
      liveStatus: '୨୪×୭ ରିଅଲ୍-ଟାଇମ୍ ସେବା',
      appSubtitle: 'AI ଜନସ୍ୱାସ୍ଥ୍ୟ ସହାୟକ • ରୋଗ ସଚେତନତା ଓ ନାଗରିକ ମାର୍ଗଦର୍ଶନ',
      newChat: 'ନୂଆ ଚାଟ୍',
      sidebarTitle: 'ଜନସ୍ୱାସ୍ଥ୍ୟ କେନ୍ଦ୍ର',
      advisoryBadge: 'ଓଡ଼ିଶା ସ୍ୱାସ୍ଥ୍ୟ ସତର୍କତା',
      advisoryTitle: 'ଡେଙ୍ଗୁ ଓ ମ୍ୟାଲେରିଆ ସତର୍କତା',
      advisoryText:
        'ଜମି ରହିଥିବା ପାଣି ସପ୍ତାହକୁ ଥରେ ସଫା କରନ୍ତୁ, ମଶାରୀ ବ୍ୟବହାର କରନ୍ତୁ ଏବଂ ଜ୍ୱର ହେଲେ ନିକଟସ୍ଥ PHC/CHC ରେ ପରୀକ୍ଷା କରାନ୍ତୁ।',
      advisoryAction: 'ପ୍ରତିରୋଧ ଉପାୟ ଦେଖନ୍ତୁ →',
      topicsHeading: 'ରୋଗ ସଚେତନତା',
      topicVector: 'ଡେଙ୍ଗୁ ଓ ମ୍ୟାଲେରିଆ',
      topicVectorSub: 'ମଶାବାହିତ ଜ୍ୱର ସଚେତନତା',
      topicWater: 'ଡାଇରିଆ ଓ ORS',
      topicWaterSub: 'ସୁରକ୍ଷିତ ପାନୀୟ ଜଳ',
      topicVaccine: 'ଟୀକାକରଣ ସୂଚୀ',
      topicVaccineSub: 'ଶିଶୁ ଓ ମାତୃ ଟୀକା',
      topicResp: 'ଯକ୍ଷ୍ମା (TB) ଓ ଶ୍ୱାସରୋଗ',
      topicRespSub: 'ମାଗଣା ପରୀକ୍ଷା ଓ DOTS',
      topicHeat: 'ଗ୍ରୀଷ୍ମ ପ୍ରବାହ ସୁରକ୍ଷା',
      topicHeatSub: 'ଅଂଶୁଘାତ ପ୍ରାଥମିକ ଚିକିତ୍ସା',
      topicSchemes: 'ଓଡ଼ିଶା ସ୍ୱାସ୍ଥ୍ୟ ଯୋଜନା',
      topicSchemesSub: 'BSKY, ନିରାମୟ, ମମତା',
      engineHeading: 'ସିଷ୍ଟମ୍ ସ୍ଥିତି',
      metricLatency: 'ପ୍ରତିକ୍ରିୟା',
      metricTopics: 'ସୂଚୀତ ବିଷୟ',
      metricMode: 'ଇଞ୍ଜିନ୍',
      sendBtn: 'ପଚାରନ୍ତୁ',
      placeholder: 'ଜ୍ୱର, ଡେଙ୍ଗୁ, ORS, ଟୀକାକରଣ କିମ୍ବା ଓଡ଼ିଶା ସ୍ୱାସ୍ଥ୍ୟ ଯୋଜନା ବିଷୟରେ ପଚାରନ୍ତୁ...',
      disclaimer:
        'ଏହା କେବଳ ଜନସ୍ୱାସ୍ଥ୍ୟ ସଚେତନତା ପାଇଁ — ଡାକ୍ତରୀ ପରାମର୍ଶର ବିକଳ୍ପ ନୁହେଁ। ଜରୁରୀକାଳୀନ ସ୍ଥିତିରେ ୧୦୮ କିମ୍ବା ୧୦୪ କୁ କଲ୍ କରନ୍ତୁ।',
      welcomeEyebrow: 'ଓଡ଼ିଶା ନାଗରିକ ସ୍ୱାସ୍ଥ୍ୟ ଡେସ୍କ • ତୁରନ୍ତ ସହାୟତା',
      welcomeTitle: 'ନମସ୍କାର! ସ୍ୱାସ୍ଥ୍ୟ ମିତ୍ର ଆପଣଙ୍କୁ କିପରି ସାହାଯ୍ୟ କରିପାରିବ?',
      welcomeBody:
        'ଋତୁକାଳୀନ ରୋଗ, ଟୀକାକରଣ, ORS ପ୍ରସ୍ତୁତି, ମାତୃ ଓ ଶିଶୁ ସ୍ୱାସ୍ଥ୍ୟ କିମ୍ବା ଓଡ଼ିଶା ସରକାରଙ୍କ ମାଗଣା ସ୍ୱାସ୍ଥ୍ୟ ସେବା ବିଷୟରେ ପଚାରନ୍ତୁ।',
      copy: 'କପି',
      copied: 'କପି ହେଲା',
      listen: 'ଶୁଣନ୍ତୁ',
      stop: 'ବନ୍ଦ କରନ୍ତୁ',
      you: 'ରୋଗୀ',
      botName: 'AI ଡାକ୍ତର',
      samplePatient: 'PATIENT / ରୋଗୀ',
      samplePatientText: '"ଜ୍ୱର ଓ କାଶ ହେଉଛି, ମୁଁ କଣ କରିବି?"',
      sampleDoctor: 'AI DOCTOR / ସହାୟକ',
      sampleDoctorText: '"ତାପମାତ୍ରା ଯାଞ୍ଚ କରନ୍ତୁ, ପର୍ଯ୍ୟାପ୍ତ ପାଣି/ORS ପିଅନ୍ତୁ ଏବଂ ଜ୍ୱର ଲାଗି ରହିଲେ ନିକଟସ୍ଥ PHC/CHC କିମ୍ବା ୧୦୪ ସହ ଯୋଗାଯୋଗ କରନ୍ତୁ।"'
    },
    hi: {
      ribbonTitle: 'ओडिशा सरकार • स्वास्थ्य एवं परिवार कल्याण विभाग पहल',
      helpline104: '104 स्वास्थ्य हेल्पलाइन',
      helpline108: '108 एम्बुलेंस',
      appTitle: 'स्वास्थ्य मित्र',
      liveStatus: '24×7 रियल-टाइम सहायता',
      appSubtitle: 'AI जनस्वास्थ्य सहायक • रोग जागरूकता एवं नागरिक मार्गदर्शन',
      newChat: 'नई चैट',
      sidebarTitle: 'जनस्वास्थ्य केंद्र',
      advisoryBadge: 'ओडिशा स्वास्थ्य सलाह',
      advisoryTitle: 'डेंगू और मलेरिया सतर्कता',
      advisoryText:
        'रुके हुए पानी को हर सप्ताह साफ करें, मच्छरदानी का उपयोग करें और बुखार आने पर नजदीकी PHC/CHC में जांच कराएं।',
      advisoryAction: 'बचाव के उपाय देखें →',
      topicsHeading: 'रोग जागरूकता',
      topicVector: 'डेंगू और मलेरिया',
      topicVectorSub: 'मच्छर जनित बुखार देखभाल',
      topicWater: 'डायरिया और ORS',
      topicWaterSub: 'सुरक्षित पानी व हाइड्रेशन',
      topicVaccine: 'टीकाकरण अनुसूची',
      topicVaccineSub: 'शिशु और मातृ टीके',
      topicResp: 'टीबी (TB) और श्वसन देखभाल',
      topicRespSub: 'मुफ्त जांच और DOTS',
      topicHeat: 'लू से बचाव',
      topicHeatSub: 'हीटस्ट्रोक प्राथमिक उपचार',
      topicSchemes: 'ओडिशा स्वास्थ्य योजनाएं',
      topicSchemesSub: 'BSKY, निरामय, ममता',
      engineHeading: 'सिस्टम स्थिति',
      metricLatency: 'प्रतिक्रिया',
      metricTopics: 'सूचीबद्ध विषय',
      metricMode: 'इंजन',
      sendBtn: 'पूछें',
      placeholder: 'लक्षण, डेंगू, ORS, टीकाकरण या ओडिशा स्वास्थ्य योजनाओं के बारे में पूछें...',
      disclaimer:
        'केवल जनस्वास्थ्य जागरूकता हेतु — डॉक्टर के परामर्श का विकल्प नहीं। आपात स्थिति में 108 या 104 डायल करें।',
      welcomeEyebrow: 'ओडिशा नागरिक स्वास्थ्य डेस्क • त्वरित मार्गदर्शन',
      welcomeTitle: 'नमस्कार! स्वास्थ्य मित्र आज आपकी कैसे मदद कर सकता है?',
      welcomeBody:
        'मौसमी बीमारियों, टीकाकरण समय-सारणी, ORS, मातृ देखभाल या ओडिशा सरकार की मुफ्त स्वास्थ्य सेवाओं के बारे में कोई भी प्रश्न पूछें।',
      copy: 'कॉपी',
      copied: 'कॉपी हुआ',
      listen: 'सुनें',
      stop: 'रोकें',
      you: 'मरीज़',
      botName: 'AI डॉक्टर',
      samplePatient: 'PATIENT / मरीज़',
      samplePatientText: '"बुखार और खांसी है, मुझे क्या करना चाहिए?"',
      sampleDoctor: 'AI DOCTOR / सहायक',
      sampleDoctorText: '"तापमान की निगरानी करें, पर्याप्त पानी/ORS पिएं, और बुखार बने रहने पर नजदीकी PHC/CHC या 104 पर संपर्क करें।"'
    }
  };

  const WELCOME_PROMPTS = {
    en: [
      {
        title: 'Dengue & Malaria Care',
        desc: 'Warning signs, free blood test & mosquito prevention',
        prompt: 'What are the symptoms and prevention steps for Dengue and Malaria?'
      },
      {
        title: 'Diarrhea & Home ORS',
        desc: 'Safe hydration recipe & clean water habits',
        prompt: 'How do I treat diarrhea and make ORS safely at home?'
      },
      {
        title: 'Odisha Health Schemes',
        desc: 'BSKY / Gopabandhu Jan Arogya, Niramaya, Nidan & Mamata',
        prompt: 'Explain Odisha health schemes like BSKY, Niramaya, Nidan, and Mamata Yojana.'
      },
      {
        title: 'Child Immunization',
        desc: 'Mission Indradhanush vaccines from birth to 5 years',
        prompt: 'What is the child immunization and vaccination schedule under Mission Indradhanush?'
      }
    ],
    or: [
      {
        title: 'ଡେଙ୍ଗୁ ଓ ମ୍ୟାଲେରିଆ ସଚେତନତା',
        desc: 'ଲକ୍ଷଣ, ମାଗଣା ପରୀକ୍ଷା ଓ ମଶା ପ୍ରତିରୋଧ',
        prompt: 'What are the symptoms and prevention steps for Dengue and Malaria?'
      },
      {
        title: 'ଡାଇରିଆ ଓ ଘରେ ORS ପ୍ରସ୍ତୁତି',
        desc: 'ସୁରକ୍ଷିତ ଜଳ ଓ ପାନୀୟ ବ୍ୟବସ୍ଥା',
        prompt: 'How do I treat diarrhea and make ORS safely at home?'
      },
      {
        title: 'ଓଡ଼ିଶା ସ୍ୱାସ୍ଥ୍ୟ ଯୋଜନା',
        desc: 'BSKY, ନିରାମୟ, ନିଦାନ ଓ ମମତା ଯୋଜନା',
        prompt: 'Explain Odisha health schemes like BSKY, Niramaya, Nidan, and Mamata Yojana.'
      },
      {
        title: 'ଶିଶୁ ଟୀକାକରଣ ସୂଚୀ',
        desc: 'ଜନ୍ମରୁ ୫ ବର୍ଷ ପର୍ଯ୍ୟନ୍ତ ମାଗଣା ଟୀକା',
        prompt: 'What is the child immunization and vaccination schedule under Mission Indradhanush?'
      }
    ],
    hi: [
      {
        title: 'डेंगू और मलेरिया देखभाल',
        desc: 'चेतावनी संकेत, मुफ्त जांच और मच्छर से बचाव',
        prompt: 'What are the symptoms and prevention steps for Dengue and Malaria?'
      },
      {
        title: 'डायरिया और घर पर ORS',
        desc: 'सुरक्षित हाइड्रेशन और स्वच्छ पानी की आदतें',
        prompt: 'How do I treat diarrhea and make ORS safely at home?'
      },
      {
        title: 'ओडिशा स्वास्थ्य योजनाएं',
        desc: 'BSKY, निरामय, निदान और ममता योजना',
        prompt: 'Explain Odisha health schemes like BSKY, Niramaya, Nidan, and Mamata Yojana.'
      },
      {
        title: 'शिशु टीकाकरण अनुसूची',
        desc: 'जन्म से 5 वर्ष तक के मुफ्त टीके',
        prompt: 'What is the child immunization and vaccination schedule under Mission Indradhanush?'
      }
    ]
  };

  const QUICK_CHIPS = {
    en: [
      'Dengue symptoms',
      'Malaria fever test',
      'How to make ORS',
      'TB free treatment',
      'Heatstroke first aid',
      '104 & 108 helplines',
      'BSKY health card',
      'Snakebite emergency'
    ],
    or: [
      'ଡେଙ୍ଗୁ ଲକ୍ଷଣ',
      'ମ୍ୟାଲେରିଆ ପରୀକ୍ଷା',
      'ORS କେମିତି ତିଆରି କରିବେ',
      'ଯକ୍ଷ୍ମା (TB) ଚିକିତ୍ସା',
      'ଅଂଶୁଘାତ ସୁରକ୍ଷା',
      '୧୦୪ ଓ ୧୦୮ ହେଲ୍ପଲାଇନ୍',
      'BSKY ସ୍ୱାସ୍ଥ୍ୟ କାର୍ଡ'
    ],
    hi: [
      'डेंगू के लक्षण',
      'मलेरिया जांच',
      'ORS कैसे बनाएं',
      'टीबी मुफ्त इलाज',
      'लू से बचाव',
      '104 व 108 हेल्पलाइन',
      'BSKY स्वास्थ्य कार्ड'
    ]
  };

  // High-priority red-flag keywords that trigger the urgent 108 emergency banner
  const EMERGENCY_TERMS = [
    'chest pain',
    'heart attack',
    'not breathing',
    'difficulty breathing',
    'breathless',
    'unconscious',
    'fainted',
    'seizure',
    'convulsion',
    'snakebite',
    'snake bite',
    'heavy bleeding',
    'poison',
    'accident',
    'stroke',
    'ଅଚେତ',
    'ସାପ କାମୁଡ଼ା',
    'बेहोश',
    'सांप काटना',
    'सीने में दर्द'
  ];

  // Structured public health intents
  const INTENTS = [
    {
      id: 'dengue_malaria',
      urgent: false,
      keywords: [
        'dengue', 'malaria', 'mosquito', 'platelet', 'vector', 'aedes', 'anopheles',
        'chikungunya', 'chills', 'fever', 'ଡେଙ୍ଗୁ', 'ମ୍ୟାଲେରିଆ', 'ମଶା', 'ଜ୍ୱର',
        'डेंगू', 'मलेरिया', 'मच्छर', 'बुखार'
      ],
      category: { en: 'Vector-Borne Disease', or: 'ମଶାବାହିତ ରୋଗ', hi: 'मच्छर जनित रोग' },
      title: {
        en: 'Dengue & Malaria Awareness and Care',
        or: 'ଡେଙ୍ଗୁ ଓ ମ୍ୟାଲେରିଆ ସଚେତନତା',
        hi: 'डेंगू और मलेरिया जागरूकता एवं देखभाल'
      },
      summary: {
        en: 'Both Dengue and Malaria spread through mosquito bites and spike during monsoon and post-monsoon months in Odisha. Early testing at your nearest ASHA worker, PHC, or CHC prevents severe complications.',
        or: 'ଡେଙ୍ଗୁ ଓ ମ୍ୟାଲେରିଆ ମଶା କାମୁଡ଼ିବା ଦ୍ୱାରା ବ୍ୟାପେ। ଆଶା କର୍ମୀ କିମ୍ବା ନିକଟସ୍ଥ PHC/CHC ରେ ଶୀଘ୍ର ରକ୍ତ ପରୀକ୍ଷା କରାଇଲେ ଗମ୍ଭୀର ସମସ୍ୟା ଏଡ଼ାଇ ହେବ।',
        hi: 'डेंगू और मलेरिया दोनों मच्छर के काटने से फैलते हैं। नजदीकी आशा कार्यकर्ता या PHC/CHC में समय पर जांच से गंभीर स्थिति से बचा जा सकता है।'
      },
      sections: [
        {
          heading: { en: 'Common Symptoms', or: 'ସାଧାରଣ ଲକ୍ଷଣ', hi: 'सामान्य लक्षण' },
          items: {
            en: [
              'Sudden high fever with chills, severe headache, or pain behind the eyes (Dengue)',
              'Joint and muscle aches ("breakbone fever") or skin rash',
              'Cyclical fever with shivering and sweating (Malaria)'
            ],
            or: [
              'ହଠାତ୍ ପ୍ରବଳ ଜ୍ୱର, ଥଣ୍ଡା ଲାଗିବା, ମୁଣ୍ଡବିନ୍ଧା ଓ ଆଖି ପଛରେ ଯନ୍ତ୍ରଣା',
              'ଗଣ୍ଠି ଓ ମାଂସପେଶୀରେ ଯନ୍ତ୍ରଣା କିମ୍ବା ଚର୍ମରେ ଲାଲ୍ ଦାଗ',
              'ଥରି ଥରି ଜ୍ୱର ଆସିବା ଓ ଝାଳ ବୋହି କମିବା (ମ୍ୟାଲେରିଆ)'
            ],
            hi: [
              'तेज बुखार, कंपकंपी, सिरदर्द और आंखों के पीछे दर्द (डेंगू)',
              'जोड़ों और मांसपेशियों में दर्द या त्वचा पर चकत्ते',
              'ठंड लगकर बार-बार बुखार आना और पसीना आना (मलेरिया)'
            ]
          }
        },
        {
          heading: { en: 'Prevention & Safe Action', or: 'ପ୍ରତିରୋଧ ଓ ସୁରକ୍ଷା', hi: 'बचाव और सुरक्षित कदम' },
          items: {
            en: [
              'Empty and scrub water coolers, tyres, flower pots, and containers once every week ("Dry Day")',
              'Sleep under Government-distributed LLIN (medicated) mosquito nets',
              'Avoid self-medicating with aspirin or ibuprofen in suspected Dengue; use only doctor-advised paracetamol and drink plenty of fluids'
            ],
            or: [
              'ପ୍ରତି ସପ୍ତାହରେ କୁଲର୍, ଟାୟାର୍ ଓ ପାତ୍ରରୁ ଜମିଥିବା ପାଣି ଖାଲି କରନ୍ତୁ',
              'ସରକାରୀ ଔଷଧଯୁକ୍ତ ମଶାରୀ (LLIN) ବ୍ୟବହାର କରନ୍ତୁ',
              'ଡେଙ୍ଗୁ ସନ୍ଦେହରେ ନିଜେ ପେନକିଲର୍ ଖାଆନ୍ତୁ ନାହିଁ; ଡାକ୍ତରଙ୍କ ପରାମର୍ଶରେ ପାରାସିଟାମଲ୍ ଓ ପର୍ଯ୍ୟାପ୍ତ ପାଣି ନିଅନ୍ତୁ'
            ],
            hi: [
              'हर सप्ताह कूलर, टायर, गमलों और बर्तनों से जमा पानी खाली करें',
              'सरकार द्वारा वितरित दवा-युक्त मच्छरदानी (LLIN) का उपयोग करें',
              'डेंगू के संदेह में बिना सलाह एस्पिरिन/इबुप्रोफेन न लें; डॉक्टर की सलाह से पैरासिटामोल व तरल पदार्थ लें'
            ]
          }
        },
        {
          heading: { en: 'Seek Immediate Hospital Care If', or: 'ତୁରନ୍ତ ଡାକ୍ତରଖାନା ଯାଆନ୍ତୁ ଯଦି', hi: 'तुरंत अस्पताल जाएं यदि' },
          items: {
            en: [
              'Severe abdominal pain, persistent vomiting, bleeding from gums/nose, or extreme drowsiness'
            ],
            or: ['ପ୍ରବଳ ପେଟ ଯନ୍ତ୍ରଣା, ବାରମ୍ବାର ବାନ୍ତି, ନାକ କିମ୍ବା ଦାନ୍ତ ମାଢ଼ିରୁ ରକ୍ତସ୍ରାବ କିମ୍ବା ଅତ୍ୟଧିକ ଦୁର୍ବଳତା'],
            hi: ['तेज पेट दर्द, लगातार उल्टी, नाक/मसूड़ों से खून आना या अत्यधिक सुस्ती']
          }
        }
      ],
      source: 'NVBDCP & Dept. of Health and Family Welfare, Odisha',
      followups: [
        'Where can I get a free Malaria or Dengue test?',
        'How to make ORS safely at home?',
        'What are 104 and 108 helpline numbers?'
      ]
    },
    {
      id: 'diarrhea_ors',
      urgent: false,
      keywords: [
        'diarrhea', 'diarrhoea', 'ors', 'dehydration', 'cholera', 'loose motion', 'vomiting',
        'water', 'stomach', 'zinc', 'ଡାଇରିଆ', 'ଝାଡ଼ା', 'ବାନ୍ତି', 'ପାଣି',
        'डायरिया', 'दस्त', 'उल्टी', 'पानी', 'निर्जलीकरण'
      ],
      category: { en: 'Water-Borne Care', or: 'ଜଳବାହିତ ରୋଗ ସହାୟତା', hi: 'जल-जनित रोग देखभाल' },
      title: {
        en: 'Diarrhea Management, Zinc & Safe ORS Preparation',
        or: 'ଡାଇରିଆ ଚିକିତ୍ସା ଓ ସୁରକ୍ଷିତ ORS ପ୍ରସ୍ତୁତି',
        hi: 'डायरिया प्रबंधन, जिंक और सुरक्षित ORS बनाने की विधि'
      },
      summary: {
        en: 'Dehydration from acute diarrhea is preventable with immediate Oral Rehydration Solution (ORS) and Zinc (for children). Free ORS packets are available through ASHA/Anganwadi workers and Sub-Centres.',
        or: 'ଝାଡ଼ା ବାନ୍ତି ହେଲେ ଶରୀରରେ ଜଳୀୟ ଅଂଶ କମିଯାଏ। ତୁରନ୍ତ ORS ଓ ଜିଙ୍କ୍ (ଶିଶୁଙ୍କ ପାଇଁ) ଦେବା ଅତ୍ୟନ୍ତ ଜରୁରୀ। ଆଶା ଦିଦି ଓ ଅଙ୍ଗନୱାଡ଼ି କେନ୍ଦ୍ରରେ ORS ମାଗଣାରେ ମିଳେ।',
        hi: 'डायरिया में पानी की कमी से बचने के लिए तुरंत ORS और जिंक (बच्चों के लिए) देना आवश्यक है। आशा/आंगनवाड़ी केंद्र पर ORS पैकेट मुफ्त उपलब्ध हैं।'
      },
      sections: [
        {
          heading: { en: 'How to Prepare Standard ORS', or: 'ORS ପ୍ରସ୍ତୁତି ପ୍ରଣାଳୀ', hi: 'ORS घोल बनाने की सही विधि' },
          items: {
            en: [
              'Wash hands with soap and clean water before mixing',
              'Dissolve 1 standard WHO ORS packet completely in 1 litre of clean boiled-and-cooled drinking water',
              'Use within 24 hours; never boil the mixed ORS solution',
              'If packet is unavailable temporarily: mix 6 level teaspoons sugar + 1/2 level teaspoon salt in 1 litre safe water'
            ],
            or: [
              'ହାତକୁ ସାବୁନ୍ ରେ ଭଲ ଭାବରେ ଧୁଅନ୍ତୁ',
              '୧ ଲିଟର ଫୁଟା ଓ ଥଣ୍ଡା ସଫା ପାଣିରେ ୧ ପ୍ୟାକେଟ୍ WHO ORS ସମ୍ପୂର୍ଣ୍ଣ ମିଶାନ୍ତୁ',
              'ଏହି ଘୋଳକୁ ୨୪ ଘଣ୍ଟା ମଧ୍ୟରେ ବ୍ୟବହାର କରନ୍ତୁ; ORS ମିଶିଥିବା ପାଣିକୁ ଫୁଟାନ୍ତୁ ନାହିଁ',
              'ପ୍ୟାକେଟ୍ ନଥିଲେ ଅସ୍ଥାୟୀ ଭାବେ ୧ ଲିଟର ପାଣିରେ ୬ ଚାମଚ ଚିନି ଓ ଅଧା ଚାମଚ ଲୁଣ ମିଶାଇ ପାରିବେ'
            ],
            hi: [
              'घोल बनाने से पहले हाथ साबुन से अच्छी तरह धोएं',
              '1 लीटर उबले और ठंडे किए गए साफ पानी में 1 पैकेट WHO ORS पूरी तरह घोलें',
              'इसे 24 घंटे के भीतर उपयोग करें; घोल को दोबारा न उबालें',
              'पैकेट न मिलने पर अस्थायी रूप से 1 लीटर पानी में 6 चम्मच चीनी और आधा चम्मच नमक घोलें'
            ]
          }
        },
        {
          heading: { en: 'When to Rush to a Health Facility', or: 'କେବେ ତୁରନ୍ତ ଡାକ୍ତରଙ୍କ ପାଖକୁ ଯିବେ', hi: 'कब तुरंत स्वास्थ्य केंद्र जाएं' },
          items: {
            en: [
              'Sunken eyes, dry tongue, inability to drink, blood in stool, or lethargy in a child'
            ],
            or: ['ଆଖି ପଶିଯିବା, ପାଟି ଶୁଖିଯିବା, ପାଣି ପିଇ ନପାରିବା, ମଳରେ ରକ୍ତ ପଡ଼ିବା କିମ୍ବା ଶିଶୁ ନିସ୍ତେଜ ହୋଇଯିବା'],
            hi: ['आंखें धंसना, मुंह सूखना, पानी न पी पाना, मल में खून या बच्चे का सुस्त पड़ जाना']
          }
        }
      ],
      source: 'IDSP & National Health Mission (NHM) Odisha',
      followups: [
        'Explain Odisha health schemes like BSKY, Niramaya, Nidan, and Mamata Yojana.',
        'What are the symptoms of Typhoid and Jaundice?',
        'What are 104 and 108 helpline numbers?'
      ]
    },
    {
      id: 'immunization',
      urgent: false,
      keywords: [
        'vaccine', 'vaccination', 'immunization', 'indradhanush', 'polio', 'bcg', 'measles',
        'baby', 'child', 'pregnant', 'mamata', 'ଟୀକା', 'ଟୀକାକରଣ', 'ଶିଶୁ',
        'टीका', 'टीकाकरण', 'इंद्रधनुष', 'बच्चा'
      ],
      category: { en: 'Maternal & Child Health', or: 'ମାତୃ ଓ ଶିଶୁ ସ୍ୱାସ୍ଥ୍ୟ', hi: 'मातृ एवं शिशु स्वास्थ्य' },
      title: {
        en: 'Universal Immunization & Mission Indradhanush',
        or: 'ସାର୍ବଜନୀନ ଟୀକାକରଣ ଓ ମିଶନ ଇନ୍ଦ୍ରଧନୁଷ',
        hi: 'सार्वभौमिक टीकाकरण एवं मिशन इंद्रधनुष'
      },
      summary: {
        en: 'Free life-saving vaccines are provided for pregnant women and children up to 5 years at all Government health facilities, Village Health & Nutrition Days (VHND), and Anganwadi centres across Odisha.',
        or: 'ଓଡ଼ିଶାର ସମସ୍ତ ସରକାରୀ ସ୍ୱାସ୍ଥ୍ୟ କେନ୍ଦ୍ର ଓ ଗ୍ରାମ୍ୟ ସ୍ୱାସ୍ଥ୍ୟ ଏବଂ ପୋଷଣ ଦିବସ (VHND) ରେ ଗର୍ଭବତୀ ମହିଳା ଓ ୫ ବର୍ଷ ପର୍ଯ୍ୟନ୍ତ ଶିଶୁଙ୍କୁ ମାଗଣା ଟୀକା ଦିଆଯାଏ।',
        hi: 'ओडिशा के सभी सरकारी स्वास्थ्य केंद्रों और ग्राम स्वास्थ्य एवं पोषण दिवस (VHND) पर गर्भवती महिलाओं और 5 वर्ष तक के बच्चों को मुफ्त टीके लगाए जाते हैं।'
      },
      sections: [
        {
          heading: { en: 'Key Milestone Vaccines', or: 'ମୁଖ୍ୟ ଟୀକାକରଣ ସୂଚୀ', hi: 'प्रमुख टीकाकरण चरण' },
          items: {
            en: [
              'At Birth: BCG, OPV-0, Hepatitis-B birth dose',
              '6, 10 & 14 Weeks: Pentavalent (1, 2, 3), OPV, Rotavirus, PCV, fIPV',
              '9–12 Months: MR-1 (Measles-Rubella), JE-1 (in endemic districts), Vitamin A',
              '16–24 Months & 5 Years: DPT booster, MR-2, OPV booster, JE-2'
            ],
            or: [
              'ଜନ୍ମ ସମୟରେ: BCG, OPV-0, ହେପାଟାଇଟିସ୍-B',
              '୬, ୧୦ ଓ ୧୪ ସପ୍ତାହ: ପେଣ୍ଟାଭାଲେଣ୍ଟ, OPV, ରୋଟାଭାଇରସ୍, PCV, fIPV',
              '୯-୧୨ ମାସ: MR-1, JE-1 (ନିର୍ଦ୍ଦିଷ୍ଟ ଜିଲ୍ଲାରେ), ଭିଟାମିନ୍-A',
              '୧୬-୨୪ ମାସ ଓ ୫ ବର୍ଷ: DPT ବୁଷ୍ଟର, MR-2, OPV ବୁଷ୍ଟର'
            ],
            hi: [
              'जन्म के समय: BCG, OPV-0, हेपेटाइटिस-B',
              '6, 10 व 14 सप्ताह: पेंटावैलेंट, OPV, रोटावायरस, PCV, fIPV',
              '9–12 माह: MR-1, JE-1 (प्रभावित जिलों में), विटामिन-A',
              '16–24 माह व 5 वर्ष: DPT बूस्टर, MR-2, OPV बूस्टर'
            ]
          }
        },
        {
          heading: { en: 'Important Tip', or: 'ଗୁରୁତ୍ୱପୂର୍ଣ୍ଣ ସୂଚନା', hi: 'महत्वपूर्ण सुझाव' },
          items: {
            en: [
              'Always carry the MCP (Mother & Child Protection) Card to VHND sessions and register on U-WIN for digital vaccination certificates'
            ],
            or: ['ପ୍ରତି ଟୀକାକରଣ ବେଳେ MCP କାର୍ଡ ସାଙ୍ଗରେ ଆଣନ୍ତୁ ଏବଂ U-WIN ପୋର୍ଟାଲରେ ପଞ୍ଜୀକରଣ କରନ୍ତୁ'],
            hi: ['टीकाकरण के समय हमेशा MCP कार्ड साथ रखें और डिजिटल प्रमाणपत्र के लिए U-WIN पर पंजीकरण कराएं']
          }
        }
      ],
      source: 'Universal Immunization Programme (UIP) • Odisha',
      followups: [
        'Explain Odisha health schemes like BSKY, Niramaya, Nidan, and Mamata Yojana.',
        'What are 104 and 108 helpline numbers?'
      ]
    },
    {
      id: 'tb_respiratory',
      urgent: false,
      keywords: [
        'tb', 'tuberculosis', 'cough', 'sputum', 'dots', 'nikshay', 'respiratory', 'breath',
        'pneumonia', 'asthma', 'flu', 'covid', 'ଯକ୍ଷ୍ମା', 'କାଶ',
        'टीबी', 'तपेदिक', 'खांसी', 'श्वसन'
      ],
      category: { en: 'Respiratory & TB Control', or: 'ଯକ୍ଷ୍ମା ଓ ଶ୍ୱାସରୋଗ', hi: 'टीबी एवं श्वसन देखभाल' },
      title: {
        en: 'Tuberculosis (TB) Screening & Free DOTS Treatment',
        or: 'ଯକ୍ଷ୍ମା (TB) ପରୀକ୍ଷା ଓ ମାଗଣା DOTS ଚିକିତ୍ସା',
        hi: 'तपेदिक (TB) जांच और मुफ्त DOTS उपचार'
      },
      summary: {
        en: 'TB is completely curable with full-course free medicines under the National TB Elimination Programme (NTEP). Nikshay Poshan Yojana also provides monthly nutrition support directly to patients\' bank accounts.',
        or: 'ଯକ୍ଷ୍ମା ସମ୍ପୂର୍ଣ୍ଣ ଆରୋଗ୍ୟସାଧ୍ୟ। ସରକାରୀ ସ୍ୱାସ୍ଥ୍ୟ କେନ୍ଦ୍ରରେ ମାଗଣା ପରୀକ୍ଷା ଓ ଔଷଧ ସହିତ ନିକ୍ଷୟ ପୋଷଣ ଯୋଜନାରେ ମାସିକ ପୁଷ୍ଟି ସହାୟତା ମିଳେ।',
        hi: 'टीबी पूरी तरह ठीक होने वाली बीमारी है। सरकारी केंद्रों पर मुफ्त जांच, DOTS दवाएं और निक्षय पोषण योजना के तहत पोषण सहायता मिलती है।'
      },
      sections: [
        {
          heading: { en: 'When to Get Tested for TB', or: 'କେବେ TB ପରୀକ୍ଷା କରାଇବେ', hi: 'TB जांच कब कराएं' },
          items: {
            en: [
              'Persistent cough lasting 2 weeks or more',
              'Evening rise in fever, night sweats, unexplained weight loss, or blood-tinged sputum'
            ],
            or: [
              '୨ ସପ୍ତାହ କିମ୍ବା ତାଠାରୁ ଅଧିକ ଦିନ ଧରି କାଶ ହେବା',
              'ସନ୍ଧ୍ୟାବେଳେ ଜ୍ୱର, ରାତିରେ ଝାଳ ବୋହିବା, ଓଜନ କମିବା କିମ୍ବା କଫରେ ରକ୍ତ ପଡ଼ିବା'
            ],
            hi: [
              '2 सप्ताह या उससे अधिक समय से लगातार खांसी',
              'शाम को हल्का बुखार, रात में पसीना, वजन कम होना या बलगम में खून'
            ]
          }
        },
        {
          heading: { en: 'Free Government Support', or: 'ମାଗଣା ସରକାରୀ ସହାୟତା', hi: 'मुफ्त सरकारी सहायता' },
          items: {
            en: [
              'Free sputum microscopy & CBNAAT/Truenat molecular testing at Designated Microscopy Centres (DMC)',
              'Complete full medication course without interruption to prevent Drug-Resistant TB'
            ],
            or: [
              'ସରକାରୀ କେନ୍ଦ୍ରରେ ମାଗଣା କଫ ଓ CBNAAT/Truenat ପରୀକ୍ଷା',
              'ଔଷଧ କୋର୍ସ ଅଧାରୁ ବନ୍ଦ କରନ୍ତୁ ନାହିଁ; ସମ୍ପୂର୍ଣ୍ଣ କୋର୍ସ ଶେଷ କରନ୍ତୁ'
            ],
            hi: [
              'सरकारी केंद्रों पर मुफ्त बलगम और CBNAAT/Truenat जांच',
              'दवा का कोर्स बीच में न छोड़ें ताकि मल्टी-ड्रग रेसिस्टेंट TB से बचा जा सके'
            ]
          }
        }
      ],
      source: 'NTEP Odisha • Dept. of Health & Family Welfare',
      followups: [
        'Explain Odisha health schemes like BSKY, Niramaya, Nidan, and Mamata Yojana.',
        'What are 104 and 108 helpline numbers?'
      ]
    },
    {
      id: 'heatwave',
      urgent: false,
      keywords: [
        'heat', 'heatwave', 'sunstroke', 'heatstroke', 'summer', 'sun', 'dehydrated',
        'ଗ୍ରୀଷ୍ମ', 'ଅଂଶୁଘାତ', 'ଖରା', 'लू', 'हीटस्ट्रोक', 'गर्मी'
      ],
      category: { en: 'Seasonal Disaster & Health', or: 'ଋତୁକାଳୀନ ସୁରକ୍ଷା', hi: 'मौसमी स्वास्थ्य सुरक्षा' },
      title: {
        en: 'Heatwave & Sunstroke Prevention (Odisha Advisory)',
        or: 'ଗ୍ରୀଷ୍ମ ପ୍ରବାହ ଓ ଅଂଶୁଘାତ ପ୍ରତିରୋଧ',
        hi: 'लू और हीटस्ट्रोक से बचाव (ओडिशा सलाह)'
      },
      summary: {
        en: 'Odisha experiences intense summer heatwaves. Simple preventive habits and rapid cooling first-aid save lives during peak heat hours (11 AM – 3:30 PM).',
        or: 'ଓଡ଼ିଶାରେ ଗ୍ରୀଷ୍ମ ପ୍ରବାହ ସମୟରେ ଦିନ ୧୧ଟା ରୁ ୩:୩୦ ମଧ୍ୟରେ ଖରାକୁ ଯିବା କମାନ୍ତୁ ଏବଂ ପ୍ରଚୁର ପାଣି ପିଅନ୍ତୁ।',
        hi: 'ओडिशा में भीषण गर्मी के दौरान सुबह 11 से दोपहर 3:30 बजे के बीच बाहर निकलने से बचें और शरीर को हाइड्रेटेड रखें।'
      },
      sections: [
        {
          heading: { en: 'Prevention Checklist', or: 'ପ୍ରତିରୋଧ ଉପାୟ', hi: 'बचाव के उपाय' },
          items: {
            en: [
              'Drink water, ORS, buttermilk (ghola dahi), or lemon water frequently even when not thirsty',
              'Wear light-coloured loose cotton clothes and cover head with a wet cloth/umbrella',
              'Avoid strenuous outdoor labour during peak afternoon heat'
            ],
            or: [
              'ଶୋଷ ନ ଲାଗିଲେ ମଧ୍ୟ ନିୟମିତ ପାଣି, ORS, ଘୋଳଦହି କିମ୍ବା ଲେମ୍ବୁ ପାଣି ପିଅନ୍ତୁ',
              'ହାଲୁକା ରଙ୍ଗର ସୂତା ପୋଷାକ ପିନ୍ଧନ୍ତୁ ଓ ମୁଣ୍ଡରେ ଓଦା କପଡ଼ା କିମ୍ବା ଛତା ବ୍ୟବହାର କରନ୍ତୁ',
              'ମଧ୍ୟାହ୍ନ ସମୟରେ କଠିନ ଶାରୀରିକ ପରିଶ୍ରମ ଏଡ଼ାନ୍ତୁ'
            ],
            hi: [
              'प्यास न लगने पर भी नियमित पानी, ORS, छाछ या नींबू पानी पिएं',
              'हल्के रंग के सूती कपड़े पहनें और सिर को गीले कपड़े या छाते से ढकें',
              'दोपहर की तेज धूप में भारी शारीरिक श्रम से बचें'
            ]
          }
        },
        {
          heading: { en: 'Immediate Sunstroke First-Aid', or: 'ଅଂଶୁଘାତ ପ୍ରାଥମିକ ଚିକିତ୍ସା', hi: 'हीटस्ट्रोक प्राथमिक उपचार' },
          items: {
            en: [
              'Move the person to shade, loosen tight clothes, sponge with cool water, fan continuously, and call 108 if confused or unconscious'
            ],
            or: ['ରୋଗୀଙ୍କୁ ଛାଇକୁ ଆଣନ୍ତୁ, ପୋଷାକ ଢିଲା କରନ୍ତୁ, ଥଣ୍ଡା ପାଣିରେ ପୋଛନ୍ତୁ ଏବଂ ଅଚେତ ହେଲେ ୧୦୮ କୁ କଲ୍ କରନ୍ତୁ'],
            hi: ['व्यक्ति को छाया में ले जाएं, कपड़े ढीले करें, ठंडे पानी से पोंछें और बेहोशी होने पर 108 पर कॉल करें']
          }
        }
      ],
      source: 'OSDMA & Dept. of Health and Family Welfare, Odisha',
      followups: [
        'How do I treat diarrhea and make ORS safely at home?',
        'What are 104 and 108 helpline numbers?'
      ]
    },
    {
      id: 'odisha_schemes',
      urgent: false,
      keywords: [
        'scheme', 'bsky', 'gopabandhu', 'niramaya', 'nidan', 'mamata', 'free', 'card',
        'hospital', 'medicine', 'diagnostic', 'yojana', 'cashless', 'ayushman',
        'ଯୋଜନା', 'ନିରାମୟ', 'ନିଦାନ', 'ମମତା', 'योजना', 'निरामय', 'निदान', 'ममता'
      ],
      category: { en: 'Odisha State Health Schemes', or: 'ଓଡ଼ିଶା ସ୍ୱାସ୍ଥ୍ୟ ଯୋଜନା', hi: 'ओडिशा स्वास्थ्य योजनाएं' },
      title: {
        en: 'Key Government of Odisha Health Schemes & Free Services',
        or: 'ଓଡ଼ିଶା ସରକାରଙ୍କ ପ୍ରମୁଖ ମାଗଣା ସ୍ୱାସ୍ଥ୍ୟ ସେବା',
        hi: 'ओडिशा सरकार की प्रमुख स्वास्थ्य योजनाएं और मुफ्त सेवाएं'
      },
      summary: {
        en: 'Citizens of Odisha can access free healthcare, essential medicines, diagnostics, and cashless tertiary care across Government and empanelled hospitals.',
        or: 'ଓଡ଼ିଶାର ନାଗରିକମାନେ ସରକାରୀ ଏବଂ ତାଲିକାଭୁକ୍ତ ଡାକ୍ତରଖାନାରେ ମାଗଣା ଚିକିତ୍ସା, ଔଷଧ ଓ ପରୀକ୍ଷା ସୁବିଧା ପାଇପାରିବେ।',
        hi: 'ओडिशा के नागरिक सरकारी और सूचीबद्ध अस्पतालों में मुफ्त इलाज, दवाएं, जांच और कैशलेस उपचार प्राप्त कर सकते हैं।'
      },
      sections: [
        {
          heading: { en: 'Flagship Initiatives', or: 'ପ୍ରମୁଖ ଯୋଜନା', hi: 'प्रमुख योजनाएं' },
          items: {
            en: [
              'Gopabandhu Jan Arogya Yojana / BSKY: Cashless secondary & tertiary hospital treatment at empanelled hospitals, plus free care at all public health facilities',
              'Niramaya: Free quality essential medicines at all Government hospitals from Sub-Centres to Medical Colleges',
              'Nidan: Free laboratory & diagnostic tests (blood, X-ray, ultrasound, CT/MRI at designated centres)',
              'Mamata Yojana: Conditional cash transfer & nutritional support for pregnant and lactating women'
            ],
            or: [
              'ଗୋପବନ୍ଧୁ ଜନ ଆରୋଗ୍ୟ ଯୋଜନା / BSKY: ତାଲିକାଭୁକ୍ତ ଡାକ୍ତରଖାନାରେ କ୍ୟାସଲେସ୍ ଚିକିତ୍ସା ଓ ସରକାରୀ ଡାକ୍ତରଖାନାରେ ମାଗଣା ସେବା',
              'ନିରାମୟ: ସମସ୍ତ ସରକାରୀ ଡାକ୍ତରଖାନାରେ ମାଗଣା ଗୁଣାତ୍ମକ ଔଷଧ',
              'ନିଦାନ: ମାଗଣା ରକ୍ତ, ଏକ୍ସ-ରେ ଓ ଅନ୍ୟାନ୍ୟ ପରୀକ୍ଷା ସୁବିଧା',
              'ମମତା ଯୋଜନା: ଗର୍ଭବତୀ ଓ ପ୍ରସୂତି ମହିଳାଙ୍କ ପାଇଁ ଆର୍ଥିକ ଓ ପୁଷ୍ଟି ସହାୟତା'
            ],
            hi: [
              'गोपबंधु जन आरोग्य योजना / BSKY: सूचीबद्ध अस्पतालों में कैशलेस इलाज और सभी सरकारी अस्पतालों में मुफ्त उपचार',
              'निरामय: सभी सरकारी स्वास्थ्य केंद्रों पर मुफ्त आवश्यक दवाएं',
              'निदान: सरकारी केंद्रों पर मुफ्त पैथोलॉजी व जांच सेवाएं',
              'ममता योजना: गर्भवती और स्तनपान कराने वाली माताओं को आर्थिक एवं पोषण सहायता'
            ]
          }
        }
      ],
      source: 'Department of Health & Family Welfare, Government of Odisha',
      followups: [
        'What are 104 and 108 helpline numbers?',
        'What is the child immunization and vaccination schedule under Mission Indradhanush?'
      ]
    },
    {
      id: 'helplines_phc',
      urgent: false,
      keywords: [
        '104', '108', '102', 'helpline', 'ambulance', 'phc', 'chc', 'asha', 'nearest',
        'doctor', 'emergency', 'hospital', 'contact', 'number',
        'ହେଲ୍ପଲାଇନ୍', 'ଆମ୍ବୁଲାନ୍ସ', 'हेल्पलाइन', 'एम्बुलेंस'
      ],
      category: { en: 'Helplines & Facilities', or: 'ହେଲ୍ପଲାଇନ୍ ଓ ସ୍ୱାସ୍ଥ୍ୟ କେନ୍ଦ୍ର', hi: 'हेल्पलाइन व स्वास्थ्य केंद्र' },
      title: {
        en: 'Odisha Emergency & Public Health Helplines',
        or: 'ଓଡ଼ିଶା ଜରୁରୀକାଳୀନ ଓ ସ୍ୱାସ୍ଥ୍ୟ ହେଲ୍ପଲାଇନ୍',
        hi: 'ओडिशा आपातकालीन और जनस्वास्थ्य हेल्पलाइन'
      },
      summary: {
        en: 'Round-the-clock toll-free medical advice, ambulance dispatch, and maternal transport are available across all 30 districts of Odisha.',
        or: 'ଓଡ଼ିଶାର ସମସ୍ତ ୩୦ଟି ଜିଲ୍ଲାରେ ୨୪ ଘଣ୍ଟିଆ ଟୋଲ୍-ଫ୍ରି ସ୍ୱାସ୍ଥ୍ୟ ପରାମର୍ଶ ଓ ଆମ୍ବୁଲାନ୍ସ ସେବା ଉପଲବ୍ଧ।',
        hi: 'ओडिशा के सभी 30 जिलों में 24×7 टोल-फ्री चिकित्सा सलाह और एम्बुलेंस सेवा उपलब्ध है।'
      },
      sections: [
        {
          heading: { en: 'Toll-Free Numbers', or: 'ଟୋଲ୍-ଫ୍ରି ନମ୍ବର', hi: 'टोल-फ्री नंबर' },
          items: {
            en: [
              '104 — State Health Helpline: 24×7 doctor/medical advice, disease queries, & grievance support',
              '108 — Emergency Ambulance: Free rapid ambulance for accidents, cardiac/stroke emergencies, & critical illness',
              '102 — Janani Express: Free transport for pregnant women & sick infants to/from Government hospitals'
            ],
            or: [
              '୧୦୪ — ରାଜ୍ୟ ସ୍ୱାସ୍ଥ୍ୟ ହେଲ୍ପଲାଇନ୍: ୨୪×୭ ଡାକ୍ତରୀ ପରାମର୍ଶ ଓ ଅଭିଯୋଗ ସହାୟତା',
              '୧୦୮ — ଜରୁରୀକାଳୀନ ଆମ୍ବୁଲାନ୍ସ: ଦୁର୍ଘଟଣା ଓ ଗୁରୁତର ରୋଗୀଙ୍କ ପାଇଁ ମାଗଣା ଆମ୍ବୁଲାନ୍ସ',
              '୧୦୨ — ଜନନୀ ଏକ୍ସପ୍ରେସ୍: ଗର୍ଭବତୀ ମହିଳା ଓ ଶିଶୁଙ୍କ ପାଇଁ ମାଗଣା ପରିବହନ'
            ],
            hi: [
              '104 — राज्य स्वास्थ्य हेल्पलाइन: 24×7 चिकित्सा सलाह व शिकायत निवारण',
              '108 — आपातकालीन एम्बुलेंस: दुर्घटना व गंभीर स्थिति में मुफ्त एम्बुलेंस',
              '102 — जननी एक्सप्रेस: गर्भवती महिलाओं व नवजात शिशुओं के लिए मुफ्त परिवहन'
            ]
          }
        }
      ],
      source: 'Odisha State Health & Family Welfare Portal',
      followups: [
        'Explain Odisha health schemes like BSKY, Niramaya, Nidan, and Mamata Yojana.',
        'What are the symptoms and prevention steps for Dengue and Malaria?'
      ]
    },
    {
      id: 'typhoid_jaundice',
      urgent: false,
      keywords: [
        'typhoid', 'jaundice', 'hepatitis', 'yellow', 'eyes', 'contaminated', 'food',
        'ଟାଇଫଏଡ୍', 'କାମଳ', 'टाइफाइड', 'पीलिया'
      ],
      category: { en: 'Water & Food Safety', or: 'ଖାଦ୍ୟ ଓ ଜଳ ସୁରକ୍ଷା', hi: 'खाद्य एवं जल सुरक्षा' },
      title: {
        en: 'Typhoid & Jaundice (Hepatitis A/E) Awareness',
        or: 'ଟାଇଫଏଡ୍ ଓ କାମଳ (ଜଣ୍ଡିସ୍) ସଚେତନତା',
        hi: 'टाइफाइड और पीलिया (हेपेटाइटिस A/E) जागरूकता'
      },
      summary: {
        en: 'Typhoid and viral Hepatitis A/E spread through contaminated water and uncovered street food. Early medical testing and safe water prevent severe liver or intestinal complications.',
        or: 'ଦୂଷିତ ପାଣି ଓ ଖୋଲା ଖାଦ୍ୟ ଦ୍ୱାରା ଟାଇଫଏଡ୍ ଓ କାମଳ ରୋଗ ବ୍ୟାପେ। ଫୁଟା ପାଣି ପିଇବା ଓ ଡାକ୍ତରୀ ପରୀକ୍ଷା କରାଇବା ଅତ୍ୟନ୍ତ ଜରୁରୀ।',
        hi: 'दूषित पानी और खुले भोजन से टाइफाइड व पीलिया फैलता है। उबला पानी और समय पर जांच से गंभीर जटिलताओं से बचा जा सकता है।'
      },
      sections: [
        {
          heading: { en: 'Key Signs & Care', or: 'ଲକ୍ଷଣ ଓ ଯତ୍ନ', hi: 'लक्षण और देखभाल' },
          items: {
            en: [
              'Typhoid: Prolonged step-ladder fever, abdominal discomfort, weakness, loss of appetite',
              'Jaundice: Yellowish eyes/urine, nausea, fatigue, right upper abdominal pain',
              'Boil or chlorinate drinking water, wash fruits/vegetables thoroughly, and avoid unverified herbal remedies for jaundice'
            ],
            or: [
              'ଟାଇଫଏଡ୍: ଦୀର୍ଘଦିନ ଜ୍ୱର, ପେଟ ବ୍ୟଥା, ଦୁର୍ବଳତା ଓ ଭୋକ ନ ଲାଗିବା',
              'କାମଳ: ଆଖି ଓ ପରିସ୍ରା ହଳଦିଆ ହେବା, ବାନ୍ତି ଲାଗିବା ଓ ଦୁର୍ବଳତା',
              'ଫୁଟା କିମ୍ବା କ୍ଲୋରିନ୍ ଯୁକ୍ତ ପାଣି ପିଅନ୍ତୁ ଏବଂ ଜଣ୍ଡିସ୍ ପାଇଁ ଅପ୍ରମାଣିତ ଔଷଧ ଖାଆନ୍ତୁ ନାହିଁ'
            ],
            hi: [
              'टाइफाइड: लगातार बढ़ता बुखार, पेट दर्द, कमजोरी और भूख न लगना',
              'पीलिया: आंखें व पेशाब पीला होना, मतली, थकान',
              'उबला या क्लोरीनयुक्त पानी पिएं और पीलिया में बिना डॉक्टर की सलाह कोई दवा न लें'
            ]
          }
        }
      ],
      source: 'IDSP • Odisha Public Health Directorate',
      followups: [
        'How do I treat diarrhea and make ORS safely at home?',
        'What are 104 and 108 helpline numbers?'
      ]
    },
    {
      id: 'emergency_triage',
      urgent: true,
      keywords: [
        'chest pain', 'heart attack', 'breathless', 'difficulty breathing', 'not breathing',
        'unconscious', 'fainted', 'seizure', 'convulsion', 'snakebite', 'snake bite',
        'bleeding', 'poison', 'accident', 'stroke', 'ସାପ', 'ଅଚେତ', 'बेहोश', 'सांप'
      ],
      category: { en: 'URGENT TRIAGE', or: 'ଜରୁରୀକାଳୀନ ସତର୍କତା', hi: 'आपातकालीन सलाह' },
      title: {
        en: 'Immediate Emergency Medical Action Required',
        or: 'ତୁରନ୍ତ ଜରୁରୀକାଳୀନ ଚିକିତ୍ସା ଆବଶ୍ୟକ',
        hi: 'तत्काल आपातकालीन चिकित्सा सहायता आवश्यक'
      },
      summary: {
        en: 'Your message mentions potentially life-threatening symptoms (such as chest pain, breathing distress, unconsciousness, severe bleeding, or snakebite). Do not wait for chat guidance — call 108 Ambulance immediately or go to the nearest CHC / District Hospital.',
        or: 'ଆପଣଙ୍କ ବାର୍ତ୍ତାରେ ଗମ୍ଭୀର ଜରୁରୀକାଳୀନ ଲକ୍ଷଣ ଉଲ୍ଲେଖ ରହିଛି। ବିଳମ୍ବ ନକରି ତୁରନ୍ତ ୧୦୮ ଆମ୍ବୁଲାନ୍ସକୁ କଲ୍ କରନ୍ତୁ କିମ୍ବା ନିକଟସ୍ଥ CHC / ଜିଲ୍ଲା ମୁଖ୍ୟ ଚିକିତ୍ସାଳୟକୁ ଯାଆନ୍ତୁ।',
        hi: 'आपके संदेश में गंभीर आपातकालीन लक्षण (जैसे सीने में दर्द, सांस लेने में तकलीफ, बेहोशी या सांप काटना) शामिल हैं। बिना देर किए 108 एम्बुलेंस पर कॉल करें या नजदीकी अस्पताल जाएं।'
      },
      sections: [
        {
          heading: { en: 'While Waiting for 108 Ambulance', or: 'ଆମ୍ବୁଲାନ୍ସ ଆସିବା ପର୍ଯ୍ୟନ୍ତ', hi: 'एम्बुलेंस आने तक सावधानी' },
          items: {
            en: [
              'Keep the person calm, lying comfortably (or recovery position if unconscious and breathing)',
              'For snakebite: immobilize the bitten limb, keep the patient calm, DO NOT cut, suck, or tie tight tourniquets; rush for Anti-Snake Venom (ASV) at CHC/Hospital',
              'Call 108 (Ambulance) or 104 (Medical Helpline) right away'
            ],
            or: [
              'ରୋଗୀଙ୍କୁ ଶାନ୍ତ ରଖନ୍ତୁ ଏବଂ ଆରାମଦାୟକ ସ୍ଥିତିରେ ଶୁଆନ୍ତୁ',
              'ସାପ କାମୁଡ଼ିଲେ: କ୍ଷତ ସ୍ଥାନକୁ ହଲଚଲ କରନ୍ତୁ ନାହିଁ, କାଟନ୍ତୁ ନାହିଁ କିମ୍ବା ଟାଇଟ୍ ବାନ୍ଧନ୍ତୁ ନାହିଁ; ତୁରନ୍ତ CHC ରେ ASV ଇଞ୍ଜେକ୍ସନ୍ ପାଇଁ ନିଅନ୍ତୁ',
              'ତୁରନ୍ତ ୧୦୮ କିମ୍ବା ୧୦୪ କୁ ଫୋନ୍ କରନ୍ତୁ'
            ],
            hi: [
              'मरीज को शांत रखें और आरामदायक स्थिति में लिटाएं',
              'सांप काटने पर: काटे गए अंग को स्थिर रखें, चीरा न लगाएं या कसकर न बांधें; तुरंत CHC/अस्पताल में ASV के लिए ले जाएं',
              'तुरंत 108 या 104 पर कॉल करें'
            ]
          }
        }
      ],
      source: 'Emergency Medical Services • Government of Odisha (108 / 104)',
      followups: [
        'What are 104 and 108 helpline numbers?',
        'Explain Odisha health schemes like BSKY, Niramaya, Nidan, and Mamata Yojana.'
      ]
    }
  ];

  return {
    UI_STRINGS,
    WELCOME_PROMPTS,
    QUICK_CHIPS,
    EMERGENCY_TERMS,
    INTENTS
  };
})();
