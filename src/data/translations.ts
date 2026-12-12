import { Language } from '../types';

export interface TranslationDictionary {
  brandName: string;
  navOverview: string;
  navCrops: string;
  navCalculator: string;
  navHealth: string;
  navSchemes: string;
  heroEyebrow: string;
  heroTitle: string;
  heroSubtitle: string;
  heroPrimaryCta: string;
  heroSecondaryCta: string;
  advisoryBanner: string;
  districtLabel: string;
  weatherHeading: string;
  weatherRefresh: string;
  weatherLoading: string;
  weatherError: string;
  weatherRetry: string;
  tempFeelsLike: string;
  humidity: string;
  windSpeed: string;
  rainChance: string;
  forecast5Day: string;
  fieldAdvisoryTitle: string;
  advisorySprayOk: string;
  advisorySprayWindy: string;
  advisorySprayRain: string;
  advisoryIrrigateSkip: string;
  advisoryIrrigateNormal: string;
  quickToolsHeading: string;
  quickCropDesc: string;
  quickCalcDesc: string;
  quickHealthDesc: string;
  quickSchemesDesc: string;
  openTool: string;
  // Crop Recommendation
  cropsTitle: string;
  cropsSubtitle: string;
  selectSeason: string;
  selectSoil: string;
  selectIrrigation: string;
  seasonKharif: string;
  seasonRabi: string;
  seasonZaid: string;
  soilAlluvial: string;
  soilClay: string;
  soilSandyLoam: string;
  soilBlackRegur: string;
  irrAssured: string;
  irrLimited: string;
  irrRainfed: string;
  landAreaLabel: string;
  recommendedCropsHeading: string;
  matchBest: string;
  matchModerate: string;
  sowingWindowLabel: string;
  durationLabel: string;
  seedNeededLabel: string;
  waterNeedLabel: string;
  expectedYieldLabel: string;
  estimateCostForCrop: string;
  noCropMatches: string;
  // Cost Calculator
  calcTitle: string;
  calcSubtitle: string;
  calcCropSelect: string;
  calcAreaInput: string;
  calcUnitLabel: string;
  unitAcre: string;
  unitBigha: string;
  unitKattha: string;
  unitConversionHint: string;
  calcLoadPreset: string;
  calcReset: string;
  costLandPrep: string;
  costSeeds: string;
  costFertilizer: string;
  costIrrigation: string;
  costProtection: string;
  costLabor: string;
  expectedYieldInput: string;
  marketRateInput: string;
  summaryTotalCost: string;
  summaryCostPerUnit: string;
  summaryEstRevenue: string;
  summaryEstMargin: string;
  saveEstimateBtn: string;
  savedEstimatesTitle: string;
  noSavedEstimates: string;
  deleteEstimate: string;
  // Crop Health & AI Diagnosis + Assistant
  healthTitle: string;
  healthSubtitle: string;
  tabPhotoDiagnosis: string;
  tabDiseaseLibrary: string;
  tabKrishiAssistant: string;
  uploadPhotoPrompt: string;
  uploadPhotoHint: string;
  choosePhotoBtn: string;
  removePhotoBtn: string;
  cropNameOptional: string;
  symptomsInputLabel: string;
  symptomsPlaceholder: string;
  analyzeCropBtn: string;
  analyzingLabel: string;
  diagnosisResultTitle: string;
  observationsLabel: string;
  organicStepsLabel: string;
  chemicalGuidanceLabel: string;
  preventionTipsLabel: string;
  librarySearchPlaceholder: string;
  librarySymptoms: string;
  libraryPrevention: string;
  libraryManagement: string;
  assistantIntro: string;
  assistantPlaceholder: string;
  assistantSend: string;
  assistantThinking: string;
  quickQuestion1: string;
  quickQuestion2: string;
  quickQuestion3: string;
  // Schemes
  schemesTitle: string;
  schemesSubtitle: string;
  schemesSearchPlaceholder: string;
  filterAll: string;
  filterCentral: string;
  filterBihar: string;
  filterIncome: string;
  filterInsurance: string;
  filterCredit: string;
  filterInputs: string;
  schemeBenefitLabel: string;
  schemeEligibilityLabel: string;
  schemeDocsLabel: string;
  schemeVisitPortal: string;
  noSchemesFound: string;
  // Footer
  footerNote: string;
  footerTeam: string;
}

