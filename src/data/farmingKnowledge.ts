// Local agriculture knowledge base used by the ShetMitra assistant
// when no live AI endpoint is configured. All content is general
// educational information — not a substitute for professional advice.

export interface KnowledgeEntry {
  id: string;
  category: 'season' | 'crop' | 'soil' | 'irrigation' | 'disease' | 'scheme' | 'technique' | 'calculator' | 'general';
  keywords: string[];
  answerEn: string;
  answerMr: string;
  followUps?: string[];
}

export const knowledgeBase: KnowledgeEntry[] = [
  {
    id: 'season-current',
    category: 'season',
    keywords: ['season', 'kharif', 'rabi', 'current', 'now', 'suitable', 'पिक', 'हंगाम', 'खरीप', 'रब्बी', 'आत्ता'],
    answerEn:
      'In Maharashtra, the main seasons are Kharif (June-October, monsoon crops like soybean, maize, bajra, cotton), Rabi (November-March, wheat, gram, onion, tomato) and Summer (Feb-June, vegetables, sugarcane). The best crop depends on your soil, water availability and market. Tell me your district and land type for a suggestion.',
    answerMr:
      'महाराष्ट्रात मुख्य हंगाम आहेत: खरीप (जून-ऑक्टोबर, पावसाळी पिके — सोयाबीन, मका, बाजरी, कापूस), रब्बी (नोव्हेंबर-मार्च, गहू, हरभरा, कांदा, टोमॅटो) आणि उन्हाळा (फेब्रुवारी-जून, भाज्या, ऊस). तुमच्या माती व पाण्याच्या उपलब्धतेनुसार योग्य पिक निवडा. तुमचा जिल्हा व जमिनीचा प्रकार सांगा तर मदत करू.',
    followUps: ['Tell me about tomato cultivation.', 'What are the benefits of drip irrigation?', 'How should I prepare for the Rabi season?'],
  },
  {
    id: 'tomato',
    category: 'crop',
    keywords: ['tomato', 'टोमॅटो', 'टमॅटर'],
    answerEn:
      'Tomato (टोमॅटो) is a warm-season vegetable grown in both Kharif and Rabi. Key points: sow in June-July (Kharif) or Oct-Nov (Rabi) via nursery; transplant at 4-5 true leaves; use well-drained loamy soil pH 6.0-7.0; drip irrigation every 2-3 days in summer; watch for early blight, fruit borer and cracking in heavy rain. Full details are in our Smart Crop Guide.',
    answerMr:
      'टोमॅटो उबदार-हंगाम veggie आहे जे खरीप व रब्बी दोन्हीमध्ये होते. महत्त्वाचे: जून-जुलै (खरीप) किंवा ऑक्टो-नोव्हेंबर (रब्बी) मध्ये रोपायरी; ४-५ खरे पाने आल्यावर लावणी; निचरा-चिकट माती pH 6.0-7.0; उन्हाळ्यात २-३ दिवसांनी ड्रिप सिंचाई; लवकर करपा, फळ छेदक व पावसात फळ उफण — या समस्यांवर लक्ष ठेवा. संपूर्ण माहिती आमच्या Smart Crop Guide मध्ये आहे.',
    followUps: ['Which crops are suitable for the current season?', 'How can I improve soil health?', 'What are common crop diseases?'],
  },
  {
    id: 'onion',
    category: 'crop',
    keywords: ['onion', 'कांदा', 'प्याज'],
    answerEn:
      'Onion (कांदा) is mainly a Rabi crop in Maharashtra. Sow nursery Oct-Nov, transplant Jan-Feb. Needs cool weather (15-25°C) and short days for bulb formation. Light irrigation every 7-10 days; stop 15 days before harvest (March-April). Watch for thrips, purple blotch and neck rot in storage.',
    answerMr:
      'कांदा मुख्यतः रब्बी पिक आहे. रोपायरी ऑक्टो-नोव्हेंबर, लावणी जाने-फेब्रुवारी. थंड हवामान व लहान दिवस आवश्यक. दर ७-१० दिवसांत हलकी सिंचाई; कापणीपूर्वी १५ दिवस आधी बंद करा (मार्च-एप्रिल). थ्रिप्स, जांभळा ठिपका व साठवणीत ग्रीवा सड — या समस्या लक्षात ठेवा.',
    followUps: ['Tell me about tomato cultivation.', 'How can I calculate seed requirements?', 'What are the benefits of drip irrigation?'],
  },
  {
    id: 'grapes',
    category: 'crop',
    keywords: ['grape', 'द्राक्ष', 'बेर', 'वाइन'],
    answerEn:
      'Grapes (द्राक्षे) thrive in hot dry summers with cool winters — ideal for Sangamner-Nashik region. Plant Dec-Jan, prune in winter, harvest 140-160 days after pruning. Drip irrigation is essential; watch for downy/powdery mildew and bird damage. Open canopy training improves quality.',
    answerMr:
      'द्राक्षे उघड्या उन्हाळी व थंडी हिवाळ्यात चांगली होतात — संगमनेर-नाशिक भागासाठी योग्य. डिसें-जाने लावणी, हिवाळ्यात छाटणी, छाटणीनंतर १४०-१६० दिवसांत कापणी. ड्रिप सिंचाई आवश्यक; डाऊनी/पावसाळी करपा व पक्ष्यांचा उपद्रव लक्षात ठेवा.',
    followUps: ['Tell me about tomato cultivation.', 'How can I improve soil health?', 'What are common crop diseases?'],
  },
  {
    id: 'soil-health',
    category: 'soil',
    keywords: ['soil', '\u092E\u093E\u0924\u0940', '\u092E\u093E\u0924\u0940\u091A\u093E', 'fertil', '\u0916\u0924', 'manure', 'compost'],
    answerEn:
      'Soil health basics: (1) Get a free Soil Health Card test every 2-3 years — it recommends fertiliser doses per crop. (2) Add 2-4 tonnes/acre of well-decomposed FYM or compost yearly. (3) Rotate cereals with legumes (gram, soybean) to fix nitrogen. (4) Avoid waterlogging; ensure drainage. (5) Mulch to conserve moisture and cool roots.',
    answerMr:
      'माती आरोग्यासाठी: (१) दर २-३ वर्षांनी मोफत माती आरोग्य कार्ड तपासणी करवा — त्यात पिकानुसार खत शिफारस मिळते. (२) दरवर्षी २-४ टन/एकर चांगला विघटित गोमूट किंवा कंपोस्ट घाला. (३) धान्यांनंतर डाळी (हरभरा, सोयाबीन) फेरीत पेरा — नायट्रोजन नैसर्गिकरीत्या वाढतो. (४) पाणी साचू देऊ नका. (५) mulch ने ओलावा व थंडक टिकवा.',
    followUps: ['What are the benefits of drip irrigation?', 'How should I prepare for the Rabi season?', 'Tell me about government schemes for farmers.'],
  },
  {
    id: 'drip',
    category: 'irrigation',
    keywords: ['drip', 'irrigation', '\u0938\u093F\u0902\u091A\u093E\u0908', '\u092A\u093E\u0923\u0940', 'water', 'micro', 'sprinkler'],
    answerEn:
      'Drip irrigation delivers water directly to plant roots through pipes and emitters — saving 30-60% water vs flood irrigation. Benefits: less weed growth, lower labour, fertigation (fertiliser through water), and better yield. PMKSY offers 55-90% subsidy. Ideal for vegetables, fruits and row crops.',
    answerMr:
      'ड्रिप सिंचाई पाईप व emitters द्वारे थेट मुळांकडे पाणी पोहोचवते — पाण्यात ३०-६०% बचत. फायदे: कमी तण, कमी मजुरी, fertigation (पाण्याद्वारे खत), चांगले उत्पादन. PMKSY मध्ये ५५-९०% अनुदान. भाज्या, फळे व रांग पिकांसाठी योग्य.',
    followUps: ['How can I improve soil health?', 'How can I calculate seed requirements?', 'What are common crop diseases?'],
  },
  {
    id: 'schemes',
    category: 'scheme',
    keywords: ['scheme', 'योजना', 'pm-kisan', 'kisan', 'pmfby', 'kcc', 'subsidy', 'अनुदान', 'विमा'],
    answerEn:
      'Key schemes for Maharashtra farmers: (1) PM-KISAN — ₹6,000/year income support in 3 instalments. (2) PMFBY — crop insurance at low premium (2% kharif, 1.5% rabi). (3) Kisan Credit Card — credit up to ₹3 lakh at ~4% interest. (4) Soil Health Card — free soil testing every 3 years. (5) PMKSY — 55-90% subsidy on drip irrigation. Visit our Government Schemes page for details and official links.',
    answerMr:
      'महाराष्ट्रातील मुख्य योजना: (१) PM-KISAN — वर्षाला ₹६,००० तीन हप्त्यांत. (२) PMFBY — कमी premium पीक विमा (खरीप २%, रब्बी १.५%). (३) KCC — ~४% व्याजाने ₹३ लाखांपर्यंत कर्ज. (४) माती आरोग्य कार्ड — दर ३ वर्षांनी मोफत माती चाचणी. (५) PMKSY — ड्रिप सिंचाईवर ५५-९०% अनुदान. सविस्तर माहितीसाठी आमचे Government Schemes पान पाहा.',
    followUps: ['Which crops are suitable for the current season?', 'How should I prepare for the Rabi season?', 'How can I improve soil health?'],
  },
  {
    id: 'disease',
    category: 'disease',
    keywords: ['disease', '\u0930\u094B\u0917', '\u092A\u0940\u0915', '\u092A\u093E\u0928\u0920\u093E', 'blight', 'rot', 'wilt', 'mildew'],
    answerEn:
      'Common crop diseases include early blight, leaf spot, wilt, powdery/downy mildew and various rots. General advice: use certified seeds, crop rotation, field sanitation, and balanced fertilisation. For serious outbreaks, do NOT guess — consult your Krishi Vigyan Kendra (KVK) or district agriculture officer for diagnosis and safe treatment. I cannot provide pesticide dosages.',
    answerMr:
      'सामान्य पिकांचे रोग: लवकर करपा, पान ठिपके, कोमेज, पावसाळी/डाऊनी करपा व सड. सामान्य सल्ला: प्रमाणित बियाणे, पीक फेरी, शेत स्वच्छता व संतुलित खतांचे व्यवस्थापन. गंभीर प्रसार साठी KVK किंवा जिल्हा कृषी अधिकारी यांच्याशी संपर्क साधा. मी कीटकनाशक डोस देऊ शकत नाही.',
    followUps: ['Tell me about tomato cultivation.', 'How can I improve soil health?', 'How should I prepare for the Rabi season?'],
  },
  {
    id: 'rabi-prep',
    category: 'season',
    keywords: ['rabi', 'prepar', 'हिवाळा', 'तयारी', 'winter'],
    answerEn:
      'Rabi season (Nov-Mar) preparation: (1) Soil test & add FYM/compost. (2) Choose wheat, gram, onion or tomato based on soil. (3) Book certified seeds early (Oct-Nov). (4) Plan irrigation — 5-6 waterings for wheat. (5) Check drip irrigation before sowing. (6) Enrol in PMFBY crop insurance.',
    answerMr:
      'रब्बी हंगाम (नोव्हेंबर-मार्च) तयारी: (१) माती चाचणी व गोमूट/कंपोस्ट. (२) मातीप्रमाणे गहू, हरभरा, कांदा किंवा टोमॅटो निवडा. (३) प्रमाणित बियाण्यांची लवकर ऑर्डर (ऑक्टो-नोव्हेंबर). (४) सिंचाई नियोजन — गहूसाठी ५-६ पाण्याची. (५) पेरणीपूर्वी ड्रिप तपासा. (६) PMFBY पीक विम्यात नोंदणी करा.',
    followUps: ['Which crops are suitable for the current season?', 'Tell me about government schemes for farmers.', 'How can I calculate seed requirements?'],
  },
  {
    id: 'seed-calc',
    category: 'calculator',
    keywords: ['seed', 'बियाणे', 'calculate', 'बीज', 'गणना', 'नग', 'amount'],
    answerEn:
      'Seed requirement formula: Area (acre) × Seed rate (kg/acre) = Total seed (kg). Example: 2 acres tomato at 200 g/acre ≈ 0.4 kg — but most farmers buy tomato seed by grams/lakh seeds. For wheat: 40 kg/acre. Use our Farming Calculator page for exact estimates — select crop, enter area and it computes seed, water and cost automatically.',
    answerMr:
      'बियाणे गणना सूत्र: क्षेत्रफळ (एकर) × बियाणे प्रमाण (किग्रॅ/एकर) = एकूण बियाणे (किग्रॅ). उदाहरण: २ एकर टोमॅटो × २०० ग्रॅ/एकर ≈ ०.४ किग्रॅ. गहूसाठी ४० किग्रॅ/एकर. अचूक अंदाजासाठी आमचे Farming Calculator पान वापरा — पिक निवडा, क्षेत्रफळ टाका आणि बियाणे, पाणी व खर्च आपोआप काढा.',
    followUps: ['Which crops are suitable for the current season?', 'Tell me about tomato cultivation.', 'How can I improve soil health?'],
  },
  {
    id: 'greeting',
    category: 'general',
    keywords: ['hello', 'hi', 'namaskar', 'नमस्कार', 'सुप्रभात', 'शुभ', 'morning', 'evening'],
    answerEn:
      'Namaskar! I am ShetMitra AI, your farming information assistant. I can help with crop information, seasonal advice, weather awareness, government schemes and farming calculators. What would you like to know today?',
    answerMr:
      'नमस्कार! मी ShetMitra AI, तुमचा शेती माहिती सहाय्यक. पिक माहिती, हंगाम सल्ला, हवामान, सरकारी योजना व शेती कॅल्क्युलेटरमध्ये मदत करू शकतो. आज काय जाणून घ्यायचे आहे?',
    followUps: ['Which crops are suitable for the current season?', 'Tell me about tomato cultivation.', 'Tell me about government schemes for farmers.'],
  },
];

