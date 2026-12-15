const QUICK_VEGETABLES = [
  // Go'sht va oqsillar
  "mol go'shti",
  "tovuq go'shti",
  "qo'y go'shti",
  "qiyma",
  "tuxum",
  "baliq",
  // Kundalik mahsulotlar
  "pishloq",
  "sut",
  "guruch",
  "makaron",
  "non",
  // Sabzavot va ko'katlar
  "kartoshka",
  "pomidor",
  "piyoz",
  "sabzi",
  "baqlajon",
  "bolgarskiy",
  "bodring",
  "karam",
  "sarimsoq",
  "qo'ziqorin",
  "qovoqcha",
  "ismaloq",
  "lavlagi",
  "sholg'om",
  "turp",
  "brokkoli",
  "gulkaram",
  "qovoq",
  "no'xat",
  "loviya",
  "makkajo'xori",
  "ko'k piyoz",
  "ukrop",
  "kashnich",
  "rayhon",
  "selder",
  "achchiq qalampir",
  "zaytun"
];

const CATEGORIES = {
  ozbek: "🇺🇿 O'zbek oshxonasi",
  fastfood: "🍔 Fast Fud",
  yevropa: "🍝 Yevropa oshxonasi",
  soglom: "🥗 Sog'lom ovqat"
};

