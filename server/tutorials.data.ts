// O'pish va quchoqlash qo'llanmalari: 15 + 15 ta, matnlar uz/ru/en, rasmlar web/public/tutorials/kNN.svg, hNN.svg.
// Abstrakt, yuzsiz ikki rangli shakllar (aniq tasvir yo'q). Har turdan birinchi 5 tasi bepul.
// Manba: loyiha fayllari, qollanma-cards/tutorials.json. Bu faylni qo'lda emas, admin orqali o'zgartiring.
import type { Position, TutorialKind } from '../shared/types';

export type TutorialSeed = Pick<Position, 'num' | 'level' | 'mood' | 'premium' | 'active' | 'image' | 'tr'> & { kind: TutorialKind; duration: number };

export const TUTORIALS: TutorialSeed[] = [
 {
  "kind": "kiss",
  "num": 1,
  "level": "beginner",
  "mood": "romantic",
  "duration": 5,
  "premium": false,
  "active": true,
  "image": "/tutorials/k01.svg",
  "tr": {
   "uz": {
    "name": "Peshonadan o'pish",
    "desc": "So'zsiz “sen men uchun qadrlisan” degani. Xayrlashganda yoki kun og'ir o'tganda mos keladi.",
    "steps": [
     "Yaqinroq keling va ko'ziga qarang.",
     "Kaftingizni yelkasiga yoki yonog'iga qo'ying.",
     "Peshonasidan yengil o'ping va 3 soniya shunday turing."
    ],
    "tip": "Shoshilmang. To'xtab turish o'pishning o'zidan ham iliqroq."
   },
   "ru": {
    "name": "Поцелуй в лоб",
    "desc": "Без слов говорит: «мне важно, что ты рядом». Подходит при прощании или после трудного дня.",
    "steps": [
     "Подойдите ближе и посмотрите в глаза.",
     "Положите ладонь на плечо или щёку.",
     "Легко поцелуйте в лоб и задержитесь на 3 секунды."
    ],
    "tip": "Не спешите. Пауза согревает сильнее самого поцелуя."
   },
   "en": {
    "name": "Forehead kiss",
    "desc": "Says “you matter to me” without words. Good for goodbyes or after a hard day.",
    "steps": [
     "Come closer and look into their eyes.",
     "Rest your palm on their shoulder or cheek.",
     "Kiss their forehead lightly and stay for 3 seconds."
    ],
    "tip": "Take your time. The pause is warmer than the kiss itself."
   }
  }
 },
 {
  "kind": "kiss",
  "num": 2,
  "level": "beginner",
  "mood": "romantic",
  "duration": 5,
  "premium": false,
  "active": true,
  "image": "/tutorials/k02.svg",
  "tr": {
   "uz": {
    "name": "Qo'ldan o'pish",
    "desc": "Hurmat va noziklik belgisi. Kichik harakat, lekin uzoq esda qoladi.",
    "steps": [
     "Qo'lini kaftingizga oling.",
     "Ko'ziga qarab, sekin labingizga yaqinlashtiring.",
     "Qo'lining ustidan yengil o'ping."
    ],
    "tip": "Qo'lini darhol qo'yib yubormang, bir oz ushlab turing."
   },
   "ru": {
    "name": "Поцелуй руки",
    "desc": "Знак уважения и нежности. Маленький жест, который запоминается надолго.",
    "steps": [
     "Возьмите руку в свою ладонь.",
     "Глядя в глаза, медленно поднесите её к губам.",
     "Легко поцелуйте тыльную сторону кисти."
    ],
    "tip": "Не отпускайте руку сразу, подержите её немного."
   },
   "en": {
    "name": "Hand kiss",
    "desc": "A sign of respect and tenderness. A small gesture that is remembered for long.",
    "steps": [
     "Take their hand in your palm.",
     "Look into their eyes and slowly bring it to your lips.",
     "Lightly kiss the back of the hand."
    ],
    "tip": "Don't let go right away. Hold the hand a little longer."
   }
  }
 },
 {
  "kind": "kiss",
  "num": 3,
  "level": "beginner",
  "mood": "playful",
  "duration": 10,
  "premium": false,
  "active": true,
  "image": "/tutorials/k03.svg",
  "tr": {
   "uz": {
    "name": "Burun burunga",
    "desc": "O'ynoqi va iliq salomlashuv. Birga kulish uchun yaxshi bahona.",
    "steps": [
     "Yuzma-yuz turing va jilmaying.",
     "Burningizni burniga yengil tekkizing.",
     "Sekin o'ngga va chapga bir necha marta ishqang.",
     "Oxirida yengil o'pib qo'ying."
    ],
    "tip": "Kulgi kelsa, to'xtatmang. Bu mashqning eng yaxshi qismi shu."
   },
   "ru": {
    "name": "Носик к носику",
    "desc": "Игривое и тёплое приветствие. Хороший повод посмеяться вместе.",
    "steps": [
     "Встаньте лицом к лицу и улыбнитесь.",
     "Слегка коснитесь носом носа.",
     "Несколько раз мягко потритесь вправо и влево.",
     "В конце легко поцелуйте."
    ],
    "tip": "Если станет смешно, не сдерживайтесь. Это лучшая часть."
   },
   "en": {
    "name": "Nose to nose",
    "desc": "A playful, warm hello. A good excuse to laugh together.",
    "steps": [
     "Stand face to face and smile.",
     "Touch your nose to theirs.",
     "Gently rub left and right a few times.",
     "Finish with a light kiss."
    ],
    "tip": "If you start laughing, let it happen. That is the best part."
   }
  }
 },
 {
  "kind": "kiss",
  "num": 4,
  "level": "beginner",
  "mood": "calm",
  "duration": 5,
  "premium": false,
  "active": true,
  "image": "/tutorials/k04.svg",
  "tr": {
   "uz": {
    "name": "Yonoqdan o'pish",
    "desc": "Oddiy, tez va mehrli. Kun davomida istalgan paytda mos keladi.",
    "steps": [
     "Yoniga keling.",
     "Qo'lingizni yelkasiga qo'ying.",
     "Yonog'idan yengil o'ping va jilmaying."
    ],
    "tip": "Kutilmaganda qilsangiz, yanada yoqimli bo'ladi."
   },
   "ru": {
    "name": "Поцелуй в щёку",
    "desc": "Просто, быстро и ласково. Уместен в любой момент дня.",
    "steps": [
     "Подойдите сбоку.",
     "Положите руку на плечо.",
     "Легко поцелуйте в щёку и улыбнитесь."
    ],
    "tip": "Неожиданный поцелуй ещё приятнее."
   },
   "en": {
    "name": "Cheek kiss",
    "desc": "Simple, quick and caring. Fits any moment of the day.",
    "steps": [
     "Come up beside them.",
     "Put your hand on their shoulder.",
     "Kiss their cheek lightly and smile."
    ],
    "tip": "It is even nicer when it comes as a surprise."
   }
  }
 },
 {
  "kind": "kiss",
  "num": 5,
  "level": "beginner",
  "mood": "playful",
  "duration": 10,
  "premium": false,
  "active": true,
  "image": "/tutorials/k05.svg",
  "tr": {
   "uz": {
    "name": "Kapalak",
    "desc": "Kiprik bilan “o'pish”. Juda nozik va kulgili.",
    "steps": [
     "Yuzingizni yonog'iga juda yaqin olib boring.",
     "Kiprigingiz yonog'iga tegib tursin.",
     "Ko'zingizni tez-tez ochib yuming."
    ],
    "tip": "Avval kosmetika va linzalarni hisobga oling, ko'zga ehtiyot bo'ling."
   },
   "ru": {
    "name": "Бабочка",
    "desc": "«Поцелуй» ресницами. Очень нежно и забавно.",
    "steps": [
     "Поднесите лицо совсем близко к щеке.",
     "Пусть ресницы касаются кожи.",
     "Часто-часто моргайте."
    ],
    "tip": "Помните о макияже и линзах, берегите глаза."
   },
   "en": {
    "name": "Butterfly",
    "desc": "A “kiss” with your eyelashes. Very gentle and funny.",
    "steps": [
     "Bring your face very close to their cheek.",
     "Let your lashes touch the skin.",
     "Blink quickly several times."
    ],
    "tip": "Mind make-up and contact lenses, and be careful with eyes."
   }
  }
 },
 {
  "kind": "kiss",
  "num": 6,
  "level": "beginner",
  "mood": "calm",
  "duration": 60,
  "premium": true,
  "active": true,
  "image": "/tutorials/k06.svg",
  "tr": {
   "uz": {
    "name": "Ertalabki o'pish",
    "desc": "Kunni telefon bilan emas, bir-biringiz bilan boshlang.",
    "steps": [
     "Uyg'onganda telefonni olmang.",
     "Juftingizga o'girilib, “xayrli tong” deng.",
     "Yengil o'ping va bir daqiqa yonma-yon yoting."
    ],
    "tip": "Bir hafta har kuni qilib ko'ring, odatga aylanadi."
   },
   "ru": {
    "name": "Утренний поцелуй",
    "desc": "Начните день не с телефона, а друг с друга.",
    "steps": [
     "Проснувшись, не берите телефон.",
     "Повернитесь и скажите «доброе утро».",
     "Легко поцелуйте и минуту полежите рядом."
    ],
    "tip": "Попробуйте каждый день в течение недели, войдёт в привычку."
   },
   "en": {
    "name": "Morning kiss",
    "desc": "Start the day with each other, not with a phone.",
    "steps": [
     "Don't reach for your phone when you wake up.",
     "Turn to your partner and say good morning.",
     "Kiss lightly and lie side by side for a minute."
    ],
    "tip": "Try it every day for a week and it becomes a habit."
   }
  }
 },
 {
  "kind": "kiss",
  "num": 7,
  "level": "beginner",
  "mood": "romantic",
  "duration": 10,
  "premium": true,
  "active": true,
  "image": "/tutorials/k07.svg",
  "tr": {
   "uz": {
    "name": "Xayrlashuv o'pishi",
    "desc": "Uydan chiqishdan oldingi 10 soniya. Kun bo'yi iliqlik beradi.",
    "steps": [
     "Eshik oldida bir zum to'xtang.",
     "Ikki qo'lingiz bilan quchoqlang.",
     "Shoshilmay o'ping va qachon qaytishingizni ayting."
    ],
    "tip": "Shoshib turgan bo'lsangiz ham, 10 soniya topiladi."
   },
   "ru": {
    "name": "Поцелуй на прощание",
    "desc": "Десять секунд перед выходом из дома. Тепла хватит на весь день.",
    "steps": [
     "Остановитесь на минуту у двери.",
     "Обнимите обеими руками.",
     "Поцелуйте не спеша и скажите, когда вернётесь."
    ],
    "tip": "Даже если вы опаздываете, 10 секунд найдутся."
   },
   "en": {
    "name": "Goodbye kiss",
    "desc": "Ten seconds before leaving home. The warmth lasts all day.",
    "steps": [
     "Pause for a moment at the door.",
     "Hug with both arms.",
     "Kiss without rushing and say when you'll be back."
    ],
    "tip": "Even when you're late, you can find 10 seconds."
   }
  }
 },
 {
  "kind": "kiss",
  "num": 8,
  "level": "beginner",
  "mood": "romantic",
  "duration": 10,
  "premium": true,
  "active": true,
  "image": "/tutorials/k08.svg",
  "tr": {
   "uz": {
    "name": "Yelkadan o'pish",
    "desc": "Orqadan kelib qilinadigan sokin, ishonchli harakat.",
    "steps": [
     "Orqasidan sekin yaqinlashing va borligingizni bildiring.",
     "Qo'lingizni beliga qo'ying.",
     "Yelkasidan yengil o'ping."
    ],
    "tip": "Qo'rqitib yubormaslik uchun avval ovoz bering."
   },
   "ru": {
    "name": "Поцелуй в плечо",
    "desc": "Спокойный, доверительный жест со спины.",
    "steps": [
     "Тихо подойдите сзади и дайте о себе знать.",
     "Положите руку на талию.",
     "Легко поцелуйте в плечо."
    ],
    "tip": "Сначала подайте голос, чтобы не напугать."
   },
   "en": {
    "name": "Shoulder kiss",
    "desc": "A quiet, trusting gesture from behind.",
    "steps": [
     "Come up slowly from behind and let them know you're there.",
     "Rest your hand on their waist.",
     "Lightly kiss their shoulder."
    ],
    "tip": "Say something first so you don't startle them."
   }
  }
 },
 {
  "kind": "kiss",
  "num": 9,
  "level": "beginner",
  "mood": "romantic",
  "duration": 60,
  "premium": true,
  "active": true,
  "image": "/tutorials/k09.svg",
  "tr": {
   "uz": {
    "name": "Sekin o'pish",
    "desc": "Bir daqiqa davomida faqat bir-biringizga e'tibor bering.",
    "steps": [
     "Telefon va televizorni o'chiring.",
     "Yuzma-yuz turib, nafasingizni moslang.",
     "Juda sekin o'ping, orada to'xtab ko'ziga qarang."
    ],
    "tip": "Maqsad tezlik emas, e'tibor. Yoqmagan narsani ochiq ayting."
   },
   "ru": {
    "name": "Медленный поцелуй",
    "desc": "Одна минута внимания только друг другу.",
    "steps": [
     "Выключите телефон и телевизор.",
     "Встаньте лицом к лицу и выровняйте дыхание.",
     "Целуйтесь очень медленно, делая паузы, чтобы посмотреть в глаза."
    ],
    "tip": "Важна не скорость, а внимание. Говорите прямо, если что-то не нравится."
   },
   "en": {
    "name": "Slow kiss",
    "desc": "One minute of attention for each other only.",
    "steps": [
     "Turn off the phone and the TV.",
     "Stand face to face and match your breathing.",
     "Kiss very slowly, pausing to look into each other's eyes."
    ],
    "tip": "It's about attention, not speed. Say openly if something isn't nice."
   }
  }
 },
 {
  "kind": "kiss",
  "num": 10,
  "level": "beginner",
  "mood": "playful",
  "duration": 5,
  "premium": true,
  "active": true,
  "image": "/tutorials/k10.svg",
  "tr": {
   "uz": {
    "name": "Kutilmagan o'pish",
    "desc": "Oddiy ish paytidagi kichik syurpriz.",
    "steps": [
     "Juftingiz oddiy ish bilan band paytni tanlang.",
     "Yoniga kelib, tez o'pib qo'ying.",
     "Hech narsa demay, jilmayib ketavering."
    ],
    "tip": "Issiq idish yoki o'tkir narsa ushlab turganda qilmang."
   },
   "ru": {
    "name": "Неожиданный поцелуй",
    "desc": "Маленький сюрприз посреди обычных дел.",
    "steps": [
     "Выберите момент, когда партнёр занят чем-то обычным.",
     "Подойдите и быстро поцелуйте.",
     "Ничего не говорите, улыбнитесь и идите дальше."
    ],
    "tip": "Не делайте этого, если в руках горячее или острое."
   },
   "en": {
    "name": "Surprise kiss",
    "desc": "A little surprise in the middle of everyday things.",
    "steps": [
     "Pick a moment when your partner is busy with something ordinary.",
     "Walk up and give a quick kiss.",
     "Say nothing, smile and walk on."
    ],
    "tip": "Not while they are holding something hot or sharp."
   }
  }
 },
 {
  "kind": "kiss",
  "num": 11,
  "level": "beginner",
  "mood": "romantic",
  "duration": 60,
  "premium": true,
  "active": true,
  "image": "/tutorials/k11.svg",
  "tr": {
   "uz": {
    "name": "Raqs paytida",
    "desc": "Sevimli qo'shig'ingiz va oshxonaning o'zi yetarli.",
    "steps": [
     "Ikkingizga yoqadigan sekin qo'shiq qo'ying.",
     "Qo'l ushlashib, sekin tebraning.",
     "Qo'shiq oxirida o'ping."
    ],
    "tip": "Raqsni bilish shart emas, shunchaki birga tebraning."
   },
   "ru": {
    "name": "Во время танца",
    "desc": "Достаточно любимой песни и вашей кухни.",
    "steps": [
     "Включите медленную песню, которая нравится обоим.",
     "Возьмитесь за руки и плавно покачивайтесь.",
     "Поцелуйтесь в конце песни."
    ],
    "tip": "Уметь танцевать не нужно, просто двигайтесь вместе."
   },
   "en": {
    "name": "While dancing",
    "desc": "All you need is a favourite song and your kitchen.",
    "steps": [
     "Play a slow song you both like.",
     "Hold hands and sway gently.",
     "Kiss as the song ends."
    ],
    "tip": "You don't need to know how to dance, just sway together."
   }
  }
 },
 {
  "kind": "kiss",
  "num": 12,
  "level": "beginner",
  "mood": "romantic",
  "duration": 60,
  "premium": true,
  "active": true,
  "image": "/tutorials/k12.svg",
  "tr": {
   "uz": {
    "name": "Yomg'ir ostida",
    "desc": "Bitta soyabon, ikki kishi. Oddiy sayrni esdalikka aylantiradi.",
    "steps": [
     "Bitta soyabon ostiga kiring.",
     "Yaqinroq turib, yomg'ir ovozini eshiting.",
     "Soyabon ostida o'ping."
    ],
    "tip": "Sovuq bo'lsa, keyin birga issiq choy iching."
   },
   "ru": {
    "name": "Под дождём",
    "desc": "Один зонт на двоих. Обычная прогулка станет воспоминанием.",
    "steps": [
     "Встаньте под один зонт.",
     "Прижмитесь ближе и послушайте дождь.",
     "Поцелуйтесь под зонтом."
    ],
    "tip": "Если холодно, потом выпейте вместе горячего чая."
   },
   "en": {
    "name": "In the rain",
    "desc": "One umbrella for two. Turns an ordinary walk into a memory.",
    "steps": [
     "Get under one umbrella.",
     "Stand close and listen to the rain.",
     "Kiss under the umbrella."
    ],
    "tip": "If it's cold, share some hot tea afterwards."
   }
  }
 },
 {
  "kind": "kiss",
  "num": 13,
  "level": "beginner",
  "mood": "romantic",
  "duration": 10,
  "premium": true,
  "active": true,
  "image": "/tutorials/k13.svg",
  "tr": {
   "uz": {
    "name": "Bo'yindan o'pish",
    "desc": "Nozik joy, shuning uchun juda yengil va ohista.",
    "steps": [
     "Quchoqlab, boshingizni yelkasiga qo'ying.",
     "Nafasingiz sokinlashguncha kuting.",
     "Bo'ynidan bir marta juda yengil o'ping."
    ],
    "tip": "Hammaga ham yoqavermaydi. Avval so'rang."
   },
   "ru": {
    "name": "Поцелуй в шею",
    "desc": "Чувствительное место, поэтому очень легко и бережно.",
    "steps": [
     "Обнимите и положите голову на плечо.",
     "Подождите, пока дыхание успокоится.",
     "Один раз очень легко поцелуйте в шею."
    ],
    "tip": "Это нравится не всем. Сначала спросите."
   },
   "en": {
    "name": "Neck kiss",
    "desc": "A sensitive spot, so keep it very light and gentle.",
    "steps": [
     "Hug and rest your head on their shoulder.",
     "Wait until your breathing slows down.",
     "Kiss the neck once, very lightly."
    ],
    "tip": "Not everyone enjoys it. Ask first."
   }
  }
 },
 {
  "kind": "kiss",
  "num": 14,
  "level": "beginner",
  "mood": "calm",
  "duration": 60,
  "premium": true,
  "active": true,
  "image": "/tutorials/k14.svg",
  "tr": {
   "uz": {
    "name": "Sog'inch o'pishi",
    "desc": "Uzoq ajralishdan keyin so'zlardan oldin keladi.",
    "steps": [
     "Uchrashganda narsalaringizni yerga qo'ying.",
     "Qo'llaridan ushlab, bir oz qarab turing.",
     "O'ping va nimani sog'inganingizni ayting."
    ],
    "tip": "Yangiliklarni keyinroq gaplashasiz, avval birga bo'ling."
   },
   "ru": {
    "name": "Поцелуй после разлуки",
    "desc": "После долгой разлуки он важнее слов.",
    "steps": [
     "При встрече поставьте вещи на пол.",
     "Возьмитесь за руки и посмотрите друг на друга.",
     "Поцелуйте и скажите, по чему скучали."
    ],
    "tip": "Новости подождут, сначала побудьте вместе."
   },
   "en": {
    "name": "Reunion kiss",
    "desc": "After a long time apart, it comes before words.",
    "steps": [
     "Put your bags down when you meet.",
     "Hold hands and look at each other for a moment.",
     "Kiss and say what you missed."
    ],
    "tip": "The news can wait. Be together first."
   }
  }
 },
 {
  "kind": "kiss",
  "num": 15,
  "level": "beginner",
  "mood": "calm",
  "duration": 10,
  "premium": true,
  "active": true,
  "image": "/tutorials/k15.svg",
  "tr": {
   "uz": {
    "name": "Xayrli tun",
    "desc": "Kun qanday o'tgan bo'lmasin, uni iliq yakunlang.",
    "steps": [
     "Chiroqni o'chirishdan oldin yuzma-yuz bo'ling.",
     "Bugun uchun bitta rahmat ayting.",
     "Yengil o'pib, “xayrli tun” deng."
    ],
    "tip": "Tortishgan bo'lsangiz ham, shu odatni saqlab qoling."
   },
   "ru": {
    "name": "Спокойной ночи",
    "desc": "Каким бы ни был день, завершите его тепло.",
    "steps": [
     "Прежде чем выключить свет, повернитесь друг к другу.",
     "Скажите одно «спасибо» за сегодня.",
     "Легко поцелуйте и пожелайте спокойной ночи."
    ],
    "tip": "Сохраняйте эту привычку, даже если поспорили."
   },
   "en": {
    "name": "Good night",
    "desc": "However the day went, end it warmly.",
    "steps": [
     "Face each other before turning off the light.",
     "Say one thank-you for today.",
     "Kiss lightly and say good night."
    ],
    "tip": "Keep the habit even if you argued."
   }
  }
 },
 {
  "kind": "hug",
  "num": 1,
  "level": "beginner",
  "mood": "romantic",
  "duration": 60,
  "premium": false,
  "active": true,
  "image": "/tutorials/h01.svg",
  "tr": {
   "uz": {
    "name": "Orqadan quchoqlash",
    "desc": "Ishonch va himoya hissini beradi.",
    "steps": [
     "Orqasidan sekin yaqinlashing.",
     "Qo'llaringizni belidan o'tkazib, oldida birlashtiring.",
     "Boshingizni yelkasiga qo'yib, birga nafas oling."
    ],
    "tip": "Qattiq siqmang, erkin nafas olsin."
   },
   "ru": {
    "name": "Объятие сзади",
    "desc": "Дарит чувство доверия и защищённости.",
    "steps": [
     "Медленно подойдите сзади.",
     "Обхватите талию и сомкните руки спереди.",
     "Положите голову на плечо и дышите вместе."
    ],
    "tip": "Не сжимайте сильно, пусть дышится свободно."
   },
   "en": {
    "name": "Hug from behind",
    "desc": "Gives a feeling of trust and safety.",
    "steps": [
     "Come up slowly from behind.",
     "Wrap your arms around the waist and join your hands.",
     "Rest your head on their shoulder and breathe together."
    ],
    "tip": "Don't squeeze hard, let them breathe freely."
   }
  }
 },
 {
  "kind": "hug",
  "num": 2,
  "level": "beginner",
  "mood": "playful",
  "duration": 10,
  "premium": false,
  "active": true,
  "image": "/tutorials/h02.svg",
  "tr": {
   "uz": {
    "name": "Ayiq quchog'i",
    "desc": "Katta, mahkam va kulgili quchoq.",
    "steps": [
     "Qo'llaringizni keng oching.",
     "Mahkam quchoqlang va biroz tebraning.",
     "10 gacha birga sanang."
    ],
    "tip": "Bel yoki yelkasi og'risa, yumshoqroq quchoqlang."
   },
   "ru": {
    "name": "Медвежьи объятия",
    "desc": "Большие, крепкие и весёлые.",
    "steps": [
     "Широко раскройте руки.",
     "Крепко обнимите и слегка покачайтесь.",
     "Вместе досчитайте до 10."
    ],
    "tip": "Если болит спина или плечи, обнимайте мягче."
   },
   "en": {
    "name": "Bear hug",
    "desc": "Big, tight and fun.",
    "steps": [
     "Open your arms wide.",
     "Hug tightly and sway a little.",
     "Count to 10 together."
    ],
    "tip": "Go softer if their back or shoulders hurt."
   }
  }
 },
 {
  "kind": "hug",
  "num": 3,
  "level": "beginner",
  "mood": "calm",
  "duration": 20,
  "premium": false,
  "active": true,
  "image": "/tutorials/h03.svg",
  "tr": {
   "uz": {
    "name": "20 soniyalik quchoq",
    "desc": "Odatdagidan uzunroq quchoq tinchlanishga yordam beradi.",
    "steps": [
     "Tik turib, ikki qo'l bilan quchoqlang.",
     "Yelkangizni bo'shashtiring.",
     "20 soniya davomida sekin nafas oling."
    ],
    "tip": "Birinchi 5 soniya g'alati tuyulishi mumkin, keyin yengillashadi."
   },
   "ru": {
    "name": "Объятие на 20 секунд",
    "desc": "Объятие дольше обычного помогает успокоиться.",
    "steps": [
     "Встаньте и обнимитесь обеими руками.",
     "Расслабьте плечи.",
     "Медленно дышите 20 секунд."
    ],
    "tip": "Первые 5 секунд могут быть непривычны, потом станет легче."
   },
   "en": {
    "name": "20-second hug",
    "desc": "A longer hug than usual helps you calm down.",
    "steps": [
     "Stand and hug with both arms.",
     "Relax your shoulders.",
     "Breathe slowly for 20 seconds."
    ],
    "tip": "The first 5 seconds may feel odd, then it gets easier."
   }
  }
 },
 {
  "kind": "hug",
  "num": 4,
  "level": "beginner",
  "mood": "calm",
  "duration": 300,
  "premium": false,
  "active": true,
  "image": "/tutorials/h04.svg",
  "tr": {
   "uz": {
    "name": "Divanda yonma-yon",
    "desc": "Kino yoki suhbat uchun eng qulay quchoq.",
    "steps": [
     "Divanda yonma-yon o'tiring.",
     "Bir qo'lingizni yelkasidan o'tkazing.",
     "U boshini yelkangizga qo'ysin."
    ],
    "tip": "Qo'lingiz uvishsa, joy almashing."
   },
   "ru": {
    "name": "Рядом на диване",
    "desc": "Самое удобное объятие для фильма или разговора.",
    "steps": [
     "Сядьте рядом на диван.",
     "Обнимите одной рукой за плечи.",
     "Пусть партнёр положит голову вам на плечо."
    ],
    "tip": "Если рука затекла, поменяйтесь местами."
   },
   "en": {
    "name": "Side by side on the sofa",
    "desc": "The comfiest hug for a film or a talk.",
    "steps": [
     "Sit side by side on the sofa.",
     "Put one arm around their shoulders.",
     "Let them rest their head on your shoulder."
    ],
    "tip": "If your arm goes numb, swap sides."
   }
  }
 },
 {
  "kind": "hug",
  "num": 5,
  "level": "beginner",
  "mood": "playful",
  "duration": 10,
  "premium": false,
  "active": true,
  "image": "/tutorials/h05.svg",
  "tr": {
   "uz": {
    "name": "Kutib olish quchog'i",
    "desc": "Uyga kelgan odamni eshik oldida kutib oling.",
    "steps": [
     "Eshik ovozini eshitib, ishingizni to'xtating.",
     "Oldiga chiqib, quchoqlang.",
     "“Yaxshi keldingiz” deng va jilmaying."
    ],
    "tip": "Savol va muammolarni 10 daqiqaga qoldiring."
   },
   "ru": {
    "name": "Объятие при встрече",
    "desc": "Встретьте любимого человека у двери.",
    "steps": [
     "Услышав дверь, отложите дела.",
     "Выйдите навстречу и обнимите.",
     "Скажите «как хорошо, что ты дома» и улыбнитесь."
    ],
    "tip": "Вопросы и проблемы отложите на 10 минут."
   },
   "en": {
    "name": "Welcome-home hug",
    "desc": "Meet your partner at the door.",
    "steps": [
     "Stop what you're doing when you hear the door.",
     "Go to them and hug.",
     "Say “good to have you home” and smile."
    ],
    "tip": "Leave questions and problems for 10 minutes later."
   }
  }
 },
 {
  "kind": "hug",
  "num": 6,
  "level": "beginner",
  "mood": "calm",
  "duration": 300,
  "premium": true,
  "active": true,
  "image": "/tutorials/h06.svg",
  "tr": {
   "uz": {
    "name": "Qoshiq",
    "desc": "Yonboshlab, bir tomonga qarab yotiladigan sokin quchoq.",
    "steps": [
     "Ikkingiz ham bir tomonga qarab yonboshlang.",
     "Orqadagi kishi qo'lini oldinga o'tkazsin.",
     "Nafasingizni moslab, tinch yoting."
    ],
    "tip": "Bo'yin ostiga yostiq qo'ysangiz, uzoq yotish oson."
   },
   "ru": {
    "name": "Ложечки",
    "desc": "Спокойное объятие лёжа на боку, лицом в одну сторону.",
    "steps": [
     "Лягте на бок лицом в одну сторону.",
     "Тот, кто сзади, обнимает рукой.",
     "Выровняйте дыхание и полежите спокойно."
    ],
    "tip": "С подушкой под шеей удобнее лежать долго."
   },
   "en": {
    "name": "Spoons",
    "desc": "A quiet hug lying on your sides, facing the same way.",
    "steps": [
     "Lie on your sides facing the same way.",
     "The one behind puts an arm around the other.",
     "Match your breathing and rest quietly."
    ],
    "tip": "A pillow under the neck makes it easier to stay longer."
   }
  }
 },
 {
  "kind": "hug",
  "num": 7,
  "level": "beginner",
  "mood": "romantic",
  "duration": 60,
  "premium": true,
  "active": true,
  "image": "/tutorials/h07.svg",
  "tr": {
   "uz": {
    "name": "Raqs quchog'i",
    "desc": "Musiqa ostida sekin tebranish.",
    "steps": [
     "Sekin musiqa qo'ying.",
     "Bir qo'l belda, ikkinchisi juftingiz qo'lida bo'lsin.",
     "Qo'shiq tugaguncha birga tebraning."
    ],
    "tip": "Oyoqqa qaramang, bir-biringizga qarang."
   },
   "ru": {
    "name": "Объятие в танце",
    "desc": "Плавное покачивание под музыку.",
    "steps": [
     "Включите медленную музыку.",
     "Одна рука на талии, другая в руке партнёра.",
     "Покачивайтесь вместе до конца песни."
    ],
    "tip": "Смотрите не на ноги, а друг на друга."
   },
   "en": {
    "name": "Dance hug",
    "desc": "Slow swaying to music.",
    "steps": [
     "Play slow music.",
     "One hand on the waist, the other in your partner's hand.",
     "Sway together until the song ends."
    ],
    "tip": "Look at each other, not at your feet."
   }
  }
 },
 {
  "kind": "hug",
  "num": 8,
  "level": "beginner",
  "mood": "calm",
  "duration": 60,
  "premium": true,
  "active": true,
  "image": "/tutorials/h08.svg",
  "tr": {
   "uz": {
    "name": "Tinchlantiruvchi quchoq",
    "desc": "Juftingiz xafa yoki charchagan payt uchun.",
    "steps": [
     "“Quchoqlasam maylimi?” deb so'rang.",
     "Yumshoq quchoqlab, orqasini sekin silang.",
     "Maslahat bermang, shunchaki yonida bo'ling."
    ],
    "tip": "Ba'zan jim turish eng yaxshi yordam bo'ladi."
   },
   "ru": {
    "name": "Утешающее объятие",
    "desc": "Для моментов, когда партнёр расстроен или устал.",
    "steps": [
     "Спросите: «Можно тебя обнять?»",
     "Мягко обнимите и медленно гладьте по спине.",
     "Не давайте советов, просто будьте рядом."
    ],
    "tip": "Иногда лучшая помощь — помолчать вместе."
   },
   "en": {
    "name": "Comforting hug",
    "desc": "For when your partner is upset or tired.",
    "steps": [
     "Ask “Can I hug you?”",
     "Hug softly and slowly stroke their back.",
     "Don't give advice, just be there."
    ],
    "tip": "Sometimes silence is the best help."
   }
  }
 },
 {
  "kind": "hug",
  "num": 9,
  "level": "beginner",
  "mood": "playful",
  "duration": 10,
  "premium": true,
  "active": true,
  "image": "/tutorials/h09.svg",
  "tr": {
   "uz": {
    "name": "Oshxona quchog'i",
    "desc": "Ovqat tayyorlayotgan juftingizga kichik minnatdorlik.",
    "steps": [
     "Oshxonaga kirib, ovoz bering.",
     "Orqasidan yengil quchoqlang.",
     "Rahmat ayting va yordam taklif qiling."
    ],
    "tip": "Plita yoki pichoq yonida ehtiyot bo'ling."
   },
   "ru": {
    "name": "Объятие на кухне",
    "desc": "Маленькая благодарность тому, кто готовит.",
    "steps": [
     "Зайдите на кухню и подайте голос.",
     "Легко обнимите сзади.",
     "Скажите спасибо и предложите помощь."
    ],
    "tip": "Осторожнее рядом с плитой и ножом."
   },
   "en": {
    "name": "Kitchen hug",
    "desc": "A small thank-you to the one who is cooking.",
    "steps": [
     "Walk into the kitchen and say hello.",
     "Hug lightly from behind.",
     "Say thanks and offer to help."
    ],
    "tip": "Be careful near the stove and knives."
   }
  }
 },
 {
  "kind": "hug",
  "num": 10,
  "level": "beginner",
  "mood": "calm",
  "duration": 300,
  "premium": true,
  "active": true,
  "image": "/tutorials/h10.svg",
  "tr": {
   "uz": {
    "name": "Bir ko'rpa ostida",
    "desc": "Sovuq kechada bitta ko'rpa ikkovingizga yetadi.",
    "steps": [
     "Yonma-yon o'tirib, ko'rpaga o'raning.",
     "Yelkama-yelka yaqinlashing.",
     "Issiq choy ichib, kun haqida gaplashing."
    ],
    "tip": "Telefonlarni boshqa xonada qoldiring."
   },
   "ru": {
    "name": "Под одним пледом",
    "desc": "Холодным вечером одного пледа хватит на двоих.",
    "steps": [
     "Сядьте рядом и укутайтесь в плед.",
     "Прижмитесь плечом к плечу.",
     "Пейте горячий чай и говорите о прошедшем дне."
    ],
    "tip": "Оставьте телефоны в другой комнате."
   },
   "en": {
    "name": "Under one blanket",
    "desc": "On a cold evening, one blanket is enough for two.",
    "steps": [
     "Sit side by side and wrap up in a blanket.",
     "Move in shoulder to shoulder.",
     "Drink hot tea and talk about your day."
    ],
    "tip": "Leave your phones in another room."
   }
  }
 },
 {
  "kind": "hug",
  "num": 11,
  "level": "beginner",
  "mood": "romantic",
  "duration": 300,
  "premium": true,
  "active": true,
  "image": "/tutorials/h11.svg",
  "tr": {
   "uz": {
    "name": "Bosh yelkada",
    "desc": "Gapirmasdan ham yaqin bo'lish mumkin.",
    "steps": [
     "Yonma-yon o'tiring.",
     "Boshingizni yelkasiga qo'ying.",
     "Qo'l ushlashib, bir nuqtaga birga qarang."
    ],
    "tip": "Bo'yi balandroq kishi biroz pastroq o'tirsa, qulayroq bo'ladi."
   },
   "ru": {
    "name": "Голова на плече",
    "desc": "Быть близко можно и без слов.",
    "steps": [
     "Сядьте рядом.",
     "Положите голову на плечо.",
     "Возьмитесь за руки и смотрите в одну сторону."
    ],
    "tip": "Удобнее, если тот, кто выше, сядет чуть ниже."
   },
   "en": {
    "name": "Head on shoulder",
    "desc": "You can be close without a word.",
    "steps": [
     "Sit side by side.",
     "Rest your head on their shoulder.",
     "Hold hands and look the same way."
    ],
    "tip": "It's comfier if the taller one sits a little lower."
   }
  }
 },
 {
  "kind": "hug",
  "num": 12,
  "level": "beginner",
  "mood": "calm",
  "duration": 60,
  "premium": true,
  "active": true,
  "image": "/tutorials/h12.svg",
  "tr": {
   "uz": {
    "name": "Ertalabki quchoq",
    "desc": "O'rindan turishdan oldingi bir daqiqa.",
    "steps": [
     "Budilnikni o'chirib, darhol turmang.",
     "Juftingizga o'girilib quchoqlang.",
     "Bugungi bitta rejangizni ayting."
    ],
    "tip": "Budilnikni bir daqiqa oldinroqqa qo'ying."
   },
   "ru": {
    "name": "Утреннее объятие",
    "desc": "Одна минута, прежде чем встать.",
    "steps": [
     "Выключите будильник и не вставайте сразу.",
     "Повернитесь и обнимите партнёра.",
     "Расскажите об одном плане на сегодня."
    ],
    "tip": "Поставьте будильник на минуту раньше."
   },
   "en": {
    "name": "Morning hug",
    "desc": "One minute before getting up.",
    "steps": [
     "Turn off the alarm and don't get up right away.",
     "Turn to your partner and hug.",
     "Share one plan for today."
    ],
    "tip": "Set your alarm one minute earlier."
   }
  }
 },
 {
  "kind": "hug",
  "num": 13,
  "level": "beginner",
  "mood": "playful",
  "duration": 10,
  "premium": true,
  "active": true,
  "image": "/tutorials/h13.svg",
  "tr": {
   "uz": {
    "name": "Sayrda quchoq",
    "desc": "Yurib ketayotib bir zum to'xtash.",
    "steps": [
     "Sayr paytida chiroyli joyda to'xtang.",
     "Yonidan bir qo'l bilan quchoqlang.",
     "Atrofga birga qarab, keyin yo'lda davom eting."
    ],
    "tip": "Jamoat joyida ikkingizga ham qulay bo'lganini tanlang."
   },
   "ru": {
    "name": "Объятие на прогулке",
    "desc": "Короткая остановка в пути.",
    "steps": [
     "Остановитесь в красивом месте.",
     "Обнимите сбоку одной рукой.",
     "Посмотрите вокруг вместе и идите дальше."
    ],
    "tip": "На людях выбирайте то, что комфортно вам обоим."
   },
   "en": {
    "name": "Walking hug",
    "desc": "A short stop along the way.",
    "steps": [
     "Stop somewhere beautiful on your walk.",
     "Hug from the side with one arm.",
     "Look around together, then walk on."
    ],
    "tip": "In public, choose what feels comfortable for both of you."
   }
  }
 },
 {
  "kind": "hug",
  "num": 14,
  "level": "beginner",
  "mood": "romantic",
  "duration": 20,
  "premium": true,
  "active": true,
  "image": "/tutorials/h14.svg",
  "tr": {
   "uz": {
    "name": "Xayrlashuv quchog'i",
    "desc": "Uzoqroq ajralishdan oldin iliqlikni olib keting.",
    "steps": [
     "Narsalaringizni qo'yib, to'liq o'giriling.",
     "Mahkam quchoqlab, 20 soniya turing.",
     "Yana qachon ko'rishishingizni ayting."
    ],
    "tip": "Birinchi bo'lib qo'yib yuborishga shoshilmang."
   },
   "ru": {
    "name": "Прощальное объятие",
    "desc": "Возьмите тепло с собой перед долгой разлукой.",
    "steps": [
     "Поставьте вещи и повернитесь лицом.",
     "Крепко обнимите на 20 секунд.",
     "Скажите, когда увидитесь снова."
    ],
    "tip": "Не спешите отпускать первым."
   },
   "en": {
    "name": "Farewell hug",
    "desc": "Take some warmth with you before a longer time apart.",
    "steps": [
     "Put your things down and turn fully to them.",
     "Hug tightly for 20 seconds.",
     "Say when you'll see each other again."
    ],
    "tip": "Don't rush to let go first."
   }
  }
 },
 {
  "kind": "hug",
  "num": 15,
  "level": "beginner",
  "mood": "romantic",
  "duration": 300,
  "premium": true,
  "active": true,
  "image": "/tutorials/h15.svg",
  "tr": {
   "uz": {
    "name": "Yulduzlar ostida",
    "desc": "Balkon, hovli yoki tom: osmon ko'rinsa bo'ldi.",
    "steps": [
     "Kechqurun ochiq havoga chiqing.",
     "Orqasidan quchoqlab, birga osmonga qarang.",
     "Navbat bilan bittadan orzu ayting."
    ],
    "tip": "Iliq kiyining yoki bitta ro'molga o'raning."
   },
   "ru": {
    "name": "Под звёздами",
    "desc": "Балкон, двор или крыша: лишь бы было видно небо.",
    "steps": [
     "Вечером выйдите на свежий воздух.",
     "Обнимите сзади и вместе смотрите на небо.",
     "По очереди назовите по одной мечте."
    ],
    "tip": "Оденьтесь теплее или укутайтесь в один плед."
   },
   "en": {
    "name": "Under the stars",
    "desc": "A balcony, a yard, a roof: anywhere with a view of the sky.",
    "steps": [
     "Go outside in the evening.",
     "Hug from behind and look at the sky together.",
     "Take turns sharing one dream each."
    ],
    "tip": "Dress warmly or share one blanket."
   }
  }
 }
];