export const TRANSLATIONS: Record<Language, TranslationDictionary> = {
  en: {
    brandName: 'The Digital Krishi Sahayak',
    navOverview: 'Overview',
    navCrops: 'Crop Advisor',
    navCalculator: 'Cost Calculator',
    navHealth: 'Crop Health',
    navSchemes: 'Schemes',
    heroEyebrow: 'Rural Farming Decision Support · Bihar, Jharkhand & West Bengal',
    heroTitle: 'Clear crop, weather, and cost guidance in your language',
    heroSubtitle:
      'Access local weather forecasts, soil-based crop recommendations, cultivation cost estimates, crop problem diagnosis, and official government scheme links in one lightweight platform.',
    heroPrimaryCta: 'Find Suitable Crops',
    heroSecondaryCta: 'Calculate Farming Cost',
    advisoryBanner:
      'Informational support tool: Recommendations assist planning and do not replace advice from your local Krishi Vigyan Kendra (KVK) or agricultural officer.',
    districtLabel: 'Selected District',
    weatherHeading: 'Local Weather & Field Advisory',
    weatherRefresh: 'Refresh',
    weatherLoading: 'Loading local weather forecast...',
    weatherError: 'Could not load live weather forecast right now.',
    weatherRetry: 'Retry',
    tempFeelsLike: 'Feels like',
    humidity: 'Humidity',
    windSpeed: 'Wind',
    rainChance: 'Rain Prob.',
    forecast5Day: '5-Day Outlook',
    fieldAdvisoryTitle: 'Today’s Field Guidance',
    advisorySprayOk: 'Wind and rain are low today — suitable window for foliar spraying or top-dressing.',
    advisorySprayWindy: 'High wind today — avoid pesticide spraying to prevent chemical drift.',
    advisorySprayRain: 'High rain chance — postpone fertilizer top-dressing and spraying to avoid runoff.',
    advisoryIrrigateSkip: 'Rainfall expected — hold irrigation for 24–48 hours and check field drainage.',
    advisoryIrrigateNormal: 'Dry conditions — inspect soil moisture at root depth before scheduling irrigation.',
    quickToolsHeading: 'Essential Farming Tools',
    quickCropDesc: 'Match crops to your soil type, season, water access, and district.',
    quickCalcDesc: 'Estimate seed, fertilizer, irrigation, and labor expenses in Bigha, Kattha, or Acre.',
    quickHealthDesc: 'Upload a crop leaf photo for AI diagnosis, browse disease guides, or ask Krishi Mitra.',
    quickSchemesDesc: 'Verified eligibility, benefits, and official portal links for Central & Bihar schemes.',
    openTool: 'Open Tool',
    cropsTitle: 'Rule-Based Crop Advisor',
    cropsSubtitle: 'Select your season, soil type, and irrigation availability to view suitable crops for your area.',
    selectSeason: 'Cropping Season',
    selectSoil: 'Soil Type',
    selectIrrigation: 'Water / Irrigation Access',
    seasonKharif: 'Kharif (Jun–Oct)',
    seasonRabi: 'Rabi (Nov–Mar)',
    seasonZaid: 'Zaid (Mar–Jun)',
    soilAlluvial: 'Alluvial / Dohar',
    soilClay: 'Clay / Kewal',
    soilSandyLoam: 'Sandy Loam / Balui',
    soilBlackRegur: 'Black / Heavy Loam',
    irrAssured: 'Assured (Canal / Borewell)',
    irrLimited: 'Limited / Seasonal',
    irrRainfed: 'Rainfed Only',
    landAreaLabel: 'Plot Size (Acres)',
    recommendedCropsHeading: 'Suitable Crops for Your Conditions',
    matchBest: 'Strong Match',
    matchModerate: 'Suitable with Care',
    sowingWindowLabel: 'Sowing Window',
    durationLabel: 'Duration',
    seedNeededLabel: 'Seed Estimate',
    waterNeedLabel: 'Water Need',
    expectedYieldLabel: 'Typical Yield',
    estimateCostForCrop: 'Estimate Cost',
    noCropMatches: 'No exact matches for this combination. Try switching irrigation access or season.',
    calcTitle: 'Farming Cost & Margin Calculator',
    calcSubtitle: 'Plan cultivation expenses across Bigha, Kattha, or Acre using local Bihar conversion standards.',
    calcCropSelect: 'Select Crop',
    calcAreaInput: 'Cultivated Area',
    calcUnitLabel: 'Land Unit',
    unitAcre: 'Acre',
    unitBigha: 'Bigha (Bihar)',
    unitKattha: 'Kattha',
    unitConversionHint: '1 Acre ≈ 1.60 Bihar Bigha · 1 Bigha = 20 Kattha',
    calcLoadPreset: 'Load Typical Cost',
    calcReset: 'Clear to Zero',
    costLandPrep: 'Land Prep & Ploughing (₹)',
    costSeeds: 'Seeds / Nursery (₹)',
    costFertilizer: 'Fertilizers & Manure (₹)',
    costIrrigation: 'Irrigation / Diesel / Power (₹)',
    costProtection: 'Crop Protection / Bio-inputs (₹)',
    costLabor: 'Labor (Sowing, Weeding, Harvest) (₹)',
    expectedYieldInput: 'Expected Yield (Quintals total)',
    marketRateInput: 'Expected Rate / MSP (₹ per Quintal)',
    summaryTotalCost: 'Total Estimated Cost',
    summaryCostPerUnit: 'Cost per Selected Unit',
    summaryEstRevenue: 'Estimated Gross Value',
    summaryEstMargin: 'Estimated Net Margin',
    saveEstimateBtn: 'Save Calculation',
    savedEstimatesTitle: 'Saved Estimates on This Device',
    noSavedEstimates: 'No saved calculations yet. Adjust costs above and click Save Calculation.',
    deleteEstimate: 'Remove',
    healthTitle: 'Crop Health, Disease Guide & Krishi AI',
    healthSubtitle: 'Identify leaf problems from photos, study common Bihar crop diseases, or ask questions in your language.',
    tabPhotoDiagnosis: 'Photo Disease Check',
    tabDiseaseLibrary: 'Common Crop Problems',
    tabKrishiAssistant: 'Ask Krishi Mitra AI',
    uploadPhotoPrompt: 'Upload or take a photo of the affected leaf or crop',
    uploadPhotoHint: 'JPEG, PNG or WebP up to 5 MB. Clear daylight photos work best.',
    choosePhotoBtn: 'Select Leaf Photo',
    removePhotoBtn: 'Remove Photo',
    cropNameOptional: 'Crop Name (optional)',
    symptomsInputLabel: 'Describe Symptoms (or add notes)',
    symptomsPlaceholder: 'Example: Yellow-brown spots on paddy leaves spreading from tips after recent rain...',
    analyzeCropBtn: 'Analyze Crop Issue',
    analyzingLabel: 'Analyzing photo and symptoms...',
    diagnosisResultTitle: 'Preliminary Assessment',
    observationsLabel: 'Observed Indicators',
    organicStepsLabel: 'Immediate Cultural & Organic Steps',
    chemicalGuidanceLabel: 'Treatment Options (Verify with KVK)',
    preventionTipsLabel: 'Prevention for Remaining Plot',
    librarySearchPlaceholder: 'Search by crop or disease (e.g. Paddy, Rust, Potato)...',
    librarySymptoms: 'Visible Symptoms',
    libraryPrevention: 'Preventive Steps',
    libraryManagement: 'Recommended Management',
    assistantIntro:
      'Ask Krishi Mitra any practical question about crop selection, sowing, fertilizers, weather care, or government schemes.',
    assistantPlaceholder: 'Type your farming question here...',
    assistantSend: 'Send',
    assistantThinking: 'Preparing answer...',
    quickQuestion1: 'Which paddy variety suits Munger alluvial soil for Kharif?',
    quickQuestion2: 'How can I reduce wheat cultivation cost per bigha?',
    quickQuestion3: 'What documents are needed for Bihar Rajya Fasal Sahayata Yojana?',
    schemesTitle: 'Government Farming Schemes Directory',
    schemesSubtitle: 'Reliable summaries of Central and Bihar State farmer schemes with direct links to official portals.',
    schemesSearchPlaceholder: 'Search schemes by name, benefit, or document...',
    filterAll: 'All Schemes',
    filterCentral: 'Central Govt',
    filterBihar: 'Bihar State',
    filterIncome: 'Income Support',
    filterInsurance: 'Crop Insurance',
    filterCredit: 'Credit & Loans',
    filterInputs: 'Inputs & Soil',
    schemeBenefitLabel: 'Key Benefit',
    schemeEligibilityLabel: 'Who Can Apply',
    schemeDocsLabel: 'Required Documents',
    schemeVisitPortal: 'Official Portal',
    noSchemesFound: 'No schemes match your current filter or search query.',
    footerNote:
      'The Digital Krishi Sahayak provides educational and planning support. Always verify scheme deadlines and chemical dosages with official portals or your local Krishi Vigyan Kendra.',
    footerTeam: 'Developed for rural farmers in Munger & Bihar · Seva First Innovation Challenge Initiative',
  },
  hi: {
    brandName: 'द डिजिटल कृषि सहायक',
    navOverview: 'मुख्य पृष्ठ',
    navCrops: 'फसल सलाहकार',
    navCalculator: 'लागत कैलकुलेटर',
    navHealth: 'फसल स्वास्थ्य',
    navSchemes: 'सरकारी योजनाएं',
    heroEyebrow: 'ग्रामीण कृषि निर्णय सहायता · बिहार, झारखंड और पश्चिम बंगाल',
    heroTitle: 'अपनी भाषा में सही फसल, मौसम और खेती लागत की जानकारी',
    heroSubtitle:
      'स्थानीय मौसम पूर्वानुमान, मिट्टी व मौसम के अनुसार फसल सुझाव, खेती की लागत का हिसाब, फसल रोग पहचान और सरकारी योजनाओं के आधिकारिक लिंक एक सरल मंच पर।',
    heroPrimaryCta: 'उपयुक्त फसल चुनें',
    heroSecondaryCta: 'खेती लागत जोड़ें',
    advisoryBanner:
      'सूचना सहायता मंच: ये सुझाव खेती की योजना बनाने में मदद करते हैं और आपके नजदीकी कृषि विज्ञान केंद्र (KVK) या कृषि अधिकारी की सलाह का स्थान नहीं लेते।',
    districtLabel: 'चयनित जिला',
    weatherHeading: 'स्थानीय मौसम और खेत सलाह',
    weatherRefresh: 'ताज़ा करें',
    weatherLoading: 'मौसम की जानकारी लोड हो रही है...',
    weatherError: 'अभी मौसम पूर्वानुमान लोड नहीं हो सका।',
    weatherRetry: 'पुनः प्रयास करें',
    tempFeelsLike: 'महसूस तापमान',
    humidity: 'नमी',
    windSpeed: 'हवा की गति',
    rainChance: 'बारिश संभावना',
    forecast5Day: 'आगामी 5 दिनों का मौसम',
    fieldAdvisoryTitle: 'आज की खेत सलाह',
    advisorySprayOk: 'आज हवा और बारिश कम है — छिड़काव या उर्वरक डालने के लिए समय अनुकूल है।',
    advisorySprayWindy: 'आज तेज हवा चल रही है — दवा का छिड़काव टालें ताकि दवा उड़ न जाए।',
    advisorySprayRain: 'बारिश की संभावना अधिक है — खाद डालना और छिड़काव फिलहाल रोकें।',
    advisoryIrrigateSkip: 'बारिश की संभावना है — 24–48 घंटे सिंचाई रोकें और जल निकासी जांचें।',
    advisoryIrrigateNormal: 'मौसम शुष्क है — सिंचाई से पहले जड़ क्षेत्र की मिट्टी में नमी जांच लें।',
    quickToolsHeading: 'मुख्य कृषि उपकरण',
    quickCropDesc: 'अपनी मिट्टी, मौसम, सिंचाई और जिले के अनुसार सही फसल का चुनाव करें।',
    quickCalcDesc: 'बीघा, कट्ठा या एकड़ में बीज, खाद, सिंचाई और मजदूरी का पूरा खर्च निकालें।',
    quickHealthDesc: 'पत्ती की फोटो से रोग पहचानें, सामान्य फसल समस्याएं पढ़ें या कृषि मित्र से पूछें।',
    quickSchemesDesc: 'केंद्र और बिहार सरकार की योजनाओं की पात्रता, लाभ और आधिकारिक वेबसाइट लिंक।',
    openTool: 'खोलें',
    cropsTitle: 'फसल चयन सलाहकार',
    cropsSubtitle: 'अपने खेत का मौसम, मिट्टी का प्रकार और सिंचाई सुविधा चुनकर उपयुक्त फसलें देखें।',
    selectSeason: 'फसल का मौसम',
    selectSoil: 'मिट्टी का प्रकार',
    selectIrrigation: 'सिंचाई की सुविधा',
    seasonKharif: 'खरीफ (जून–अक्टूबर)',
    seasonRabi: 'रबी (नवंबर–मार्च)',
    seasonZaid: 'जायद (मार्च–जून)',
    soilAlluvial: 'दोमट / जलोढ़ मिट्टी',
    soilClay: 'केवाल / चिकनी मिट्टी',
    soilSandyLoam: 'बलुई दोमट मिट्टी',
    soilBlackRegur: 'काली / भारी मिट्टी',
    irrAssured: 'सुनिश्चित (नहर / बोरवेल)',
    irrLimited: 'सीमित / मौसमी सिंचाई',
    irrRainfed: 'केवल वर्षा आधारित',
    landAreaLabel: 'खेत का क्षेत्रफल (एकड़)',
    recommendedCropsHeading: 'आपकी स्थिति के लिए उपयुक्त फसलें',
    matchBest: 'सर्वोत्तम उपयुक्त',
    matchModerate: 'सावधानी के साथ उपयुक्त',
    sowingWindowLabel: 'बुवाई का समय',
    durationLabel: 'फसल अवधि',
    seedNeededLabel: 'अनुमानित बीज',
    waterNeedLabel: 'पानी की जरूरत',
    expectedYieldLabel: 'अनुमानित उपज',
    estimateCostForCrop: 'लागत जोड़ें',
    noCropMatches: 'इस चयन के लिए सटीक मिलान नहीं मिला। कृपया सिंचाई या मौसम बदलकर देखें।',
    calcTitle: 'खेती लागत और मुनाफा कैलकुलेटर',
    calcSubtitle: 'बिहार के मानक बीघा, कट्ठा या एकड़ के अनुसार अपनी खेती की कुल लागत का अनुमान लगाएं।',
    calcCropSelect: 'फसल चुनें',
    calcAreaInput: 'खेती का रकबा',
    calcUnitLabel: 'भूमि की इकाई',
    unitAcre: 'एकड़',
    unitBigha: 'बीघा (बिहार)',
    unitKattha: 'कट्ठा',
    unitConversionHint: '1 एकड़ ≈ 1.60 बिहार बीघा · 1 बीघा = 20 कट्ठा',
    calcLoadPreset: 'सामान्य खर्च भरें',
    calcReset: 'शून्य करें',
    costLandPrep: 'खेत तैयारी व जुताई (₹)',
    costSeeds: 'बीज / नर्सरी (₹)',
    costFertilizer: 'खाद व जैविक उर्वरक (₹)',
    costIrrigation: 'सिंचाई / डीजल / बिजली (₹)',
    costProtection: 'रोग-कीट नियंत्रण (₹)',
    costLabor: 'मजदूरी (बुवाई, निराई, कटाई) (₹)',
    expectedYieldInput: 'अनुमानित कुल उपज (क्विंटल)',
    marketRateInput: 'अनुमानित मंडी भाव / MSP (₹ प्रति क्विंटल)',
    summaryTotalCost: 'कुल अनुमानित लागत',
    summaryCostPerUnit: 'प्रति इकाई लागत',
    summaryEstRevenue: 'अनुमानित कुल बिक्री मूल्य',
    summaryEstMargin: 'अनुमानित शुद्ध बचत',
    saveEstimateBtn: 'हिसाब सुरक्षित करें',
    savedEstimatesTitle: 'इस फोन में सुरक्षित किए गए हिसाब',
    noSavedEstimates: 'अभी कोई हिसाब सुरक्षित नहीं है। ऊपर खर्च जोड़कर सुरक्षित करें दबाएं।',
    deleteEstimate: 'हटाएं',
    healthTitle: 'फसल स्वास्थ्य, रोग गाइड और कृषि मित्र AI',
    healthSubtitle: 'प्रभावित पत्ती की फोटो अपलोड कर जांच करें, सामान्य रोगों की जानकारी पढ़ें या सवाल पूछें।',
    tabPhotoDiagnosis: 'फोटो से रोग जांच',
    tabDiseaseLibrary: 'प्रमुख फसल समस्याएं',
    tabKrishiAssistant: 'कृषि मित्र AI से पूछें',
    uploadPhotoPrompt: 'प्रभावित पत्ती या फसल की साफ फोटो अपलोड करें',
    uploadPhotoHint: 'JPEG, PNG या WebP (5 MB तक)। दिन की रोशनी में ली गई साफ फोटो बेहतर परिणाम देती है।',
    choosePhotoBtn: 'फोटो चुनें',
    removePhotoBtn: 'फोटो हटाएं',
    cropNameOptional: 'फसल का नाम (वैकल्पिक)',
    symptomsInputLabel: 'लक्षण लिखें (या फोटो के साथ जानकारी जोड़ें)',
    symptomsPlaceholder: 'उदाहरण: धान की पत्तियों पर बारिश के बाद पीले-भूरे धब्बे फैल रहे हैं...',
    analyzeCropBtn: 'फसल समस्या की जांच करें',
    analyzingLabel: 'फोटो और लक्षणों की जांच हो रही है...',
    diagnosisResultTitle: 'प्रारंभिक जांच परिणाम',
    observationsLabel: 'दिखाई देने वाले लक्षण',
    organicStepsLabel: 'तुरंत करने योग्य जैविक और खेत उपाय',
    chemicalGuidanceLabel: 'उपचार विकल्प (KVK से पुष्टि करें)',
    preventionTipsLabel: 'बचाव के अगले कदम',
    librarySearchPlaceholder: 'फसल या रोग का नाम लिखकर खोजें (जैसे: धान, गेहूं, आलू)...',
    librarySymptoms: 'प्रमुख लक्षण',
    libraryPrevention: 'रोकथाम के उपाय',
    libraryManagement: 'नियंत्रण और उपचार',
    assistantIntro:
      'बीज, बुवाई समय, खाद, सिंचाई, मौसम सावधानी या सरकारी योजनाओं के बारे में अपना सवाल पूछें।',
    assistantPlaceholder: 'खेती से जुड़ा अपना सवाल लिखें...',
    assistantSend: 'भेजें',
    assistantThinking: 'उत्तर तैयार हो रहा है...',
    quickQuestion1: 'मुंगेर की दोमट मिट्टी में खरीफ के लिए कौन सी धान अच्छी रहेगी?',
    quickQuestion2: 'एक बीघा गेहूं की खेती की लागत कैसे कम करें?',
    quickQuestion3: 'बिहार राज्य फसल सहायता योजना के लिए कौन से कागजात चाहिए?',
    schemesTitle: 'सरकारी कृषि योजना निर्देशिका',
    schemesSubtitle: 'केंद्र और बिहार राज्य की प्रमुख किसान योजनाओं की सरल जानकारी और आधिकारिक पोर्टल लिंक।',
    schemesSearchPlaceholder: 'योजना का नाम, लाभ या कागजात खोजें...',
    filterAll: 'सभी योजनाएं',
    filterCentral: 'केंद्र सरकार',
    filterBihar: 'बिहार सरकार',
    filterIncome: 'आय सहायता',
    filterInsurance: 'फसल बीमा',
    filterCredit: 'किसान ऋण',
    filterInputs: 'खाद-बीज व मिट्टी',
    schemeBenefitLabel: 'मुख्य लाभ',
    schemeEligibilityLabel: 'पात्रता',
    schemeDocsLabel: 'जरूरी दस्तावेज',
    schemeVisitPortal: 'आधिकारिक पोर्टल',
    noSchemesFound: 'इस खोज या फ़िल्टर से कोई योजना नहीं मिली।',
    footerNote:
      'द डिजिटल कृषि सहायक केवल जानकारी और योजना सहायता प्रदान करता है। किसी भी रसायन के छिड़काव या योजना आवेदन की अंतिम तिथि की पुष्टि आधिकारिक पोर्टल व KVK से अवश्य करें।',
    footerTeam: 'मुंगेर और ग्रामीण बिहार के किसानों के लिए निर्मित · सेवा फर्स्ट इनोवेशन चैलेंज पहल',
  },
  bn: {
    brandName: 'দ্য ডিজিটাল কৃষি সহায়ক',
    navOverview: 'মূল পাতা',
    navCrops: 'ফসল পরামর্শ',
    navCalculator: 'খরচ হিসাব',
    navHealth: 'ফসলের স্বাস্থ্য',
    navSchemes: 'সরকারি প্রকল্প',
    heroEyebrow: 'গ্রামীণ কৃষি সিদ্ধান্ত সহায়তা · বিহার, ঝাড়খণ্ড ও পশ্চিমবঙ্গ',
    heroTitle: 'আপনার ভাষায় সঠিক ফসল, আবহাওয়া ও চাষের খরচের তথ্য',
    heroSubtitle:
      'স্থানীয় আবহাওয়ার পূর্বাভাস, মাটি ও মৌসুম অনুযায়ী ফসলের পরামর্শ, চাষের খরচের হিসাব, ফসলের রোগ শনাক্তকরণ এবং সরকারি প্রকল্পের লিংক একটি সহজ প্ল্যাটফর্মে।',
    heroPrimaryCta: 'উপযুক্ত ফসল খুঁজুন',
    heroSecondaryCta: 'চাষের খরচ হিসাব করুন',
    advisoryBanner:
      'তথ্য সহায়তা প্ল্যাটফর্ম: এই পরামর্শগুলি পরিকল্পনায় সাহায্য করে, তবে স্থানীয় কৃষি বিজ্ঞান কেন্দ্র (KVK) বা কৃষি কর্মকর্তার পরামর্শের বিকল্প নয়।',
    districtLabel: 'নির্বাচিত জেলা',
    weatherHeading: 'স্থানীয় আবহাওয়া ও মাঠ পরামর্শ',
    weatherRefresh: 'রিফ্রেশ',
    weatherLoading: 'আবহাওয়ার তথ্য লোড হচ্ছে...',
    weatherError: 'এই মুহূর্তে আবহাওয়ার তথ্য লোড করা যায়নি।',
    weatherRetry: 'আবার চেষ্টা করুন',
    tempFeelsLike: 'অনুভূত তাপমাত্রা',
    humidity: 'আর্দ্রতা',
    windSpeed: 'বাতাসের গতি',
    rainChance: 'বৃষ্টির সম্ভাবনা',
    forecast5Day: 'আগামী ৫ দিনের পূর্বাভাস',
    fieldAdvisoryTitle: 'আজকের মাঠ পরামর্শ',
    advisorySprayOk: 'আজ বাতাস ও বৃষ্টি কম — পাতায় স্প্রে বা সার প্রয়োগের জন্য সময় ভালো।',
    advisorySprayWindy: 'আজ জোরালো বাতাস বইছে — ওষুধ উড়ে যাওয়া এড়াতে স্প্রে করা বন্ধ রাখুন।',
    advisorySprayRain: 'বৃষ্টির সম্ভাবনা বেশি — সার প্রয়োগ ও স্প্রে করা আপাতত স্থগিত রাখুন।',
    advisoryIrrigateSkip: 'বৃষ্টির সম্ভাবনা রয়েছে — ২৪–৪৮ ঘণ্টা সেচ বন্ধ রেখে জল নিকাশি দেখুন।',
    advisoryIrrigateNormal: 'শুকনো আবহাওয়া — সেচ দেওয়ার আগে শিকড়ের কাছের মাটির আর্দ্রতা দেখে নিন।',
    quickToolsHeading: 'প্রয়োজনীয় কৃষি সরঞ্জাম',
    quickCropDesc: 'আপনার মাটি, মৌসুম, সেচ ব্যবস্থা ও জেলা অনুযায়ী ফসল নির্বাচন করুন।',
    quickCalcDesc: 'বিঘা, কাঠা বা একর অনুযায়ী বীজ, সার, সেচ ও মজুরির খরচ হিসাব করুন।',
    quickHealthDesc: 'পাতার ছবি দিয়ে রোগ পরীক্ষা করুন, রোগের গাইড পড়ুন বা কৃষি মিত্রকে জিজ্ঞাসা করুন।',
    quickSchemesDesc: 'কেন্দ্রীয় ও বিহার রাজ্যের কৃষি প্রকল্পের যোগ্যতা, সুবিধা ও অফিসিয়াল লিংক।',
    openTool: 'খুলুন',
    cropsTitle: 'ফসল নির্বাচন পরামর্শদাতা',
    cropsSubtitle: 'আপনার জমির মৌসুম, মাটির ধরন এবং সেচের সুবিধা বেছে নিয়ে উপযুক্ত ফসল দেখুন।',
    selectSeason: 'চাষের মৌসুম',
    selectSoil: 'মাটির ধরন',
    selectIrrigation: 'সেচের সুবিধা',
    seasonKharif: 'খরিফ (জুন–অক্টোবর)',
    seasonRabi: 'রবি (নভেম্বর–মার্চ)',
    seasonZaid: 'জায়দ (মার্চ–জুন)',
    soilAlluvial: 'দোআঁশ / পলি মাটি',
    soilClay: 'এঁটেল / কেওয়াল মাটি',
    soilSandyLoam: 'বেলে দোআঁশ মাটি',
    soilBlackRegur: 'কালো / ভারী মাটি',
    irrAssured: 'নিশ্চিত সেচ (খাল / বোরওয়েল)',
    irrLimited: 'সীমিত / মৌসুমি সেচ',
    irrRainfed: 'শুধুমাত্র বৃষ্টি নির্ভর',
    landAreaLabel: 'জমির পরিমাণ (একর)',
    recommendedCropsHeading: 'আপনার অবস্থার জন্য উপযুক্ত ফসল',
    matchBest: 'সবচেয়ে উপযুক্ত',
    matchModerate: 'যত্নসহ উপযুক্ত',
    sowingWindowLabel: 'বপনের সময়',
    durationLabel: 'সময়কাল',
    seedNeededLabel: 'আনুমানিক বীজ',
    waterNeedLabel: 'জলের প্রয়োজন',
    expectedYieldLabel: 'সম্ভাব্য ফলন',
    estimateCostForCrop: 'খরচ হিসাব করুন',
    noCropMatches: 'এই নির্বাচনের জন্য সঠিক মিল পাওয়া যায়নি। সেচ বা মৌসুম পরিবর্তন করে দেখুন।',
    calcTitle: 'চাষের খরচ ও আয় ক্যালকুলেটর',
    calcSubtitle: 'বিহারের প্রচলিত বিঘা, কাঠা বা একর মাপে চাষের মোট খরচ এবং সম্ভাব্য আয় হিসাব করুন।',
    calcCropSelect: 'ফসল নির্বাচন করুন',
    calcAreaInput: 'জমির পরিমাণ',
    calcUnitLabel: 'জমির একক',
    unitAcre: 'একর',
    unitBigha: 'বিঘা (বিহার)',
    unitKattha: 'কাঠা',
    unitConversionHint: '১ একর ≈ ১.৬০ বিহার বিঘা · ১ বিঘা = ২০ কাঠা',
    calcLoadPreset: 'সাধারণ খরচ বসান',
    calcReset: 'শূন্য করুন',
    costLandPrep: 'জমি তৈরি ও চাষ (₹)',
    costSeeds: 'বীজ / চারা (₹)',
    costFertilizer: 'সার ও জৈব সার (₹)',
    costIrrigation: 'সেচ / ডিজেল / বিদ্যুৎ (₹)',
    costProtection: 'রোগ ও পোকা দমন (₹)',
    costLabor: 'মজুরি (বপন, নিড়ানি, কাটা) (₹)',
    expectedYieldInput: 'সম্ভাব্য মোট ফলন (কুইন্টাল)',
    marketRateInput: 'সম্ভাব্য বাজার দর / MSP (₹ প্রতি কুইন্টাল)',
    summaryTotalCost: 'মোট আনুমানিক খরচ',
    summaryCostPerUnit: 'প্রতি একক খরচ',
    summaryEstRevenue: 'আনুমানিক মোট বিক্রয় মূল্য',
    summaryEstMargin: 'আনুমানিক নিট লাভ',
    saveEstimateBtn: 'হিসাব সংরক্ষণ করুন',
    savedEstimatesTitle: 'এই ডিভাইসে সংরক্ষিত হিসাব',
    noSavedEstimates: 'এখনও কোনো হিসাব সংরক্ষিত নেই। উপরে খরচ বসিয়ে সংরক্ষণ করুন।',
    deleteEstimate: 'মুছুন',
    healthTitle: 'ফসলের স্বাস্থ্য, রোগ গাইড ও কৃষি মিত্র AI',
    healthSubtitle: 'আক্রান্ত পাতার ছবি দিয়ে পরীক্ষা করুন, সাধারণ রোগ সম্পর্কে জানুন বা প্রশ্ন করুন।',
    tabPhotoDiagnosis: 'ছবিতে রোগ পরীক্ষা',
    tabDiseaseLibrary: 'সাধারণ ফসল সমস্যা',
    tabKrishiAssistant: 'কৃষি মিত্র AI',
    uploadPhotoPrompt: 'আক্রান্ত পাতা বা ফসলের পরিষ্কার ছবি আপলোড করুন',
    uploadPhotoHint: 'JPEG, PNG বা WebP (সর্বোচ্চ ৫ MB)। দিনের আলোয় তোলা ছবি সবচেয়ে ভালো কাজ করে।',
    choosePhotoBtn: 'ছবি নির্বাচন করুন',
    removePhotoBtn: 'ছবি সরান',
    cropNameOptional: 'ফসলের নাম (ঐচ্ছিক)',
    symptomsInputLabel: 'লক্ষণ লিখুন (বা ছবির সাথে তথ্য দিন)',
    symptomsPlaceholder: 'যেমন: বৃষ্টির পর ধানের পাতায় হলুদ-বাদামী দাগ ছড়িয়ে পড়ছে...',
    analyzeCropBtn: 'ফসলের সমস্যা পরীক্ষা করুন',
    analyzingLabel: 'ছবি ও লক্ষণ বিশ্লেষণ করা হচ্ছে...',
    diagnosisResultTitle: 'প্রাথমিক মূল্যায়ন',
    observationsLabel: 'পর্যবেক্ষিত লক্ষণ',
    organicStepsLabel: 'তাৎক্ষণিক জৈব ও পরিচর্যা পদক্ষেপ',
    chemicalGuidanceLabel: 'চিকিৎসা বিকল্প (KVK-তে যাচাই করুন)',
    preventionTipsLabel: 'বাকি ফসল রক্ষার উপায়',
    librarySearchPlaceholder: 'ফসল বা রোগের নাম লিখুন (যেমন: ধান, গম, আলু)...',
    librarySymptoms: 'দৃশ্যমান লক্ষণ',
    libraryPrevention: 'প্রতিরোধমূলক ব্যবস্থা',
    libraryManagement: 'প্রস্তাবিত ব্যবস্থাপনা',
    assistantIntro:
      'ফসল নির্বাচন, বপনের সময়, সার, সেচ বা সরকারি প্রকল্প সম্পর্কে আপনার প্রশ্ন লিখুন।',
    assistantPlaceholder: 'চাষাবাদ সংক্রান্ত আপনার প্রশ্ন লিখুন...',
    assistantSend: 'পাঠান',
    assistantThinking: 'উত্তর তৈরি হচ্ছে...',
    quickQuestion1: 'মুঙ্গেরের পলি মাটিতে খরিফ মৌসুমে কোন ধান ভালো হবে?',
    quickQuestion2: 'প্রতি বিঘা গম চাষের খরচ কীভাবে কমানো যায়?',
    quickQuestion3: 'বিহার রাজ্য ফসল সহায়তা যোজনার জন্য কী কী কাগজপত্র লাগে?',
    schemesTitle: 'সরকারি কৃষি প্রকল্প নির্দেশিকা',
    schemesSubtitle: 'কেন্দ্রীয় ও বিহার রাজ্যের কৃষক প্রকল্পের নির্ভরযোগ্য তথ্য ও অফিসিয়াল পোর্টাল লিংক।',
    schemesSearchPlaceholder: 'প্রকল্পের নাম, সুবিধা বা কাগজপত্র খুঁজুন...',
    filterAll: 'সব প্রকল্প',
    filterCentral: 'কেন্দ্রীয় সরকার',
    filterBihar: 'বিহার রাজ্য',
    filterIncome: 'আয় সহায়তা',
    filterInsurance: 'ফসল বীমা',
    filterCredit: 'কৃষি ঋণ',
    filterInputs: 'সার-বীজ ও মাটি',
    schemeBenefitLabel: 'মূল সুবিধা',
    schemeEligibilityLabel: 'যোগ্যতা',
    schemeDocsLabel: 'প্রয়োজনীয় কাগজপত্র',
    schemeVisitPortal: 'অফিসিয়াল পোর্টাল',
    noSchemesFound: 'আপনার খোঁজা বা ফিল্টার অনুযায়ী কোনো প্রকল্প পাওয়া যায়নি।',
    footerNote:
      'দ্য ডিজিটাল কৃষি সহায়ক তথ্য ও পরিকল্পনার সহায়তা দেয়। ওষুধের মাত্রা বা প্রকল্পের শেষ তারিখ সবসময় অফিসিয়াল পোর্টাল বা KVK-তে যাচাই করুন।',
    footerTeam: 'মুঙ্গের ও গ্রামীণ বিহারের কৃষকদের জন্য নির্মিত · সেবা ফার্স্ট ইনোভেশন চ্যালেঞ্জ উদ্যোগ',
  },
};
