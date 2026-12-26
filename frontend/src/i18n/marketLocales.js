/**
 * Complete 10-language dictionary for FarmPulse AI Market Intelligence.
 * Supports: te (default), hi, en, ta, kn, ml, mr, gu, pa, bn.
 */

const MARKET_LOCALES = {
  en: {
    badge: 'Market Intelligence · Open Government Data',
    title: 'Mandi Price & Market Comparison',
    subtitle:
      'Look up crop-wise wholesale prices, compare nearby districts and mandis, and view verified arrival trends when live AGMARKNET open data is available.',
    openFeatureCta: 'Open Market Intelligence',
    formHint:
      'Select or type a crop name and optionally narrow by State and District. FarmPulse AI never invents prices—unavailable feeds are clearly marked.',
    cropLabel: 'Crop / Commodity',
    cropPlaceholder: 'e.g. Tomato, Onion, Paddy, Wheat',
    quickCropsLabel: 'Quick select:',
    stateLabel: 'State (Optional)',
    statePlaceholder: 'e.g. Telangana, Maharashtra',
    districtLabel: 'District (Optional)',
    districtPlaceholder: 'e.g. Warangal, Nashik',
    submitBtn: 'Check Market Prices',
    submittingBtn: 'Checking Market Prices...',
    emptyTitle: 'Transparent Open-Data Market Lookup',
    emptyDesc:
      'Choose a crop above and click "Check Market Prices" to retrieve verified AGMARKNET wholesale mandi records (₹ / Quintal) with district comparisons and last updated timestamps.',
    emptyNotice:
      'If live AGMARKNET data cannot be retrieved or no matching records exist today, Market Intelligence clearly displays Unavailable instead of estimating or fabricating prices.',
    sourceLabel: 'Data Source',
    lastUpdatedLabel: 'Last Updated / Checked',
    statusUnavailableTitle: 'Live Market Prices Unavailable',
    statusKeyHint:
      'To enable live nationwide mandi prices for ₹0, sign up for a free API key at data.gov.in and set DATA_GOV_API_KEY in backend/.env.',
    officialPortalsTitle: 'Verify Directly on Official Portals',
    summaryAvgModal: 'Avg Modal Price',
    summaryLowest: 'Lowest Modal',
    summaryHighest: 'Highest Modal',
    summaryMarkets: 'Markets / Districts',
    perQuintal: '₹ / qtl',
    comparisonTitle: 'District & Market-Wise Price Comparison',
    colDistrict: 'District & State',
    colMarket: 'Market (Mandi)',
    colVariety: 'Variety / Grade',
    colMinPrice: 'Min Price',
    colModalPrice: 'Modal Price',
    colMaxPrice: 'Max Price',
    colDate: 'Arrival Date',
    trendTitle: 'Historical Price Trends',
    trendUnavailableTitle: 'Historical Price Trend Unavailable',
    trendSamples: 'records',
    validation: {
      invalidCommodity: 'Please enter a crop or commodity name (2 to 60 characters).',
      genericError: 'Unable to check market prices right now.',
    },
    commodities: {
      tomato: 'Tomato',
      onion: 'Onion',
      potato: 'Potato',
      paddy: 'Paddy (Rice)',
      wheat: 'Wheat',
      maize: 'Maize (Corn)',
      cotton: 'Cotton',
      soyabean: 'Soybean',
      groundnut: 'Groundnut (Peanut)',
      'bengal-gram': 'Chickpea (Chana)',
      turmeric: 'Turmeric',
      chilli: 'Red Chilli',
    },
    statusMessages: {
      api_key_required:
        'Live AGMARKNET mandi prices are currently unavailable because the free DATA_GOV_API_KEY is not configured on the backend server.',
      invalid_api_key:
        'The configured data.gov.in API key was rejected. Live mandi prices are currently unavailable.',
      no_records:
        'No matching AGMARKNET mandi price records were found for this crop and location filter today.',
      upstream_error:
        'The open government data feed returned an unexpected error. Live prices are temporarily unavailable.',
      upstream_unreachable:
        'Unable to reach the free data.gov.in AGMARKNET service right now. No synthetic prices are shown.',
    },
  },

  te: {
    badge: 'మార్కెట్ ఇంటెలిజెన్స్ · ఉచిత ప్రభుత్వ డేటా',
    title: 'మండీ ధరలు & మార్కెట్ పోలిక',
    subtitle:
      'పంటల వారీగా హోల్‌సేల్ ధరలను చూడండి, జిల్లా మరియు మార్కెట్ల వారీగా ధరలను పోల్చండి మరియు ప్రత్యక్ష AGMARKNET డేటా అందుబాటులో ఉన్నప్పుడు ధరల ధోరణులను పరిశీలించండి.',
    openFeatureCta: 'మార్కెట్ ఇంటెలిజెన్స్ తెరవండి',
    formHint:
      'పంట పేరు ఎంచుకోండి లేదా టైప్ చేయండి; అవసరమైతే రాష్ట్రం మరియు జిల్లాతో ఫిల్టర్ చేయండి. FarmPulse AI ఎప్పుడూ నకిలీ ధరలు చూపదు.',
    cropLabel: 'పంట / సరుకు',
    cropPlaceholder: 'ఉదా: టమాటా, ఉల్లిపాయ, వరి, గోధుమ',
    quickCropsLabel: 'త్వరిత ఎంపిక:',
    stateLabel: 'రాష్ట్రం (ఐచ్ఛికం)',
    statePlaceholder: 'ఉదా: తెలంగాణ, ఆంధ్రప్రదేశ్',
    districtLabel: 'జిల్లా (ఐచ్ఛికం)',
    districtPlaceholder: 'ఉదా: వరంగల్, గుంటూరు',
    submitBtn: 'మార్కెట్ ధరలు చూడండి',
    submittingBtn: 'మార్కెట్ ధరలు తనిఖీ చేస్తోంది...',
    emptyTitle: 'పారదర్శక ఓపెన్-డేటా మార్కెట్ శోధన',
    emptyDesc:
      'ధృవీకరించబడిన AGMARKNET హోల్‌సేల్ మండీ ధరలు (₹ / క్వింటాల్), జిల్లాల పోలిక మరియు తాజా సమయాన్ని పొందడానికి పైన పంటను ఎంచుకుని "మార్కెట్ ధరలు చూడండి" క్లిక్ చేయండి.',
    emptyNotice:
      'ప్రత్యక్ష AGMARKNET డేటా అందుబాటులో లేకపోతే లేదా నేటి రికార్డులు లేకపోతే, అంచనా లేదా నకిలీ ధరలు చూపకుండా స్పష్టంగా "అందుబాటులో లేదు" అని చూపబడుతుంది.',
    sourceLabel: 'డేటా మూలం',
    lastUpdatedLabel: 'చివరిగా నవీకరించిన సమయం',
    statusUnavailableTitle: 'ప్రత్యక్ష మార్కెట్ ధరలు అందుబాటులో లేవు',
    statusKeyHint:
      'ఉచిత దేశవ్యాప్త మండీ ధరలను పొందడానికి data.gov.in లో ఉచిత API కీ తీసుకుని backend/.env లో DATA_GOV_API_KEY గా జతచేయండి.',
    officialPortalsTitle: 'అధికారిక పోర్టళ్లలో నేరుగా తనిఖీ చేయండి',
    summaryAvgModal: 'సగటు మోడల్ ధర',
    summaryLowest: 'కనిష్ట మోడల్ ధర',
    summaryHighest: 'గరిష్ట మోడల్ ధర',
    summaryMarkets: 'మార్కెట్లు / జిల్లాలు',
    perQuintal: '₹ / క్వింటాల్',
    comparisonTitle: 'జిల్లా & మార్కెట్ల వారీ ధరల పోలిక',
    colDistrict: 'జిల్లా & రాష్ట్రం',
    colMarket: 'మార్కెట్ (మండీ)',
    colVariety: 'రకం / గ్రేడ్',
    colMinPrice: 'కనిష్ట ధర',
    colModalPrice: 'మోడల్ ధర',
    colMaxPrice: 'గరిష్ట ధర',
    colDate: 'వచ్చిన తేదీ',
    trendTitle: 'గత ధరల ధోరణి',
    trendUnavailableTitle: 'చారిత్రక ధరల ధోరణి అందుబాటులో లేదు',
    trendSamples: 'రికార్డులు',
    validation: {
      invalidCommodity: 'దయచేసి 2 నుండి 60 అక్షరాల మధ్య పంట పేరు నమోదు చేయండి.',
      genericError: 'ప్రస్తుతం మార్కెట్ ధరలను తనిఖీ చేయలేకపోయాము.',
    },
    commodities: {
      tomato: 'టమాటా (Tomato)',
      onion: 'ఉల్లిపాయ (Onion)',
      potato: 'బంగాళాదుంప (Potato)',
      paddy: 'వరి (Paddy)',
      wheat: 'గోధుమ (Wheat)',
      maize: 'మొక్కజొన్న (Maize)',
      cotton: 'పత్తి (Cotton)',
      soyabean: 'సోయాబీన్ (Soybean)',
      groundnut: 'వేరుశెనగ (Groundnut)',
      'bengal-gram': 'శనగలు (Chickpea)',
      turmeric: 'పసుపు (Turmeric)',
      chilli: 'ఎండుమిర్చి (Red Chilli)',
    },
    statusMessages: {
      api_key_required:
        'బ్యాకెండ్ సర్వర్‌లో ఉచిత DATA_GOV_API_KEY సెటప్ చేయకపోవడం వల్ల ప్రత్యక్ష AGMARKNET మండీ ధరలు ప్రస్తుతం అందుబాటులో లేవు.',
      invalid_api_key:
        'సెట్ చేసిన data.gov.in API కీ ఆమోదించబడలేదు. ప్రత్యక్ష మండీ ధరలు ప్రస్తుతం అందుబాటులో లేవు.',
      no_records:
        'ఈ పంట మరియు ప్రాంతం కోసం నేడు AGMARKNET మండీ ధరల రికార్డులు లభించలేదు.',
      upstream_error:
        'ప్రభుత్వ ఓపెన్ డేటా సర్వర్ లోపం చూపింది. ప్రత్యక్ష ధరలు తాత్కాలికంగా అందుబాటులో లేవు.',
      upstream_unreachable:
        'ప్రస్తుతం ఉచిత data.gov.in AGMARKNET సేవకు కనెక్ట్ కాలేకపోయాము. నకిలీ ధరలు చూపబడవు.',
    },
  },

  hi: {
    badge: 'मार्केट इंटेलिजेंस · खुला सरकारी डेटा',
    title: 'मंडी भाव और बाज़ार तुलना',
    subtitle:
      'फसल-वार थोक मंडी भाव देखें, जिलों और मंडियों की तुलना करें, और लाइव AGMARKNET डेटा उपलब्ध होने पर मूल्य रुझान देखें।',
    openFeatureCta: 'मार्केट इंटेलिजेंस खोलें',
    formHint:
      'फसल चुनें या टाइप करें और चाहें तो राज्य व जिले के अनुसार फ़िल्टर करें। FarmPulse AI कभी भी नकली भाव नहीं दिखाता।',
    cropLabel: 'फसल / जिंस',
    cropPlaceholder: 'जैसे: टमाटर, प्याज़, धान, गेहूँ',
    quickCropsLabel: 'त्वरित चयन:',
    stateLabel: 'राज्य (वैकल्पिक)',
    statePlaceholder: 'जैसे: मध्य प्रदेश, महाराष्ट्र',
    districtLabel: 'जिला (वैकल्पिक)',
    districtPlaceholder: 'जैसे: इंदौर, नासिक',
    submitBtn: 'मंडी भाव देखें',
    submittingBtn: 'मंडी भाव खोजे जा रहे हैं...',
    emptyTitle: 'पारदर्शी ओपन-डेटा बाज़ार खोज',
    emptyDesc:
      'सत्यापित AGMARKNET थोक मंडी भाव (₹ / क्विंटल), जिला-वार तुलना और अपडेट समय देखने के लिए ऊपर फसल चुनें और "मंडी भाव देखें" पर क्लिक करें।',
    emptyNotice:
      'यदि लाइव AGMARKNET डेटा नहीं मिल पाता या आज कोई रिकॉर्ड नहीं है, तो नकली भाव गढ़ने के बजाय स्पष्ट रूप से "उपलब्ध नहीं" दिखाया जाता है।',
    sourceLabel: 'डेटा स्रोत',
    lastUpdatedLabel: 'अंतिम अपडेट / जाँच समय',
    statusUnavailableTitle: 'लाइव मंडी भाव उपलब्ध नहीं',
    statusKeyHint:
      'निःशुल्क देशव्यापी मंडी भाव चालू करने के लिए data.gov.in पर मुफ्त API कुंजी बनाएँ और backend/.env में DATA_GOV_API_KEY जोड़ें।',
    officialPortalsTitle: 'आधिकारिक पोर्टल पर सीधे जाँचें',
    summaryAvgModal: 'औसत मॉडल भाव',
    summaryLowest: 'न्यूनतम मॉडल भाव',
    summaryHighest: 'अधिकतम मॉडल भाव',
    summaryMarkets: 'मंडियाँ / जिले',
    perQuintal: '₹ / क्विंटल',
    comparisonTitle: 'जिला और मंडी-वार भाव तुलना',
    colDistrict: 'जिला और राज्य',
    colMarket: 'मंडी (बाज़ार)',
    colVariety: 'किस्म / ग्रेड',
    colMinPrice: 'न्यूनतम भाव',
    colModalPrice: 'मॉडल भाव',
    colMaxPrice: 'अधिकतम भाव',
    colDate: 'आवक तिथि',
    trendTitle: 'ऐतिहासिक मूल्य रुझान',
    trendUnavailableTitle: 'ऐतिहासिक मूल्य रुझान उपलब्ध नहीं',
    trendSamples: 'रिकॉर्ड',
    validation: {
      invalidCommodity: 'कृपया 2 से 60 अक्षरों के बीच फसल का नाम दर्ज करें।',
      genericError: 'अभी मंडी भाव जाँचे नहीं जा सके।',
    },
    commodities: {
      tomato: 'टमाटर (Tomato)',
      onion: 'प्याज़ (Onion)',
      potato: 'आलू (Potato)',
      paddy: 'धान (Paddy)',
      wheat: 'गेहूँ (Wheat)',
      maize: 'मक्का (Maize)',
      cotton: 'कपास (Cotton)',
      soyabean: 'सोयाबीन (Soybean)',
      groundnut: 'मूँगफली (Groundnut)',
      'bengal-gram': 'चना (Chickpea)',
      turmeric: 'हल्दी (Turmeric)',
      chilli: 'लाल मिर्च (Red Chilli)',
    },
    statusMessages: {
      api_key_required:
        'बैकएंड सर्वर पर निःशुल्क DATA_GOV_API_KEY सेट न होने के कारण लाइव AGMARKNET मंडी भाव अभी उपलब्ध नहीं हैं।',
      invalid_api_key:
        'कॉन्फ़िगर की गई data.gov.in API कुंजी अस्वीकृत हुई। लाइव मंडी भाव उपलब्ध नहीं हैं।',
      no_records:
        'आज इस फसल और क्षेत्र के लिए AGMARKNET मंडी रिकॉर्ड नहीं मिले।',
      upstream_error:
        'सरकारी ओपन डेटा फ़ीड से त्रुटि आई। लाइव भाव अस्थायी रूप से उपलब्ध नहीं हैं।',
      upstream_unreachable:
        'निःशुल्क data.gov.in AGMARKNET सेवा से संपर्क नहीं हो सका। कोई नकली भाव नहीं दिखाए गए हैं।',
    },
  },

  ta: {
    badge: 'சந்தை நுண்ணறிவு · திறந்த அரசு தரவு',
    title: 'மண்டி விலை & சந்தை ஒப்பீடு',
    subtitle:
      'பயிர் வாரியான மொத்த மண்டி விலைகளைப் பாருங்கள், மாவட்டங்கள் மற்றும் சந்தைகளை ஒப்பிடுங்கள், நேரடி AGMARKNET தரவு உள்ளபோது விலை போக்குகளைப் பாருங்கள்.',
    openFeatureCta: 'சந்தை நுண்ணறிவைத் திற',
    formHint:
      'பயிர் பெயரைத் தேர்ந்தெடுக்கவும் அல்லது உள்ளிடவும்; மாநிலம் மற்றும் மாவட்டம் மூலம் வடிகட்டலாம். FarmPulse AI போலி விலைகளை உருவாக்காது.',
    cropLabel: 'பயிர் / பொருள்',
    cropPlaceholder: 'எ.கா: தக்காளி, வெங்காயம், நெல், கோதுமை',
    quickCropsLabel: 'விரைவுத் தேர்வு:',
    stateLabel: 'மாநிலம் (விருப்பம்)',
    statePlaceholder: 'எ.கா: தமிழ்நாடு, ஆந்திரா',
    districtLabel: 'மாவட்டம் (விருப்பம்)',
    districtPlaceholder: 'எ.கா: மதுரை, கோயம்புத்தூர்',
    submitBtn: 'சந்தை விலைகளைப் பார்',
    submittingBtn: 'சந்தை விலைகள் சரிபார்க்கப்படுகின்றன...',
    emptyTitle: 'வெளிப்படையான திறந்த தரவு சந்தை தேடல்',
    emptyDesc:
      'சரிபார்க்கப்பட்ட AGMARKNET மொத்த மண்டி விலைகள் (₹ / குவிண்டால்), மாவட்ட ஒப்பீடு மற்றும் புதுப்பிக்கப்பட்ட நேரத்தைப் பெற பயிரைத் தேர்ந்தெடுக்கவும்.',
    emptyNotice:
      'நேரடி AGMARKNET தரவு கிடைக்காவிட்டால் அல்லது இன்று பதிவுகள் இல்லாவிட்டால், போலி விலைகள் இல்லாமல் "கிடைக்கவில்லை" எனத் தெளிவாகக் காட்டப்படும்.',
    sourceLabel: 'தரவு ஆதாரம்',
    lastUpdatedLabel: 'கடைசியாகப் புதுப்பித்த நேரம்',
    statusUnavailableTitle: 'நேரடி சந்தை விலைகள் கிடைக்கவில்லை',
    statusKeyHint:
      'இலவச நாடு தழுவிய மண்டி விலைகளை இயக்க data.gov.in இல் இலவச API விசையைப் பெற்று backend/.env இல் DATA_GOV_API_KEY என அமைக்கவும்.',
    officialPortalsTitle: 'அதிகாரப்பூர்வ தளங்களில் நேரடியாகச் சரிபார்க்கவும்',
    summaryAvgModal: 'சராசரி மாதிரி விலை',
    summaryLowest: 'குறைந்த மாதிரி விலை',
    summaryHighest: 'உயர்ந்த மாதிரி விலை',
    summaryMarkets: 'சந்தைகள் / மாவட்டங்கள்',
    perQuintal: '₹ / குவிண்டால்',
    comparisonTitle: 'மாவட்டம் & சந்தை வாரியான விலை ஒப்பீடு',
    colDistrict: 'மாவட்டம் & மாநிலம்',
    colMarket: 'சந்தை (மண்டி)',
    colVariety: 'ரகம் / தரம்',
    colMinPrice: 'குறைந்த விலை',
    colModalPrice: 'மாதிரி விலை',
    colMaxPrice: 'அதிகபட்ச விலை',
    colDate: 'வருகைத் தேதி',
    trendTitle: 'வரலாற்று விலை போக்குகள்',
    trendUnavailableTitle: 'வரலாற்று விலை போக்கு கிடைக்கவில்லை',
    trendSamples: 'பதிவுகள்',
    validation: {
      invalidCommodity: '2 முதல் 60 எழுத்துகளுக்குள் பயிர் பெயரை உள்ளிடவும்.',
      genericError: 'தற்போது சந்தை விலைகளைப் பெற முடியவில்லை.',
    },
    commodities: {
      tomato: 'தக்காளி (Tomato)',
      onion: 'வெங்காயம் (Onion)',
      potato: 'உருளைக்கிழங்கு (Potato)',
      paddy: 'நெல் (Paddy)',
      wheat: 'கோதுமை (Wheat)',
      maize: 'மக்காச்சோளம் (Maize)',
      cotton: 'பருத்தி (Cotton)',
      soyabean: 'சோயாபீன் (Soybean)',
      groundnut: 'நிலக்கடலை (Groundnut)',
      'bengal-gram': 'கொண்டைக்கடலை (Chickpea)',
      turmeric: 'மஞ்சள் (Turmeric)',
      chilli: 'சிவப்பு மிளகாய் (Red Chilli)',
    },
    statusMessages: {
      api_key_required:
        'சர்வரில் இலவச DATA_GOV_API_KEY அமைக்கப்படாததால் நேரடி AGMARKNET மண்டி விலைகள் தற்போது கிடைக்கவில்லை.',
      invalid_api_key:
        'அமைக்கப்பட்ட data.gov.in API விசை ஏற்கப்படவில்லை. நேரடி விலைகள் கிடைக்கவில்லை.',
      no_records:
        'இன்று இந்தப் பயிர் மற்றும் இடத்திற்கான AGMARKNET மண்டி பதிவுகள் இல்லை.',
      upstream_error:
        'அரசு திறந்த தரவு சேவையில் பிழை ஏற்பட்டது. நேரடி விலைகள் தற்காலிகமாகக் கிடைக்கவில்லை.',
      upstream_unreachable:
        'இலவச data.gov.in AGMARKNET சேவையைத் தொடர்பு கொள்ள முடியவில்லை. போலி விலைகள் காட்டப்படாது.',
    },
  },

  kn: {
    badge: 'ಮಾರುಕಟ್ಟೆ ಮಾಹಿತಿ · ಮುಕ್ತ ಸರ್ಕಾರಿ ದತ್ತಾಂಶ',
    title: 'ಮಂಡಿ ಬೆಲೆಗಳು ಮತ್ತು ಮಾರುಕಟ್ಟೆ ಹೋಲಿಕೆ',
    subtitle:
      'ಬೆಳೆವಾರು ಸಗಟು ಬೆಲೆಗಳನ್ನು ನೋಡಿ, ಜಿಲ್ಲೆ ಮತ್ತು ಮಂಡಿವಾರು ಬೆಲೆಗಳನ್ನು ಹೋಲಿಸಿ, ಲೈವ್ AGMARKNET ದತ್ತಾಂಶ ಲಭ್ಯವಿದ್ದಾಗ ಬೆಲೆ ಪ್ರವೃತ್ತಿಯನ್ನು ವೀಕ್ಷಿಸಿ.',
    openFeatureCta: 'ಮಾರುಕಟ್ಟೆ ಮಾಹಿತಿ ತೆರೆಯಿರಿ',
    formHint:
      'ಬೆಳೆ ಹೆಸರನ್ನು ಆಯ್ಕೆಮಾಡಿ ಅಥವಾ ನಮೂದಿಸಿ; ಬೇಕಾದರೆ ರಾಜ್ಯ ಮತ್ತು ಜಿಲ್ಲೆಯಿಂದ ಫಿಲ್ಟರ್ ಮಾಡಿ. FarmPulse AI ನಕಲಿ ಬೆಲೆಗಳನ್ನು ತೋರಿಸುವುದಿಲ್ಲ.',
    cropLabel: 'ಬೆಳೆ / ಸರಕು',
    cropPlaceholder: 'ಉದಾ: ಟೊಮೆಟೊ, ಈರುಳ್ಳಿ, ಭತ್ತ, ಗೋಧಿ',
    quickCropsLabel: 'ತ್ವರಿತ ಆಯ್ಕೆ:',
    stateLabel: 'ರಾಜ್ಯ (ಐಚ್ಛಿಕ)',
    statePlaceholder: 'ಉದಾ: ಕರ್ನಾಟಕ, ಮಹಾರಾಷ್ಟ್ರ',
    districtLabel: 'ಜಿಲ್ಲೆ (ಐಚ್ಛಿಕ)',
    districtPlaceholder: 'ಉದಾ: ಬೆಂಗಳೂರು, ಮೈಸೂರು',
    submitBtn: 'ಮಾರುಕಟ್ಟೆ ಬೆಲೆ ಪರಿಶೀಲಿಸಿ',
    submittingBtn: 'ಮಾರುಕಟ್ಟೆ ಬೆಲೆಗಳನ್ನು ಪರಿಶೀಲಿಸಲಾಗುತ್ತಿದೆ...',
    emptyTitle: 'ಪಾರದರ್ಶಕ ಮುಕ್ತ-ದತ್ತಾಂಶ ಮಾರುಕಟ್ಟೆ ಹುಡುಕಾಟ',
    emptyDesc:
      'ದೃಢೀಕೃತ AGMARKNET ಸಗಟು ಮಂಡಿ ಬೆಲೆಗಳು (₹ / ಕ್ವಿಂಟಾಲ್), ಜಿಲ್ಲಾ ಹೋಲಿಕೆ ಮತ್ತು ನವೀಕರಿಸಿದ ಸಮಯವನ್ನು ಪಡೆಯಲು ಮೇಲಿನ ಬೆಳೆಯನ್ನು ಆಯ್ಕೆಮಾಡಿ.',
    emptyNotice:
      'ಲೈವ್ AGMARKNET ದತ್ತಾಂಶ ಲಭ್ಯವಿಲ್ಲದಿದ್ದರೆ ಅಥವಾ ಇಂದು ದಾಖಲೆಗಳಿಲ್ಲದಿದ್ದರೆ, ಊಹಿಸಿದ ಬೆಲೆಗಳನ್ನು ತೋರಿಸದೆ ಸ್ಪಷ್ಟವಾಗಿ "ಲಭ್ಯವಿಲ್ಲ" ಎಂದು ತೋರಿಸಲಾಗುತ್ತದೆ.',
    sourceLabel: 'ದತ್ತಾಂಶ ಮೂಲ',
    lastUpdatedLabel: 'ಕೊನೆಯದಾಗಿ ನವೀಕರಿಸಿದ ಸಮಯ',
    statusUnavailableTitle: 'ಲೈವ್ ಮಾರುಕಟ್ಟೆ ಬೆಲೆಗಳು ಲಭ್ಯವಿಲ್ಲ',
    statusKeyHint:
      'ಉಚಿತ ದೇಶವ್ಯಾಪಿ ಮಂಡಿ ಬೆಲೆಗಳನ್ನು ಸಕ್ರಿಯಗೊಳಿಸಲು data.gov.in ನಲ್ಲಿ ಉಚಿತ API ಕೀ ಪಡೆದು backend/.env ನಲ್ಲಿ DATA_GOV_API_KEY ಸೇರಿಸಿ.',
    officialPortalsTitle: 'ಅಧಿಕೃತ ಪೋರ್ಟಲ್‌ಗಳಲ್ಲಿ ನೇರವಾಗಿ ಪರಿಶೀಲಿಸಿ',
    summaryAvgModal: 'ಸರಾಸರಿ ಮಾದರಿ ಬೆಲೆ',
    summaryLowest: 'ಕನಿಷ್ಠ ಮಾದರಿ ಬೆಲೆ',
    summaryHighest: 'ಗರಿಷ್ಠ ಮಾದರಿ ಬೆಲೆ',
    summaryMarkets: 'ಮಾರುಕಟ್ಟೆಗಳು / ಜಿಲ್ಲೆಗಳು',
    perQuintal: '₹ / ಕ್ವಿಂಟಾಲ್',
    comparisonTitle: 'ಜಿಲ್ಲೆ ಮತ್ತು ಮಾರುಕಟ್ಟೆವಾರು ಬೆಲೆ ಹೋಲಿಕೆ',
    colDistrict: 'ಜಿಲ್ಲೆ ಮತ್ತು ರಾಜ್ಯ',
    colMarket: 'ಮಾರುಕಟ್ಟೆ (ಮಂಡಿ)',
    colVariety: 'ತಳಿ / ದರ್ಜೆ',
    colMinPrice: 'ಕನಿಷ್ಠ ಬೆಲೆ',
    colModalPrice: 'ಮಾದರಿ ಬೆಲೆ',
    colMaxPrice: 'ಗರಿಷ್ಠ ಬೆಲೆ',
    colDate: 'ಆವಕ ದಿನಾಂಕ',
    trendTitle: 'ಐತಿಹಾಸಿಕ ಬೆಲೆ ಪ್ರವೃತ್ತಿ',
    trendUnavailableTitle: 'ಐತಿಹಾಸಿಕ ಬೆಲೆ ಪ್ರವೃತ್ತಿ ಲಭ್ಯವಿಲ್ಲ',
    trendSamples: 'ದಾಖಲೆಗಳು',
    validation: {
      invalidCommodity: 'ದಯವಿಟ್ಟು 2 ರಿಂದ 60 ಅಕ್ಷರಗಳ ನಡುವೆ ಬೆಳೆಯ ಹೆಸರನ್ನು ನಮೂದಿಸಿ.',
      genericError: 'ಈಗ ಮಾರುಕಟ್ಟೆ ಬೆಲೆಗಳನ್ನು ಪರಿಶೀಲಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ.',
    },
    commodities: {
      tomato: 'ಟೊಮೆಟೊ (Tomato)',
      onion: 'ಈರುಳ್ಳಿ (Onion)',
      potato: 'ಆಲೂಗಡ್ಡೆ (Potato)',
      paddy: 'ಭತ್ತ (Paddy)',
      wheat: 'ಗೋಧಿ (Wheat)',
      maize: 'ಮೆಕ್ಕೆಜೋಳ (Maize)',
      cotton: 'ಹತ್ತಿ (Cotton)',
      soyabean: 'ಸೋಯಾಬೀನ್ (Soybean)',
      groundnut: 'ಶೇಂಗಾ (Groundnut)',
      'bengal-gram': 'ಕಡಲೆ (Chickpea)',
      turmeric: 'ಅರಿಶಿನ (Turmeric)',
      chilli: 'ಕೆಂಪು ಮೆಣಸಿನಕಾಯಿ (Red Chilli)',
    },
    statusMessages: {
      api_key_required:
        'ಸರ್ವರ್‌ನಲ್ಲಿ ಉಚಿತ DATA_GOV_API_KEY ಹೊಂದಿಸದ ಕಾರಣ ಲೈವ್ AGMARKNET ಮಂಡಿ ಬೆಲೆಗಳು ಸದ್ಯಕ್ಕೆ ಲಭ್ಯವಿಲ್ಲ.',
      invalid_api_key:
        'ಹೊಂದಿಸಲಾದ data.gov.in API ಕೀ ತಿರಸ್ಕರಿಸಲ್ಪಟ್ಟಿದೆ. ಲೈವ್ ಮಂಡಿ ಬೆಲೆಗಳು ಲಭ್ಯವಿಲ್ಲ.',
      no_records:
        'ಇಂದು ಈ ಬೆಳೆ ಮತ್ತು ಸ್ಥಳಕ್ಕಾಗಿ ಯಾವುದೇ AGMARKNET ಮಂಡಿ ದಾಖಲೆಗಳು ಸಿಗಲಿಲ್ಲ.',
      upstream_error:
        'ಸರ್ಕಾರಿ ಮುಕ್ತ ದತ್ತಾಂಶ ಸೇವೆಯಲ್ಲಿ ದೋಷ ಕಂಡುಬಂದಿದೆ. ಲೈವ್ ಬೆಲೆಗಳು ತಾತ್ಕಾಲಿಕವಾಗಿ ಲಭ್ಯವಿಲ್ಲ.',
      upstream_unreachable:
        'ಉಚಿತ data.gov.in AGMARKNET ಸೇವೆಯನ್ನು ಸಂಪರ್ಕಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ. ಯಾವುದೇ ನಕಲಿ ಬೆಲೆಗಳನ್ನು ತೋರಿಸಲಾಗಿಲ್ಲ.',
    },
  },

  ml: {
    badge: 'മാർക്കറ്റ് ഇന്റലിജൻസ് · ഓപ്പൺ ഗവൺമെന്റ് ഡാറ്റ',
    title: 'മണ്ഡി വിലയും വിപണി താരതമ്യവും',
    subtitle:
      'വിള തിരിച്ചുള്ള മൊത്തവ്യാപാര വിലകൾ പരിശോധിക്കുക, ജില്ലകളും മണ്ഡികളും താരതമ്യം ചെയ്യുക, തത്സമയ AGMARKNET ഡാറ്റ ലഭിക്കുമ്പോൾ വില പ്രവണതകൾ കാണുക.',
    openFeatureCta: 'മാർക്കറ്റ് ഇന്റലിജൻസ് തുറക്കുക',
    formHint:
      'വിളയുടെ പേര് തിരഞ്ഞെടുക്കുക അല്ലെങ്കിൽ ടൈപ്പ് ചെയ്യുക; സംസ്ഥാനവും ജില്ലയും നൽകി ഫിൽട്ടർ ചെയ്യാം. FarmPulse AI വ്യാജ വിലകൾ കാണിക്കില്ല.',
    cropLabel: 'വിള / ചരക്ക്',
    cropPlaceholder: 'ഉദാ: തക്കാളി, ഉള്ളി, നെല്ല്, ഗോതമ്പ്',
    quickCropsLabel: 'വേഗത്തിൽ തിരഞ്ഞെടുക്കുക:',
    stateLabel: 'സംസ്ഥാനം (ഐച്ഛികം)',
    statePlaceholder: 'ഉദാ: കേരളം, തമിഴ്‌നാട്',
    districtLabel: 'ജില്ല (ഐച്ഛികം)',
    districtPlaceholder: 'ഉദാ: പാലക്കാട്, എറണാകുളം',
    submitBtn: 'വിപണി വില പരിശോധിക്കുക',
    submittingBtn: 'വിപണി വില പരിശോധിക്കുന്നു...',
    emptyTitle: 'സുതാര്യമായ ഓപ്പൺ-ഡാറ്റ വിപണി തിരയൽ',
    emptyDesc:
      'സാധൂകരിച്ച AGMARKNET മൊത്ത മണ്ഡി വിലകൾ (₹ / ക്വിന്റൽ), ജില്ലാ താരതമ്യം, അപ്‌ഡേറ്റ് ചെയ്ത സമയം എന്നിവ കാണാൻ മുകളിൽ വിള തിരഞ്ഞെടുക്കുക.',
    emptyNotice:
      'തത്സമയ AGMARKNET ഡാറ്റ ലഭ്യമല്ലെങ്കിലോ ഇന്ന് വിവരങ്ങളില്ലെങ്കിലോ, ഊഹിച്ച വിലകൾ കാണിക്കാതെ "ലഭ്യമല്ല" എന്ന് വ്യക്തമായി കാണിക്കും.',
    sourceLabel: 'ഡാറ്റ ഉറവിടം',
    lastUpdatedLabel: 'അവസാനം പുതുക്കിയത്',
    statusUnavailableTitle: 'തത്സമയ വിപണി വിലകൾ ലഭ്യമല്ല',
    statusKeyHint:
      'സൗജന്യ രാജ്യവ്യാപക മണ്ഡി വിലകൾ ലഭിക്കാൻ data.gov.in-ൽ സൗജന്യ API കീ സൃഷ്ടിച്ച് backend/.env-ൽ DATA_GOV_API_KEY ചേർക്കുക.',
    officialPortalsTitle: 'ഔദ്യോഗിക പോർട്ടലുകളിൽ നേരിട്ട് പരിശോധിക്കുക',
    summaryAvgModal: 'ശരാശരി മോഡൽ വില',
    summaryLowest: 'കുറഞ്ഞ മോഡൽ വില',
    summaryHighest: 'ഉയർന്ന മോഡൽ വില',
    summaryMarkets: 'വിപണികൾ / ജില്ലകൾ',
    perQuintal: '₹ / ക്വിന്റൽ',
    comparisonTitle: 'ജില്ലാ & വിപണി തിരിച്ചുള്ള വില താരതമ്യം',
    colDistrict: 'ജില്ല & സംസ്ഥാനം',
    colMarket: 'വിപണി (മണ്ഡി)',
    colVariety: 'ഇനം / ഗ്രേഡ്',
    colMinPrice: 'കുറഞ്ഞ വില',
    colModalPrice: 'മോഡൽ വില',
    colMaxPrice: 'കൂടിയ വില',
    colDate: 'തീയതി',
    trendTitle: 'ചരിത്രപരമായ വില പ്രവണത',
    trendUnavailableTitle: 'ചരിത്രപരമായ വില പ്രവണത ലഭ്യമല്ല',
    trendSamples: 'രേഖകൾ',
    validation: {
      invalidCommodity: 'ദയവായി 2 മുതൽ 60 അക്ഷരങ്ങൾക്കുള്ളിൽ വിളയുടെ പേര് നൽകുക.',
      genericError: 'ഇപ്പോൾ വിപണി വിലകൾ പരിശോധിക്കാൻ കഴിഞ്ഞില്ല.',
    },
    commodities: {
      tomato: 'തക്കാളി (Tomato)',
      onion: 'ഉള്ളി (Onion)',
      potato: 'ഉരുളക്കിഴങ്ങ് (Potato)',
      paddy: 'നെല്ല് (Paddy)',
      wheat: 'ഗോതമ്പ് (Wheat)',
      maize: 'ചോളം (Maize)',
      cotton: 'പരുത്തി (Cotton)',
      soyabean: 'സോയാബീൻ (Soybean)',
      groundnut: 'നിലക്കടല (Groundnut)',
      'bengal-gram': 'കടല (Chickpea)',
      turmeric: 'മഞ്ഞൾ (Turmeric)',
      chilli: 'ചുവന്ന മുളക് (Red Chilli)',
    },
    statusMessages: {
      api_key_required:
        'ബാക്കെൻഡ് സെർവറിൽ സൗജന്യ DATA_GOV_API_KEY സജ്ജീകരിക്കാത്തതിനാൽ തത്സമയ AGMARKNET വിലകൾ ഇപ്പോൾ ലഭ്യമല്ല.',
      invalid_api_key:
        'നൽകിയ data.gov.in API കീ നിരസിക്കപ്പെട്ടു. തത്സമയ വിലകൾ ലഭ്യമല്ല.',
      no_records:
        'ഈ വിളയ്ക്കും സ്ഥലത്തിനുമായി ഇന്ന് AGMARKNET മണ്ഡി വിവരങ്ങളൊന്നും ലഭിച്ചില്ല.',
      upstream_error:
        'സർക്കാർ ഓപ്പൺ ഡാറ്റ ഫീഡിൽ പിശക് സംഭവിച്ചു. തത്സമയ വിലകൾ താൽക്കാലികമായി ലഭ്യമല്ല.',
      upstream_unreachable:
        'സൗജന്യ data.gov.in AGMARKNET സേവനവുമായി ബന്ധപ്പെടാൻ കഴിഞ്ഞില്ല. വ്യാജ വിലകൾ കാണിക്കുന്നില്ല.',
    },
  },

  mr: {
    badge: 'बाजार माहिती · खुला सरकारी डेटा',
    title: 'बाजारभाव व मंडी तुलना',
    subtitle:
      'पीकनिहाय घाऊक मंडी भाव पहा, जिल्हे आणि बाजारांची तुलना करा आणि थेट AGMARKNET डेटा उपलब्ध असल्यास दर कल पहा.',
    openFeatureCta: 'मार्केट इंटेलिजन्स उघडा',
    formHint:
      'पिकाचे नाव निवडा किंवा टाइप करा; हवे असल्यास राज्य व जिल्हा निवडा. FarmPulse AI कधीही बनावट दर दाखवत नाही.',
    cropLabel: 'पीक / शेतमाल',
    cropPlaceholder: 'उदा: टोमॅटो, कांदा, भात, गहू',
    quickCropsLabel: 'त्वरित निवड:',
    stateLabel: 'राज्य (ऐच्छिक)',
    statePlaceholder: 'उदा: महाराष्ट्र, कर्नाटक',
    districtLabel: 'जिल्हा (ऐच्छिक)',
    districtPlaceholder: 'उदा: नाशिक, पुणे',
    submitBtn: 'बाजारभाव तपासा',
    submittingBtn: 'बाजारभाव तपासले जात आहेत...',
    emptyTitle: 'पारदर्शक ओपन-डेटा बाजार शोध',
    emptyDesc:
      'प्रमाणित AGMARKNET घाऊक बाजारभाव (₹ / क्विंटल), जिल्हा तुलना आणि अद्ययावत वेळ पाहण्यासाठी वरील पीक निवडा.',
    emptyNotice:
      'थेट AGMARKNET डेटा मिळाला नाही किंवा आज नोंदी नसतील, तर अंदाजे किंवा बनावट दर न दाखवता स्पष्टपणे "उपलब्ध नाही" दाखवले जाते.',
    sourceLabel: 'डेटा स्रोत',
    lastUpdatedLabel: 'शेवटचे अद्यतन / तपासणी वेळ',
    statusUnavailableTitle: 'थेट बाजारभाव उपलब्ध नाहीत',
    statusKeyHint:
      'देशभरातील मोफत मंडी भाव पाहण्यासाठी data.gov.in वर मोफत API की तयार करा आणि backend/.env मध्ये DATA_GOV_API_KEY ठेवा.',
    officialPortalsTitle: 'अधिकृत पोर्टलवर थेट तपासा',
    summaryAvgModal: 'सरासरी सर्वसाधारण दर',
    summaryLowest: 'किमान सर्वसाधारण दर',
    summaryHighest: 'कमाल सर्वसाधारण दर',
    summaryMarkets: 'बाजार / जिल्हे',
    perQuintal: '₹ / क्विंटल',
    comparisonTitle: 'जिल्हा व बाजारनिहाय दर तुलना',
    colDistrict: 'जिल्हा व राज्य',
    colMarket: 'बाजार समिती (मंडी)',
    colVariety: 'जात / प्रत',
    colMinPrice: 'किमान दर',
    colModalPrice: 'सर्वसाधारण दर',
    colMaxPrice: 'कमाल दर',
    colDate: 'आवक तारीख',
    trendTitle: 'ऐतिहासिक दर कल',
    trendUnavailableTitle: 'ऐतिहासिक दर कल उपलब्ध नाही',
    trendSamples: 'नोंदी',
    validation: {
      invalidCommodity: 'कृपया 2 ते 60 अक्षरांमध्ये पिकाचे नाव टाका.',
      genericError: 'सध्या बाजारभाव तपासता आले नाहीत.',
    },
    commodities: {
      tomato: 'टोमॅटो (Tomato)',
      onion: 'कांदा (Onion)',
      potato: 'बटाटा (Potato)',
      paddy: 'भात (Paddy)',
      wheat: 'गहू (Wheat)',
      maize: 'मका (Maize)',
      cotton: 'कापूस (Cotton)',
      soyabean: 'सोयाबीन (Soybean)',
      groundnut: 'भुईमूग (Groundnut)',
      'bengal-gram': 'हरभरा (Chickpea)',
      turmeric: 'हळद (Turmeric)',
      chilli: 'लाल मिरची (Red Chilli)',
    },
    statusMessages: {
      api_key_required:
        'बॅकएंड सर्व्हरवर मोफत DATA_GOV_API_KEY सेट नसल्यामुळे थेट AGMARKNET बाजारभाव सध्या उपलब्ध नाहीत.',
      invalid_api_key:
        'दिलेली data.gov.in API की अमान्य ठरली. थेट बाजारभाव उपलब्ध नाहीत.',
      no_records:
        'आज या पिकासाठी आणि ठिकाणासाठी AGMARKNET नोंदी आढळल्या नाहीत.',
      upstream_error:
        'सरकारी ओपन डेटा फीडमध्ये त्रुटी आली. थेट दर तात्पुरते उपलब्ध नाहीत.',
      upstream_unreachable:
        'मोफत data.gov.in AGMARKNET सेवेशी संपर्क होऊ शकला नाही. बनावट दर दाखवलेले नाहीत.',
    },
  },

  gu: {
    badge: 'માર્કેટ ઇન્ટેલિજન્સ · ખુલ્લો સરકારી ડેટા',
    title: 'મંડી ભાવ અને બજાર સરખામણી',
    subtitle:
      'પાક મુજબ જથ્થાબંધ ભાવ જુઓ, જિલ્લા અને માર્કેટયાર્ડની સરખામણી કરો અને લાઇવ AGMARKNET ડેટા ઉપલબ્ધ હોય ત્યારે ભાવના વલણો જુઓ.',
    openFeatureCta: 'માર્કેટ ઇન્ટેલિજન્સ ખોલો',
    formHint:
      'પાકનું નામ પસંદ કરો અથવા લખો; રાજ્ય અને જિલ્લા દ્વારા ફિલ્ટર કરી શકો છો. FarmPulse AI ક્યારેય બનાવટી ભાવ બતાવતું નથી.',
    cropLabel: 'પાક / જણસ',
    cropPlaceholder: 'દા.ત.: ટામેટા, ડુંગળી, ડાંગર, ઘઉં',
    quickCropsLabel: 'ઝડપી પસંદગી:',
    stateLabel: 'રાજ્ય (વૈકલ્પિક)',
    statePlaceholder: 'દા.ત.: ગુજરાત, મહારાષ્ટ્ર',
    districtLabel: 'જિલ્લો (વૈકલ્પિક)',
    districtPlaceholder: 'દા.ત.: રાજકોટ, અમદાવાદ',
    submitBtn: 'બજાર ભાવ જુઓ',
    submittingBtn: 'બજાર ભાવ ચકાસી રહ્યા છીએ...',
    emptyTitle: 'પારદર્શક ઓપન-ડેટા બજાર શોધ',
    emptyDesc:
      'ચકાસાયેલ AGMARKNET જથ્થાબંધ મંડી ભાવ (₹ / ક્વિન્ટલ), જિલ્લા સરખામણી અને અપડેટ સમય જોવા ઉપર પાક પસંદ કરો.',
    emptyNotice:
      'જો લાઇવ AGMARKNET ડેટા ન મળે અથવા આજે નોંધ ન હોય, તો અંદાજિત કે ખોટા ભાવ બતાવવાને બદલે સ્પષ્ટ "ઉપલબ્ધ નથી" દર્શાવવામાં આવે છે.',
    sourceLabel: 'ડેટા સ્ત્રોત',
    lastUpdatedLabel: 'છેલ્લે અપડેટ / તપાસ સમય',
    statusUnavailableTitle: 'લાઇવ બજાર ભાવ ઉપલબ્ધ નથી',
    statusKeyHint:
      'મફત દેશવ્યાપી મંડી ભાવ શરૂ કરવા data.gov.in પરથી મફત API કી મેળવો અને backend/.env માં DATA_GOV_API_KEY ઉમેરો.',
    officialPortalsTitle: 'સત્તાવાર પોર્ટલ પર સીધું તપાસો',
    summaryAvgModal: 'સરેરાશ મોડલ ભાવ',
    summaryLowest: 'ઓછામાં ઓછો મોડલ ભાવ',
    summaryHighest: 'વધુમાં વધુ મોડલ ભાવ',
    summaryMarkets: 'બજારો / જિલ્લા',
    perQuintal: '₹ / ક્વિન્ટલ',
    comparisonTitle: 'જિલ્લા અને મંડી મુજબ ભાવ સરખામણી',
    colDistrict: 'જિલ્લો અને રાજ્ય',
    colMarket: 'માર્કેટયાર્ડ (મંડી)',
    colVariety: 'જાત / ગ્રેડ',
    colMinPrice: 'લઘુતમ ભાવ',
    colModalPrice: 'મોડલ ભાવ',
    colMaxPrice: 'મહત્તમ ભાવ',
    colDate: 'આવક તારીખ',
    trendTitle: 'ઐતિહાસિક ભાવ વલણો',
    trendUnavailableTitle: 'ઐતિહાસિક ભાવ વલણ ઉપલબ્ધ નથી',
    trendSamples: 'નોંધો',
    validation: {
      invalidCommodity: 'કૃપા કરીને 2 થી 60 અક્ષરો વચ્ચે પાકનું નામ દાખલ કરો.',
      genericError: 'હાલમાં બજાર ભાવ ચકાસી શકાયા નથી.',
    },
    commodities: {
      tomato: 'ટામેટા (Tomato)',
      onion: 'ડુંગળી (Onion)',
      potato: 'બટાકા (Potato)',
      paddy: 'ડાંગર (Paddy)',
      wheat: 'ઘઉં (Wheat)',
      maize: 'મકાઈ (Maize)',
      cotton: 'કપાસ (Cotton)',
      soyabean: 'સોયાબીન (Soybean)',
      groundnut: 'મગફળી (Groundnut)',
      'bengal-gram': 'ચણા (Chickpea)',
      turmeric: 'હળદર (Turmeric)',
      chilli: 'લાલ મરચું (Red Chilli)',
    },
    statusMessages: {
      api_key_required:
        'બેકએન્ડ સર્વર પર મફત DATA_GOV_API_KEY સેટ ન હોવાથી લાઇવ AGMARKNET મંડી ભાવ હાલ ઉપલબ્ધ નથી.',
      invalid_api_key:
        'આપેલ data.gov.in API કી સ્વીકારાઈ નથી. લાઇવ મંડી ભાવ ઉપલબ્ધ નથી.',
      no_records:
        'આજે આ પાક અને સ્થળ માટે કોઈ AGMARKNET મંડી નોંધ મળી નથી.',
      upstream_error:
        'સરકારી ઓપન ડેટા ફીડમાં ભૂલ આવી. લાઇવ ભાવ કામચલાઉ ઉપલબ્ધ નથી.',
      upstream_unreachable:
        'મફત data.gov.in AGMARKNET સેવા સાથે સંપર્ક થઈ શક્યો નથી. કોઈ બનાવટી ભાવ બતાવ્યા નથી.',
    },
  },

  pa: {
    badge: 'ਮਾਰਕੀਟ ਇੰਟੈਲੀਜੈਂਸ · ਖੁੱਲ੍ਹਾ ਸਰਕਾਰੀ ਡਾਟਾ',
    title: 'ਮੰਡੀ ਭਾਅ ਅਤੇ ਬਾਜ਼ਾਰ ਤੁਲਨਾ',
    subtitle:
      'ਫ਼ਸਲ ਅਨੁਸਾਰ ਥੋਕ ਭਾਅ ਦੇਖੋ, ਜ਼ਿਲ੍ਹਿਆਂ ਅਤੇ ਮੰਡੀਆਂ ਦੀ ਤੁਲਨਾ ਕਰੋ, ਅਤੇ ਲਾਈਵ AGMARKNET ਡਾਟਾ ਉਪਲਬਧ ਹੋਣ ਤੇ ਭਾਅ ਦੇ ਰੁਝਾਨ ਦੇਖੋ।',
    openFeatureCta: 'ਮਾਰਕੀਟ ਇੰਟੈਲੀਜੈਂਸ ਖੋਲ੍ਹੋ',
    formHint:
      'ਫ਼ਸਲ ਚੁਣੋ ਜਾਂ ਟਾਈਪ ਕਰੋ; ਚਾਹੋ ਤਾਂ ਰਾਜ ਅਤੇ ਜ਼ਿਲ੍ਹੇ ਅਨੁਸਾਰ ਫਿਲਟਰ ਕਰੋ। FarmPulse AI ਕਦੇ ਵੀ ਨਕਲੀ ਭਾਅ ਨਹੀਂ ਦਿਖਾਉਂਦਾ।',
    cropLabel: 'ਫ਼ਸਲ / ਜਿਣਸ',
    cropPlaceholder: 'ਜਿਵੇਂ: ਟਮਾਟਰ, ਪਿਆਜ਼, ਝੋਨਾ, ਕਣਕ',
    quickCropsLabel: 'ਤੁਰੰਤ ਚੋਣ:',
    stateLabel: 'ਰਾਜ (ਵਿਕਲਪਿਕ)',
    statePlaceholder: 'ਜਿਵੇਂ: ਪੰਜਾਬ, ਹਰਿਆਣਾ',
    districtLabel: 'ਜ਼ਿਲ੍ਹਾ (ਵਿਕਲਪਿਕ)',
    districtPlaceholder: 'ਜਿਵੇਂ: ਲੁਧਿਆਣਾ, ਅੰਮ੍ਰਿਤਸਰ',
    submitBtn: 'ਮੰਡੀ ਭਾਅ ਦੇਖੋ',
    submittingBtn: 'ਮੰਡੀ ਭਾਅ ਚੈੱਕ ਕੀਤੇ ਜਾ ਰਹੇ ਹਨ...',
    emptyTitle: 'ਪਾਰਦਰਸ਼ੀ ਓਪਨ-ਡਾਟਾ ਮੰਡੀ ਖੋਜ',
    emptyDesc:
      'ਪ੍ਰਮਾਣਿਤ AGMARKNET ਥੋਕ ਮੰਡੀ ਭਾਅ (₹ / ਕੁਇੰਟਲ), ਜ਼ਿਲ੍ਹਾ ਤੁਲਨਾ ਅਤੇ ਅੱਪਡੇਟ ਸਮਾਂ ਦੇਖਣ ਲਈ ਉੱਪਰ ਫ਼ਸਲ ਚੁਣੋ।',
    emptyNotice:
      'ਜੇ ਲਾਈਵ AGMARKNET ਡਾਟਾ ਨਾ ਮਿਲੇ ਜਾਂ ਅੱਜ ਕੋਈ ਰਿਕਾਰਡ ਨਾ ਹੋਵੇ, ਤਾਂ ਨਕਲੀ ਭਾਅ ਬਣਾਉਣ ਦੀ ਬਜਾਏ ਸਾਫ਼ ਤੌਰ ਤੇ "ਉਪਲਬਧ ਨਹੀਂ" ਦਿਖਾਇਆ ਜਾਂਦਾ ਹੈ।',
    sourceLabel: 'ਡਾਟਾ ਸਰੋਤ',
    lastUpdatedLabel: 'ਆਖ਼ਰੀ ਅੱਪਡੇਟ / ਜਾਂਚ ਸਮਾਂ',
    statusUnavailableTitle: 'ਲਾਈਵ ਮੰਡੀ ਭਾਅ ਉਪਲਬਧ ਨਹੀਂ',
    statusKeyHint:
      'ਮੁਫ਼ਤ ਦੇਸ਼-ਵਿਆਪੀ ਮੰਡੀ ਭਾਅ ਚਾਲੂ ਕਰਨ ਲਈ data.gov.in ਤੇ ਮੁਫ਼ਤ API ਕੁੰਜੀ ਬਣਾਓ ਅਤੇ backend/.env ਵਿੱਚ DATA_GOV_API_KEY ਜੋੜੋ।',
    officialPortalsTitle: 'ਸਰਕਾਰੀ ਪੋਰਟਲਾਂ ਤੇ ਸਿੱਧਾ ਚੈੱਕ ਕਰੋ',
    summaryAvgModal: 'ਔਸਤ ਮਾਡਲ ਭਾਅ',
    summaryLowest: 'ਘੱਟੋ-ਘੱਟ ਮਾਡਲ ਭਾਅ',
    summaryHighest: 'ਵੱਧ ਤੋਂ ਵੱਧ ਮਾਡਲ ਭਾਅ',
    summaryMarkets: 'ਮੰਡੀਆਂ / ਜ਼ਿਲ੍ਹੇ',
    perQuintal: '₹ / ਕੁਇੰਟਲ',
    comparisonTitle: 'ਜ਼ਿਲ੍ਹਾ ਅਤੇ ਮੰਡੀ-ਵਾਰ ਭਾਅ ਤੁਲਨਾ',
    colDistrict: 'ਜ਼ਿਲ੍ਹਾ ਅਤੇ ਰਾਜ',
    colMarket: 'ਮੰਡੀ (ਬਾਜ਼ਾਰ)',
    colVariety: 'ਕਿਸਮ / ਗ੍ਰੇਡ',
    colMinPrice: 'ਘੱਟੋ-ਘੱਟ ਭਾਅ',
    colModalPrice: 'ਮਾਡਲ ਭਾਅ',
    colMaxPrice: 'ਵੱਧ ਤੋਂ ਵੱਧ ਭਾਅ',
    colDate: 'ਆਮਦ ਮਿਤੀ',
    trendTitle: 'ਪਿਛਲੇ ਭਾਅ ਦੇ ਰੁਝਾਨ',
    trendUnavailableTitle: 'ਪਿਛਲੇ ਭਾਅ ਦਾ ਰੁਝਾਨ ਉਪਲਬਧ ਨਹੀਂ',
    trendSamples: 'ਰਿਕਾਰਡ',
    validation: {
      invalidCommodity: 'ਕਿਰਪਾ ਕਰਕੇ 2 ਤੋਂ 60 ਅੱਖਰਾਂ ਵਿੱਚ ਫ਼ਸਲ ਦਾ ਨਾਮ ਦਰਜ ਕਰੋ।',
      genericError: 'ਇਸ ਵੇਲੇ ਮੰਡੀ ਭਾਅ ਚੈੱਕ ਨਹੀਂ ਹੋ ਸਕੇ।',
    },
    commodities: {
      tomato: 'ਟਮਾਟਰ (Tomato)',
      onion: 'ਪਿਆਜ਼ (Onion)',
      potato: 'ਆਲੂ (Potato)',
      paddy: 'ਝੋਨਾ (Paddy)',
      wheat: 'ਕਣਕ (Wheat)',
      maize: 'ਮੱਕੀ (Maize)',
      cotton: 'ਨਰਮਾ/ਕਪਾਹ (Cotton)',
      soyabean: 'ਸੋਇਆਬੀਨ (Soybean)',
      groundnut: 'ਮੂੰਗਫਲੀ (Groundnut)',
      'bengal-gram': 'ਛੋਲੇ (Chickpea)',
      turmeric: 'ਹਲਦੀ (Turmeric)',
      chilli: 'ਲਾਲ ਮਿਰਚ (Red Chilli)',
    },
    statusMessages: {
      api_key_required:
        'ਬੈਕਐਂਡ ਸਰਵਰ ਤੇ ਮੁਫ਼ਤ DATA_GOV_API_KEY ਸੈੱਟ ਨਾ ਹੋਣ ਕਾਰਨ ਲਾਈਵ AGMARKNET ਮੰਡੀ ਭਾਅ ਫਿਲਹਾਲ ਉਪਲਬਧ ਨਹੀਂ ਹਨ।',
      invalid_api_key:
        'ਦਿੱਤੀ ਗਈ data.gov.in API ਕੁੰਜੀ ਰੱਦ ਹੋ ਗਈ। ਲਾਈਵ ਮੰਡੀ ਭਾਅ ਉਪਲਬਧ ਨਹੀਂ ਹਨ।',
      no_records:
        'ਅੱਜ ਇਸ ਫ਼ਸਲ ਅਤੇ ਥਾਂ ਲਈ AGMARKNET ਮੰਡੀ ਰਿਕਾਰਡ ਨਹੀਂ ਮਿਲੇ।',
      upstream_error:
        'ਸਰਕਾਰੀ ਓਪਨ ਡਾਟਾ ਫੀਡ ਵਿੱਚ ਗੜਬੜ ਆਈ। ਲਾਈਵ ਭਾਅ ਅਸਥਾਈ ਤੌਰ ਤੇ ਉਪਲਬਧ ਨਹੀਂ ਹਨ।',
      upstream_unreachable:
        'ਮੁਫ਼ਤ data.gov.in AGMARKNET ਸੇਵਾ ਨਾਲ ਸੰਪਰਕ ਨਹੀਂ ਹੋ ਸਕਿਆ। ਕੋਈ ਨਕਲੀ ਭਾਅ ਨਹੀਂ ਦਿਖਾਏ ਗਏ।',
    },
  },

  bn: {
    badge: 'মার্কেট ইন্টেলিজেন্স · উন্মুক্ত সরকারি তথ্য',
    title: 'মান্ডি দাম ও বাজার তুলনা',
    subtitle:
      'ফসল-ভিত্তিক পাইকারি দাম দেখুন, জেলা ও মান্ডির দাম তুলনা করুন এবং সরাসরি AGMARKNET তথ্য উপলব্ধ থাকলে দামের প্রবণতা দেখুন।',
    openFeatureCta: 'মার্কেট ইন্টেলিজেন্স খুলুন',
    formHint:
      'ফসলের নাম বেছে নিন বা লিখুন; চাইলে রাজ্য ও জেলা অনুযায়ী ফিল্টার করুন। FarmPulse AI কখনোই ভুয়া দাম দেখায় না।',
    cropLabel: 'ফসল / পণ্য',
    cropPlaceholder: 'যেমন: টমেটো, পেঁয়াজ, ধান, গম',
    quickCropsLabel: 'দ্রুত নির্বাচন:',
    stateLabel: 'রাজ্য (ঐচ্ছিক)',
    statePlaceholder: 'যেমন: পশ্চিমবঙ্গ, মহারাষ্ট্র',
    districtLabel: 'জেলা (ঐচ্ছিক)',
    districtPlaceholder: 'যেমন: বর্ধমান, নদিয়া',
    submitBtn: 'বাজার দাম দেখুন',
    submittingBtn: 'বাজার দাম যাচাই করা হচ্ছে...',
    emptyTitle: 'স্বচ্ছ ওপেন-ডাটা বাজার অনুসন্ধান',
    emptyDesc:
      'যাচাইকৃত AGMARKNET পাইকারি মান্ডি দাম (₹ / কুইন্টাল), জেলা তুলনা এবং সর্বশেষ আপডেটের সময় দেখতে উপরে ফসল নির্বাচন করুন।',
    emptyNotice:
      'সরাসরি AGMARKNET তথ্য না পাওয়া গেলে বা আজ কোনো রেকর্ড না থাকলে, অনুমান বা ভুয়া দাম না দেখিয়ে স্পষ্টভাবে "উপলব্ধ নয়" দেখানো হয়।',
    sourceLabel: 'তথ্যের উৎস',
    lastUpdatedLabel: 'সর্বশেষ আপডেট / যাচাইয়ের সময়',
    statusUnavailableTitle: 'সরাসরি বাজার দাম উপলব্ধ নয়',
    statusKeyHint:
      'বিনামূল্যে দেশব্যাপী মান্ডি দাম চালু করতে data.gov.in থেকে ফ্রি API কী নিয়ে backend/.env ফাইলে DATA_GOV_API_KEY যোগ করুন।',
    officialPortalsTitle: 'সরকারি পোর্টালে সরাসরি যাচাই করুন',
    summaryAvgModal: 'গড় মোডাল দাম',
    summaryLowest: 'সর্বনিম্ন মোডাল দাম',
    summaryHighest: 'সর্বোচ্চ মোডাল দাম',
    summaryMarkets: 'বাজার / জেলা',
    perQuintal: '₹ / কুইন্টাল',
    comparisonTitle: 'জেলা ও বাজার-ভিত্তিক দাম তুলনা',
    colDistrict: 'জেলা ও রাজ্য',
    colMarket: 'বাজার (মান্ডি)',
    colVariety: 'জাত / গ্রেড',
    colMinPrice: 'সর্বনিম্ন দাম',
    colModalPrice: 'মোডাল দাম',
    colMaxPrice: 'সর্বোচ্চ দাম',
    colDate: 'আগমনের তারিখ',
    trendTitle: 'ঐতিহাসিক দামের প্রবণতা',
    trendUnavailableTitle: 'ঐতিহাসিক দামের প্রবণতা উপলব্ধ নয়',
    trendSamples: 'রেকর্ড',
    validation: {
      invalidCommodity: 'অনুগ্রহ করে ২ থেকে ৬০ অক্ষরের মধ্যে ফসলের নাম লিখুন।',
      genericError: 'এই মুহূর্তে বাজার দাম যাচাই করা যায়নি।',
    },
    commodities: {
      tomato: 'টমেটো (Tomato)',
      onion: 'পেঁয়াজ (Onion)',
      potato: 'আলু (Potato)',
      paddy: 'ধান (Paddy)',
      wheat: 'গম (Wheat)',
      maize: 'ভুট্টা (Maize)',
      cotton: 'তুলা (Cotton)',
      soyabean: 'সয়াবিন (Soybean)',
      groundnut: 'চিনাবাদাম (Groundnut)',
      'bengal-gram': 'ছোলা (Chickpea)',
      turmeric: 'হলুদ (Turmeric)',
      chilli: 'শুকনো মরিচ (Red Chilli)',
    },
    statusMessages: {
      api_key_required:
        'ব্যাকএন্ড সার্ভারে বিনামূল্যের DATA_GOV_API_KEY সেট না থাকায় সরাসরি AGMARKNET মান্ডি দাম বর্তমানে উপলব্ধ নয়।',
      invalid_api_key:
        'প্রদত্ত data.gov.in API কী বাতিল হয়েছে। সরাসরি মান্ডি দাম উপলব্ধ নয়।',
      no_records:
        'আজ এই ফসল ও স্থানের জন্য কোনো AGMARKNET মান্ডি রেকর্ড পাওয়া যায়নি।',
      upstream_error:
        'সরকারি ওপেন ডাটা ফিড থেকে ত্রুটি এসেছে। সরাসরি দাম সাময়িকভাবে উপলব্ধ নয়।',
      upstream_unreachable:
        'বিনামূল্যের data.gov.in AGMARKNET পরিষেবায় সংযোগ করা যায়নি। কোনো কৃত্রিম দাম দেখানো হয়নি।',
    },
  },
}

export function getMarketUiCopy(language) {
  return MARKET_LOCALES[language] || MARKET_LOCALES.te
}

export { MARKET_LOCALES }
