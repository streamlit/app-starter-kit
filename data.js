// Gita and Bible, Side by Side — dataset.
//
// Provenance:
// - Bhagavad Gita: Sanskrit moolam and the English translation shown on each card are
//   reproduced from the corresponding verse page at Heritage IIT Kanpur:
//   https://heritage.iitk.ac.in/SBG/{chapter}.{verse}
// - Bible: every quotation is from the World English Bible (public domain). The
//   official World English Bible site is https://worldenglish.bible/ ; its online
//   reading pages are hosted at https://eBible.org/ , which the worldenglish.bible
//   homepage links to directly.
// Quotes are reproduced verbatim, including the spelling used by each source.
// The "shared ground" and "where they differ" notes are editorial summaries.

const SOURCES = {
  gita: {
    label: "Heritage IIT Kanpur — Srimad Bhagavad Gita (SBG)",
    home: "https://heritage.iitk.ac.in/SBG"
  },
  bible: {
    label: "World English Bible (worldenglish.bible)",
    home: "https://worldenglish.bible/",
    read: "https://eBible.org/engwebu/",
    text: "https://eBible.org/eng-web/"
  }
};

// Gita verse cards. url points to the exact verse page on heritage.iitk.ac.in.
const GITA = {
  "2.20": {
    ref: "Bhagavad Gita 2.20",
    sanskrit: "न जायते म्रियते वा कदाचि न्नायं भूत्वा भविता वा न भूयः। अजो नित्यः शाश्वतोऽयं पुराणो न हन्यते हन्यमाने शरीरे।",
    translation: "It (the self) is never born; It never dies; having come into being once, It never ceases to be. Unborn, eternal, abiding and primeval, It is not slain when the body is slain.",
    url: "https://heritage.iitk.ac.in/SBG/2.20"
  },
  "2.22": {
    ref: "Bhagavad Gita 2.22",
    sanskrit: "वासांसि जीर्णानि यथा विहाय नवानि गृह्णाति नरोऽपराणि। तथा शरीराणि विहाय जीर्णा-न्यन्यानि संयाति नवानि देही।",
    translation: "As a man casts off worn-out garments and puts on others that are new, so does the embodied self cast off Its worn-out bodies and enter into others that are new.",
    url: "https://heritage.iitk.ac.in/SBG/2.22"
  },
  "2.47": {
    ref: "Bhagavad Gita 2.47",
    sanskrit: "कर्मण्येवाधिकारस्ते मा फलेषु कदाचन। मा कर्मफलहेतुर्भूर्मा ते सङ्गोऽस्त्वकर्मणि।",
    translation: "To work alone you have the right, and not to the fruits. Do not be impelled by the fruits of work. Nor have attachment to inaction.",
    url: "https://heritage.iitk.ac.in/SBG/2.47"
  },
  "3.19": {
    ref: "Bhagavad Gita 3.19",
    sanskrit: "तस्मादसक्तः सततं कार्यं कर्म समाचर। असक्तो ह्याचरन्कर्म परमाप्नोति पूरुषः।",
    translation: "Therefore without attachment do your work which ought to be done. For, a man who works without attachment attains to the Supreme.",
    url: "https://heritage.iitk.ac.in/SBG/3.19"
  },
  "6.5": {
    ref: "Bhagavad Gita 6.5",
    sanskrit: "उद्धरेदात्मनाऽऽत्मानं नात्मानमवसादयेत्। आत्मैव ह्यात्मनो बन्धुरात्मैव रिपुरात्मनः।",
    translation: "One should raise the self by his own mind and not allow the self to sink; for the mind alone is the friend of the self, and the mind alone is the foe of the slef.",
    url: "https://heritage.iitk.ac.in/SBG/6.5"
  },
  "6.6": {
    ref: "Bhagavad Gita 6.6",
    sanskrit: "बन्धुरात्माऽऽत्मनस्तस्य येनात्मैवात्मना जितः। अनात्मनस्तु शत्रुत्वे वर्तेतात्मैव शत्रुवत्।",
    translation: "The mind is the friend of him by whom the mind has been conered. But for him whose mind is not conered, the mind, like an enemy, remains hostile.",
    url: "https://heritage.iitk.ac.in/SBG/6.6"
  },
  "5.18": {
    ref: "Bhagavad Gita 5.18",
    sanskrit: "विद्याविनयसंपन्ने ब्राह्मणे गवि हस्तिनि। शुनि चैव श्वपाके च पण्डिताः समदर्शिनः।",
    translation: "The sages look with an equal eye on one endowed with learning and humility, a Brahmana, a cow, an elephant, a dog and a dog-eater.",
    url: "https://heritage.iitk.ac.in/SBG/5.18"
  },
  "9.29": {
    ref: "Bhagavad Gita 9.29",
    sanskrit: "समोऽहं सर्वभूतेषु न मे द्वेष्योऽस्ति न प्रियः। ये भजन्ति तु मां भक्त्या मयि ते तेषु चाप्यहम्।",
    translation: "I am the same to all creation. There is none hateful or dear to Me. But those who worship Me with devotin abide in Me and I do abide in them.",
    url: "https://heritage.iitk.ac.in/SBG/9.29"
  },
  "9.4": {
    ref: "Bhagavad Gita 9.4",
    sanskrit: "मया ततमिदं सर्वं जगदव्यक्तमूर्तिना। मत्स्थानि सर्वभूतानि न चाहं तेष्ववस्थितः।",
    translation: "This entire universe is pervaded by Me, in an unmanifest form. All beings abide in Me, but I do not abide in them.",
    url: "https://heritage.iitk.ac.in/SBG/9.4"
  },
  "6.30": {
    ref: "Bhagavad Gita 6.30",
    sanskrit: "यो मां पश्यति सर्वत्र सर्वं च मयि पश्यति। तस्याहं न प्रणश्यामि स च मे न प्रणश्यति।",
    translation: "To him who sees Me in every self and sees every self in Me - I am not lost to him and he is not lost to Me.",
    url: "https://heritage.iitk.ac.in/SBG/6.30"
  },
  "4.7": {
    ref: "Bhagavad Gita 4.7",
    sanskrit: "यदा यदा हि धर्मस्य ग्लानिर्भवति भारत। अभ्युत्थानमधर्मस्य तदाऽऽत्मानं सृजाम्यहम्।",
    translation: "Whenever there is a decline of Dharma, O Arjuna, and uprising of Adharma, then I incarnate Myself.",
    url: "https://heritage.iitk.ac.in/SBG/4.7"
  },
  "4.8": {
    ref: "Bhagavad Gita 4.8",
    sanskrit: "परित्राणाय साधूनां विनाशाय च दुष्कृताम्। धर्मसंस्थापनार्थाय संभवामि युगे युगे।",
    translation: "For the protection of the good and also for the destruction of the wicked, for the establishment of Dharma, am I born from age to age.",
    url: "https://heritage.iitk.ac.in/SBG/4.8"
  },
  "18.66": {
    ref: "Bhagavad Gita 18.66",
    sanskrit: "सर्वधर्मान्परित्यज्य मामेकं शरणं व्रज। अहं त्वा सर्वपापेभ्यो मोक्षयिष्यामि मा शुचः।",
    translation: "Completely relinquishing all Dharmas, seek Me alone for refuge. I will release you from all sins. Grieve not.",
    url: "https://heritage.iitk.ac.in/SBG/18.66"
  },
  "9.22": {
    ref: "Bhagavad Gita 9.22",
    sanskrit: "अनन्याश्चिन्तयन्तो मां ये जनाः पर्युपासते। तेषां नित्याभियुक्तानां योगक्षेमं वहाम्यहम्।",
    translation: "There are those who, excluding all else, think of Me and worship Me, aspiring after eternal union with Me. Their prosperity and welfare (Yoga and Ksema) are looked after by Me.",
    url: "https://heritage.iitk.ac.in/SBG/9.22"
  },
  "2.13": {
    ref: "Bhagavad Gita 2.13",
    sanskrit: "देहिनोऽस्मिन्यथा देहे कौमारं यौवनं जरा। तथा देहान्तरप्राप्तिर्धीरस्तत्र न मुह्यति।",
    translation: "Just as the self associated with a body passes through childhood, youth and old age (pertaining to that body), so too (at death) It passes into another body. A wise man is not deluded by that.",
    url: "https://heritage.iitk.ac.in/SBG/2.13"
  },
  "2.27": {
    ref: "Bhagavad Gita 2.27",
    sanskrit: "जातस्य हि ध्रुवो मृत्युर्ध्रुवं जन्म मृतस्य च। तस्मादपरिहार्येऽर्थे न त्वं शोचितुमर्हसि।",
    translation: "For, death is certain for the born, and re-birth is certain for the dead; therefore you should not feel grief for what is inevitable.",
    url: "https://heritage.iitk.ac.in/SBG/2.27"
  },
  "17.20": {
    ref: "Bhagavad Gita 17.20",
    sanskrit: "दातव्यमिति यद्दानं दीयतेऽनुपकारिणे। देशे काले च पात्रे च तद्दानं सात्त्विकं स्मृतम्।",
    translation: "Gifts given with the feeling, that it is one's own duty to give to one who makes no return, at the proper place and time to the deserving person - that is said to be Sattvika.",
    url: "https://heritage.iitk.ac.in/SBG/17.20"
  },
  "16.4": {
    ref: "Bhagavad Gita 16.4",
    sanskrit: "दम्भो दर्पोऽभिमानश्च क्रोधः पारुष्यमेव च। अज्ञानं चाभिजातस्य पार्थ सम्पदमासुरीम्।",
    translation: "Pomposity, arrogance, self-conceit, wrath, rudeness and ignorance - these, O Arjuna, belong to him who is born to a demoniac destiny.",
    url: "https://heritage.iitk.ac.in/SBG/16.4"
  },
  "2.62": {
    ref: "Bhagavad Gita 2.62",
    sanskrit: "ध्यायतो विषयान्पुंसः सङ्गस्तेषूपजायते। सङ्गात् संजायते कामः कामात्क्रोधोऽभिजायते।",
    translation: "To a man thinking about sense-objects, there arises attachment to them; form attachment arises desire, from desire arises anger.",
    url: "https://heritage.iitk.ac.in/SBG/2.62"
  },
  "3.37": {
    ref: "Bhagavad Gita 3.37",
    sanskrit: "श्री भगवानुवाच काम एष क्रोध एष रजोगुणसमुद्भवः। महाशनो महापाप्मा विद्ध्येनमिह वैरिणम्।",
    translation: "The Lord said It is desire, it is wrath, born of the Guna of Rajas; it is a great devourer, an impeller to sin. Know this to be the foe here.",
    url: "https://heritage.iitk.ac.in/SBG/3.37"
  },
  "2.66": {
    ref: "Bhagavad Gita 2.66",
    sanskrit: "नास्ति बुद्धिरयुक्तस्य न चायुक्तस्य भावना। न चाभावयतः शान्तिरशान्तस्य कुतः सुखम्।",
    translation: "There is no Buddhi for the unintegrated, nor for him is there contemplation of the self, and for him without contemplation of the self, there is no peace; and for one lacking peace, where is happiness?",
    url: "https://heritage.iitk.ac.in/SBG/2.66"
  },
  "18.62": {
    ref: "Bhagavad Gita 18.62",
    sanskrit: "तमेव शरणं गच्छ सर्वभावेन भारत। तत्प्रसादात्परां शान्तिं स्थानं प्राप्स्यसि शाश्वतम्।",
    translation: "Seek refuge in Him alone, O Arjuna, with the whole of your being. By His grace, you shall find supreme peace and eternal abode.",
    url: "https://heritage.iitk.ac.in/SBG/18.62"
  },
  "15.7": {
    ref: "Bhagavad Gita 15.7",
    sanskrit: "ममैवांशो जीवलोके जीवभूतः सनातनः। मनःषष्ठानीन्द्रियाणि प्रकृतिस्थानि कर्षति।",
    translation: "An everlasting part of Myself, having become the bound self in the world of life, attracts the senses, of which the mind is the sixth, and which abide in Prakrti.",
    url: "https://heritage.iitk.ac.in/SBG/15.7"
  }
};