const RECIPES_DB = [
  // === O'ZBEK OSHXONASI ===
  {
    id: "shakarob-salat",
    title: "Shakarob — Yangi Sabzavotli Salat",
    category: "ozbek",
    categoryLabel: "🇺🇿 O'zbek oshxonasi",
    difficulty: "oson",
    difficultyLabel: "Oson",
    difficultyRank: 1,
    time: "10 daqiqa",
    calories: "95 kkal",
    servings: "2 porsiya",
    image: "images/salad.jpg",
    description: "Hech qanday pishirishni talab qilmaydigan, tetiklantiruvchi va vitaminlarga boy klassik o'zbek salati.",
    ingredients: ["pomidor", "bodring", "piyoz", "rayhon", "ukrop", "achchiq qalampir"],
    extraIngredients: ["Tuz", "Qora murch"],
    steps: [
      "Pishgan pomidorlarni yupqa yarim oy shaklida to'g'rang.",
      "Bodringni ingichka bo'laklarga, piyozni esa juda yupqa halqalarga bo'ling.",
      "Piyozni sovuq suvda yuvib, achchig'ini ketkazing.",
      "Barcha sabzavotlarni idishga solib, maydalangan rayhon, ukrop, tuz va murch bilan aralashtiring."
    ]
  },
  {
    id: "qozon-kabob",
    title: "Mol Go'shti va Kartoshkali Qozon Kabob",
    category: "ozbek",
    categoryLabel: "🇺🇿 O'zbek oshxonasi",
    difficulty: "orta",
    difficultyLabel: "O'rta",
    difficultyRank: 2,
    time: "50 daqiqa",
    calories: "540 kkal",
    servings: "4 porsiya",
    image: "images/potatoes.jpg",
    description: "Qozonda tillarang qilib qovurilgan butun kartoshka va yumshoq mol go'shtidan haqiqiy o'zbekona taom.",
    ingredients: ["mol go'shti", "kartoshka", "piyoz", "sarimsoq", "kashnich"],
    extraIngredients: ["O'simlik yog'i", "Zira", "Koriandr", "Tuz"],
    steps: [
      "Mol go'shtini yirik bo'laklarga bo'lib, zira, koriandr va tuz bilan 15 daqiqa marinadlang.",
      "Qizigan qozonda tozalangan kartoshkalarni tillarang qarsildoq bo'lguncha qovurib oling.",
      "Shu yog'da go'sht bo'laklarini baland olovda qizartiring.",
      "Go'sht ustiga kartoshka, halqa piyoz va sarimsoq solib, past olovda 25 daqiqa dimlang."
    ]
  },
  {
    id: "toshkent-palovi",
    title: "Toshkentcha Bayrambop Palov",
    category: "ozbek",
    categoryLabel: "🇺🇿 O'zbek oshxonasi",
    difficulty: "qiyin",
    difficultyLabel: "Qiyin",
    difficultyRank: 3,
    time: "75 daqiqa",
    calories: "620 kkal",
    servings: "5 porsiya",
    image: "images/risotto.jpg",
    description: "Qo'y yoki mol go'shti, sariq va qizil sabzi, no'xat hamda guruchdan tayyorlanadigan shohona o'zbek palovi.",
    ingredients: ["mol go'shti", "qo'y go'shti", "sabzi", "guruch", "piyoz", "sarimsoq", "no'xat"],
    extraIngredients: ["O'simlik yog'i", "Zira", "Zirk", "Tuz"],
    steps: [
      "Qizigan yog'da go'shtni qizarguncha qovuring, so'ng piyoz qo'shib tillarang qiling.",
      "Somoncha to'g'ralgan sabzini solib yumshaguncha qovuring va suv quyib zirvak qaynating (no'xat va sarimsoq bilan).",
      "Yuvilgan guruchni tekis qilib soling, suvini shimdirib oling.",
      "Qopqog'ini zich yopib, past olovda 25 daqiqa damlang."
    ]
  },
  {
    id: "mastava-shorva",
    title: "Go'sht va Sabzavotli Issiq Mastava",
    category: "ozbek",
    categoryLabel: "🇺🇿 O'zbek oshxonasi",
    difficulty: "orta",
    difficultyLabel: "O'rta",
    difficultyRank: 2,
    time: "45 daqiqa",
    calories: "380 kkal",
    servings: "4 porsiya",
    image: "images/potatoes.jpg",
    description: "Mol go'shti, guruch, kartoshka, sabzi va pomidordan tayyorlanadigan to'yimli suyuq taom.",
    ingredients: ["mol go'shti", "guruch", "kartoshka", "sabzi", "pomidor", "piyoz", "kashnich"],
    extraIngredients: ["Qatiq (tortish uchun)", "Zira", "Tuz"],
    steps: [
      "Qozonda mayda to'g'ralgan go'sht, piyoz va pomidorni qovuring.",
      "Kubik shaklida kesilgan sabzi va kartoshkani qo'shib 5 daqiqa aralashtiring.",
      "Suv quyib qaynatib chiqing, yuvilgan guruchni solib 20 daqiqa pishiring.",
      "Kosa tubiga suzib, qatiq va maydalangan kashnich bilan torting."
    ]
  },

  // === FAST FUD ===
  {
    id: "tovuqli-shaurma",
    title: "Tovuqli Uy Shaurmasi (Lavash)",
    category: "fastfood",
    categoryLabel: "🍔 Fast Fud",
    difficulty: "oson",
    difficultyLabel: "Oson",
    difficultyRank: 1,
    time: "20 daqiqa",
    calories: "460 kkal",
    servings: "2 porsiya",
    image: "images/stirfry.jpg",
    description: "Qovurilgan tovuq go'shti, yangi bodring, pomidor, karam va sarimsoqli sous bilan o'ralgan mazali lavash.",
    ingredients: ["tovuq go'shti", "pomidor", "bodring", "karam", "sarimsoq", "non"],
    extraIngredients: ["Lavash xamiri", "Smetana yoki mayonez", "Paprika", "Tuz"],
    steps: [
      "Tovuq go'shtini ingichka bo'laklarga kesib, paprika va tuz bilan tovada qizartirib qovuring.",
      "Karamni mayda, bodring va pomidorni yupqa parrak qilib to'g'rang.",
      "Lavash (yoki yupqa non) ustiga sarimsoqli sous surting, tovuq va sabzavotlarni joylang.",
      "Zich o'rab, quruq tovada ikki tomonini 2 daqiqadan qizdirib oling."
    ]
  },
  {
    id: "uy-burgeri",
    title: "Qiymali va Pishloqli Uy Burgeri",
    category: "fastfood",
    categoryLabel: "🍔 Fast Fud",
    difficulty: "orta",
    difficultyLabel: "O'rta",
    difficultyRank: 2,
    time: "25 daqiqa",
    calories: "590 kkal",
    servings: "2 porsiya",
    image: "images/eggplant.jpg",
    description: "Shirali mol go'shti qiymasidan kotlet, erigan pishloq, pomidor va bodring bilan haqiqiy burger.",
    ingredients: ["qiyma", "pishloq", "non", "pomidor", "bodring", "piyoz"],
    extraIngredients: ["Burger bulochkasi", "Ketchup va xantal", "Tuz va murch"],
    steps: [
      "Qiymaga tuz va murch aralashtirib, yassi kotletlar yasang.",
      "Qizigan tovada har tomonini 4 daqiqadan qovuring, oxirgi daqiqada ustiga pishloq qo'yib eriting.",
      "Bulochka yoki nonni tovada biroz qizartiring va sous surting.",
      "Kotlet, pomidor, bodring va piyoz halqalarini terib burger yig'ing."
    ]
  },
  {
    id: "qarsildoq-kartoshka-fri",
    title: "Tovuqli Naggets va Qarsildoq Kartoshka",
    category: "fastfood",
    categoryLabel: "🍔 Fast Fud",
    difficulty: "oson",
    difficultyLabel: "Oson",
    difficultyRank: 1,
    time: "25 daqiqa",
    calories: "510 kkal",
    servings: "3 porsiya",
    image: "images/potatoes.jpg",
    description: "Bolalar va kattalar birdek yoqtiradigan qarsildoq tovuq naggetslari va qovurilgan kartoshka.",
    ingredients: ["tovuq go'shti", "kartoshka", "tuxum", "sarimsoq"],
    extraIngredients: ["Un yoki suxari", "O'simlik yog'i", "Tuz"],
    steps: [
      "Tovuq filesini bo'laklarga kesib, tuz va sarimsoq kukuni seping.",
      "Avval tuxumga, so'ng unga botirib, qizigan yog'da tillarang qarsildoq qilib qovuring.",
      "Kartoshkani somoncha kesib alohida qovuring.",
      "Issiq holda sevimli sous bilan dasturxonga torting."
    ]
  },
  {
    id: "pishloqli-omlet-tost",
    title: "Tuxum va Pishloqli Issiq Sendvich",
    category: "fastfood",
    categoryLabel: "🍔 Fast Fud",
    difficulty: "oson",
    difficultyLabel: "Oson",
    difficultyRank: 1,
    time: "10 daqiqa",
    calories: "340 kkal",
    servings: "1 porsiya",
    image: "images/potatoes.jpg",
    description: "Nonushta yoki tez tamaddi uchun 10 daqiqada tayyor bo'ladigan pishloqli issiq sendvich.",
    ingredients: ["tuxum", "pishloq", "non", "pomidor", "ko'k piyoz"],
    extraIngredients: ["Sariyog'", "Tuz va murch"],
    steps: [
      "Tuxumni tuz va murch bilan chaqib, tovada yupqa quymoq qilib pishiring.",
      "Non bo'laklari orasiga issiq quymoq, qirg'ichdan chiqarilgan pishloq va pomidor qo'ying.",
      "Tovada sariyog' bilan ikki tomonini qarsildoq bo'lguncha qovuring.",
      "Ustiga ko'k piyoz sepib torting."
    ]
  },

  // === YEVROPA OSHXONASI ===
  {
    id: "bolonyeze-makaron",
    title: "Qiymali va Pomidorli Makaron (Bolonyeze)",
    category: "yevropa",
    categoryLabel: "🍝 Yevropa oshxonasi",
    difficulty: "orta",
    difficultyLabel: "O'rta",
    difficultyRank: 2,
    time: "35 daqiqa",
    calories: "490 kkal",
    servings: "3 porsiya",
    image: "images/stirfry.jpg",
    description: "Italyancha klassik taom: xushbo'y pomidor sousida dimlangan qiyma, sabzi va makaron.",
    ingredients: ["makaron", "qiyma", "pomidor", "piyoz", "sabzi", "sarimsoq", "pishloq"],
    extraIngredients: ["Zaytun yog'i", "Rayhon", "Tuz va murch"],
    steps: [
      "Piyoz, sabzi va sarimsoqni mayda to'g'rab zaytun yog'ida yumshating.",
      "Qiymani qo'shib dona-dona bo'lguncha qovuring, so'ng maydalangan pomidor solib 15 daqiqa dimlang.",
      "Alohida idishda makaronni tuzli suvda pishirib oling.",
      "Makaronni sous bilan aralashtirib, ustiga qirg'ichlangan pishloq seping."
    ]
  },
  {
    id: "qoziqorinli-rizotto",
    title: "Qo'ziqorin va Ismaloqli Qaymoqli Rizotto",
    category: "yevropa",
    categoryLabel: "🍝 Yevropa oshxonasi",
    difficulty: "qiyin",
    difficultyLabel: "Qiyin",
    difficultyRank: 3,
    time: "50 daqiqa",
    calories: "430 kkal",
    servings: "3 porsiya",
    image: "images/risotto.jpg",
    description: "Restoran darajasidagi ipakdek mayin guruch, qovurilgan qo'ziqorin va ismaloq uyg'unligi.",
    ingredients: ["qo'ziqorin", "ismaloq", "guruch", "piyoz", "sarimsoq", "pishloq", "no'xat"],
    extraIngredients: ["Sabzavot bulyoni", "Sariyog'", "Tuz"],
    steps: [
      "Qo'ziqorinlarni tilimlab, sariyog'da tillarang bo'lguncha alohida qovuring.",
      "Boshqa tovada mayda piyoz va sarimsoqni yumshatib, guruchni 2 daqiqa qovuring.",
      "Issiq bulyonni cho'michlab oz-ozdan quyib, doim aralashtirgan holda 18 daqiqa pishiring.",
      "Oxirida ismaloq, no'xat, qo'ziqorin va pishloqni qo'shib qaymoqsimon holga keltiring."
    ]
  },
  {
    id: "fransuz-ratatuy",
    title: "Klassik Fransuz Ratatuyi",
    category: "yevropa",
    categoryLabel: "🍝 Yevropa oshxonasi",
    difficulty: "qiyin",
    difficultyLabel: "Qiyin",
    difficultyRank: 3,
    time: "65 daqiqa",
    calories: "240 kkal",
    servings: "4 porsiya",
    image: "images/ratatouille.jpg",
    description: "Yupqa parrak qilib terilgan sabzavotlar va uy pomidor sousida sekin pishirilgan shedevr.",
    ingredients: ["baqlajon", "qovoqcha", "pomidor", "bolgarskiy", "piyoz", "sarimsoq", "rayhon"],
    extraIngredients: ["Zaytun yog'i", "Timyan", "Tuz va murch"],
    steps: [
      "Piyoz, sarimsoq, bolgarskiy va pomidordan quyuq aromatik sous tayyorlab qolip tubiga yoying.",
      "Baqlajon, qovoqcha va qattiq pomidorlarni bir xil 2-3 mm qalinlikda parrak qiling.",
      "Sabzavot parraklarini navbatma-navbat spiral shaklida sous ustiga tering.",
      "Ustiga zaytun yog'i va rayhon sepib, pergament bilan yopib 180°C da 45 daqiqa pishiring."
    ]
  },
  {
    id: "qarsildoq-sabzavot-graten",
    title: "Brokkoli, Pishloq va Kartoshkali Graten",
    category: "yevropa",
    categoryLabel: "🍝 Yevropa oshxonasi",
    difficulty: "qiyin",
    difficultyLabel: "Qiyin",
    difficultyRank: 3,
    time: "60 daqiqa",
    calories: "410 kkal",
    servings: "4 porsiya",
    image: "images/potatoes.jpg",
    description: "Yupqa kartoshka, brokkoli, gulkaram va sut-pishloqli sousda pechda pishiriladigan nafis taom.",
    ingredients: ["kartoshka", "brokkoli", "gulkaram", "sut", "pishloq", "qo'ziqorin", "sarimsoq"],
    extraIngredients: ["Sariyog'", "Muskat yong'og'i", "Tuz"],
    steps: [
      "Kartoshkani yupqa parrak qilib kesing, brokkoli va gulkaramni 3 daqiqa qaynatib oling.",
      "Qo'ziqorinni sariyog'da qovuring, sut va sarimsoqdan qaymoqsimon sous tayyorlang.",
      "Pech qolipiga sabzavot qatlamlarini terib, sous va pishloq seping.",
      "185°C pechda 40 daqiqa usti tillarang qarsildoq bo'lguncha pishiring."
    ]
  },
  {
    id: "baqlajon-dolma",
    title: "Pechda Pishgan Baqlajon Qayiqchalari",
    category: "yevropa",
    categoryLabel: "🍝 Yevropa oshxonasi",
    difficulty: "orta",
    difficultyLabel: "O'rta",
    difficultyRank: 2,
    time: "45 daqiqa",
    calories: "310 kkal",
    servings: "3 porsiya",
    image: "images/eggplant.jpg",
    description: "Ichiga ziravorli pomidor, bolgar qalampiri, pishloq va zaytun solingan nafis taom.",
    ingredients: ["baqlajon", "pomidor", "bolgarskiy", "pishloq", "sarimsoq", "piyoz", "zaytun"],
    extraIngredients: ["Zaytun yog'i", "Petrushka", "Tuz"],
    steps: [
      "Baqlajonlarni uzunasiga ikkiga bo'ling, ichini qoshiq bilan o'yib oling va yog' surting.",
      "O'yilgan baqlajon mag'zi, piyoz, bolgarskiy, pomidor, zaytun va sarimsoqni tovada qovuring.",
      "Baqlajon qayiqchalarini qovurilgan sabzavotlar bilan to'ldiring.",
      "190°C qizigan pechda 25-30 daqiqa pishiring, ustiga pishloq va petrushka seping."
    ]
  },

  // === SOG'LOM OVQAT ===
  {
    id: "sabzicha-salat",
    title: "Sabzicha — Koreyscha Ziravorli Sabzi Salati",
    category: "soglom",
    categoryLabel: "🥗 Sog'lom ovqat",
    difficulty: "oson",
    difficultyLabel: "Oson",
    difficultyRank: 1,
    time: "15 daqiqa",
    calories: "145 kkal",
    servings: "3 porsiya",
    image: "images/stirfry.jpg",
    description: "Somoncha qilib to'g'ralgan yangi sabzi, sarimsoq va xushbo'y ziravorlardan tayyorlanadigan foydali salat.",
    ingredients: ["sabzi", "sarimsoq", "piyoz", "kashnich"],
    extraIngredients: ["O'simlik yog'i", "Koriandr", "Sirka", "Tuz"],
    steps: [
      "Sabzilarni maxsus qirg'ichda uzun va ingichka somoncha qilib chiqing.",
      "Tuz sepib, sabzi yumshab suvi chiqishi uchun 10 daqiqa qo'lda ezib aralashtiring.",
      "Maydalangan sarimsoq, kashnich va koriandr ziravorini sabzi ustiga soling.",
      "Tovada piyozni qizdirib, issiq yog'ini ziravorlar ustiga quying va yaxshilab aralashtiring."
    ]
  },
  {
    id: "sabzili-kotlet",
    title: "Sabzili Qarsildoq Kotletlar",
    category: "soglom",
    categoryLabel: "🥗 Sog'lom ovqat",
    difficulty: "orta",
    difficultyLabel: "O'rta",
    difficultyRank: 2,
    time: "30 daqiqa",
    calories: "230 kkal",
    servings: "3 porsiya",
    image: "images/potatoes.jpg",
    description: "Asosiy masallig'i sabzi bo'lgan, tashqi tomoni qarsildoq va ichi mayin foydali tova kotletlari.",
    ingredients: ["sabzi", "kartoshka", "piyoz", "tuxum", "ukrop"],
    extraIngredients: ["2 osh qoshiq un", "Zaytun yog'i", "Tuz"],
    steps: [
      "Sabzi va kartoshkani mayda tishli qirg'ichdan o'tkazing va ortiqcha suvini siqib oling.",
      "Mayda to'g'ralgan piyozni tovada biroz yumshatib, sabzili massaga qo'shing.",
      "Tuxum, un, maydalangan ukrop va tuz solib bir xil massa hosil qiling.",
      "Kotlet shaklini berib, o'rtacha olovda ikki tomoni tillarang qizarguncha qovuring."
    ]
  },
  {
    id: "sabzili-krem-shorva",
    title: "Zanjabil va Sutli Sabzi Krem-Sho'rvasi",
    category: "soglom",
    categoryLabel: "🥗 Sog'lom ovqat",
    difficulty: "qiyin",
    difficultyLabel: "Qiyin",
    difficultyRank: 3,
    time: "45 daqiqa",
    calories: "210 kkal",
    servings: "3 porsiya",
    image: "images/risotto.jpg",
    description: "Pechda qovurib karamellangan sabzidan tayyorlanadigan ipakdek mayin restoran sho'rvasi.",
    ingredients: ["sabzi", "piyoz", "sarimsoq", "selder", "sut"],
    extraIngredients: ["Sariyog'", "Zanjabil", "Sabzavot bulyoni"],
    steps: [
      "Sabzini yirik bo'laklarga kesib, yog' va tuz bilan 200°C pechda 20 daqiqa qovuring.",
      "Kastryulkada piyoz, sarimsoq va selderni sariyog'da yumshating.",
      "Qovurilgan sabzi va bulyonni qo'shib 12 daqiqa qaynating, so'ng blenderda pyure qiling.",
      "Sut va ozgina zanjabil qo'shib qizdiring hamda issiq holda torting."
    ]
  },
  {
    id: "baliq-va-brokkoli",
    title: "Pechda Pishgan Baliq va Sabzavotlar",
    category: "soglom",
    categoryLabel: "🥗 Sog'lom ovqat",
    difficulty: "orta",
    difficultyLabel: "O'rta",
    difficultyRank: 2,
    time: "35 daqiqa",
    calories: "340 kkal",
    servings: "2 porsiya",
    image: "images/stirfry.jpg",
    description: "Limon va sarimsoq bilan marinadlangan baliq filesi hamda bug'da pishgan brokkoli va qovoqcha.",
    ingredients: ["baliq", "brokkoli", "qovoqcha", "sarimsoq", "ukrop", "pomidor"],
    extraIngredients: ["Limon suvi", "Zaytun yog'i", "Tuz va murch"],
    steps: [
      "Baliq filesiga limon suvi, maydalangan sarimsoq, tuz va murch surting.",
      "Pech listiga baliq, brokkoli, qovoqcha va pomidor bo'laklarini tering.",
      "Zaytun yog'i sepib, 190°C pechda 20-25 daqiqa pishiring.",
      "Ustiga yangi ukrop sepib dasturxonga torting."
    ]
  },
  {
    id: "turp-sabzi-salat",
    title: "Turp, Sabzi va Makkajo'xorili Vitamin Salat",
    category: "soglom",
    categoryLabel: "🥗 Sog'lom ovqat",
    difficulty: "oson",
    difficultyLabel: "Oson",
    difficultyRank: 1,
    time: "12 daqiqa",
    calories: "120 kkal",
    servings: "2 porsiya",
    image: "images/salad.jpg",
    description: "Immunitetni ko'taruvchi, qarsildoq va yengil hazm bo'ladigan yangi salat.",
    ingredients: ["turp", "sabzi", "bodring", "ko'k piyoz", "ukrop", "makkajo'xori"],
    extraIngredients: ["Zaytun yog'i", "Limon suvi", "Tuz"],
    steps: [
      "Turp va sabzini yirik tishli qirg'ichdan o'tkazing.",
      "Bodringni somoncha, ko'k piyoz va ukropni mayda qilib to'g'rang.",
      "Makkajo'xori donalarini qo'shing.",
      "Zaytun yog'i, limon suvi va tuz bilan aralashtirib dasturxonga torting."
    ]
  },
  {
    id: "lavlagi-vinegret",
    title: "Lavlagi va No'xatli Klassik Vinegret",
    category: "soglom",
    categoryLabel: "🥗 Sog'lom ovqat",
    difficulty: "oson",
    difficultyLabel: "Oson",
    difficultyRank: 1,
    time: "25 daqiqa",
    calories: "165 kkal",
    servings: "3 porsiya",
    image: "images/salad.jpg",
    description: "Qaynatilgan lavlagi, kartoshka, sabzi va yashil no'xatdan tayyorlanadigan to'yimli salat.",
    ingredients: ["lavlagi", "kartoshka", "sabzi", "no'xat", "piyoz", "karam"],
    extraIngredients: ["O'simlik yog'i", "Tuz"],
    steps: [
      "Qaynatilgan lavlagi, kartoshka va sabzini bir xil kichik kubik shaklida to'g'rang.",
      "Mayda to'g'ralgan piyoz, karam va yashil no'xatni qo'shing.",
      "Lavlagini alohida ozgina yog' bilan aralashtirib oling.",
      "Barchasini birlashtirib, tuz va yog' bilan aralashtiring."
    ]
  }
];