export const welcomeMessage = {
  en: 'Namaskar! Welcome to ShetMitra AI.\n\nI am your farming information assistant. I can help you explore crop information, seasonal farming, weather awareness, government schemes and agricultural resources.\n\nHow can I help you today?',
  mr: 'नमस्कार! ShetMitra AI मध्ये आपले स्वागत.\n\nमी तुमचा शेती माहिती सहाय्यक आहे. पिक माहिती, हंगामी शेती, हवामान, सरकारी योजना व कृषी संसाधने यांबद्दल मदत करू शकतो.\n\nआज मी कशी मदत करू?',
};

export const suggestedQuestions = {
  en: [
    'Which crops are suitable for the current season?',
    'Tell me about tomato cultivation.',
    'How can I improve soil health?',
    'What are the benefits of drip irrigation?',
    'Tell me about government schemes for farmers.',
    'How should I prepare for the Rabi season?',
    'What are common crop diseases?',
    'How can I calculate seed requirements?',
  ],
  mr: [
    'सध्याच्या हंगामासाठी कोणती पिके योग्य आहेत?',
    'टोमॅटो शेतीबद्दल सांगा.',
    'मातीचा आरोग्य कसा सुधारावा?',
    'ड्रिप सिंचाईचे फायदे काय आहेत?',
    'शेतकऱ्यांसाठी सरकारी योजना सांगा.',
    'रब्बी हंगामासाठी तयारी कशी करावी?',
    'सामान्य पिकांचे रोग कोणते?',
    'बियाण्याची गरज कशी मोजावी?',
  ],
};

export const fallbackMessage = {
  en: 'I could not find a specific answer for that. I am a local knowledge-based assistant covering crops, soil, irrigation, schemes and farming basics. For crop diseases or chemical advice, please consult your Krishi Vigyan Kendra or agriculture officer. Try one of the suggested questions!',
  mr: 'त्या प्रश्नाचे उत्तर माझ्या स्थानिक knowledge base मध्ये सापडले नाही. मी पिके, माती, सिंचाई, योजना व मूलभूत शेतीबद्दल माहिती देऊ शकतो. पिकांच्या रोगांसाठी KVK किंवा कृषी अधिकारी यांच्याशी संपर्क साधा. सुचवलेल्या प्रश्नांपैकी एक प्रयत्न करा!',
};