// Bible verse cards, all quoted from the World English Bible (public domain).
const BIBLE = {
  "Genesis 1:27": {
    ref: "Genesis 1:27 (WEB)",
    text: "God created man in his own image. In God's image he created him; male and female he created them."
  },
  "Ecclesiastes 12:7": {
    ref: "Ecclesiastes 12:7 (WEB)",
    text: "The dust returns to the earth as it was, and the spirit returns to God who gave it."
  },
  "Psalm 139:7-10": {
    ref: "Psalm 139:7-10 (WEB)",
    text: "Where could I go from your Spirit? Or where could I flee from your presence? If I ascend up into heaven, you are there. If I make my bed in Sheol, behold, you are there! If I take the wings of the dawn, and settle in the uttermost parts of the sea, even there your hand will lead me, and your right hand will hold me."
  },
  "Proverbs 4:23": {
    ref: "Proverbs 4:23 (WEB)",
    text: "Keep your heart with all diligence, for out of it is the wellspring of life."
  },
  "Proverbs 16:18": {
    ref: "Proverbs 16:18 (WEB)",
    text: "Pride goes before destruction, and an arrogant spirit before a fall."
  },
  "Matthew 6:3-4": {
    ref: "Matthew 6:3-4 (WEB)",
    text: "But when you do merciful deeds, don't let your left hand know what your right hand does, so that your merciful deeds may be in secret; then your Father who sees in secret will reward you openly."
  },
  "Matthew 22:37-39": {
    ref: "Matthew 22:37-39 (WEB)",
    text: "You shall love the Lord your God with all your heart, with all your soul, and with all your mind. This is the first and great commandment. A second likewise is this: You shall love your neighbor as yourself."
  },
  "Matthew 28:20": {
    ref: "Matthew 28:20 (WEB)",
    text: "Teaching them to observe all things that I commanded you. Behold, I am with you always, even to the end of the age."
  },
  "John 1:14": {
    ref: "John 1:14 (WEB)",
    text: "The Word became flesh and lived among us. We saw his glory, such glory as of the only born Son of the Father, full of grace and truth."
  },
  "John 3:16": {
    ref: "John 3:16 (WEB)",
    text: "For God so loved the world, that he gave his only born Son, that whoever believes in him should not perish, but have eternal life."
  },
  "John 11:25": {
    ref: "John 11:25 (WEB)",
    text: "Jesus said to her, I am the resurrection and the life. He who believes in me will still live, even if he dies."
  },
  "John 14:27": {
    ref: "John 14:27 (WEB)",
    text: "Peace I leave with you. My peace I give to you; not as the world gives, I give to you. Don't let your heart be troubled, neither let it be fearful."
  },
  "Acts 10:34": {
    ref: "Acts 10:34 (WEB)",
    text: "Truly I perceive that God doesn't show favoritism."
  },
  "Romans 12:2": {
    ref: "Romans 12:2 (WEB)",
    text: "Don't be conformed to this world, but be transformed by the renewing of your mind, so that you may prove what is the good, well-pleasing, and perfect will of God."
  },
  "2 Corinthians 5:1": {
    ref: "2 Corinthians 5:1 (WEB)",
    text: "For we know that if the earthly house of our tent is dissolved, we have a building from God, a house not made with hands, eternal, in the heavens."
  },
  "2 Corinthians 9:7": {
    ref: "2 Corinthians 9:7 (WEB)",
    text: "Let each man give according as he has determined in his heart, not grudgingly or under compulsion, for God loves a cheerful giver."
  },
  "Galatians 3:28": {
    ref: "Galatians 3:28 (WEB)",
    text: "There is neither Jew nor Greek, there is neither slave nor free man, there is neither male nor female; for you are all one in Christ Jesus."
  },
  "Ephesians 4:26": {
    ref: "Ephesians 4:26 (WEB)",
    text: "Be angry, and don't sin. Don't let the sun go down on your wrath."
  },
  "Philippians 4:6-7": {
    ref: "Philippians 4:6-7 (WEB)",
    text: "In nothing be anxious, but in everything, by prayer and petition with thanksgiving, let your requests be made known to God. And the peace of God, which surpasses all understanding, will guard your hearts and your thoughts in Christ Jesus."
  },
  "Colossians 3:23": {
    ref: "Colossians 3:23 (WEB)",
    text: "And whatever you do, work heartily, as for the Lord and not for men."
  },
  "Hebrews 9:27": {
    ref: "Hebrews 9:27 (WEB)",
    text: "Inasmuch as it is appointed for men to die once, and after this, judgment."
  },
  "James 1:14-15": {
    ref: "James 1:14-15 (WEB)",
    text: "But each one is tempted when he is drawn away by his own lust and enticed. Then the lust, when it has conceived, bears sin. The sin, when it is full grown, produces death."
  },
  "James 4:6": {
    ref: "James 4:6 (WEB)",
    text: "God resists the proud, but gives grace to the humble."
  },
  "1 John 4:19": {
    ref: "1 John 4:19 (WEB)",
    text: "We love him, because he first loved us."
  }
};

