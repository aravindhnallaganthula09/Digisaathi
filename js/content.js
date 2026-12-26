/* Lesson content adapted from the supplied DigiSaathi prototype. */
(function(root){
  const content = {
  "MAKERS": [
    "Aravindh"
  ],
  "UI": {
    "en": {
      "appName": "DigiSaathi",
      "tagline": "Your companion for the digital world",
      "welcome": "Welcome back",
      "welcomeSub": "Pick a lesson and learn at your own pace. No pressure, no judgement.",
      "progress": "Your Progress",
      "lessonsDone": "lessons done",
      "listen": "Listen",
      "stopListen": "Stop",
      "next": "Next",
      "back": "Back",
      "finish": "Finish lesson",
      "quizTitle": "Quick check",
      "correct": "That's right!",
      "wrong": "Not quite — try again",
      "earned": "Badge earned!",
      "home": "Home",
      "chooseLang": "Choose your language",
      "madeBy": "Made by",
      "about": "About this app",
      "ttsUnavailable": "Voice reading isn't available on this device for this language yet.",
      "langLabel": "Change language"
    },
    "hi": {
      "appName": "डिजीसाथी",
      "tagline": "डिजिटल दुनिया में आपका साथी",
      "welcome": "वापसी पर स्वागत है",
      "welcomeSub": "एक पाठ चुनें और अपनी गति से सीखें। कोई जल्दी नहीं।",
      "progress": "आपकी प्रगति",
      "lessonsDone": "पाठ पूरे हुए",
      "listen": "सुनें",
      "stopListen": "रोकें",
      "next": "आगे",
      "back": "पीछे",
      "finish": "पाठ समाप्त करें",
      "quizTitle": "छोटी जाँच",
      "correct": "बिल्कुल सही!",
      "wrong": "फिर से कोशिश करें",
      "earned": "बैज मिला!",
      "home": "मुख पृष्ठ",
      "chooseLang": "अपनी भाषा चुनें",
      "madeBy": "निर्माता",
      "about": "इस ऐप के बारे में",
      "ttsUnavailable": "इस भाषा के लिए आवाज़ अभी इस डिवाइस पर उपलब्ध नहीं है।",
      "langLabel": "भाषा बदलें"
    },
    "te": {
      "appName": "డిజీసాథి",
      "tagline": "డిజిటల్ ప్రపంచంలో మీ తోడు",
      "welcome": "తిరిగి స్వాగతం",
      "welcomeSub": "ఒక పాఠం ఎంచుకుని మీ స్వంత వేగంతో నేర్చుకోండి. తొందర లేదు.",
      "progress": "మీ పురోగతి",
      "lessonsDone": "పాఠాలు పూర్తయ్యాయి",
      "listen": "వినండి",
      "stopListen": "ఆపండి",
      "next": "తరువాత",
      "back": "వెనుకకు",
      "finish": "పాఠం ముగించండి",
      "quizTitle": "చిన్న పరీక్ష",
      "correct": "సరైనది!",
      "wrong": "మళ్ళీ ప్రయత్నించండి",
      "earned": "బ్యాడ్జ్ లభించింది!",
      "home": "హోమ్",
      "chooseLang": "మీ భాషను ఎంచుకోండి",
      "madeBy": "రూపకర్తలు",
      "about": "ఈ యాప్ గురించి",
      "ttsUnavailable": "ఈ భాష కోసం వాయిస్ ఈ పరికరంలో ఇంకా అందుబాటులో లేదు.",
      "langLabel": "భాష మార్చండి"
    }
  },
  "COLORS": [
    "#E8553B",
    "#1FA2A6",
    "#F0A500",
    "#3D8B3D",
    "#2E6FE0",
    "#D6336C",
    "#7C3AED"
  ],
  "EMOJI": [
    "📱",
    "📶",
    "✉️",
    "🔍",
    "🏦",
    "🛡️",
    "🏛️"
  ],
  "MODULE_NAMES": {
    "en": [
      "Holding Your Phone",
      "Internet Basics",
      "Sending a Message",
      "Searching Safely",
      "Internet Banking",
      "Spotting Scams",
      "Govt Services & Help"
    ],
    "hi": [
      "फ़ोन पकड़ना सीखें",
      "इंटरनेट की बुनियाद",
      "संदेश भेजना",
      "सुरक्षित खोज",
      "इंटरनेट बैंकिंग",
      "धोखाधड़ी पहचानें",
      "सरकारी सेवाएँ व मदद"
    ],
    "te": [
      "ఫోన్ పట్టుకోవడం",
      "ఇంటర్నెట్ ప్రాథమికాలు",
      "సందేశం పంపడం",
      "సురక్షిత శోధన",
      "ఇంటర్నెట్ బ్యాంకింగ్",
      "మోసాలను గుర్తించడం",
      "ప్రభుత్వ సేవలు & సహాయం"
    ]
  },
  "MODULE_DESCS": {
    "en": [
      "Buttons, touchscreen, charging — the very first steps",
      "What is the internet and how Wi-Fi & data work",
      "Write and send your first message",
      "Find what you need without getting lost",
      "Check balance & pay bills the safe way",
      "Recognise fake calls, links and offers",
      "Find official government services and know where to report fraud."
    ],
    "hi": [
      "बटन, टचस्क्रीन, चार्जिंग — पहला कदम",
      "इंटरनेट क्या है, वाई-फाई और डेटा कैसे काम करते हैं",
      "अपना पहला संदेश लिखें और भेजें",
      "बिना भटके जो चाहिए वो खोजें",
      "बैलेंस देखें और बिल सुरक्षित तरीके से भरें",
      "नकली कॉल, लिंक और ऑफर पहचानें",
      "आधिकारिक सरकारी सेवाएँ और धोखाधड़ी की रिपोर्ट करने का तरीका जानें।"
    ],
    "te": [
      "బటన్లు, టచ్‌స్క్రీన్, చార్జింగ్ — మొదటి అడుగులు",
      "ఇంటర్నెట్ అంటే ఏమిటి, వైఫై మరియు డేటా ఎలా పనిచేస్తాయి",
      "మీ మొదటి సందేశం రాసి పంపండి",
      "తప్పిపోకుండా కావాల్సింది వెతకండి",
      "బ్యాలెన్స్ చూడటం, బిల్లులు సురక్షితంగా కట్టడం",
      "నకిలీ కాల్స్, లింకులు, ఆఫర్లను గుర్తించడం",
      "అధికారిక ప్రభుత్వ సేవలు, మోసం నివేదించే విధానం తెలుసుకోండి."
    ]
  },
  "SLIDES": {
    "en": [
      [
        {
          "type": "info",
          "title": "The Power Button",
          "body": "Press and hold the side or top button for 2 seconds to turn your phone on. Press once, quickly, to light up the screen.",
          "emoji": "🔘"
        },
        {
          "type": "info",
          "title": "The Touchscreen",
          "body": "Tap gently with one finger to open something. Swipe up, down, left or right to move around the screen.",
          "emoji": "👆"
        },
        {
          "type": "quiz",
          "q": "How do you turn ON the screen if it's dark?",
          "options": [
            "Shake the phone",
            "Press the power button once",
            "Shout at it"
          ],
          "answer": 1
        }
      ],
      [
        {
          "type": "info",
          "title": "What is the Internet?",
          "body": "Think of it as an invisible road connecting your phone to millions of others, letting you send messages, watch videos and find information.",
          "emoji": "🌐"
        },
        {
          "type": "info",
          "title": "Wi-Fi vs Mobile Data",
          "body": "Wi-Fi is internet from a box at home or a shop — usually free once connected. Mobile data comes from your SIM card and is counted in MB/GB.",
          "emoji": "📶"
        },
        {
          "type": "quiz",
          "q": "Which one usually costs money per MB used?",
          "options": [
            "Wi-Fi",
            "Mobile Data",
            "Both are always free"
          ],
          "answer": 1
        }
      ],
      [
        {
          "type": "info",
          "title": "Opening the Messages App",
          "body": "Find the speech-bubble icon and tap it once. This opens all your conversations.",
          "emoji": "💬"
        },
        {
          "type": "info",
          "title": "Writing & Sending",
          "body": "Tap the blank box, type your words, then tap the arrow or send icon to deliver your message.",
          "emoji": "✍️"
        },
        {
          "type": "quiz",
          "q": "What do you tap to actually send the message?",
          "options": [
            "The camera icon",
            "The send/arrow icon",
            "The phone's power button"
          ],
          "answer": 1
        }
      ],
      [
        {
          "type": "info",
          "title": "The Search Bar",
          "body": "Tap the box with a magnifying glass, type a few simple words about what you want, and press search.",
          "emoji": "🔎"
        },
        {
          "type": "info",
          "title": "Reading Results Safely",
          "body": "A lock icon means the connection is encrypted, not that a site is trustworthy. Check the full website address, avoid suspicious links, and use official sources.",
          "emoji": "🔒"
        },
        {
          "type": "quiz",
          "q": "What should make you cautious about a search result?",
          "options": [
            "A short, simple name",
            "Strange spelling and too many ads",
            "A lock icon"
          ],
          "answer": 1
        }
      ],
      [
        {
          "type": "info",
          "title": "What is Internet Banking?",
          "body": "It lets you check your balance, send money, and pay bills from your phone — through your bank's official app or website only.",
          "emoji": "🏦"
        },
        {
          "type": "info",
          "title": "The Golden Rule: PIN & OTP",
          "body": "Your UPI PIN, ATM PIN and OTP are like the key to your house. Your bank will NEVER call and ask for these. Never share them with anyone.",
          "emoji": "🔑"
        },
        {
          "type": "quiz",
          "q": "Someone calls claiming to be from your bank and asks for your OTP. What do you do?",
          "options": [
            "Share it, they sound official",
            "Refuse and hang up — banks never ask this",
            "Share only half of it"
          ],
          "answer": 1
        }
      ],
      [
        {
          "type": "info",
          "title": "The Fake Prize Call",
          "body": "If a stranger calls saying 'you won a lottery, pay a fee to claim it' — this is always a scam. Real prizes never ask for money first.",
          "emoji": "🎭"
        },
        {
          "type": "info",
          "title": "Suspicious Links",
          "body": "Never tap links from unknown numbers promising free gifts, jobs or bank refunds. When in doubt, ask a trusted family member first.",
          "emoji": "⚠️"
        },
        {
          "type": "quiz",
          "q": "A message says 'You won ₹50,000! Pay ₹500 fee to claim.' What should you do?",
          "options": [
            "Pay immediately",
            "Ignore & don't click, it's a scam",
            "Share your bank PIN"
          ],
          "answer": 1
        }
      ],
      [
        {
          "type": "info",
          "title": "Government service websites",
          "body": "Start at your state government's official website. Check the service, requirements and fees there before sharing documents or paying. Availability varies by service and location.",
          "emoji": "🏛️"
        },
        {
          "type": "info",
          "title": "Get help after online fraud",
          "body": "If you suspect financial cyber fraud in India, contact your bank through its official number and promptly call 1930. Report through cybercrime.gov.in. Save messages and transaction details; never share your PIN or OTP.",
          "emoji": "🆘"
        },
        {
          "type": "quiz",
          "q": "Which official helpline can help report financial cyber fraud in India?",
          "options": [
            "1930",
            "A stranger's number",
            "Ignore it"
          ],
          "answer": 0
        }
      ]
    ],
    "hi": [
      [
        {
          "type": "info",
          "title": "पावर बटन",
          "body": "फ़ोन चालू करने के लिए साइड या ऊपर का बटन 2 सेकंड दबाकर रखें। स्क्रीन जगाने के लिए एक बार जल्दी दबाएँ।",
          "emoji": "🔘"
        },
        {
          "type": "info",
          "title": "टचस्क्रीन",
          "body": "कुछ खोलने के लिए एक उंगली से हल्के से टैप करें। ऊपर, नीचे, बाएँ या दाएँ स्वाइप करके घूमें।",
          "emoji": "👆"
        },
        {
          "type": "quiz",
          "q": "स्क्रीन अंधेरी हो तो उसे चालू कैसे करें?",
          "options": [
            "फ़ोन को हिलाएँ",
            "पावर बटन एक बार दबाएँ",
            "उस पर चिल्लाएँ"
          ],
          "answer": 1
        }
      ],
      [
        {
          "type": "info",
          "title": "इंटरनेट क्या है?",
          "body": "इसे एक अदृश्य सड़क समझें जो आपके फ़ोन को लाखों दूसरों से जोड़ती है — संदेश भेजना, वीडियो देखना, जानकारी पाना।",
          "emoji": "🌐"
        },
        {
          "type": "info",
          "title": "वाई-फाई बनाम मोबाइल डेटा",
          "body": "वाई-फाई घर या दुकान के बॉक्स से आता है — जुड़ने के बाद आमतौर पर मुफ़्त। मोबाइल डेटा सिम कार्ड से आता है, MB/GB में गिना जाता है।",
          "emoji": "📶"
        },
        {
          "type": "quiz",
          "q": "MB के हिसाब से किसमें पैसा लगता है?",
          "options": [
            "वाई-फाई",
            "मोबाइल डेटा",
            "दोनों हमेशा मुफ़्त"
          ],
          "answer": 1
        }
      ],
      [
        {
          "type": "info",
          "title": "मैसेज ऐप खोलना",
          "body": "बातचीत के बबल वाला आइकन ढूँढें और एक बार टैप करें। इससे सारी बातचीत खुलती है।",
          "emoji": "💬"
        },
        {
          "type": "info",
          "title": "लिखना और भेजना",
          "body": "खाली बॉक्स टैप करें, अपने शब्द लिखें, फिर तीर या भेजें आइकन टैप करें।",
          "emoji": "✍️"
        },
        {
          "type": "quiz",
          "q": "संदेश भेजने के लिए क्या दबाएँ?",
          "options": [
            "कैमरा आइकन",
            "भेजें/तीर आइकन",
            "पावर बटन"
          ],
          "answer": 1
        }
      ],
      [
        {
          "type": "info",
          "title": "खोज बार",
          "body": "आवर्धक काँच वाले बॉक्स को टैप करें, जो चाहिए उसके बारे में कुछ सरल शब्द लिखें, फिर खोजें दबाएँ।",
          "emoji": "🔎"
        },
        {
          "type": "info",
          "title": "नतीजे सुरक्षित रूप से पढ़ें",
          "body": "ताले का निशान केवल सुरक्षित कनेक्शन बताता है, वेबसाइट की विश्वसनीयता नहीं। पूरा वेब पता जाँचें, संदिग्ध लिंक से बचें और आधिकारिक स्रोतों का उपयोग करें।",
          "emoji": "🔒"
        },
        {
          "type": "quiz",
          "q": "खोज परिणाम में किससे सावधान रहें?",
          "options": [
            "छोटा सरल नाम",
            "अजीब स्पेलिंग और बहुत विज्ञापन",
            "लॉक आइकन"
          ],
          "answer": 1
        }
      ],
      [
        {
          "type": "info",
          "title": "इंटरनेट बैंकिंग क्या है?",
          "body": "इससे आप अपने फ़ोन से बैलेंस देख सकते हैं, पैसे भेज सकते हैं और बिल भर सकते हैं — सिर्फ़ अपने बैंक के असली ऐप या वेबसाइट से।",
          "emoji": "🏦"
        },
        {
          "type": "info",
          "title": "सुनहरा नियम: पिन और OTP",
          "body": "आपका UPI पिन, ATM पिन और OTP आपके घर की चाबी जैसे हैं। बैंक कभी फ़ोन करके ये नहीं माँगता। किसी को न बताएँ।",
          "emoji": "🔑"
        },
        {
          "type": "quiz",
          "q": "कोई बैंक बताकर फ़ोन करे और OTP माँगे — क्या करें?",
          "options": [
            "बता दें, सही लग रहा है",
            "मना करें और फ़ोन काटें — बैंक कभी नहीं माँगता",
            "आधा OTP बता दें"
          ],
          "answer": 1
        }
      ],
      [
        {
          "type": "info",
          "title": "नकली इनाम कॉल",
          "body": "अगर कोई अजनबी कहे 'आपने लॉटरी जीती, पाने के लिए फीस दें' — यह हमेशा धोखा है। असली इनाम पहले पैसे नहीं माँगते।",
          "emoji": "🎭"
        },
        {
          "type": "info",
          "title": "संदिग्ध लिंक",
          "body": "अनजान नंबरों से मुफ़्त उपहार, नौकरी या बैंक रिफंड वाले लिंक कभी न खोलें। शक हो तो किसी भरोसेमंद परिवारजन से पूछें।",
          "emoji": "⚠️"
        },
        {
          "type": "quiz",
          "q": "'₹50,000 जीते! ₹500 फीस दें' — क्या करें?",
          "options": [
            "तुरंत भुगतान करें",
            "अनदेखा करें, यह धोखा है",
            "बैंक पिन साझा करें"
          ],
          "answer": 1
        }
      ],
      [
        {
          "type": "info",
          "title": "सरकारी सेवा वेबसाइटें",
          "body": "अपने राज्य की आधिकारिक सरकारी वेबसाइट से शुरू करें। दस्तावेज़ देने या भुगतान करने से पहले सेवा, आवश्यकताएँ और शुल्क जाँचें। सेवाएँ स्थान के अनुसार बदल सकती हैं।",
          "emoji": "🏛️"
        },
        {
          "type": "info",
          "title": "ऑनलाइन धोखाधड़ी के बाद मदद",
          "body": "भारत में वित्तीय साइबर धोखाधड़ी होने पर बैंक के आधिकारिक नंबर पर संपर्क करें और तुरंत 1930 पर कॉल करें। cybercrime.gov.in पर रिपोर्ट करें। संदेश और लेनदेन का विवरण रखें; PIN या OTP साझा न करें।",
          "emoji": "🆘"
        },
        {
          "type": "quiz",
          "q": "भारत में वित्तीय साइबर धोखाधड़ी की रिपोर्ट किस आधिकारिक हेल्पलाइन पर करें?",
          "options": [
            "1930",
            "अजनबी का नंबर",
            "अनदेखा करें"
          ],
          "answer": 0
        }
      ]
    ],
    "te": [
      [
        {
          "type": "info",
          "title": "పవర్ బటన్",
          "body": "ఫోన్ ఆన్ చేయడానికి సైడ్ లేదా టాప్ బటన్‌ను 2 సెకన్లు నొక్కి పట్టుకోండి. స్క్రీన్ వెలిగించడానికి ఒకసారి త్వరగా నొక్కండి.",
          "emoji": "🔘"
        },
        {
          "type": "info",
          "title": "టచ్‌స్క్రీన్",
          "body": "ఏదైనా తెరవడానికి ఒక వేలితో మెల్లగా టాప్ చేయండి. తెరపై తిరగడానికి పైకి, కిందికి, ఎడమ లేదా కుడికి స్వైప్ చేయండి.",
          "emoji": "👆"
        },
        {
          "type": "quiz",
          "q": "స్క్రీన్ చీకటిగా ఉంటే దాన్ని ఎలా ఆన్ చేస్తారు?",
          "options": [
            "ఫోన్‌ను కుదపండి",
            "పవర్ బటన్ ఒకసారి నొక్కండి",
            "దానిపై అరవండి"
          ],
          "answer": 1
        }
      ],
      [
        {
          "type": "info",
          "title": "ఇంటర్నెట్ అంటే ఏమిటి?",
          "body": "మీ ఫోన్‌ను లక్షలాది ఇతరులతో కలిపే ఒక కనిపించని రహదారిగా భావించండి — సందేశాలు పంపడం, వీడియోలు చూడటం, సమాచారం పొందడం.",
          "emoji": "🌐"
        },
        {
          "type": "info",
          "title": "వైఫై vs మొబైల్ డేటా",
          "body": "వైఫై ఇంట్లో లేదా దుకాణంలో ఉన్న బాక్స్ నుండి వస్తుంది — కనెక్ట్ అయ్యాక సాధారణంగా ఉచితం. మొబైల్ డేటా మీ సిమ్ కార్డు నుండి వస్తుంది, MB/GBలలో లెక్కిస్తారు.",
          "emoji": "📶"
        },
        {
          "type": "quiz",
          "q": "వాడిన MBకి సాధారణంగా డబ్బు తీసుకునేది ఏది?",
          "options": [
            "వైఫై",
            "మొబైల్ డేటా",
            "రెండూ ఎప్పుడూ ఉచితమే"
          ],
          "answer": 1
        }
      ],
      [
        {
          "type": "info",
          "title": "మెసేజ్ యాప్ తెరవడం",
          "body": "మాటల బుడగ గుర్తు ఉన్న ఐకాన్‌ను కనుగొని ఒకసారి టాప్ చేయండి. దీనితో మీ సంభాషణలన్నీ తెరుచుకుంటాయి.",
          "emoji": "💬"
        },
        {
          "type": "info",
          "title": "రాయడం & పంపడం",
          "body": "ఖాళీ బాక్స్‌ను టాప్ చేసి, మీ మాటలు టైప్ చేసి, తర్వాత బాణం లేదా సెండ్ ఐకాన్‌ను టాప్ చేసి సందేశం పంపండి.",
          "emoji": "✍️"
        },
        {
          "type": "quiz",
          "q": "సందేశం పంపడానికి దేన్ని టాప్ చేస్తారు?",
          "options": [
            "కెమెరా ఐకాన్",
            "సెండ్/బాణం ఐకాన్",
            "ఫోన్ పవర్ బటన్"
          ],
          "answer": 1
        }
      ],
      [
        {
          "type": "info",
          "title": "శోధన పెట్టె",
          "body": "భూతద్దం గుర్తు ఉన్న బాక్స్‌ను టాప్ చేసి, మీకు కావాల్సిన దాని గురించి కొన్ని సరళమైన పదాలు టైప్ చేసి, శోధన నొక్కండి.",
          "emoji": "🔎"
        },
        {
          "type": "info",
          "title": "ఫలితాలను సురక్షితంగా చదవడం",
          "body": "తాళం గుర్తు కనెక్షన్ గుప్తీకరించబడిందని మాత్రమే సూచిస్తుంది, వెబ్‌సైట్ నమ్మదగినదని కాదు. పూర్తి వెబ్ చిరునామాను తనిఖీ చేయండి, అనుమానాస్పద లింకులను నివారించండి, అధికారిక వనరులను ఉపయోగించండి.",
          "emoji": "🔒"
        },
        {
          "type": "quiz",
          "q": "శోధన ఫలితంలో దేని గురించి జాగ్రత్తగా ఉండాలి?",
          "options": [
            "చిన్న, సరళమైన పేరు",
            "వింత స్పెల్లింగ్ మరియు ఎక్కువ ప్రకటనలు",
            "లాక్ గుర్తు"
          ],
          "answer": 1
        }
      ],
      [
        {
          "type": "info",
          "title": "ఇంటర్నెట్ బ్యాంకింగ్ అంటే ఏమిటి?",
          "body": "దీనితో మీరు మీ ఫోన్ నుండి బ్యాలెన్స్ చూడవచ్చు, డబ్బు పంపవచ్చు, బిల్లులు కట్టవచ్చు — మీ బ్యాంకు యొక్క అధికారిక యాప్ లేదా వెబ్‌సైట్ ద్వారా మాత్రమే.",
          "emoji": "🏦"
        },
        {
          "type": "info",
          "title": "బంగారు నియమం: పిన్ & OTP",
          "body": "మీ UPI పిన్, ATM పిన్, OTP మీ ఇంటి తాళం చెవి లాంటివి. మీ బ్యాంకు ఎప్పుడూ ఫోన్ చేసి వీటిని అడగదు. వాటిని ఎవరితోనూ పంచుకోకండి.",
          "emoji": "🔑"
        },
        {
          "type": "quiz",
          "q": "బ్యాంకు నుండి అని చెప్పి ఎవరో ఫోన్ చేసి OTP అడిగితే ఏం చేయాలి?",
          "options": [
            "చెప్పేయండి, నమ్మదగినట్టు అనిపిస్తుంది",
            "నిరాకరించి ఫోన్ పెట్టేయండి — బ్యాంకులు ఇలా ఎప్పుడూ అడగవు",
            "సగం OTP మాత్రమే చెప్పండి"
          ],
          "answer": 1
        }
      ],
      [
        {
          "type": "info",
          "title": "నకిలీ బహుమతి కాల్",
          "body": "ఎవరైనా అపరిచితుడు 'మీరు లాటరీ గెలిచారు, పొందడానికి ఫీజు కట్టండి' అని చెబితే — ఇది ఎల్లప్పుడూ మోసమే. నిజమైన బహుమతులు ముందుగా డబ్బు అడగవు.",
          "emoji": "🎭"
        },
        {
          "type": "info",
          "title": "అనుమానాస్పద లింకులు",
          "body": "తెలియని నంబర్ల నుండి ఉచిత బహుమతులు, ఉద్యోగాలు లేదా బ్యాంకు రీఫండ్‌లు వాగ్దానం చేసే లింకులను ఎప్పుడూ టాప్ చేయవద్దు. అనుమానం ఉంటే ముందుగా నమ్మకమైన కుటుంబ సభ్యుడిని అడగండి.",
          "emoji": "⚠️"
        },
        {
          "type": "quiz",
          "q": "'మీరు ₹50,000 గెలిచారు! పొందడానికి ₹500 ఫీజు కట్టండి' అని సందేశం వస్తే ఏం చేయాలి?",
          "options": [
            "వెంటనే చెల్లించండి",
            "నిర్లక్ష్యం చేయండి, క్లిక్ చేయవద్దు — ఇది మోసం",
            "మీ బ్యాంకు పిన్ పంచుకోండి"
          ],
          "answer": 1
        }
      ],
      [
        {
          "type": "info",
          "title": "ప్రభుత్వ సేవల వెబ్‌సైట్లు",
          "body": "మీ రాష్ట్ర ప్రభుత్వ అధికారిక వెబ్‌సైట్‌తో ప్రారంభించండి. పత్రాలు అందించే ముందు లేదా చెల్లించే ముందు సేవ, అవసరాలు, ఫీజులు చూడండి. సేవలు ప్రాంతాన్ని బట్టి మారవచ్చు.",
          "emoji": "🏛️"
        },
        {
          "type": "info",
          "title": "ఆన్‌లైన్ మోసం జరిగినప్పుడు సహాయం",
          "body": "భారతదేశంలో ఆర్థిక సైబర్ మోసం జరిగితే బ్యాంకు అధికారిక నంబర్‌ను సంప్రదించి వెంటనే 1930కి కాల్ చేయండి. cybercrime.gov.inలో ఫిర్యాదు చేయండి. సందేశాలు, లావాదేవీ వివరాలు దాచుకోండి; PIN లేదా OTP పంచుకోవద్దు.",
          "emoji": "🆘"
        },
        {
          "type": "quiz",
          "q": "భారతదేశంలో ఆర్థిక సైబర్ మోసం నివేదించడానికి అధికారిక హెల్ప్‌లైన్ ఏది?",
          "options": [
            "1930",
            "అపరిచితుడి నంబర్",
            "పట్టించుకోకండి"
          ],
          "answer": 0
        }
      ]
    ]
  },
  "AUDIO": {
    "te-0-0": "assets/audio/te-0-0.mp3",
    "te-0-1": "assets/audio/te-0-1.mp3",
    "te-1-0": "assets/audio/te-1-0.mp3",
    "te-1-1": "assets/audio/te-1-1.mp3",
    "te-2-0": "assets/audio/te-2-0.mp3",
    "te-2-1": "assets/audio/te-2-1.mp3",
    "te-3-0": "assets/audio/te-3-0.mp3",
    "te-4-0": "assets/audio/te-4-0.mp3",
    "te-4-1": "assets/audio/te-4-1.mp3",
    "te-5-0": "assets/audio/te-5-0.mp3",
    "te-5-1": "assets/audio/te-5-1.mp3"
  }
};
  if (typeof module !== "undefined" && module.exports) module.exports = content;
  else root.DigiContent = content;
})(typeof globalThis !== "undefined" ? globalThis : this);
