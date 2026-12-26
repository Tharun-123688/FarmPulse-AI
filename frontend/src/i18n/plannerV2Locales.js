/**
 * Complete 10-language localization dictionary for Smart Crop Planner 2.0 extensions:
 * live Open-Meteo weather summary, field/water warnings, land-area planning tips,
 * unsuitable-crop explanations, and weather-aware crop reasons/cautions.
 */

const PLANNER_V2_LOCALES = {
  en: {
    engineName: 'FarmPulse Agronomic Reference Engine v2.0',
    engineNote:
      'Recommendations combine verified soil, season, water-need, and land-scale rules with free Open-Meteo 7-day weather forecasts (when reachable). Financial and yield projections remain Unavailable until localized soil tests and verified market datasets are connected.',
    ui: {
      weatherTitle: 'Live 7-Day Weather Outlook',
      weatherOfflineTitle: 'Live Weather Unavailable',
      weatherOfflineBody:
        'Could not reach the free Open-Meteo forecast service right now. Showing recommendations based on your season, soil, water, and land area.',
      weatherTempNow: 'Current Temp',
      weatherRange7d: '7-Day Avg Range',
      weatherRain7d: '7-Day Rain',
      weatherHumidity: 'Humidity',
      weatherSource: 'Source: Open-Meteo (Free Open-Access Forecast)',
      warningsTitle: 'Field, Water & Weather Warnings',
      landAreaTipTitle: 'Land Area Planning Guidance',
      unsuitableTitle: 'Crops Not Suitable for Your Inputs',
      unsuitableSubtitle:
        'These seasonal crops were excluded because they exceed your water availability or do not suit your soil type:',
      waterNeedPrefix: 'Water need:',
      stepHint:
        'Enter your location, soil, season, water level, and plot size to get weather-aware crop matches and safety warnings.',
    },
    weatherConditions: {
      clear: 'Clear Sky',
      cloudy: 'Partly / Mostly Cloudy',
      fog: 'Fog / Mist',
      rain: 'Rain / Showers',
      snow: 'Cold / Snow',
      thunderstorm: 'Thunderstorm',
      variable: 'Variable Sky',
    },
    landTips: {
      smallholder:
        'Small plot (<= 2 acres): Ideal for focused single-crop or intercrop management with close moisture monitoring and organic mulching.',
      medium:
        'Medium holding (2–10 acres): Suitable for dividing land into a primary crop block plus a nitrogen-fixing pulse strip.',
      mediumLowWater:
        'Medium holding (2–10 acres) with limited water: Split fields into moisture-conserving strips and dedicate dry sections to millets or pulses.',
      largeHighWater:
        'Larger acreage (> 10 acres): Stagger sowing dates across blocks to spread irrigation load and harvest labor evenly.',
      largeLimitedWater:
        'Larger acreage (> 10 acres) with limited/moderate water: Avoid planting water-intensive crops across the full area; divide blocks and prioritize low-water crops.',
    },
    warnings: {
      lowWaterExcluded:
        'Low water warning: High-water crops ({crops}) were excluded for this season because limited moisture risks severe crop failure.',
      largePlotWaterLimit:
        'Land & water balance: On larger plots with limited water, prioritize drought-resilient millets or pulses and avoid full-acreage sowing without assured moisture.',
      sandyWaterLoss:
        'Soil drainage advisory: Sandy soil drains rapidly and can leach nutrients under heavy irrigation; use shorter, lighter irrigation intervals and organic matter.',
      clayeyWaterlogging:
        'Waterlogging advisory: Clayey soil retains excess water slowly; maintain perimeter drainage furrows so roots stay aerated.',
      weatherHeatAlert:
        'Heat alert ({value}°C avg 7-day high): High temperatures can stress cool-season or flowering crops; prefer heat-tolerant options or irrigate during cooler hours.',
      weatherHeavyRainAlert:
        'Heavy rainfall outlook ({value} mm in next 7 days): Delay sowing until excess water drains and clear field channels before planting.',
      weatherDryAlert:
        'Dry 7-day outlook ({value} mm rain forecast): Wait for adequate topsoil moisture before rainfed sowing.',
      weatherColdAlert:
        'Cool temperature alert ({value}°C avg 7-day low): Cold nights may slow germination in warm-season crops.',
    },
    unsuitableReasons: {
      soilMismatch: 'Not recommended for {soil} under standard field conditions.',
      insufficientWater: 'Requires {need} water, which exceeds your {water}.',
      bothMismatch: 'Unsuitable for both {soil} and {water} (requires {need} water).',
    },
    weatherCropReasons: {
      favorableTemp: 'Weather alignment: 7-day temperatures fit comfortably within this crop’s suitable range.',
      helpfulRain: 'Weather alignment: Forecast 7-day rainfall supports early crop establishment.',
    },
    weatherCropCautions: {
      heatStress: 'Weather caution: Forecast daytime highs exceed this crop’s comfortable range, raising heat-stress risk.',
      coldStress: 'Weather caution: Cool forecast nights may slow germination; wait for warmer soil.',
      heavyRainWaterlogging: 'Weather caution: Heavy 7-day rain forecast increases waterlogging risk; prepare drainage.',
      drySpellIrrigation: 'Weather caution: Minimal 7-day rain with limited water requires mulching or waiting for moisture.',
    },
  },

  te: {
    engineName: 'FarmPulse వ్యవసాయ రిఫరెన్స్ ఇంజిన్ v2.0',
    engineNote:
      'ఈ సిఫార్సులు నేల, సీజన్, నీటి లభ్యత, భూమి విస్తీర్ణం నియమాలతో పాటు ఉచిత Open-Meteo 7-రోజుల వాతావరణ అంచనాను కలిపి రూపొందించబడ్డాయి. స్థానిక మట్టి పరీక్ష మరియు మార్కెట్ డేటా అనుసంధానం అయ్యే వరకు ఆర్థిక మరియు దిగుబడి అంచనాలు "అందుబాటులో లేదు" గా చూపబడతాయి.',
    ui: {
      weatherTitle: 'ప్రత్యక్ష 7-రోజుల వాతావరణ సమాచారం',
      weatherOfflineTitle: 'ప్రత్యక్ష వాతావరణం అందుబాటులో లేదు',
      weatherOfflineBody:
        'ప్రస్తుతం ఉచిత Open-Meteo వాతావరణ సేవను పొందలేకపోయాము. మీ సీజన్, నేల, నీరు మరియు భూమి విస్తీర్ణం ఆధారంగా సిఫార్సులు చూపబడుతున్నాయి.',
      weatherTempNow: 'ప్రస్తుత ఉష్ణోగ్రత',
      weatherRange7d: '7-రోజుల సగటు ఉష్ణోగ్రత',
      weatherRain7d: '7-రోజుల వర్షపాతం',
      weatherHumidity: 'గాలిలో తేమ',
      weatherSource: 'మూలం: Open-Meteo (ఉచిత వాతావరణ సేవ)',
      warningsTitle: 'పొలం, నీరు & వాతావరణ హెచ్చరికలు',
      landAreaTipTitle: 'భూమి విస్తీర్ణ ప్రణాళిక సూచన',
      unsuitableTitle: 'మీ పరిస్థితులకు సరిపడని పంటలు',
      unsuitableSubtitle:
        'నీటి లభ్యత పరిమితి లేదా నేల రకం సరిపోకపోవడం వల్ల ఈ సీజన్ పంటలు మినహాయించబడ్డాయి:',
      waterNeedPrefix: 'నీటి అవసరం:',
      stepHint:
        'వాతావరణ ఆధారిత పంట సిఫార్సులు మరియు హెచ్చరికలు పొందడానికి ప్రాంతం, నేల, సీజన్, నీటి స్థాయి మరియు భూమి విస్తీర్ణం నమోదు చేయండి.',
    },
    weatherConditions: {
      clear: 'నిర్మలమైన ఆకాశం',
      cloudy: 'మేఘావృతం',
      fog: 'పొగమంచు',
      rain: 'వర్షం / జల్లులు',
      snow: 'చలి / మంచు',
      thunderstorm: 'ఉరుములు మెరుపులతో వర్షం',
      variable: 'మారుతున్న వాతావరణం',
    },
    landTips: {
      smallholder:
        'చిన్న భూమి (<= 2 ఎకరాలు): ఒకే ప్రధాన పంట లేదా అంతరపంటతో పాటు తేమ పర్యవేక్షణ మరియు సేంద్రియ మల్చింగ్‌కు అనుకూలం.',
      medium:
        'మధ్యస్థ భూమి (2–10 ఎకరాలు): ప్రధాన పంటతో పాటు నేలకు నత్రజని అందించే పప్పుధాన్య పట్టీగా విభజించి సాగు చేయడం మంచిది.',
      mediumLowWater:
        'పరిమిత నీటితో మధ్యస్థ భూమి (2–10 ఎకరాలు): పొలాన్ని తేమ సంరక్షణ విభాగాలుగా విభజించి, తక్కువ నీటి చిరుధాన్యాలు లేదా పప్పుధాన్యాలకు ప్రాధాన్యత ఇవ్వండి.',
      largeHighWater:
        'పెద్ద విస్తీర్ణం (> 10 ఎకరాలు): నీటిపారుదల మరియు కోత భారం సమానంగా ఉండేలా విడతలవారీగా విత్తనం వేయండి.',
      largeLimitedWater:
        'పరిమిత/మధ్యస్థ నీటితో పెద్ద విస్తీర్ణం (> 10 ఎకరాలు): మొత్తం భూమిలో ఎక్కువ నీరు అవసరమయ్యే పంటలు వేయకండి; బ్లాకులుగా విభజించి తక్కువ నీటి పంటలకు ప్రాధాన్యత ఇవ్వండి.',
    },
    warnings: {
      lowWaterExcluded:
        'తక్కువ నీటి హెచ్చరిక: పరిమిత తేమ వల్ల తీవ్ర పంట నష్టం జరిగే అవకాశం ఉన్నందున అధిక నీరు అవసరమయ్యే పంటలు ({crops}) మినహాయించబడ్డాయి.',
      largePlotWaterLimit:
        'భూమి & నీటి సమతుల్యత: తక్కువ నీటితో పెద్ద విస్తీర్ణంలో కరువును తట్టుకునే చిరుధాన్యాలు లేదా పప్పుధాన్యాలకు ప్రాధాన్యత ఇవ్వండి.',
      sandyWaterLoss:
        'నేల నీటిపారుదల సూచన: ఇసుక నేలలో నీరు మరియు పోషకాలు త్వరగా కిందికి ఇంకిపోతాయి; తక్కువ వ్యవధిలో తేలికపాటి నీరు మరియు సేంద్రియ ఎరువు వాడండి.',
      clayeyWaterlogging:
        'నీరు నిలిచే హెచ్చరిక: బంకమన్ను నేలలో నీరు నెమ్మదిగా బయటకు పోతుంది; వేర్లు కుళ్లిపోకుండా పొలం చుట్టూ కాలువలు నిర్వహించండి.',
      weatherHeatAlert:
        'వేడి హెచ్చరిక (7-రోజుల సగటు గరిష్టం {value}°C): అధిక ఉష్ణోగ్రత చలికాల లేదా పూత దశ పంటలపై ఒత్తిడి కలిగిస్తుంది; వేడిని తట్టుకునే పంటలను ఎంచుకోండి.',
      weatherHeavyRainAlert:
        'భారీ వర్ష సూచన (వచ్చే 7 రోజుల్లో {value} మి.మీ.): అదనపు నీరు బయటకు పోయే వరకు విత్తనం ఆపి, కాలువలను శుభ్రం చేయండి.',
      weatherDryAlert:
        'పొడి వాతావరణ సూచన (7 రోజుల్లో {value} మి.మీ. వర్షం): వర్షాధార విత్తనం వేసే ముందు నేలలో తగినంత తేమ వచ్చే వరకు వేచి ఉండండి.',
      weatherColdAlert:
        'చలి ఉష్ణోగ్రత హెచ్చరిక (7-రోజుల సగటు కనిష్టం {value}°C): చల్లని రాత్రులు వేసవి/వేడి పంటల మొలకను ఆలస్యం చేయవచ్చు.',
    },
    unsuitableReasons: {
      soilMismatch: 'సాధారణ పరిస్థితుల్లో {soil} కు ఇది అనుకూలం కాదు.',
      insufficientWater: 'దీనికి {need} నీరు అవసరం, ఇది మీ {water} కంటే ఎక్కువ.',
      bothMismatch: '{soil} మరియు {water} రెండింటికీ సరిపడదు ({need} నీరు అవసరం).',
    },
    weatherCropReasons: {
      favorableTemp: 'వాతావరణ అనుకూలత: వచ్చే 7 రోజుల ఉష్ణోగ్రతలు ఈ పంట పెరుగుదలకు అనుకూలంగా ఉన్నాయి.',
      helpfulRain: 'వాతావరణ అనుకూలత: 7-రోజుల వర్ష సూచన ప్రారంభ పంట నిలదొక్కుకోవడానికి సహాయపడుతుంది.',
    },
    weatherCropCautions: {
      heatStress: 'వాతావరణ జాగ్రత్త: పగటి ఉష్ణోగ్రతలు ఎక్కువగా ఉండటం వల్ల వేడి ఒత్తిడి పెరగవచ్చు.',
      coldStress: 'వాతావరణ జాగ్రత్త: చల్లని రాత్రులు మొలకెత్తడాన్ని నెమ్మదిస్తాయి; నేల వెచ్చబడే వరకు ఆగండి.',
      heavyRainWaterlogging: 'వాతావరణ జాగ్రత్త: భారీ వర్ష సూచన వల్ల నీరు నిలిచే ప్రమాదం ఉంది; మురుగునీటి కాలువలు సిద్ధం చేయండి.',
      drySpellIrrigation: 'వాతావరణ జాగ్రత్త: తక్కువ వర్ష సూచన మరియు పరిమిత నీటి వల్ల మల్చింగ్ లేదా తేమ వచ్చే వరకు వేచి ఉండటం అవసరం.',
    },
  },

  hi: {
    engineName: 'FarmPulse कृषि संदर्भ इंजन v2.0',
    engineNote:
      'ये सुझाव मिट्टी, मौसम, पानी की उपलब्धता और भूमि क्षेत्र के नियमों को निःशुल्क Open-Meteo 7-दिवसीय मौसम पूर्वानुमान के साथ जोड़कर बनाए गए हैं। स्थानीय मिट्टी परीक्षण और बाज़ार डेटा जुड़ने तक उपज और आर्थिक अनुमान "उपलब्ध नहीं" रहेंगे।',
    ui: {
      weatherTitle: 'लाइव 7-दिवसीय मौसम पूर्वानुमान',
      weatherOfflineTitle: 'लाइव मौसम उपलब्ध नहीं',
      weatherOfflineBody:
        'इस समय निःशुल्क Open-Meteo मौसम सेवा उपलब्ध नहीं है। मौसम, मिट्टी, पानी और भूमि क्षेत्र के आधार पर सुझाव दिखाए जा रहे हैं।',
      weatherTempNow: 'वर्तमान तापमान',
      weatherRange7d: '7-दिन औसत सीमा',
      weatherRain7d: '7-दिन संभावित वर्षा',
      weatherHumidity: 'नमी',
      weatherSource: 'स्रोत: Open-Meteo (निःशुल्क मौसम API)',
      warningsTitle: 'खेत, पानी और मौसम चेतावनियाँ',
      landAreaTipTitle: 'भूमि क्षेत्र योजना सलाह',
      unsuitableTitle: 'आपकी परिस्थितियों के लिए अनुपयुक्त फसलें',
      unsuitableSubtitle:
        'सीमित पानी या मिट्टी के मेल न खाने के कारण इस मौसम की इन फसलों को हटाया गया है:',
      waterNeedPrefix: 'पानी की मांग:',
      stepHint:
        'मौसम-आधारित फसल सुझाव और चेतावनियाँ पाने के लिए स्थान, मिट्टी, मौसम, पानी और खेत का आकार दर्ज करें।',
    },
    weatherConditions: {
      clear: 'साफ आसमान',
      cloudy: 'बादल छाए हुए',
      fog: 'कोहरा / धुंध',
      rain: 'बारिश / बौछारें',
      snow: 'कड़ाके की ठंड / हिमपात',
      thunderstorm: 'आंधी-तूफ़ान',
      variable: 'परिवर्तनशील मौसम',
    },
    landTips: {
      smallholder:
        'छोटा खेत (<= 2 एकड़): सघन देखभाल, नमी निगरानी और जैविक मल्चिंग के साथ एकल या अंतर-फसल के लिए उपयुक्त।',
      medium:
        'मध्यम खेत (2–10 एकड़): मुख्य फसल के साथ मिट्टी में नाइट्रोजन बढ़ाने के लिए दलहन पट्टी लगाना लाभदायक है।',
      mediumLowWater:
        'सीमित पानी वाला मध्यम खेत (2–10 एकड़): खेत को नमी-संरक्षण पट्टियों में बाँटें और सूखे भाग में बाजरा या दलहन उगाएँ।',
      largeHighWater:
        'बड़ा खेत (> 10 एकड़): सिंचाई और कटाई का भार संतुलित रखने के लिए खंडों में क्रमबद्ध बुवाई करें।',
      largeLimitedWater:
        'सीमित/मध्यम पानी वाला बड़ा खेत (> 10 एकड़): पूरे रकबे में अधिक पानी वाली फसलें न बोएँ; कम पानी वाली फसलों को प्राथमिकता दें।',
    },
    warnings: {
      lowWaterExcluded:
        'कम पानी की चेतावनी: सीमित नमी में फसल सूखने के जोखिम के कारण अधिक पानी वाली फसलों ({crops}) को बाहर रखा गया है।',
      largePlotWaterLimit:
        'भूमि व जल संतुलन: बड़े रकबे में कम पानी होने पर सूखा-सहिष्णु मोटे अनाज या दलहन को प्राथमिकता दें।',
      sandyWaterLoss:
        'जल निकासी सलाह: रेतीली मिट्टी में पानी व पोषक तत्व जल्दी बह जाते हैं; हल्की सिंचाई और जैविक खाद का उपयोग करें।',
      clayeyWaterlogging:
        'जलभराव चेतावनी: चिकनी मिट्टी में पानी धीरे निकलता है; जड़ों की सुरक्षा के लिए खेत के चारों ओर नालियाँ बनाए रखें।',
      weatherHeatAlert:
        'गर्मी चेतावनी (7-दिन औसत अधिकतम {value}°C): तेज़ गर्मी फूल वाली या ठंडे मौसम की फसलों पर तनाव डाल सकती है।',
      weatherHeavyRainAlert:
        'भारी बारिश पूर्वानुमान (अगले 7 दिनों में {value} मिमी): अतिरिक्त पानी निकलने तक बुवाई टालें और नालियाँ साफ करें।',
      weatherDryAlert:
        'शुष्क मौसम पूर्वानुमान (7 दिनों में {value} मिमी बारिश): वर्षा आधारित बुवाई से पहले पर्याप्त नमी का इंतज़ार करें।',
      weatherColdAlert:
        'ठंड चेतावनी (7-दिन औसत न्यूनतम {value}°C): ठंडी रातें गर्म मौसम की फसलों के अंकुरण को धीमा कर सकती हैं।',
    },
    unsuitableReasons: {
      soilMismatch: 'सामान्य परिस्थितियों में {soil} के लिए अनुशंसित नहीं है।',
      insufficientWater: 'इसके लिए {need} पानी चाहिए, जो आपकी {water} से अधिक है।',
      bothMismatch: '{soil} और {water} दोनों के लिए अनुपयुक्त ({need} पानी आवश्यक)।',
    },
    weatherCropReasons: {
      favorableTemp: 'मौसम अनुकूलता: अगले 7 दिनों का तापमान इस फसल की उपयुक्त सीमा में है।',
      helpfulRain: 'मौसम अनुकूलता: संभावित 7-दिवसीय वर्षा शुरुआती जमाव में मदद करेगी।',
    },
    weatherCropCautions: {
      heatStress: 'मौसम सावधानी: दिन का तापमान सामान्य सीमा से अधिक रहने से गर्मी का तनाव हो सकता है।',
      coldStress: 'मौसम सावधानी: ठंडी रातें अंकुरण धीमा कर सकती हैं; मिट्टी गर्म होने की प्रतीक्षा करें।',
      heavyRainWaterlogging: 'मौसम सावधानी: भारी वर्षा पूर्वानुमान से जलभराव का जोखिम है; जल निकासी तैयार रखें।',
      drySpellIrrigation: 'मौसम सावधानी: कम बारिश और सीमित पानी के कारण मल्चिंग करें या नमी की प्रतीक्षा करें।',
    },
  },

  ta: {
    engineName: 'FarmPulse வேளாண் குறிப்பு இயந்திரம் v2.0',
    engineNote:
      'பரிந்துரைகள் மண், பருவம், நீர் அளவு, நில அளவு விதிகளுடன் இலவச Open-Meteo 7-நாள் வானிலை முன்னறிவிப்பை இணைக்கின்றன. உள்ளூர் மண் பரிசோதனை மற்றும் சந்தை தரவு இணையும் வரை மகசூல் மற்றும் லாபம் "கிடைக்கவில்லை" எனக் காட்டப்படும்.',
    ui: {
      weatherTitle: 'நேரடி 7-நாள் வானிலை நிலவரம்',
      weatherOfflineTitle: 'நேரடி வானிலை கிடைக்கவில்லை',
      weatherOfflineBody:
        'இலவச Open-Meteo வானிலை சேவையை இப்போது பெற முடியவில்லை. பருவம், மண், நீர் மற்றும் நில அளவு அடிப்படையில் பரிந்துரைகள் காட்டப்படுகின்றன.',
      weatherTempNow: 'தற்போதைய வெப்பநிலை',
      weatherRange7d: '7-நாள் சராசரி வரம்பு',
      weatherRain7d: '7-நாள் மழை வாய்ப்பு',
      weatherHumidity: 'ஈரப்பதம்',
      weatherSource: 'ஆதாரம்: Open-Meteo (இலவச வானிலை சேவை)',
      warningsTitle: 'நிலம், நீர் & வானிலை எச்சரிக்கைகள்',
      landAreaTipTitle: 'நில அளவு திட்டமிடல் வழிகாட்டுதல்',
      unsuitableTitle: 'உங்கள் சூழ்நிலைக்கு பொருந்தாத பயிர்கள்',
      unsuitableSubtitle:
        'நீர் பற்றாக்குறை அல்லது மண் வகை பொருந்தாததால் இந்த பருவ பயிர்கள் தவிர்க்கப்பட்டன:',
      waterNeedPrefix: 'நீர் தேவை:',
      stepHint:
        'வானிலை அடிப்படையிலான பயிர் பரிந்துரைகள் மற்றும் எச்சரிக்கைகளைப் பெற இடம், மண், பருவம், நீர் மற்றும் நில அளவை உள்ளிடவும்.',
    },
    weatherConditions: {
      clear: 'தெளிவான வானம்',
      cloudy: 'மேகமூட்டம்',
      fog: 'பனிமூட்டம்',
      rain: 'மழை / தூறல்',
      snow: 'கடும் குளிர் / பனி',
      thunderstorm: 'இடி மின்னல் மழை',
      variable: 'மாறும் வானிலை',
    },
    landTips: {
      smallholder:
        'சிறிய நிலம் (<= 2 ஏக்கர்): ஈரப்பத கண்காணிப்பு மற்றும் இயற்கை மூடாக்குடன் ஒருங்கிணைந்த பயிர் பராமரிப்புக்கு சிறந்தது.',
      medium:
        'நடுத்தர நிலம் (2–10 ஏக்கர்): முதன்மைப் பயிருடன் மண்ணில் நைட்ரஜன் சேர்க்கும் பயறு வகைப் பகுதியை அமைப்பது நல்லது.',
      mediumLowWater:
        'குறைந்த நீருடன் நடுத்தர நிலம் (2–10 ஏக்கர்): நிலத்தை ஈரப்பத பாதுகாப்பு பகுதிகளாகப் பிரித்து சிறுதானியம் அல்லது பயறுகளுக்கு முன்னுரிமை அளிக்கவும்.',
      largeHighWater:
        'பெரிய நிலம் (> 10 ஏக்கர்): பாசன சுமை மற்றும் அறுவடைப் பணிகளைச் சமன் செய்ய பிரிவுகளாக விதைப்பு செய்யவும்.',
      largeLimitedWater:
        'குறைந்த/மித நீருடன் பெரிய நிலம் (> 10 ஏக்கர்): முழுப் பரப்பிலும் அதிக நீர் தேவைப்படும் பயிர்களைத் தவிர்த்து, குறைந்த நீர் பயிர்களுக்கு முன்னுரிமை அளிக்கவும்.',
    },
    warnings: {
      lowWaterExcluded:
        'குறைந்த நீர் எச்சரிக்கை: ஈரப்பதம் போதாததால் பயிர் இழப்பு ஏற்பட வாய்ப்புள்ள அதிக நீர் பயிர்கள் ({crops}) தவிர்க்கப்பட்டன.',
      largePlotWaterLimit:
        'நிலம் & நீர் சமநிலை: குறைந்த நீருடன் பெரிய பரப்பில் வறட்சியைத் தாங்கும் சிறுதானியங்கள் அல்லது பயறுகளுக்கு முன்னுரிமை அளிக்கவும்.',
      sandyWaterLoss:
        'மண் வடிகால் ஆலோசனை: மணல் மண்ணில் நீரும் சத்துக்களும் விரைவாக வடியும்; குறைந்த அளவு இடைவெளி பாசனமும் இயற்கை உரமும் பயன்படுத்தவும்.',
      clayeyWaterlogging:
        'நீர் தேங்கும் எச்சரிக்கை: களிமண்ணில் நீர் மெதுவாக வடியும்; வேர்கள் பாதிக்காதவாறு வடிகால் கால்வாய்களை பராமரிக்கவும்.',
      weatherHeatAlert:
        'வெப்ப எச்சரிக்கை (7-நாள் சராசரி உச்சம் {value}°C): அதிக வெப்பம் குளிர் கால பயிர்களுக்கு அழுத்தத்தை ஏற்படுத்தும்.',
      weatherHeavyRainAlert:
        'கனமழை முன்னறிவிப்பு (அடுத்த 7 நாட்களில் {value} மி.மீ): கூடுதல் நீர் வடியும் வரை விதைப்பை ஒத்திவைக்கவும்.',
      weatherDryAlert:
        'வறண்ட வானிலை (7 நாட்களில் {value} மி.மீ மழை): மானாவாரி விதைப்புக்கு முன் மேல்மண் ஈரப்பதம் போதுமானதாக உள்ளதா என சரிபார்க்கவும்.',
      weatherColdAlert:
        'குளிர் எச்சரிக்கை (7-நாள் சராசரி குறைந்தபட்சம் {value}°C): குளிர்ந்த இரவுகள் வெப்பப் பயிர்களின் முளைப்பை மெதுவாக்கலாம்.',
    },
    unsuitableReasons: {
      soilMismatch: 'சாதாரண சூழ்நிலையில் {soil} மண்ணிற்கு இது பரிந்துரைக்கப்படவில்லை.',
      insufficientWater: 'இதற்கு {need} நீர் தேவை, இது உங்கள் {water} அளவை விட அதிகம்.',
      bothMismatch: '{soil} மற்றும் {water} இரண்டிற்கும் பொருந்தாது ({need} நீர் தேவை).',
    },
    weatherCropReasons: {
      favorableTemp: 'வானிலை பொருத்தம்: அடுத்த 7 நாள் வெப்பநிலை இப்பயிருக்கு உகந்த வரம்பில் உள்ளது.',
      helpfulRain: 'வானிலை பொருத்தம்: 7-நாள் மழை முன்னறிவிப்பு ஆரம்ப வளர்ச்சிக்கு உதவும்.',
    },
    weatherCropCautions: {
      heatStress: 'வானிலை எச்சரிக்கை: பகல் வெப்பம் அதிகமாக இருப்பதால் வெப்ப அழுத்தம் ஏற்படலாம்.',
      coldStress: 'வானிலை எச்சரிக்கை: குளிர்ந்த இரவுகள் முளைப்பை தாமதப்படுத்தலாம்; மண் வெப்பமடையும் வரை காத்திருக்கவும்.',
      heavyRainWaterlogging: 'வானிலை எச்சரிக்கை: கனமழை முன்னறிவிப்பு நீர் தேங்கும் அபாயத்தை அதிகரிக்கும்; வடிகால் அமைக்கவும்.',
      drySpellIrrigation: 'வானிலை எச்சரிக்கை: குறைந்த மழை மற்றும் குறைந்த நீரால் மூடாக்கு இடவும் அல்லது ஈரப்பதத்திற்காகக் காத்திருக்கவும்.',
    },
  },

  kn: {
    engineName: 'FarmPulse ಕೃಷಿ ಉಲ್ಲೇಖ ಎಂಜಿನ್ v2.0',
    engineNote:
      'ಶಿಫಾರಸುಗಳು ಮಣ್ಣು, ಋತು, ನೀರು ಮತ್ತು ಭೂ ವಿಸ್ತೀರ್ಣದ ನಿಯಮಗಳನ್ನು ಉಚಿತ Open-Meteo 7-ದಿನದ ಹವಾಮಾನ ಮುನ್ಸೂಚನೆಯೊಂದಿಗೆ ಸಂಯೋಜಿಸುತ್ತವೆ. ಸ್ಥಳೀಯ ಮಣ್ಣು ಪರೀಕ್ಷೆ ಮತ್ತು ಮಾರುಕಟ್ಟೆ ದತ್ತಾಂಶ ಸೇರುವವರೆಗೆ ಇಳುವರಿ ಹಾಗೂ ಲಾಭ "ಲಭ್ಯವಿಲ್ಲ" ಎಂದು ತೋರಿಸಲಾಗುತ್ತದೆ.',
    ui: {
      weatherTitle: 'ಲೈವ್ 7-ದಿನದ ಹವಾಮಾನ ಮುನ್ಸೂಚನೆ',
      weatherOfflineTitle: 'ಲೈವ್ ಹವಾಮಾನ ಲಭ್ಯವಿಲ್ಲ',
      weatherOfflineBody:
        'ಪ್ರಸ್ತುತ ಉಚಿತ Open-Meteo ಹವಾಮಾನ ಸೇವೆಯನ್ನು ತಲುಪಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ. ಋತು, ಮಣ್ಣು, ನೀರು ಮತ್ತು ಭೂ ವಿಸ್ತೀರ್ಣದ ಆಧಾರದ ಮೇಲೆ ಶಿಫಾರಸುಗಳನ್ನು ತೋರಿಸಲಾಗುತ್ತಿದೆ.',
      weatherTempNow: 'ಪ್ರಸ್ತುತ ತಾಪಮಾನ',
      weatherRange7d: '7-ದಿನ ಸರಾಸರಿ ವ್ಯಾಪ್ತಿ',
      weatherRain7d: '7-ದಿನ ಮಳೆ',
      weatherHumidity: 'ಆರ್ದ್ರತೆ',
      weatherSource: 'ಮೂಲ: Open-Meteo (ಉಚಿತ ಹವಾಮಾನ ಸೇವೆ)',
      warningsTitle: 'ಜಮೀನು, ನೀರು ಮತ್ತು ಹವಾಮಾನ ಎಚ್ಚರಿಕೆಗಳು',
      landAreaTipTitle: 'ಭೂ ವಿಸ್ತೀರ್ಣ ಯೋಜನಾ ಸಲಹೆ',
      unsuitableTitle: 'ನಿಮ್ಮ ಪರಿಸ್ಥಿತಿಗಳಿಗೆ ಸೂಕ್ತವಲ್ಲದ ಬೆಳೆಗಳು',
      unsuitableSubtitle:
        'ನೀರಿನ ಕೊರತೆ ಅಥವಾ ಮಣ್ಣಿನ ಹೊಂದಾಣಿಕೆಯಿಲ್ಲದ ಕಾರಣ ಈ ಋತುವಿನ ಬೆಳೆಗಳನ್ನು ಹೊರಗಿಡಲಾಗಿದೆ:',
      waterNeedPrefix: 'ನೀರಿನ ಅಗತ್ಯ:',
      stepHint:
        'ಹವಾಮಾನ-ಆಧಾರಿತ ಬೆಳೆ ಶಿಫಾರಸುಗಳು ಮತ್ತು ಎಚ್ಚರಿಕೆಗಳನ್ನು ಪಡೆಯಲು ಸ್ಥಳ, ಮಣ್ಣು, ಋತು, ನೀರು ಮತ್ತು ಜಮೀನಿನ ವಿಸ್ತೀರ್ಣವನ್ನು ನಮೂದಿಸಿ.',
    },
    weatherConditions: {
      clear: 'ಸ್ಪಷ್ಟ ಆಕಾಶ',
      cloudy: 'ಮೋಡ ಕವಿದ ವಾತಾವರಣ',
      fog: 'ಮಂಜು / ದಟ್ಟ ಮಂಜು',
      rain: 'ಮಳೆ / ತುಂತುರು ಮಳೆ',
      snow: 'ತೀವ್ರ ಚಳಿ / ಹಿಮ',
      thunderstorm: 'ಗುಡುಗು ಸಹಿತ ಮಳೆ',
      variable: 'ಬದಲಾಗುವ ಹವಾಮಾನ',
    },
    landTips: {
      smallholder:
        'ಸಣ್ಣ ಜಮೀನು (<= 2 ಎಕರೆ): ತೇವಾಂಶ ಮೇಲ್ವಿಚಾರಣೆ ಮತ್ತು ಸಾವಯವ ಮಲ್ಚಿಂಗ್‌ನೊಂದಿಗೆ ಏಕ ಅಥವಾ ಅಂತರಬೆಳೆಗೆ ಸೂಕ್ತವಾಗಿದೆ.',
      medium:
        'ಮಧ್ಯಮ ಜಮೀನು (2–10 ಎಕರೆ): ಮುಖ್ಯ ಬೆಳೆಯೊಂದಿಗೆ ಮಣ್ಣಿಗೆ ಸಾರಜನಕ ನೀಡುವ ದ್ವಿದಳ ಧಾನ್ಯದ ಭಾಗವನ್ನು ಸೇರಿಸುವುದು ಉತ್ತಮ.',
      mediumLowWater:
        'ಸೀಮಿತ ನೀರಿನ ಮಧ್ಯಮ ಜಮೀನು (2–10 ಎಕರೆ): ಜಮೀನನ್ನು ತೇವಾಂಶ ಸಂರಕ್ಷಣಾ ಪಟ್ಟಿಗಳಾಗಿ ವಿಭಜಿಸಿ ಸಿರಿಧಾನ್ಯ ಅಥವಾ ಬೇಳೆಕಾಳುಗಳಿಗೆ ಆದ್ಯತೆ ನೀಡಿ.',
      largeHighWater:
        'ದೊಡ್ಡ ಜಮೀನು (> 10 ಎಕರೆ): ನೀರಾವರಿ ಮತ್ತು ಕೊಯ್ಲು ಒತ್ತಡವನ್ನು ಸಮತೋಲನಗೊಳಿಸಲು ಹಂತ ಹಂತವಾಗಿ ಬಿತ್ತನೆ ಮಾಡಿ.',
      largeLimitedWater:
        'ಸೀಮಿತ/ಮಧ್ಯಮ ನೀರಿನ ದೊಡ್ಡ ಜಮೀನು (> 10 ಎಕರೆ): ಸಂಪೂರ್ಣ ವಿಸ್ತೀರ್ಣದಲ್ಲಿ ಹೆಚ್ಚು ನೀರು ಬಯಸುವ ಬೆಳೆಗಳನ್ನು ಬೆಳೆಯಬೇಡಿ; ಕಡಿಮೆ ನೀರಿನ ಬೆಳೆಗಳಿಗೆ ಆದ್ಯತೆ ನೀಡಿ.',
    },
    warnings: {
      lowWaterExcluded:
        'ಕಡಿಮೆ ನೀರಿನ ಎಚ್ಚರಿಕೆ: ಸೀಮಿತ ತೇವಾಂಶದಲ್ಲಿ ಬೆಳೆ ಹಾನಿಯ ಅಪಾಯವಿರುವುದರಿಂದ ಹೆಚ್ಚು ನೀರು ಬಯಸುವ ಬೆಳೆಗಳನ್ನು ({crops}) ಹೊರಗಿಡಲಾಗಿದೆ.',
      largePlotWaterLimit:
        'ಭೂಮಿ ಮತ್ತು ನೀರಿನ ಸಮತೋಲನ: ಕಡಿಮೆ ನೀರಿರುವ ದೊಡ್ಡ ಜಮೀನಿನಲ್ಲಿ ಬರ-ಸಹಿಷ್ಣು ಸಿರಿಧಾನ್ಯಗಳು ಅಥವಾ ದ್ವಿದಳ ಧಾನ್ಯಗಳಿಗೆ ಆದ್ಯತೆ ನೀಡಿ.',
      sandyWaterLoss:
        'ಮಣ್ಣು ಬಸಿದುಹೋಗುವ ಸಲಹೆ: ಮರಳು ಮಣ್ಣಿನಲ್ಲಿ ನೀರು ಮತ್ತು ಪೋಷಕಾಂಶಗಳು ಬೇಗನೆ ಇಳಿಯುತ್ತವೆ; ಕಡಿಮೆ ಪ್ರಮಾಣದ ನಿಯಮಿತ ನೀರಾವರಿ ಮತ್ತು ಸಾವಯವ ಗೊಬ್ಬರ ಬಳಸಿ.',
      clayeyWaterlogging:
        'ಜಲಾವೃತ ಎಚ್ಚರಿಕೆ: ಜೇಡಿ ಮಣ್ಣಿನಲ್ಲಿ ನೀರು ನಿಧಾನವಾಗಿ ಹರಿಯುತ್ತದೆ; ಬೇರುಗಳು ಕೊಳೆಯದಂತೆ ಬಸಿಗಾಲುವೆಗಳನ್ನು ನಿರ್ವಹಿಸಿ.',
      weatherHeatAlert:
        'ಬಿಸಿಲಿನ ಎಚ್ಚರಿಕೆ (7-ದಿನ ಸರಾಸರಿ ಗರಿಷ್ಠ {value}°C): ಹೆಚ್ಚಿನ ತಾಪಮಾನವು ತಂಪು ಹವಾಮಾನದ ಬೆಳೆಗಳಿಗೆ ಒತ್ತಡ ತರಬಹುದು.',
      weatherHeavyRainAlert:
        'ಭಾರಿ ಮಳೆ ಮುನ್ಸೂಚನೆ (ಮುಂದಿನ 7 ದಿನಗಳಲ್ಲಿ {value} ಮಿ.ಮೀ): ಹೆಚ್ಚುವರಿ ನೀರು ಹರಿಯುವವರೆಗೆ ಬಿತ್ತನೆ ಮುಂದೂಡಿ.',
      weatherDryAlert:
        'ಶುಷ್ಕ ಮುನ್ಸೂಚನೆ (7 ದಿನಗಳಲ್ಲಿ {value} ಮಿ.ಮೀ ಮಳೆ): ಮಳೆಯಾಶ್ರಿತ ಬಿತ್ತನೆಗೆ ಮೊದಲು ಮಣ್ಣಿನಲ್ಲಿ ಸಾಕಷ್ಟು ತೇವಾಂಶ ಬರುವವರೆಗೆ ಕಾಯಿರಿ.',
      weatherColdAlert:
        'ಚಳಿ ಎಚ್ಚರಿಕೆ (7-ದಿನ ಸರಾಸರಿ ಕನಿಷ್ಠ {value}°C): ತಂಪಾದ ರಾತ್ರಿಗಳು ಬೇಸಿಗೆ ಬೆಳೆಗಳ ಮೊಳಕೆಯನ್ನು ನಿಧಾನಗೊಳಿಸಬಹುದು.',
    },
    unsuitableReasons: {
      soilMismatch: 'ಸಾಮಾನ್ಯ ಪರಿಸ್ಥಿತಿಗಳಲ್ಲಿ {soil} ಗೆ ಶಿಫಾರಸು ಮಾಡಲಾಗುವುದಿಲ್ಲ.',
      insufficientWater: 'ಇದಕ್ಕೆ {need} ನೀರು ಬೇಕು, ಅದು ನಿಮ್ಮ {water} ಗಿಂತ ಹೆಚ್ಚು.',
      bothMismatch: '{soil} ಮತ್ತು {water} ಎರಡಕ್ಕೂ ಸೂಕ್ತವಲ್ಲ ({need} ನೀರು ಅಗತ್ಯ).',
    },
    weatherCropReasons: {
      favorableTemp: 'ಹವಾಮಾನ ಹೊಂದಾಣಿಕೆ: ಮುಂದಿನ 7 ದಿನಗಳ ತಾಪಮಾನ ಈ ಬೆಳೆಗೆ ಸೂಕ್ತ ವ್ಯಾಪ್ತಿಯಲ್ಲಿದೆ.',
      helpfulRain: 'ಹವಾಮಾನ ಹೊಂದಾಣಿಕೆ: 7-ದಿನದ ಮಳೆ ಮುನ್ಸೂಚನೆ ಆರಂಭಿಕ ಬೆಳವಣಿಗೆಗೆ ಸಹಾಯ ಮಾಡುತ್ತದೆ.',
    },
    weatherCropCautions: {
      heatStress: 'ಹವಾಮಾನ ಎಚ್ಚರಿಕೆ: ಹಗಲಿನ ತಾಪಮಾನ ಹೆಚ್ಚಿರುವುದರಿಂದ ಬಿಸಿಲಿನ ಒತ್ತಡದ ಅಪಾಯವಿದೆ.',
      coldStress: 'ಹವಾಮಾನ ಎಚ್ಚರಿಕೆ: ತಂಪಾದ ರಾತ್ರಿಗಳು ಮೊಳಕೆಯನ್ನು ನಿಧಾನಗೊಳಿಸಬಹುದು; ಮಣ್ಣು ಬೆಚ್ಚಗಾಗುವವರೆಗೆ ಕಾಯಿರಿ.',
      heavyRainWaterlogging: 'ಹವಾಮಾನ ಎಚ್ಚರಿಕೆ: ಭಾರಿ ಮಳೆಯ ಮುನ್ಸೂಚನೆಯಿಂದ ನೀರು ನಿಲ್ಲುವ ಅಪಾಯವಿದೆ; ಚರಂಡಿ ವ್ಯವಸ್ಥೆ ಮಾಡಿ.',
      drySpellIrrigation: 'ಹವಾಮಾನ ಎಚ್ಚರಿಕೆ: ಕಡಿಮೆ ಮಳೆ ಮತ್ತು ಸೀಮಿತ ನೀರಿನಿಂದಾಗಿ ಮಲ್ಚಿಂಗ್ ಮಾಡಿ ಅಥವಾ ತೇವಾಂಶಕ್ಕೆ ಕಾಯಿರಿ.',
    },
  },

  ml: {
    engineName: 'FarmPulse കാർഷിക റഫറൻസ് എഞ്ചിൻ v2.0',
    engineNote:
      'മണ്ണ്, സീസൺ, ജലലഭ്യത, ഭൂവിസ്തൃതി നിയമങ്ങൾ സൗജന്യ Open-Meteo 7-ദിവസത്തെ കാലാവസ്ഥാ പ്രവചനവുമായി സംയോജിപ്പിച്ചാണ് ശുപാർശകൾ നൽകുന്നത്. പ്രാദേശിക മണ്ണ് പരിശോധനയും വിപണി ഡാറ്റയും ലഭ്യമാകുന്നത് വരെ വിളവ്, ചെലവ്, ലാഭം എന്നിവ "ലഭ്യമല്ല" ആയിരിക്കും.',
    ui: {
      weatherTitle: 'തത്സമയ 7-ദിവസത്തെ കാലാവസ്ഥ',
      weatherOfflineTitle: 'തത്സമയ കാലാവസ്ഥ ലഭ്യമല്ല',
      weatherOfflineBody:
        'സൗജന്യ Open-Meteo കാലാവസ്ഥാ സേവനവുമായി ബന്ധപ്പെടാൻ ഇപ്പോൾ കഴിഞ്ഞില്ല. സീസൺ, മണ്ണ്, ജലം, വിസ്തീർണ്ണം എന്നിവ അടിസ്ഥാനമാക്കിയുള്ള ശുപാർശകൾ കാണിക്കുന്നു.',
      weatherTempNow: 'ഇപ്പോഴത്തെ താപനില',
      weatherRange7d: '7-ദിവസത്തെ ശരാശരി',
      weatherRain7d: '7-ദിവസത്തെ മഴ',
      weatherHumidity: 'ആർദ്രത',
      weatherSource: 'ഉറവിടം: Open-Meteo (സൗജന്യ കാലാവസ്ഥാ സേവനം)',
      warningsTitle: 'കൃഷിയിടം, ജലം & കാലാവസ്ഥാ മുന്നറിയിപ്പുകൾ',
      landAreaTipTitle: 'ഭൂവിസ്തൃതി ആസൂത്രണ നിർദ്ദേശം',
      unsuitableTitle: 'നിങ്ങളുടെ സാഹചര്യങ്ങൾക്ക് അനുയോജ്യമല്ലാത്ത വിളകൾ',
      unsuitableSubtitle:
        'ജലലഭ്യതക്കുറവോ മണ്ണിന്റെ പൊരുത്തക്കേടോ കാരണം ഈ സീസണിൽ ഒഴിവാക്കിയ വിളകൾ:',
      waterNeedPrefix: 'ജല ആവശ്യകത:',
      stepHint:
        'കാലാവസ്ഥാ അധിഷ്ഠിത വിള ശുപാർശകളും മുന്നറിയിപ്പുകളും ലഭിക്കാൻ സ്ഥലം, മണ്ണ്, സീസൺ, ജലം, വിസ്തീർണ്ണം എന്നിവ നൽകുക.',
    },
    weatherConditions: {
      clear: 'തെളിഞ്ഞ ആകാശം',
      cloudy: 'മേഘാവൃതം',
      fog: 'മൂടൽമഞ്ഞ്',
      rain: 'മഴ / ചാറ്റൽമഴ',
      snow: 'കടുത്ത തണുപ്പ് / മഞ്ഞ്',
      thunderstorm: 'ഇടിമിന്നലോട് കൂടിയ മഴ',
      variable: 'മാറിക്കൊണ്ടിരിക്കുന്ന കാലാവസ്ഥ',
    },
    landTips: {
      smallholder:
        'ചെറിയ കൃഷിയിടം (<= 2 ഏക്കർ): ഈർപ്പ നിരീക്ഷണവും ജൈവ പുതയിടലും ഉപയോഗിച്ച് ഒറ്റവിളയ്‌ക്കോ ഇടവിളയ്‌ക്കോ അനുയോജ്യം.',
      medium:
        'ഇടത്തരം കൃഷിയിടം (2–10 ഏക്കർ): പ്രധാന വിളയോടൊപ്പം മണ്ണിൽ നൈട്രജൻ വർദ്ധിപ്പിക്കാൻ പയറുവർഗ്ഗ ഭാഗം കൂടി ഉൾപ്പെടുത്തുന്നത് നല്ലതാണ്.',
      mediumLowWater:
        'പരിമിത ജലമുള്ള ഇടത്തരം കൃഷിയിടം (2–10 ഏക്കർ): ഈർപ്പ സംരക്ഷണ ഭാഗങ്ങളായി തിരിച്ച് ചെറുധാന്യങ്ങൾക്കും പയറുവർഗ്ഗങ്ങൾക്കും മുൻഗണന നൽകുക.',
      largeHighWater:
        'വലിയ കൃഷിയിടം (> 10 ഏക്കർ): ജലസേചനവും വിളവെടുപ്പും ക്രമീകരിക്കാൻ വിവിധ ബ്ലോക്കുകളായി ഘട്ടം ഘട്ടമായി വിതയ്ക്കുക.',
      largeLimitedWater:
        'പരിമിത/മിതമായ ജലമുള്ള വലിയ കൃഷിയിടം (> 10 ഏക്കർ): മുഴുവൻ സ്ഥലത്തും കൂടുതൽ വെള്ളം വേണ്ട വിളകൾ ഒഴിവാക്കി കുറഞ്ഞ ജല വിളകൾ തിരഞ്ഞെടുക്കുക.',
    },
    warnings: {
      lowWaterExcluded:
        'കുറഞ്ഞ ജല മുന്നറിയിപ്പ്: പരിമിതമായ ഈർപ്പത്തിൽ വിളനാശ സാധ്യതയുള്ളതിനാൽ കൂടുതൽ വെള്ളം ആവശ്യമുള്ള വിളകൾ ({crops}) ഒഴിവാക്കി.',
      largePlotWaterLimit:
        'ഭൂമിയും ജലവും തമ്മിലുള്ള സന്തുലനം: കുറഞ്ഞ വെള്ളമുള്ള വലിയ സ്ഥലത്ത് വരൾച്ചയെ ചെറുക്കുന്ന ചെറുധാന്യങ്ങളോ പയറുവർഗ്ഗങ്ങളോ തിരഞ്ഞെടുക്കുക.',
      sandyWaterLoss:
        'മണ്ണ് നീർവാർച്ച നിർദ്ദേശം: മണൽമണ്ണിൽ വെള്ളവും പോഷകങ്ങളും വേഗം നഷ്ടപ്പെടാം; കുറഞ്ഞ അളവിൽ ഇടയ്ക്കിടെ നനയ്ക്കുകയും ജൈവവളം ചേർക്കുകയും ചെയ്യുക.',
      clayeyWaterlogging:
        'വെള്ളക്കെട്ട് മുന്നറിയിപ്പ്: കളിമണ്ണിൽ വെള്ളം താഴാൻ സമയമെടുക്കും; വേരുകൾ ചീയാതിരിക്കാൻ നീർവാർച്ചാ ചാലുകൾ വൃത്തിയാക്കുക.',
      weatherHeatAlert:
        'ചൂട് മുന്നറിയിപ്പ് (7-ദിവസത്തെ ഉയർന്ന ശരാശരി {value}°C): ഉയർന്ന താപനില തണുത്ത കാലാവസ്ഥാ വിളകൾക്ക് സമ്മർദ്ദമുണ്ടാക്കാം.',
      weatherHeavyRainAlert:
        'കനത്ത മഴ മുന്നറിയിപ്പ് (അടുത്ത 7 ദിവസത്തിൽ {value} മി.മീ): അധിക ജലം ഒഴുകിപ്പോകുന്നത് വരെ വിതയ്ക്കൽ നീട്ടിവയ്ക്കുക.',
      weatherDryAlert:
        'വരണ്ട കാലാവസ്ഥ (7 ദിവസത്തിൽ {value} മി.മീ മഴ): മഴയെ ആശ്രയിച്ചുള്ള വിതയ്ക്കലിന് മുമ്പ് മണ്ണിൽ ആവശ്യത്തിന് ഈർപ്പം ഉറപ്പാക്കുക.',
      weatherColdAlert:
        'തണുപ്പ് മുന്നറിയിപ്പ് (7-ദിവസത്തെ കുറഞ്ഞ ശരാശരി {value}°C): തണുത്ത രാത്രികൾ ചൂടുള്ള സീസൺ വിളകളുടെ മുളയ്ക്കൽ മന്ദഗതിയിലാക്കാം.',
    },
    unsuitableReasons: {
      soilMismatch: 'സാധാരണ സാഹചര്യങ്ങളിൽ {soil} മണ്ണിന് ശുപാർശ ചെയ്യുന്നില്ല.',
      insufficientWater: 'ഇതിന് {need} ജലം ആവശ്യമാണ്, ഇത് നിങ്ങളുടെ {water} നേക്കാൾ കൂടുതലാണ്.',
      bothMismatch: '{soil}, {water} എന്നിവയ്ക്ക് അനുയോജ്യമല്ല ({need} ജലം ആവശ്യമാണ്).',
    },
    weatherCropReasons: {
      favorableTemp: 'കാലാവസ്ഥാ പൊരുത്തം: അടുത്ത 7 ദിവസത്തെ താപനില ഈ വിളയ്ക്ക് അനുയോജ്യമാണ്.',
      helpfulRain: 'കാലാവസ്ഥാ പൊരുത്തം: 7-ദിവസത്തെ മഴ പ്രവചനം പ്രാരംഭ വളർച്ചയ്ക്ക് സഹായകരമാണ്.',
    },
    weatherCropCautions: {
      heatStress: 'കാലാവസ്ഥാ ജാഗ്രത: പകൽ താപനില കൂടുതലായതിനാൽ ചൂട് സമ്മർദ്ദ സാധ്യതയുണ്ട്.',
      coldStress: 'കാലാവസ്ഥാ ജാഗ്രത: തണുത്ത രാത്രികൾ മുളയ്ക്കൽ വൈകിപ്പിക്കാം; മണ്ണ് ചൂടാകുന്നതുവരെ കാത്തിരിക്കുക.',
      heavyRainWaterlogging: 'കാലാവസ്ഥാ ജാഗ്രത: കനത്ത മഴ പ്രവചനം വെള്ളക്കെട്ട് സാധ്യത വർദ്ധിപ്പിക്കുന്നു; നീർവാർച്ച ഉറപ്പാക്കുക.',
      drySpellIrrigation: 'കാലാവസ്ഥാ ജാഗ്രത: കുറഞ്ഞ മഴയും പരിമിത ജലവും ഉള്ളതിനാൽ പുതയിടുക അല്ലെങ്കിൽ ഈർപ്പത്തിനായി കാത്തിരിക്കുക.',
    },
  },

  mr: {
    engineName: 'FarmPulse कृषी संदर्भ इंजिन v2.0',
    engineNote:
      'शिफारसी माती, हंगाम, पाणी उपलब्धता आणि जमीन क्षेत्रफळ नियमांसह मोफत Open-Meteo 7-दिवसीय हवामान अंदाजावर आधारित आहेत. स्थानिक माती परीक्षण आणि बाजार डेटा जोडेपर्यंत उत्पन्न व नफा "उपलब्ध नाही" दर्शविला आहे.',
    ui: {
      weatherTitle: 'थेट 7-दिवसीय हवामान अंदाज',
      weatherOfflineTitle: 'थेट हवामान उपलब्ध नाही',
      weatherOfflineBody:
        'सध्या मोफत Open-Meteo हवामान सेवेशी संपर्क होऊ शकला नाही. हंगाम, माती, पाणी आणि क्षेत्रफळानुसार शिफारसी दाखवल्या आहेत.',
      weatherTempNow: 'सध्याचे तापमान',
      weatherRange7d: '7-दिवस सरासरी श्रेणी',
      weatherRain7d: '7-दिवस पाऊस अंदाज',
      weatherHumidity: 'आर्द्रता',
      weatherSource: 'स्रोत: Open-Meteo (मोफत हवामान सेवा)',
      warningsTitle: 'शेत, पाणी व हवामान इशारे',
      landAreaTipTitle: 'जमीन क्षेत्रफळ नियोजन सल्ला',
      unsuitableTitle: 'तुमच्या परिस्थितीसाठी अयोग्य पिके',
      unsuitableSubtitle:
        'पाण्याची कमतरता किंवा माती जुळत नसल्याने या हंगामातील ही पिके वगळली आहेत:',
      waterNeedPrefix: 'पाण्याची गरज:',
      stepHint:
        'हवामानानुसार पीक शिफारसी आणि इशारे मिळवण्यासाठी ठिकाण, माती, हंगाम, पाणी आणि क्षेत्रफळ भरा.',
    },
    weatherConditions: {
      clear: 'स्वच्छ आकाश',
      cloudy: 'ढगाळ हवामान',
      fog: 'धुके',
      rain: 'पाऊस / सरी',
      snow: 'तीव्र थंडी / बर्फ',
      thunderstorm: 'वादळी पाऊस',
      variable: 'बदलते हवामान',
    },
    landTips: {
      smallholder:
        'लहान क्षेत्र (<= 2 एकर): ओलावा निरीक्षण आणि सेंद्रिय आच्छादनासह एकाच किंवा आंतरपीक पद्धतीसाठी योग्य.',
      medium:
        'मध्यम क्षेत्र (2–10 एकर): मुख्य पिकासोबत जमिनीत नत्र वाढवणाऱ्या कडधान्याचा पट्टा लावणे फायदेशीर ठरते.',
      mediumLowWater:
        'कमी पाण्याचे मध्यम क्षेत्र (2–10 एकर): ओलावा टिकवणाऱ्या पट्ट्यांमध्ये विभागणी करून भरडधान्य किंवा कडधान्यांना प्राधान्य द्या.',
      largeHighWater:
        'मोठे क्षेत्र (> 10 एकर): सिंचन आणि काढणीचा ताण विभागण्यासाठी टप्प्याटप्प्याने पेरणी करा.',
      largeLimitedWater:
        'मर्यादित पाण्याचे मोठे क्षेत्र (> 10 एकर): संपूर्ण क्षेत्रावर जास्त पाणी लागणारी पिके लावू नका; कमी पाण्याच्या पिकांना प्राधान्य द्या.',
    },
    warnings: {
      lowWaterExcluded:
        'कमी पाण्याचा इशारा: अपुऱ्या ओलाव्यामुळे पीक नुकसान होण्याचा धोका असल्याने जास्त पाणी लागणारी पिके ({crops}) वगळली आहेत.',
      largePlotWaterLimit:
        'जमीन व पाणी संतुलन: मोठ्या क्षेत्रात कमी पाणी असल्यास दुष्काळ-सहनशील भरडधान्य किंवा कडधान्यांना प्राधान्य द्या.',
      sandyWaterLoss:
        'माती निचरा सल्ला: वालुकामय जमिनीतून पाणी व अन्नद्रव्ये लवकर निथळतात; हलके व वारंवार सिंचन तसेच सेंद्रिय खत वापरा.',
      clayeyWaterlogging:
        'पाणी साचण्याचा इशारा: चिकणमातीत पाणी हळू निचरा होते; मुळांजवळ पाणी साचू नये म्हणून चर स्वच्छ ठेवा.',
      weatherHeatAlert:
        'उष्णतेचा इशारा (7-दिवस सरासरी कमाल {value}°C): जास्त तापमान थंड हवामानातील पिकांवर ताण आणू शकते.',
      weatherHeavyRainAlert:
        'मुसळधार पावसाचा अंदाज (पुढील 7 दिवसांत {value} मिमी): अतिरिक्त पाणी निघून जाईपर्यंत पेरणी पुढे ढकला.',
      weatherDryAlert:
        'कोरडा हवामान अंदाज (7 दिवसांत {value} मिमी पाऊस): जिरायती पेरणीपूर्वी जमिनीत पुरेशी ओल येण्याची वाट पहा.',
      weatherColdAlert:
        'थंडीचा इशारा (7-दिवस सरासरी किमान {value}°C): थंड रात्री उष्ण हंगामातील पिकांची उगवण मंदावू शकतात.',
    },
    unsuitableReasons: {
      soilMismatch: 'सामान्य परिस्थितीत {soil} साठी शिफारस केलेली नाही.',
      insufficientWater: 'यासाठी {need} पाणी लागते, जे तुमच्या {water} पेक्षा जास्त आहे.',
      bothMismatch: '{soil} आणि {water} दोन्हीसाठी अयोग्य ({need} पाणी आवश्यक).',
    },
    weatherCropReasons: {
      favorableTemp: 'हवामान अनुकूलता: पुढील 7 दिवसांचे तापमान या पिकासाठी पोषक मर्यादेत आहे.',
      helpfulRain: 'हवामान अनुकूलता: 7-दिवसीय पावसाचा अंदाज सुरुवातीच्या वाढीस मदत करेल.',
    },
    weatherCropCautions: {
      heatStress: 'हवामान सावधानता: दिवसाचे तापमान जास्त राहिल्याने उष्णतेचा ताण येऊ शकतो.',
      coldStress: 'हवामान सावधानता: थंड रात्री उगवण मंदावू शकतात; जमीन उबदार होईपर्यंत थांबा.',
      heavyRainWaterlogging: 'हवामान सावधानता: जास्त पावसामुळे पाणी साचण्याचा धोका आहे; निचऱ्याची सोय ठेवा.',
      drySpellIrrigation: 'हवामान सावधानता: कमी पाऊस व मर्यादित पाण्यामुळे आच्छादन करा किंवा ओल येण्याची वाट पहा.',
    },
  },

  gu: {
    engineName: 'FarmPulse કૃષિ સંદર્ભ એન્જિન v2.0',
    engineNote:
      'ભલામણો જમીન, ઋતુ, પાણી અને જમીનના વિસ્તારના નિયમોને મફત Open-Meteo 7-દિવસની હવામાન આગાહી સાથે જોડે છે. સ્થાનિક માટી પરીક્ષણ અને બજાર ડેટા જોડાય ત્યાં સુધી ઉપજ, ખર્ચ અને નફો "ઉપલબ્ધ નથી" દર્શાવાય છે.',
    ui: {
      weatherTitle: 'લાઇવ 7-દિવસનું હવામાન',
      weatherOfflineTitle: 'લાઇવ હવામાન ઉપલબ્ધ નથી',
      weatherOfflineBody:
        'હાલમાં મફત Open-Meteo હવામાન સેવા ઉપલબ્ધ થઈ શકી નથી. ઋતુ, જમીન, પાણી અને વિસ્તાર મુજબ ભલામણો બતાવવામાં આવી છે.',
      weatherTempNow: 'હાલનું તાપમાન',
      weatherRange7d: '7-દિવસ સરેરાશ શ્રેણી',
      weatherRain7d: '7-દિવસ વરસાદ',
      weatherHumidity: 'ભેજ',
      weatherSource: 'સ્ત્રોત: Open-Meteo (મફત હવામાન સેવા)',
      warningsTitle: 'ખેતર, પાણી અને હવામાન ચેતવણીઓ',
      landAreaTipTitle: 'જમીન વિસ્તાર આયોજન સલાહ',
      unsuitableTitle: 'તમારી પરિસ્થિતિ માટે અયોગ્ય પાકો',
      unsuitableSubtitle:
        'પાણીની મર્યાદા અથવા જમીન અનુકૂળ ન હોવાથી આ ઋતુના પાકો બાકાત રાખવામાં આવ્યા છે:',
      waterNeedPrefix: 'પાણીની જરૂરિયાત:',
      stepHint:
        'હવામાન આધારિત પાક ભલામણો અને ચેતવણીઓ મેળવવા સ્થળ, જમીન, ઋતુ, પાણી અને જમીનનો વિસ્તાર દાખલ કરો.',
    },
    weatherConditions: {
      clear: 'સ્વચ્છ આકાશ',
      cloudy: 'વાદળછાયું વાતાવરણ',
      fog: 'ધુમ્મસ',
      rain: 'વરસાદ / ઝાપટાં',
      snow: 'તીવ્ર ઠંડી / બરફ',
      thunderstorm: 'ગાજવીજ સાથે વરસાદ',
      variable: 'બદલાતું હવામાન',
    },
    landTips: {
      smallholder:
        'નાનું ખેતર (<= 2 એકર): ભેજની દેખરેખ અને જૈવિક મલ્ચિંગ સાથે એકલ અથવા આંતરપાક માટે આદર્શ.',
      medium:
        'મધ્યમ ખેતર (2–10 એકર): મુખ્ય પાક સાથે જમીનમાં નાઇટ્રોજન વધારવા કઠોળનો પટ્ટો વાવવો લાભદાયી છે.',
      mediumLowWater:
        'મર્યાદિત પાણી સાથે મધ્યમ ખેતર (2–10 એકર): ભેજ જાળવતા ભાગોમાં વહેંચીને બાજરી અથવા કઠોળને પ્રાધાન્ય આપો.',
      largeHighWater:
        'મોટું ખેતર (> 10 એકર): સિંચાઈ અને લણણીનું ભારણ સંતુલિત રાખવા તબક્કાવાર વાવણી કરો.',
      largeLimitedWater:
        'મર્યાદિત/મધ્યમ પાણી સાથે મોટું ખેતર (> 10 એકર): આખા વિસ્તારમાં વધુ પાણીવાળા પાકો ન વાવો; ઓછા પાણીવાળા પાકોને પ્રાધાન્ય આપો.',
    },
    warnings: {
      lowWaterExcluded:
        'ઓછા પાણીની ચેતવણી: મર્યાદિત ભેજમાં પાક નિષ્ફળ જવાના જોખમને કારણે વધુ પાણી માંગતા પાકો ({crops}) બાકાત રાખ્યા છે.',
      largePlotWaterLimit:
        'જમીન અને પાણી સંતુલન: મોટા વિસ્તારમાં ઓછું પાણી હોય ત્યારે દુષ્કાળ-સહિષ્ણુ બાજરી/જુવાર કે કઠોળને પ્રાધાન્ય આપો.',
      sandyWaterLoss:
        'જમીન નિતાર સલાહ: રેતાળ જમીનમાંથી પાણી અને પોષક તત્વો ઝડપથી નીતરી જાય છે; હળવું પિયત અને સેન્દ્રિય ખાતર વાપરો.',
      clayeyWaterlogging:
        'પાણી ભરાવાની ચેતવણી: ચીકણી માટીમાં પાણી ધીમે નીતરે છે; મૂળ સુરક્ષિત રાખવા નિતાર નીકો સાફ રાખો.',
      weatherHeatAlert:
        'ગરમીની ચેતવણી (7-દિવસ સરેરાશ મહત્તમ {value}°C): વધુ ગરમી ઠંડી ઋતુના પાકો પર તાણ લાવી શકે છે.',
      weatherHeavyRainAlert:
        'ભારે વરસાદ આગાહી (આગામી 7 દિવસમાં {value} મીમી): વધારાનું પાણી નીકળી જાય ત્યાં સુધી વાવણી મુલતવી રાખો.',
      weatherDryAlert:
        'સૂકું હવામાન (7 દિવસમાં {value} મીમી વરસાદ): બિનપિયત વાવણી પહેલાં જમીનમાં પૂરતા ભેજની રાહ જુઓ.',
      weatherColdAlert:
        'ઠંડીની ચેતવણી (7-દિવસ સરેરાશ લઘુત્તમ {value}°C): ઠંડી રાતો ગરમ ઋતુના પાકોના ઉગાવાને ધીમો પાડી શકે છે.',
    },
    unsuitableReasons: {
      soilMismatch: 'સામાન્ય પરિસ્થિતિમાં {soil} માટે ભલામણ કરેલ નથી.',
      insufficientWater: 'આને {need} પાણીની જરૂર છે, જે તમારી {water} કરતાં વધુ છે.',
      bothMismatch: '{soil} અને {water} બંને માટે અયોગ્ય ({need} પાણી જરૂરી).',
    },
    weatherCropReasons: {
      favorableTemp: 'હવામાન અનુકૂળતા: આગામી 7 દિવસનું તાપમાન આ પાકની યોગ્ય મર્યાદામાં છે.',
      helpfulRain: 'હવામાન અનુકૂળતા: 7-દિવસના વરસાદની આગાહી પ્રારંભિક વિકાસમાં મદદ કરશે.',
    },
    weatherCropCautions: {
      heatStress: 'હવામાન સાવધાની: દિવસનું તાપમાન વધારે રહેવાથી ગરમીનો તાણ આવી શકે છે.',
      coldStress: 'હવામાન સાવધાની: ઠંડી રાતો ઉગાવો ધીમો પાડી શકે છે; જમીન ગરમ થાય ત્યાં સુધી રાહ જુઓ.',
      heavyRainWaterlogging: 'હવામાન સાવધાની: ભારે વરસાદથી પાણી ભરાવાનું જોખમ છે; નિતારની વ્યવસ્થા રાખો.',
      drySpellIrrigation: 'હવામાન સાવધાની: ઓછો વરસાદ અને મર્યાદિત પાણી હોવાથી મલ્ચિંગ કરો અથવા ભેજની રાહ જુઓ.',
    },
  },

  pa: {
    engineName: 'FarmPulse ਖੇਤੀਬਾੜੀ ਹਵਾਲਾ ਇੰਜਣ v2.0',
    engineNote:
      'ਸਿਫ਼ਾਰਸ਼ਾਂ ਮਿੱਟੀ, ਮੌਸਮ, ਪਾਣੀ ਅਤੇ ਜ਼ਮੀਨ ਦੇ ਰਕਬੇ ਦੇ ਨਿਯਮਾਂ ਨੂੰ ਮੁਫ਼ਤ Open-Meteo 7-ਦਿਨਾਂ ਦੇ ਮੌਸਮ ਪੂਰਵ-ਅਨੁਮਾਨ ਨਾਲ ਜੋੜਦੀਆਂ ਹਨ। ਸਥਾਨਕ ਮਿੱਟੀ ਪਰਖ ਅਤੇ ਮੰਡੀ ਡਾਟਾ ਜੁੜਨ ਤੱਕ ਝਾੜ, ਖਰਚ ਅਤੇ ਮੁਨਾਫ਼ਾ "ਉਪਲਬਧ ਨਹੀਂ" ਰਹੇਗਾ।',
    ui: {
      weatherTitle: 'ਲਾਈਵ 7-ਦਿਨਾਂ ਦਾ ਮੌਸਮ',
      weatherOfflineTitle: 'ਲਾਈਵ ਮੌਸਮ ਉਪਲਬਧ ਨਹੀਂ',
      weatherOfflineBody:
        'ਇਸ ਵੇਲੇ ਮੁਫ਼ਤ Open-Meteo ਮੌਸਮ ਸੇਵਾ ਉਪਲਬਧ ਨਹੀਂ ਹੋ ਸਕੀ। ਮੌਸਮ, ਮਿੱਟੀ, ਪਾਣੀ ਅਤੇ ਰਕਬੇ ਦੇ ਆਧਾਰ ਤੇ ਸਿਫ਼ਾਰਸ਼ਾਂ ਦਿਖਾਈਆਂ ਗਈਆਂ ਹਨ।',
      weatherTempNow: 'ਮੌਜੂਦਾ ਤਾਪਮਾਨ',
      weatherRange7d: '7-ਦਿਨ ਔਸਤ ਸੀਮਾ',
      weatherRain7d: '7-ਦਿਨ ਮੀਂਹ',
      weatherHumidity: 'ਨਮੀ',
      weatherSource: 'ਸਰੋਤ: Open-Meteo (ਮੁਫ਼ਤ ਮੌਸਮ API)',
      warningsTitle: 'ਖੇਤ, ਪਾਣੀ ਅਤੇ ਮੌਸਮ ਚੇਤਾਵਨੀਆਂ',
      landAreaTipTitle: 'ਜ਼ਮੀਨ ਰਕਬਾ ਯੋਜਨਾ ਸਲਾਹ',
      unsuitableTitle: 'ਤੁਹਾਡੀਆਂ ਹਾਲਤਾਂ ਲਈ ਅਣਉਚਿਤ ਫ਼ਸਲਾਂ',
      unsuitableSubtitle:
        'ਪਾਣੀ ਦੀ ਕਮੀ ਜਾਂ ਮਿੱਟੀ ਮੇਲ ਨਾ ਖਾਣ ਕਾਰਨ ਇਸ ਸੀਜ਼ਨ ਦੀਆਂ ਇਹ ਫ਼ਸਲਾਂ ਬਾਹਰ ਰੱਖੀਆਂ ਗਈਆਂ ਹਨ:',
      waterNeedPrefix: 'ਪਾਣੀ ਦੀ ਲੋੜ:',
      stepHint:
        'ਮੌਸਮ-ਅਧਾਰਤ ਫ਼ਸਲ ਸਿਫ਼ਾਰਸ਼ਾਂ ਅਤੇ ਚੇਤਾਵਨੀਆਂ ਲਈ ਥਾਂ, ਮਿੱਟੀ, ਸੀਜ਼ਨ, ਪਾਣੀ ਅਤੇ ਖੇਤ ਦਾ ਆਕਾਰ ਦਰਜ ਕਰੋ।',
    },
    weatherConditions: {
      clear: 'ਸਾਫ਼ ਅਸਮਾਨ',
      cloudy: 'ਬੱਦਲਵਾਈ',
      fog: 'ਧੁੰਦ',
      rain: 'ਮੀਂਹ / ਬੌਛਾਰਾਂ',
      snow: 'ਕੜਾਕੇ ਦੀ ਠੰਢ / ਬਰਫ਼',
      thunderstorm: 'ਗਰਜ-ਚਮਕ ਨਾਲ ਮੀਂਹ',
      variable: 'ਬਦਲਦਾ ਮੌਸਮ',
    },
    landTips: {
      smallholder:
        'ਛੋਟਾ ਖੇਤ (<= 2 ਏਕੜ): ਨਮੀ ਦੀ ਨਿਗਰਾਨੀ ਅਤੇ ਜੈਵਿਕ ਮਲਚਿੰਗ ਨਾਲ ਇਕੱਲੀ ਜਾਂ ਅੰਤਰ-ਫ਼ਸਲ ਲਈ ਵਧੀਆ।',
      medium:
        'ਦਰਮਿਆਨਾ ਖੇਤ (2–10 ਏਕੜ): ਮੁੱਖ ਫ਼ਸਲ ਦੇ ਨਾਲ ਮਿੱਟੀ ਵਿੱਚ ਨਾਈਟ੍ਰੋਜਨ ਵਧਾਉਣ ਲਈ ਦਾਲਾਂ ਦੀ ਪੱਟੀ ਬੀਜਣਾ ਲਾਹੇਵੰਦ ਹੈ।',
      mediumLowWater:
        'ਸੀਮਤ ਪਾਣੀ ਵਾਲਾ ਦਰਮਿਆਨਾ ਖੇਤ (2–10 ਏਕੜ): ਨਮੀ ਬਚਾਉਣ ਵਾਲੀਆਂ ਪੱਟੀਆਂ ਵਿੱਚ ਵੰਡ ਕੇ ਬਾਜਰਾ ਜਾਂ ਦਾਲਾਂ ਨੂੰ ਤਰਜੀਹ ਦਿਓ।',
      largeHighWater:
        'ਵੱਡਾ ਖੇਤ (> 10 ਏਕੜ): ਸਿੰਚਾਈ ਅਤੇ ਵਾਢੀ ਦਾ ਬੋਝ ਵੰਡਣ ਲਈ ਵੱਖ-ਵੱਖ ਹਿੱਸਿਆਂ ਵਿੱਚ ਵਾਰੀ-ਵਾਰੀ ਬਿਜਾਈ ਕਰੋ।',
      largeLimitedWater:
        'ਸੀਮਤ/ਦਰਮਿਆਨੇ ਪਾਣੀ ਵਾਲਾ ਵੱਡਾ ਖੇਤ (> 10 ਏਕੜ): ਪੂਰੇ ਰਕਬੇ ਵਿੱਚ ਵੱਧ ਪਾਣੀ ਵਾਲੀਆਂ ਫ਼ਸਲਾਂ ਨਾ ਲਾਓ; ਘੱਟ ਪਾਣੀ ਵਾਲੀਆਂ ਫ਼ਸਲਾਂ ਚੁਣੋ।',
    },
    warnings: {
      lowWaterExcluded:
        'ਘੱਟ ਪਾਣੀ ਦੀ ਚੇਤਾਵਨੀ: ਸੀਮਤ ਨਮੀ ਵਿੱਚ ਫ਼ਸਲ ਖਰਾਬ ਹੋਣ ਦੇ ਖ਼ਤਰੇ ਕਾਰਨ ਵੱਧ ਪਾਣੀ ਵਾਲੀਆਂ ਫ਼ਸਲਾਂ ({crops}) ਬਾਹਰ ਰੱਖੀਆਂ ਗਈਆਂ ਹਨ।',
      largePlotWaterLimit:
        'ਜ਼ਮੀਨ ਅਤੇ ਪਾਣੀ ਸੰਤੁਲਨ: ਵੱਡੇ ਰਕਬੇ ਵਿੱਚ ਘੱਟ ਪਾਣੀ ਹੋਣ ਤੇ ਸੋਕਾ-ਸਹਿਣਸ਼ੀਲ ਬਾਜਰਾ/ਜਵਾਰ ਜਾਂ ਦਾਲਾਂ ਨੂੰ ਤਰਜੀਹ ਦਿਓ।',
      sandyWaterLoss:
        'ਮਿੱਟੀ ਨਿਕਾਸੀ ਸਲਾਹ: ਰੇਤਲੀ ਮਿੱਟੀ ਵਿੱਚੋਂ ਪਾਣੀ ਅਤੇ ਤੱਤ ਜਲਦੀ ਹੇਠਾਂ ਚਲੇ ਜਾਂਦੇ ਹਨ; ਹਲਕੀ ਸਿੰਚਾਈ ਅਤੇ ਦੇਸੀ ਰੂੜੀ ਵਰਤੋ।',
      clayeyWaterlogging:
        'ਪਾਣੀ ਖੜ੍ਹਨ ਦੀ ਚੇਤਾਵਨੀ: ਚੀਕਣੀ ਮਿੱਟੀ ਵਿੱਚ ਪਾਣੀ ਹੌਲੀ ਨਿਕਲਦਾ ਹੈ; ਜੜ੍ਹਾਂ ਬਚਾਉਣ ਲਈ ਨਿਕਾਸੀ ਨਾਲੀਆਂ ਸਾਫ਼ ਰੱਖੋ।',
      weatherHeatAlert:
        'ਗਰਮੀ ਚੇਤਾਵਨੀ (7-ਦਿਨ ਔਸਤ ਵੱਧ ਤੋਂ ਵੱਧ {value}°C): ਤੇਜ਼ ਗਰਮੀ ਠੰਢੇ ਮੌਸਮ ਦੀਆਂ ਫ਼ਸਲਾਂ ਤੇ ਦਬਾਅ ਪਾ ਸਕਦੀ ਹੈ।',
      weatherHeavyRainAlert:
        'ਭਾਰੀ ਮੀਂਹ ਦੀ ਸੰਭਾਵਨਾ (ਅਗਲੇ 7 ਦਿਨਾਂ ਵਿੱਚ {value} ਮਿ.ਮੀ.): ਵਾਧੂ ਪਾਣੀ ਨਿਕਲਣ ਤੱਕ ਬਿਜਾਈ ਰੋਕੋ।',
      weatherDryAlert:
        'ਖੁਸ਼ਕ ਮੌਸਮ (7 ਦਿਨਾਂ ਵਿੱਚ {value} ਮਿ.ਮੀ. ਮੀਂਹ): ਬਰਾਨੀ ਬਿਜਾਈ ਤੋਂ ਪਹਿਲਾਂ ਮਿੱਟੀ ਵਿੱਚ ਪੂਰੀ ਨਮੀ ਦਾ ਇੰਤਜ਼ਾਰ ਕਰੋ।',
      weatherColdAlert:
        'ਠੰਢ ਚੇਤਾਵਨੀ (7-ਦਿਨ ਔਸਤ ਘੱਟੋ-ਘੱਟ {value}°C): ਠੰਢੀਆਂ ਰਾਤਾਂ ਗਰਮ ਰੁੱਤ ਦੀਆਂ ਫ਼ਸਲਾਂ ਦੇ ਉਗਾਅ ਨੂੰ ਹੌਲੀ ਕਰ ਸਕਦੀਆਂ ਹਨ।',
    },
    unsuitableReasons: {
      soilMismatch: 'ਆਮ ਹਾਲਤਾਂ ਵਿੱਚ {soil} ਲਈ ਸਿਫ਼ਾਰਸ਼ ਨਹੀਂ ਕੀਤੀ ਜਾਂਦੀ।',
      insufficientWater: 'ਇਸ ਨੂੰ {need} ਪਾਣੀ ਚਾਹੀਦਾ ਹੈ, ਜੋ ਤੁਹਾਡੀ {water} ਤੋਂ ਵੱਧ ਹੈ।',
      bothMismatch: '{soil} ਅਤੇ {water} ਦੋਵਾਂ ਲਈ ਅਣਉਚਿਤ ({need} ਪਾਣੀ ਜ਼ਰੂਰੀ)।',
    },
    weatherCropReasons: {
      favorableTemp: 'ਮੌਸਮ ਅਨੁਕੂਲਤਾ: ਅਗਲੇ 7 ਦਿਨਾਂ ਦਾ ਤਾਪਮਾਨ ਇਸ ਫ਼ਸਲ ਲਈ ਢੁੱਕਵੀਂ ਸੀਮਾ ਵਿੱਚ ਹੈ।',
      helpfulRain: 'ਮੌਸਮ ਅਨੁਕੂਲਤਾ: 7-ਦਿਨਾਂ ਦੀ ਮੀਂਹ ਸੰਭਾਵਨਾ ਸ਼ੁਰੂਆਤੀ ਵਾਧੇ ਵਿੱਚ ਮਦਦ ਕਰੇਗੀ।',
    },
    weatherCropCautions: {
      heatStress: 'ਮੌਸਮ ਸਾਵਧਾਨੀ: ਦਿਨ ਦਾ ਤਾਪਮਾਨ ਵੱਧ ਰਹਿਣ ਨਾਲ ਗਰਮੀ ਦਾ ਤਣਾਅ ਹੋ ਸਕਦਾ ਹੈ।',
      coldStress: 'ਮੌਸਮ ਸਾਵਧਾਨੀ: ਠੰਢੀਆਂ ਰਾਤਾਂ ਉਗਾਅ ਹੌਲੀ ਕਰ ਸਕਦੀਆਂ ਹਨ; ਮਿੱਟੀ ਗਰਮ ਹੋਣ ਦੀ ਉਡੀਕ ਕਰੋ।',
      heavyRainWaterlogging: 'ਮੌਸਮ ਸਾਵਧਾਨੀ: ਭਾਰੀ ਮੀਂਹ ਨਾਲ ਪਾਣੀ ਭਰਨ ਦਾ ਖ਼ਤਰਾ ਹੈ; ਨਿਕਾਸੀ ਪ੍ਰਬੰਧ ਤਿਆਰ ਰੱਖੋ।',
      drySpellIrrigation: 'ਮੌਸਮ ਸਾਵਧਾਨੀ: ਘੱਟ ਮੀਂਹ ਅਤੇ ਸੀਮਤ ਪਾਣੀ ਕਾਰਨ ਮਲਚਿੰਗ ਕਰੋ ਜਾਂ ਨਮੀ ਦੀ ਉਡੀਕ ਕਰੋ।',
    },
  },

  bn: {
    engineName: 'FarmPulse কৃষি রেফারেন্স ইঞ্জিন v2.0',
    engineNote:
      'সুপারিশগুলি মাটি, মৌসুম, জলের প্রাপ্যতা ও জমির আয়তনের নিয়মের সাথে বিনামূল্যের Open-Meteo ৭-দিনের আবহাওয়ার পূর্বাভাস যুক্ত করে তৈরি। স্থানীয় মাটি পরীক্ষা ও বাজার তথ্য যুক্ত না হওয়া পর্যন্ত ফলন, খরচ ও লাভ "উপলব্ধ নয়" দেখানো হবে।',
    ui: {
      weatherTitle: 'সরাসরি ৭-দিনের আবহাওয়ার পূর্বাভাস',
      weatherOfflineTitle: 'সরাসরি আবহাওয়া উপলব্ধ নয়',
      weatherOfflineBody:
        'এই মুহূর্তে বিনামূল্যের Open-Meteo আবহাওয়া পরিষেবা পাওয়া যায়নি। মৌসুম, মাটি, জল এবং জমির আয়তন অনুযায়ী সুপারিশ দেখানো হচ্ছে।',
      weatherTempNow: 'বর্তমান তাপমাত্রা',
      weatherRange7d: '৭-দিনের গড় পরিসর',
      weatherRain7d: '৭-দিনের বৃষ্টি',
      weatherHumidity: 'আর্দ্রতা',
      weatherSource: 'উৎস: Open-Meteo (বিনামূল্যের আবহাওয়া পরিষেবা)',
      warningsTitle: 'জমি, জল ও আবহাওয়া সতর্কতা',
      landAreaTipTitle: 'জমির আয়তন পরিকল্পনা পরামর্শ',
      unsuitableTitle: 'আপনার অবস্থার জন্য অনুপযুক্ত ফসল',
      unsuitableSubtitle:
        'জলের ঘাটতি বা মাটির সাথে অমিল থাকায় এই মৌসুমের ফসলগুলি বাদ দেওয়া হয়েছে:',
      waterNeedPrefix: 'জলের প্রয়োজন:',
      stepHint:
        'আবহাওয়া-ভিত্তিক ফসলের সুপারিশ ও সতর্কতা পেতে অবস্থান, মাটি, মৌসুম, জল ও জমির আয়তন লিখুন।',
    },
    weatherConditions: {
      clear: 'পরিষ্কার আকাশ',
      cloudy: 'মেঘলা আকাশ',
      fog: 'কুয়াশা',
      rain: 'বৃষ্টি / ঝিরিঝিরি বৃষ্টি',
      snow: 'তীব্র ঠান্ডা / তুষার',
      thunderstorm: 'বজ্রসহ বৃষ্টি',
      variable: 'পরিবর্তনশীল আবহাওয়া',
    },
    landTips: {
      smallholder:
        'ছোট জমি (<= ২ একর): আর্দ্রতা পর্যবেক্ষণ ও জৈব মাল্চিং সহ একক বা আন্তঃফসলের জন্য আদর্শ।',
      medium:
        'মাঝারি জমি (২–১০ একর): মূল ফসলের সাথে মাটিতে নাইট্রোজেন বাড়াতে ডালজাতীয় ফসলের সারি রাখা উপকারী।',
      mediumLowWater:
        'সীমিত জলের মাঝারি জমি (২–১০ একর): আর্দ্রতা রক্ষাকারী অংশে ভাগ করে মিলেট বা ডালজাতীয় ফসলে অগ্রাধিকার দিন।',
      largeHighWater:
        'বড় জমি (> ১০ একর): সেচ ও ফসল কাটার চাপ সমান রাখতে ধাপে ধাপে বিভিন্ন ব্লকে বপন করুন।',
      largeLimitedWater:
        'সীমিত/মাঝারি জলের বড় জমি (> ১০ একর): পুরো জমিতে বেশি জলের ফসল চাষ করবেন না; কম জলের ফসল বেছে নিন।',
    },
    warnings: {
      lowWaterExcluded:
        'কম জলের সতর্কতা: সীমিত আর্দ্রতায় ফসলহানির ঝুঁকির কারণে বেশি জলের ফসল ({crops}) বাদ দেওয়া হয়েছে।',
      largePlotWaterLimit:
        'জমি ও জলের ভারসাম্য: বড় জমিতে কম জল থাকলে খরা-সহনশীল মিলেট বা ডালজাতীয় ফসলে অগ্রাধিকার দিন।',
      sandyWaterLoss:
        'মাটি নিষ্কাশন পরামর্শ: বেলে মাটিতে জল ও পুষ্টি দ্রুত নিচে চলে যায়; হালকা সেচ ও জৈব সার ব্যবহার করুন।',
      clayeyWaterlogging:
        'জলাবদ্ধতার সতর্কতা: এঁটেল মাটিতে জল ধীরে নামে; শিকড় বাঁচাতে নিকাশী নালা পরিষ্কার রাখুন।',
      weatherHeatAlert:
        'তাপ সতর্কতা (৭-দিনের গড় সর্বোচ্চ {value}°C): অতিরিক্ত গরম শীতকালীন ফসলে চাপ সৃষ্টি করতে পারে।',
      weatherHeavyRainAlert:
        'ভারী বৃষ্টির পূর্বাভাস (আগামী ৭ দিনে {value} মিমি): অতিরিক্ত জল না নামা পর্যন্ত বপন স্থগিত রাখুন।',
      weatherDryAlert:
        'শুষ্ক আবহাওয়া (৭ দিনে {value} মিমি বৃষ্টি): বৃষ্টিনির্ভর বপনের আগে মাটিতে পর্যাপ্ত আর্দ্রতা আসা পর্যন্ত অপেক্ষা করুন।',
      weatherColdAlert:
        'শীতল তাপমাত্রার সতর্কতা (৭-দিনের গড় সর্বনিম্ন {value}°C): ঠান্ডা রাত গ্রীষ্মকালীন ফসলের অঙ্কুরোদগম ধীর করতে পারে।',
    },
    unsuitableReasons: {
      soilMismatch: 'সাধারণ অবস্থায় {soil}-এর জন্য সুপারিশকৃত নয়।',
      insufficientWater: 'এর জন্য {need} জল প্রয়োজন, যা আপনার {water}-এর চেয়ে বেশি।',
      bothMismatch: '{soil} এবং {water} উভয়ের জন্যই অনুপযুক্ত ({need} জল প্রয়োজন)।',
    },
    weatherCropReasons: {
      favorableTemp: 'আবহাওয়া সামঞ্জস্য: আগামী ৭ দিনের তাপমাত্রা এই ফসলের উপযুক্ত সীমার মধ্যে রয়েছে।',
      helpfulRain: 'আবহাওয়া সামঞ্জস্য: ৭-দিনের বৃষ্টির পূর্বাভাস প্রাথমিক বৃদ্ধিতে সহায়তা করবে।',
    },
    weatherCropCautions: {
      heatStress: 'আবহাওয়া সতর্কতা: দিনের তাপমাত্রা বেশি থাকায় তাপজনিত চাপ হতে পারে।',
      coldStress: 'আবহাওয়া সতর্কতা: ঠান্ডা রাত অঙ্কুরোদগম ধীর করতে পারে; মাটি উষ্ণ হওয়া পর্যন্ত অপেক্ষা করুন।',
      heavyRainWaterlogging: 'আবহাওয়া সতর্কতা: ভারী বৃষ্টির পূর্বাভাসে জলাবদ্ধতার ঝুঁকি রয়েছে; নিকাশী ব্যবস্থা রাখুন।',
      drySpellIrrigation: 'আবহাওয়া সতর্কতা: কম বৃষ্টি ও সীমিত জলের কারণে মাল্চিং করুন বা আর্দ্রতার জন্য অপেক্ষা করুন।',
    },
  },
}

export function getPlannerV2Copy(language) {
  return PLANNER_V2_LOCALES[language] || PLANNER_V2_LOCALES.te
}

export { PLANNER_V2_LOCALES }