// Thirteen shared subjects. gita/bible arrays hold keys of GITA/BIBLE above.
const THEMES = [
  {
    id: "soul",
    title: "The Eternal Self",
    question: "What, if anything, survives the body?",
    shared: "Both texts teach that the body is not the whole person. The Gita's atman is unborn and deathless, changing bodies like garments; the Bible describes a spirit that returns to God and an eternal dwelling from God beyond the earthly tent.",
    differ: "The Gita sees the self passing through many births until liberation; the Bible speaks of one death followed by judgment, and an eternal house in the heavens rather than rebirth here.",
    gita: ["2.20", "2.22"],
    bible: ["Ecclesiastes 12:7", "2 Corinthians 5:1"]
  },
  {
    id: "duty",
    title: "Duty Without Reward",
    question: "How should one work when outcomes are uncertain?",
    shared: "Both counsel doing the right work with a clean motive: the Gita's karma-yoga acts without craving the fruit; the New Testament works heartily as for the Lord and gives without display.",
    differ: "For the Gita, detachment from fruits frees the actor from bondage while action continues; for the Bible, work done for God is rewarded openly by the Father in the age to come.",
    gita: ["2.47", "3.19"],
    bible: ["Colossians 3:23"]
  },
  {
    id: "mind",
    title: "Mastering the Mind",
    question: "Why is the inner life the real battlefield?",
    shared: "Both texts put the mind or heart at the center: it can be your own best friend or your worst enemy. Guarding it, and renewing it, decides the course of a life.",
    differ: "The Gita prescribes disciplined yoga practice and detachment to steady the mind; the Bible prescribes guarding the heart with diligence and transformation by a renewed mind.",
    gita: ["6.5", "6.6"],
    bible: ["Proverbs 4:23", "Romans 12:2"]
  },
  {
    id: "equality",
    title: "Equal Before God",
    question: "Does the divine play favorites?",
    shared: "Neither source allows favoritism. The Gita's Lord is equally disposed to all beings and the sage learns equal vision; in the Bible, God shows no partiality and the divisions that rank people are dissolved.",
    differ: "Equal vision in the Gita is the fruit of realized knowledge in the seer; impartiality in the Bible grounds a new unity among believers in Christ Jesus.",
    gita: ["5.18", "9.29"],
    bible: ["Acts 10:34", "Galatians 3:28"]
  },
  {
    id: "presence",
    title: "God Present Everywhere",
    question: "Where can you go to escape the divine?",
    shared: "Both describe a presence that pervades everything and accompanies every step: the Gita's Lord pervades the universe and is seen in every being; the psalmist finds God in heaven, in Sheol, and at the far edge of the sea.",
    differ: "The Gita's pervading is in an unmanifest form, with beings abiding in God; the Bible's presence is personal - it searches, leads, holds, and finally promises 'I am with you always.'",
    gita: ["9.4", "6.30"],
    bible: ["Psalm 139:7-10", "Matthew 28:20"]
  },
  {
    id: "incarnation",
    title: "When the Divine Descends",
    question: "Does God come into the world?",
    shared: "Both affirm that the divine enters human history: Krishna declares that he incarnates himself whenever rightness declines; John's Gospel announces the Word becoming flesh.",
    differ: "The Gita expects repeated descents from age to age for the establishment of dharma; the Bible presents one unique incarnation of the only born Son, given out of love for the world.",
    gita: ["4.7", "4.8"],
    bible: ["John 1:14", "John 3:16"]
  },
  {
    id: "surrender",
    title: "Love and Surrender",
    question: "What does total devotion look like?",
    shared: "Each text culminates in whole-being devotion: abandon all else and take refuge, or love God with heart, soul, and mind. In both, God himself then carries the devoted.",
    differ: "The Gita's surrender releases the devotee from all sins and bondage; the Bible's love answers a God who first loved us, and it necessarily flows outward to the neighbor.",
    gita: ["18.66", "9.22"],
    bible: ["Matthew 22:37-39", "1 John 4:19"]
  },
  {
    id: "death",
    title: "Facing Death",
    question: "How should a wise person meet death?",
    shared: "Neither text treats death as annihilation, and both call for composure in its face: the Gita counsels no grief for the inevitable, and Jesus presents himself as the resurrection and the life.",
    differ: "The Gita's self simply passes into another body at death; the Bible appoints one death for each person, followed by judgment, with life given to the one who believes.",
    gita: ["2.13", "2.27"],
    bible: ["John 11:25", "Hebrews 9:27"]
  },
  {
    id: "giving",
    title: "True Giving",
    question: "What makes a gift acceptable?",
    shared: "Both judge giving by its inner quality: give as duty or as a glad decision of the heart, without expecting a return or performing for an audience.",
    differ: "The Gita classifies gifts by the quality (guna) with which they are given; the Bible adds God's own delight in the cheerful giver and the Father's open reward for secret deeds.",
    gita: ["17.20"],
    bible: ["2 Corinthians 9:7", "Matthew 6:3-4"]
  },
  {
    id: "humility",
    title: "Pride Ruins, Humility Lifts",
    question: "Why does arrogance destroy a person?",
    shared: "Both sources list pride and arrogance among the traits that ruin a life, and both promise that humility is the posture God honors.",
    differ: "The Gita places arrogance in a catalogue of demoniac traits that bind the soul; the Bible treats humility as the receiving condition of grace - God resists the proud.",
    gita: ["16.4"],
    bible: ["Proverbs 16:18", "James 4:6"]
  },
  {
    id: "passion",
    title: "Desire, Anger, Self-Control",
    question: "Where does moral failure begin?",
    shared: "Both trace a strikingly similar chain: dwelling on an object breeds attachment, attachment breeds desire, desire breeds anger or sin, and full-grown sin ends in death.",
    differ: "The Gita names desire-wrath the inner enemy, to be quieted through disciplined practice; the Bible urges resisting temptation's pull and settling anger quickly, before nightfall.",
    gita: ["2.62", "3.37"],
    bible: ["James 1:14-15", "Ephesians 4:26"]
  },
  {
    id: "peace",
    title: "The Gift of Peace",
    question: "Where does real peace come from?",
    shared: "Both deny that peace comes from circumstances. It arrives through relation to the divine: by God's guarding of hearts, or by the Lord's grace upon one who takes refuge.",
    differ: "The Gita links peace to an integrated mind fixed on the self and on refuge in the Lord; the Bible presents peace as given and exchanged - Christ's own peace, not the world's.",
    gita: ["2.66", "18.62"],
    bible: ["Philippians 4:6-7", "John 14:27"]
  },
  {
    id: "spark",
    title: "The Divine Spark Within",
    question: "In what sense is a person divine?",
    shared: "Both say something of God is in the human: the Gita's living beings are everlasting parts of the Lord himself; Genesis says man and woman are created in God's own image.",
    differ: "The Gita's fragment of the divine remains bound by nature until freed; the Bible's image-bearers retain their creaturely identity, marred by sin and restored in communion with God.",
    gita: ["15.7"],
    bible: ["Genesis 1:27"]
  }
];

window.APP_DATA = { SOURCES, GITA, BIBLE, THEMES };
