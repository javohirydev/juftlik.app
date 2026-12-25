// Poza kartalari: 50 ta, matnlar uz/ru/en, rasmlar web/public/positions/pNN.svg.
// Abstrakt, yuzsiz ikki rangli shakllar (aniq tasvir yo'q). Admin paneldan tahrirlanadi.
// Manba: loyiha fayllari, position-cards/positions.json. Bu faylni qo'lda emas, admin orqali o'zgartiring.
import type { Position } from '../shared/types';

export type PositionSeed = Omit<Position, 'id' | 'kind' | 'createdAt'>;

export const POSITIONS: PositionSeed[] = [
 {
  "num": 1,
  "level": "beginner",
  "place": "quiet",
  "mood": "romantic",
  "effort": "low",
  "premium": false,
  "active": true,
  "rot": 0,
  "image": "/positions/p01.svg",
  "tr": {
   "uz": {
    "name": "Lola",
    "desc": "O'tirgan holda, yuzma-yuz mahkam quchoqlashib. Ko'z bilan muloqot va iliqlik uchun eng yaxshi boshlanish.",
    "steps": [
     "Biringiz chordona qurib o'tiradi.",
     "Ikkinchingiz unga qarab, tizzasiga o'tiradi.",
     "Quchoqlashib, nafasingizni moslang."
    ],
    "tip": "Orqaga yostiq qo'ysangiz, uzoq o'tirish oson bo'ladi. Qulaymi, deb so'rab turing."
   },
   "ru": {
    "name": "Тюльпан",
    "desc": "Сидя лицом к лицу в крепких объятиях. Лучшее начало для зрительного контакта и тепла.",
    "steps": [
     "Один садится, скрестив ноги.",
     "Второй садится к нему на колени лицом.",
     "Обнимитесь и синхронизируйте дыхание."
    ],
    "tip": "Подушка за спиной поможет сидеть дольше. Спрашивайте, удобно ли партнёру."
   },
   "en": {
    "name": "Tulip",
    "desc": "Sitting face to face in a close embrace. The best start for eye contact and warmth.",
    "steps": [
     "One sits cross-legged.",
     "The other sits on their lap, facing them.",
     "Hold each other and match your breathing."
    ],
    "tip": "A pillow behind the back makes it easier to stay longer. Check in on comfort."
   }
  }
 },
 {
  "num": 2,
  "level": "beginner",
  "place": "bedroom",
  "mood": "calm",
  "effort": "low",
  "premium": false,
  "active": true,
  "rot": 0,
  "image": "/positions/p02.svg",
  "tr": {
   "uz": {
    "name": "Qoshiqlar",
    "desc": "Yonboshlab yotib, biri ikkinchisini orqadan quchoqlaydi. Charchagan kechalar va sokin tonglar uchun.",
    "steps": [
     "Ikkovingiz bir tomonga qarab yonboshlang.",
     "Orqadagi sherik qo'li bilan quchoqlaydi.",
     "Shoshilmang, teginish va suhbatdan zavq oling."
    ],
    "tip": "Tizzalar orasiga kichik yostiq qo'ysangiz, bel bo'shashadi."
   },
   "ru": {
    "name": "Ложечки",
    "desc": "Лёжа на боку, один обнимает другого со спины. Для уставших вечеров и тихих утр.",
    "steps": [
     "Лягте на бок, лицом в одну сторону.",
     "Тот, кто сзади, обнимает рукой.",
     "Не спешите, наслаждайтесь прикосновениями и разговором."
    ],
    "tip": "Маленькая подушка между коленями расслабит поясницу."
   },
   "en": {
    "name": "Spoons",
    "desc": "Lying on your sides, one holds the other from behind. For tired evenings and slow mornings.",
    "steps": [
     "Lie on your sides facing the same way.",
     "The partner behind wraps an arm around.",
     "No rush: enjoy touch and quiet talk."
    ],
    "tip": "A small pillow between the knees relaxes the lower back."
   }
  }
 },
 {
  "num": 3,
  "level": "beginner",
  "place": "bedroom",
  "mood": "romantic",
  "effort": "low",
  "premium": false,
  "active": true,
  "rot": 0,
  "image": "/positions/p03.svg",
  "tr": {
   "uz": {
    "name": "Ko'zgu",
    "desc": "Bir-biringizga qarab o'tirib, qo'llarni ushlashasiz. Gaplashish va bir-biringizni his qilish uchun.",
    "steps": [
     "Yuzma-yuz o'tiring, oyoqlaringiz bir-biriga tegib tursin.",
     "Qo'llaringizni ushlang.",
     "Bir-biringizning harakatini ko'zgudek takrorlang."
    ],
    "tip": "Telefonlarni boshqa xonada qoldiring, faqat ikkovingiz bo'ling."
   },
   "ru": {
    "name": "Зеркало",
    "desc": "Сидя друг напротив друга, держась за руки. Чтобы поговорить и почувствовать друг друга.",
    "steps": [
     "Сядьте лицом к лицу, касаясь ногами.",
     "Возьмитесь за руки.",
     "Повторяйте движения друг друга, как в зеркале."
    ],
    "tip": "Оставьте телефоны в другой комнате — только вы двое."
   },
   "en": {
    "name": "Mirror",
    "desc": "Sitting opposite each other, holding hands. For talking and tuning in to each other.",
    "steps": [
     "Sit face to face, legs touching.",
     "Hold hands.",
     "Mirror each other's movements."
    ],
    "tip": "Leave phones in another room: just the two of you."
   }
  }
 },
 {
  "num": 4,
  "level": "beginner",
  "place": "bedroom",
  "mood": "calm",
  "effort": "low",
  "premium": false,
  "active": true,
  "rot": 0,
  "image": "/positions/p04.svg",
  "tr": {
   "uz": {
    "name": "Bulut",
    "desc": "Biringiz yostiqlarga suyanib yotadi, ikkinchingiz unga qarab tiz cho'kadi. Belga yuk tushmaydi.",
    "steps": [
     "Boshingiz va yelkangiz ostiga yostiqlar qo'ying.",
     "Sherigingiz qarshingizda tiz cho'kadi.",
     "Qo'llarni ushlab, tempni birga tanlang."
    ],
    "tip": "Tizzalar ostiga yumshoq adyol qo'ying. Yetakchini almashtirib turing."
   },
   "ru": {
    "name": "Облако",
    "desc": "Один полулежит на подушках, второй стоит перед ним на коленях. Без нагрузки на спину.",
    "steps": [
     "Подложите подушки под голову и плечи.",
     "Партнёр встаёт на колени напротив.",
     "Держитесь за руки и вместе выбирайте темп."
    ],
    "tip": "Подложите мягкий плед под колени. Меняйтесь ролями."
   },
   "en": {
    "name": "Cloud",
    "desc": "One reclines on pillows, the other kneels facing them. Easy on the back.",
    "steps": [
     "Put pillows under the head and shoulders.",
     "Your partner kneels facing you.",
     "Hold hands and set the pace together."
    ],
    "tip": "Put a soft blanket under the knees. Take turns leading."
   }
  }
 },
 {
  "num": 5,
  "level": "intermediate",
  "place": "quiet",
  "mood": "romantic",
  "effort": "medium",
  "premium": true,
  "active": true,
  "rot": 0,
  "image": "/positions/p05.svg",
  "tr": {
   "uz": {
    "name": "Taxt",
    "desc": "Biringiz stulda o'tiradi, ikkinchingiz unga qarab tizzasiga o'tiradi. Yaqin, ko'zma-ko'z holat.",
    "steps": [
     "Mustahkam, suyanchiqli stul tanlang.",
     "Sherigingiz yuzma-yuz o'tiradi.",
     "Quchoqlashib, harakatni birga boshqaring."
    ],
    "tip": "Stul sirpanmasligini tekshiring. Oyoqlar yerga tegib tursa, muvozanat oson."
   },
   "ru": {
    "name": "Трон",
    "desc": "Один сидит на стуле, второй садится к нему на колени лицом. Близко и глаза в глаза.",
    "steps": [
     "Выберите устойчивый стул со спинкой.",
     "Партнёр садится лицом к вам.",
     "Обнимитесь и вместе задавайте движение."
    ],
    "tip": "Проверьте, что стул не скользит. Ноги на полу помогают держать равновесие."
   },
   "en": {
    "name": "Throne",
    "desc": "One sits on a chair, the other sits on their lap facing them. Close and eye to eye.",
    "steps": [
     "Pick a sturdy chair with a back.",
     "Your partner sits facing you.",
     "Hold each other and move together."
    ],
    "tip": "Make sure the chair won't slide. Feet on the floor help with balance."
   }
  }
 },
 {
  "num": 6,
  "level": "intermediate",
  "place": "bedroom",
  "mood": "playful",
  "effort": "medium",
  "premium": true,
  "active": true,
  "rot": 0,
  "image": "/positions/p06.svg",
  "tr": {
   "uz": {
    "name": "Yetakchi",
    "desc": "Biringiz chalqancha yotadi, ikkinchingiz tepada tik o'tirib yetaklaydi. Tempni yetakchi tanlaydi.",
    "steps": [
     "Pastdagi sherik qulay yotadi, boshiga yostiq qo'yadi.",
     "Yetakchi tiz cho'kib, tik o'tiradi.",
     "Qo'llarni ushlab, tempni so'rab turing."
    ],
    "tip": "Yetakchi charchasa, to'xtab rollarni almashtiring."
   },
   "ru": {
    "name": "Ведущая",
    "desc": "Один лежит на спине, второй сидит сверху и ведёт. Темп выбирает ведущий.",
    "steps": [
     "Нижний партнёр удобно ложится, под голову подушка.",
     "Ведущий встаёт на колени и садится прямо.",
     "Держитесь за руки и спрашивайте о темпе."
    ],
    "tip": "Если ведущий устал, остановитесь и поменяйтесь ролями."
   },
   "en": {
    "name": "The Lead",
    "desc": "One lies on their back, the other sits upright on top and leads. The leader sets the pace.",
    "steps": [
     "The partner below lies comfortably, pillow under the head.",
     "The leader kneels and sits upright.",
     "Hold hands and keep checking in on the pace."
    ],
    "tip": "If the leader gets tired, pause and swap roles."
   }
  }
 },
 {
  "num": 7,
  "level": "beginner",
  "place": "quiet",
  "mood": "romantic",
  "effort": "low",
  "premium": false,
  "active": true,
  "rot": 0,
  "image": "/positions/p07.svg",
  "tr": {
   "uz": {
    "name": "Sekin raqs",
    "desc": "Tik turib quchoqlashish. Yoqimli musiqa bilan kechani boshlash uchun.",
    "steps": [
     "Sevimli qo'shig'ingizni qo'ying.",
     "Bir-biringizni bel va yelkadan quchoqlang.",
     "Sekin chayqaling va gaplashing."
    ],
    "tip": "Yalang oyoq yoki yumshoq gilamda raqs qiling."
   },
   "ru": {
    "name": "Медленный танец",
    "desc": "Объятие стоя. Чтобы начать вечер под приятную музыку.",
    "steps": [
     "Включите любимую песню.",
     "Обнимите друг друга за талию и плечи.",
     "Медленно покачивайтесь и разговаривайте."
    ],
    "tip": "Танцуйте босиком или на мягком ковре."
   },
   "en": {
    "name": "Slow dance",
    "desc": "A standing embrace. A way to start the evening with soft music.",
    "steps": [
     "Put on your favorite song.",
     "Hold each other at the waist and shoulders.",
     "Sway slowly and talk."
    ],
    "tip": "Dance barefoot or on a soft rug."
   }
  }
 },
 {
  "num": 8,
  "level": "intermediate",
  "place": "bedroom",
  "mood": "rhythmic",
  "effort": "medium",
  "premium": true,
  "active": true,
  "rot": 0,
  "image": "/positions/p08.svg",
  "tr": {
   "uz": {
    "name": "To'lqin",
    "desc": "Ikkovingiz tiz cho'kasiz, biri ikkinchisini orqadan quchoqlaydi. Ritmni birga topasiz.",
    "steps": [
     "Yumshoq joyda tiz cho'king.",
     "Orqadagi sherik ikki qo'li bilan quchoqlaydi.",
     "Oldingi sherik qo'lini uning qo'li ustiga qo'yib, ritmni boshqaradi."
    ],
    "tip": "Tizzalar uchun yostiq qo'ying. Tez charchasangiz, yonboshlab davom eting."
   },
   "ru": {
    "name": "Волна",
    "desc": "Оба на коленях, один обнимает другого сзади. Ритм находите вместе.",
    "steps": [
     "Встаньте на колени на мягкой поверхности.",
     "Партнёр сзади обнимает обеими руками.",
     "Партнёр впереди кладёт руки поверх и задаёт ритм."
    ],
    "tip": "Подложите подушку под колени. Устали — продолжайте лёжа на боку."
   },
   "en": {
    "name": "Wave",
    "desc": "Both kneel, one holding the other from behind. You find the rhythm together.",
    "steps": [
     "Kneel on a soft surface.",
     "The partner behind wraps both arms around.",
     "The front partner rests hands on theirs and sets the rhythm."
    ],
    "tip": "Pad the knees. If it gets tiring, continue lying on your sides."
   }
  }
 },
 {
  "num": 9,
  "level": "advanced",
  "place": "bedroom",
  "mood": "rhythmic",
  "effort": "high",
  "premium": true,
  "active": true,
  "rot": 0,
  "image": "/positions/p09.svg",
  "tr": {
   "uz": {
    "name": "Sharshara",
    "desc": "Biringiz karavot chetida yotadi, ikkinchingiz yonida tik turadi. Bo'y farqi bo'lsa qulay.",
    "steps": [
     "Karavot balandligi tizzadan yuqoriroq bo'lsin.",
     "Yotgan sherik chetga yaqinlashadi.",
     "Turgan sherik muvozanatni ushlab, sekin boshlaydi."
    ],
    "tip": "Karavot past bo'lsa, ostiga yostiq qo'ying. Polda sirpanmaydigan gilam bo'lsin."
   },
   "ru": {
    "name": "Водопад",
    "desc": "Один лежит у края кровати, второй стоит рядом. Удобно при разнице в росте.",
    "steps": [
     "Кровать должна быть чуть выше колен.",
     "Лежащий партнёр придвигается к краю.",
     "Стоящий держит равновесие и начинает медленно."
    ],
    "tip": "Если кровать низкая, подложите подушку. На полу — нескользящий коврик."
   },
   "en": {
    "name": "Waterfall",
    "desc": "One lies at the edge of the bed, the other stands beside it. Handy when you differ in height.",
    "steps": [
     "The bed should be a bit higher than knee height.",
     "The lying partner moves close to the edge.",
     "The standing partner keeps balance and starts slowly."
    ],
    "tip": "If the bed is low, add a pillow. Use a non-slip rug on the floor."
   }
  }
 },
 {
  "num": 10,
  "level": "advanced",
  "place": "quiet",
  "mood": "playful",
  "effort": "high",
  "premium": true,
  "active": true,
  "rot": 0,
  "image": "/positions/p10.svg",
  "tr": {
   "uz": {
    "name": "Daraxt",
    "desc": "Tik turgan holda, biringiz devorga suyanadi, ikkinchingiz bir oyog'ini ko'taradi. Kuch va muvozanat talab qiladi.",
    "steps": [
     "Mustahkam devor yoniga turing.",
     "Sherigingiz oyog'ini ko'taradi, siz uni ushlab turasiz.",
     "Bir-biringizni quchoqlab, muvozanatni saqlang."
    ],
    "tip": "Oldin cho'zilish mashqi qiling. Charchasangiz, karavotga o'ting: asosiysi xavfsizlik."
   },
   "ru": {
    "name": "Дерево",
    "desc": "Стоя: один опирается на стену, второй поднимает одну ногу. Нужны сила и равновесие.",
    "steps": [
     "Встаньте у прочной стены.",
     "Партнёр поднимает ногу, вы её поддерживаете.",
     "Обнимитесь и держите равновесие."
    ],
    "tip": "Сначала разомнитесь. Устали — перейдите на кровать: главное безопасность."
   },
   "en": {
    "name": "Tree",
    "desc": "Standing: one leans on a wall, the other lifts one leg. Takes strength and balance.",
    "steps": [
     "Stand next to a sturdy wall.",
     "Your partner lifts a leg and you support it.",
     "Hold each other and keep your balance."
    ],
    "tip": "Stretch first. If you tire, move to the bed: safety comes first."
   }
  }
 },
 {
  "num": 11,
  "level": "beginner",
  "place": "bedroom",
  "mood": "calm",
  "effort": "low",
  "premium": false,
  "active": true,
  "rot": 0,
  "image": "/positions/p11.svg",
  "tr": {
   "uz": {
    "name": "Beshik",
    "desc": "Biringiz karavot suyanchig'iga suyanib o'tiradi, ikkinchingiz uning bag'riga orqa o'girib o'tiradi.",
    "steps": [
     "Suyanchiqqa yostiq qo'yib o'tiring.",
     "Sherigingiz oldingizga, orqasini ko'kragingizga berib o'tiradi.",
     "Quchoqlab, kun haqida gaplashing."
    ],
    "tip": "Ko'rpani ustingizga yopsangiz, yanada iliq bo'ladi."
   },
   "ru": {
    "name": "Колыбель",
    "desc": "Один сидит, опершись на изголовье, второй садится спиной к нему в объятия.",
    "steps": [
     "Сядьте, подложив подушку к изголовью.",
     "Партнёр садится перед вами спиной к груди.",
     "Обнимите и поговорите о прошедшем дне."
    ],
    "tip": "Укройтесь одеялом — станет ещё уютнее."
   },
   "en": {
    "name": "Cradle",
    "desc": "One sits against the headboard, the other sits in their arms with their back to them.",
    "steps": [
     "Sit with a pillow against the headboard.",
     "Your partner sits in front, back to your chest.",
     "Hold them and talk about your day."
    ],
    "tip": "Pull a blanket over you for extra warmth."
   }
  }
 },
 {
  "num": 12,
  "level": "beginner",
  "place": "bedroom",
  "mood": "calm",
  "effort": "low",
  "premium": false,
  "active": true,
  "rot": 0,
  "image": "/positions/p12.svg",
  "tr": {
   "uz": {
    "name": "Suhbat",
    "desc": "Biringiz chalqancha yotadi, ikkinchingiz yonida tirsagiga tayanib yotadi. Gaplashish va erkalash uchun.",
    "steps": [
     "Ikkovingiz bir yostiqqa yaqin yoting.",
     "Biringiz tirsagiga tayanib, sherigiga qaraydi.",
     "Qo'lingizni uning ko'kragiga qo'yib, gaplashing."
    ],
    "tip": "Tirsak charchasa, yonboshga o'ting yoki o'rin almashing."
   },
   "ru": {
    "name": "Беседа",
    "desc": "Один лежит на спине, второй рядом, опираясь на локоть. Для разговора и ласки.",
    "steps": [
     "Лягте рядом на одну подушку.",
     "Один опирается на локоть и смотрит на партнёра.",
     "Положите руку ему на грудь и разговаривайте."
    ],
    "tip": "Устал локоть — лягте на бок или поменяйтесь."
   },
   "en": {
    "name": "Pillow talk",
    "desc": "One lies on their back, the other beside them propped on an elbow. For talking and gentle touch.",
    "steps": [
     "Lie close on the same pillow.",
     "One props up on an elbow, facing the other.",
     "Rest a hand on their chest and talk."
    ],
    "tip": "If your elbow tires, lie on your side or swap."
   }
  }
 },
 {
  "num": 13,
  "level": "beginner",
  "place": "bedroom",
  "mood": "calm",
  "effort": "low",
  "premium": false,
  "active": true,
  "rot": 0,
  "image": "/positions/p13.svg",
  "tr": {
   "uz": {
    "name": "Bosh yostiq",
    "desc": "Biringiz chalqancha yotadi, ikkinchingiz boshini uning ko'kragiga qo'yadi. Yurak urishini tinglab dam olish.",
    "steps": [
     "Biringiz qulay chalqancha yoting.",
     "Sherigingiz qorni bilan yotib, boshini ko'kragingizga qo'yadi.",
     "Uni quchoqlab, nafasingizni sekinlashtiring."
    ],
    "tip": "Bu holatda uxlab qolsangiz ham hech gap yo'q."
   },
   "ru": {
    "name": "Подушка",
    "desc": "Один лежит на спине, второй кладёт голову ему на грудь. Отдых под стук сердца.",
    "steps": [
     "Один ложится на спину.",
     "Партнёр ложится на живот и кладёт голову вам на грудь.",
     "Обнимите его и замедлите дыхание."
    ],
    "tip": "Если уснёте так — ничего страшного."
   },
   "en": {
    "name": "Heartbeat",
    "desc": "One lies on their back, the other rests their head on their chest. Rest to the sound of a heartbeat.",
    "steps": [
     "One lies comfortably on their back.",
     "Your partner lies on their front, head on your chest.",
     "Hold them and slow your breathing."
    ],
    "tip": "It's fine if you fall asleep like this."
   }
  }
 },
 {
  "num": 14,
  "level": "beginner",
  "place": "quiet",
  "mood": "romantic",
  "effort": "low",
  "premium": false,
  "active": true,
  "rot": 0,
  "image": "/positions/p14.svg",
  "tr": {
   "uz": {
    "name": "Orqa quchoq",
    "desc": "Tik turib, biringiz ikkinchisini orqadan quchoqlaydi. Kun oxirida yaqinlikni boshlashning oddiy usuli.",
    "steps": [
     "Sherigingizning orqasiga yaqinlashing.",
     "Qo'llaringizni beliga o'rang.",
     "Yelkasiga boshingizni qo'yib, sekin chayqaling."
    ],
    "tip": "Oshxonada yoki deraza oldida kutilmagan quchoq juda yoqimli."
   },
   "ru": {
    "name": "Объятие сзади",
    "desc": "Стоя, один обнимает другого сзади. Простой способ начать близость в конце дня.",
    "steps": [
     "Подойдите к партнёру сзади.",
     "Обнимите его за талию.",
     "Положите голову ему на плечо и покачивайтесь."
    ],
    "tip": "Неожиданное объятие на кухне или у окна очень приятно."
   },
   "en": {
    "name": "Back hug",
    "desc": "Standing, one hugs the other from behind. A simple way to reconnect at the end of the day.",
    "steps": [
     "Step close behind your partner.",
     "Wrap your arms around their waist.",
     "Rest your head on their shoulder and sway."
    ],
    "tip": "A surprise hug in the kitchen or by the window feels lovely."
   }
  }
 },
 {
  "num": 15,
  "level": "beginner",
  "place": "quiet",
  "mood": "calm",
  "effort": "low",
  "premium": false,
  "active": true,
  "rot": 0,
  "image": "/positions/p15.svg",
  "tr": {
   "uz": {
    "name": "Divan",
    "desc": "Divanda o'tirib, biringiz oyoqlarini sherigining tizzasiga qo'yadi. Kino kechasi uchun.",
    "steps": [
     "Divanning ikki chetiga o'tiring.",
     "Biringiz oyoqlarini sherigining tizzasiga uzatadi.",
     "Oyoqlarni silab, kino yoki suhbatdan zavq oling."
    ],
    "tip": "Yumshoq yostiq va adyol tayyorlab qo'ying."
   },
   "ru": {
    "name": "Диван",
    "desc": "На диване один кладёт ноги партнёру на колени. Для вечера с фильмом.",
    "steps": [
     "Сядьте на разные края дивана.",
     "Один кладёт ноги партнёру на колени.",
     "Погладьте ноги и наслаждайтесь фильмом или разговором."
    ],
    "tip": "Приготовьте мягкую подушку и плед."
   },
   "en": {
    "name": "Sofa",
    "desc": "On the sofa, one rests their legs across the other's lap. For movie nights.",
    "steps": [
     "Sit at either end of the sofa.",
     "One stretches their legs across the other's lap.",
     "Give a foot rub and enjoy a film or a chat."
    ],
    "tip": "Have a soft cushion and a blanket ready."
   }
  }
 },
 {
  "num": 16,
  "level": "beginner",
  "place": "quiet",
  "mood": "calm",
  "effort": "low",
  "premium": false,
  "active": true,
  "rot": 0,
  "image": "/positions/p16.svg",
  "tr": {
   "uz": {
    "name": "Oqqush",
    "desc": "Biringiz tizzalab o'tiradi, ikkinchingiz boshini uning tizzasiga qo'yib yotadi.",
    "steps": [
     "Biringiz tizzalab, tovonlariga o'tiradi.",
     "Sherigingiz chalqancha yotib, boshini tizzangizga qo'yadi.",
     "Sochini silab, sokin gaplashing."
    ],
    "tip": "Tizzalar tolsa, chordona qurib o'tiring."
   },
   "ru": {
    "name": "Лебедь",
    "desc": "Один сидит на коленях, второй лежит, положив голову ему на колени.",
    "steps": [
     "Один садится на пятки.",
     "Партнёр ложится на спину, голова у вас на коленях.",
     "Гладьте волосы и тихо разговаривайте."
    ],
    "tip": "Устанут колени — сядьте по-турецки."
   },
   "en": {
    "name": "Swan",
    "desc": "One sits on their heels, the other lies with their head in their lap.",
    "steps": [
     "One sits back on their heels.",
     "Your partner lies back with their head in your lap.",
     "Stroke their hair and talk quietly."
    ],
    "tip": "If your knees tire, sit cross-legged."
   }
  }
 },
 {
  "num": 17,
  "level": "beginner",
  "place": "bedroom",
  "mood": "calm",
  "effort": "low",
  "premium": false,
  "active": true,
  "rot": 0,
  "image": "/positions/p17.svg",
  "tr": {
   "uz": {
    "name": "Yarim oy",
    "desc": "Yonboshlab yotasiz, orqadagi sherik tirsagiga tayanib, oldingisini quchoqlaydi.",
    "steps": [
     "Ikkovingiz bir tomonga qarab yonboshlang.",
     "Orqadagi sherik tirsagiga tayanadi.",
     "Bo'yniga yoki yelkasiga sekin teginib, gaplashing."
    ],
    "tip": "Tirsak ostiga yostiq qo'ying."
   },
   "ru": {
    "name": "Полумесяц",
    "desc": "Лёжа на боку, партнёр сзади опирается на локоть и обнимает.",
    "steps": [
     "Лягте на бок лицом в одну сторону.",
     "Тот, кто сзади, опирается на локоть.",
     "Нежно коснитесь плеча и поговорите."
    ],
    "tip": "Подложите подушку под локоть."
   },
   "en": {
    "name": "Crescent",
    "desc": "Lying on your sides, the partner behind props up on an elbow and holds the other.",
    "steps": [
     "Lie on your sides facing the same way.",
     "The partner behind props up on an elbow.",
     "Touch their shoulder gently and talk."
    ],
    "tip": "Put a pillow under the elbow."
   }
  }
 },
 {
  "num": 18,
  "level": "beginner",
  "place": "bedroom",
  "mood": "romantic",
  "effort": "low",
  "premium": false,
  "active": true,
  "rot": 0,
  "image": "/positions/p18.svg",
  "tr": {
   "uz": {
    "name": "Sham",
    "desc": "Ikkovingiz tizzalab, yuzma-yuz turasiz va qo'l ushlashasiz.",
    "steps": [
     "Yumshoq joyda bir-biringizga qarab tizzalang.",
     "Qo'llaringizni ushlang.",
     "Ko'zga qarab, bir-biringizga yoqimli so'z ayting."
    ],
    "tip": "Shamlar yoqib, yorug'likni pasaytiring."
   },
   "ru": {
    "name": "Свеча",
    "desc": "Оба на коленях лицом к лицу, держась за руки.",
    "steps": [
     "Встаньте на колени лицом друг к другу.",
     "Возьмитесь за руки.",
     "Смотрите в глаза и скажите друг другу что-то приятное."
    ],
    "tip": "Зажгите свечи и приглушите свет."
   },
   "en": {
    "name": "Candle",
    "desc": "Both kneel face to face, holding hands.",
    "steps": [
     "Kneel facing each other on something soft.",
     "Hold hands.",
     "Look into each other's eyes and say something kind."
    ],
    "tip": "Light candles and dim the lights."
   }
  }
 },
 {
  "num": 19,
  "level": "beginner",
  "place": "quiet",
  "mood": "calm",
  "effort": "low",
  "premium": false,
  "active": true,
  "rot": 0,
  "image": "/positions/p19.svg",
  "tr": {
   "uz": {
    "name": "Nafas",
    "desc": "Chordona qurib yuzma-yuz o'tirasiz, peshonalaringiz tegib turadi. Nafasni moslash mashqi.",
    "steps": [
     "Yuzma-yuz chordona quring.",
     "Peshonalaringizni bir-biriga tekkizing.",
     "Bir daqiqa birga nafas oling, gapirmang."
    ],
    "tip": "Ko'zni yumsangiz, his qilish kuchayadi."
   },
   "ru": {
    "name": "Дыхание",
    "desc": "Сидя по-турецки лицом к лицу, касаясь лбами. Упражнение на общее дыхание.",
    "steps": [
     "Сядьте по-турецки лицом к лицу.",
     "Коснитесь лбами.",
     "Минуту дышите вместе, молча."
    ],
    "tip": "Закройте глаза — ощущения станут ярче."
   },
   "en": {
    "name": "Breath",
    "desc": "Sitting cross-legged face to face, foreheads touching. A breathing-together exercise.",
    "steps": [
     "Sit cross-legged face to face.",
     "Touch foreheads.",
     "Breathe together for a minute, in silence."
    ],
    "tip": "Close your eyes to feel more."
   }
  }
 },
 {
  "num": 20,
  "level": "beginner",
  "place": "bedroom",
  "mood": "romantic",
  "effort": "low",
  "premium": false,
  "active": true,
  "rot": 0,
  "image": "/positions/p20.svg",
  "tr": {
   "uz": {
    "name": "Ikki yulduz",
    "desc": "Yonboshlab yuzma-yuz yotasiz, oyoqlaringiz chirmashib turadi.",
    "steps": [
     "Bir yostiqda yuzma-yuz yoting.",
     "Biringiz oyog'ini sherigining ustiga qo'yadi.",
     "Quchoqlab, ko'zma-ko'z gaplashing."
    ],
    "tip": "Pastdagi qo'l uxlab qolmasligi uchun yostiq ostiga qo'ying."
   },
   "ru": {
    "name": "Две звезды",
    "desc": "Лёжа на боку лицом к лицу, ноги переплетены.",
    "steps": [
     "Лягте на одну подушку лицом к лицу.",
     "Один кладёт ногу на партнёра.",
     "Обнимитесь и говорите, глядя в глаза."
    ],
    "tip": "Нижнюю руку уберите под подушку, чтобы не затекла."
   },
   "en": {
    "name": "Twin stars",
    "desc": "Lying on your sides face to face, legs intertwined.",
    "steps": [
     "Lie face to face on one pillow.",
     "One drapes a leg over the other.",
     "Hold each other and talk, eye to eye."
    ],
    "tip": "Tuck the lower arm under the pillow so it doesn't go numb."
   }
  }
 },
 {
  "num": 21,
  "level": "intermediate",
  "place": "bedroom",
  "mood": "playful",
  "effort": "medium",
  "premium": true,
  "active": true,
  "rot": 0,
  "image": "/positions/p21.svg",
  "tr": {
   "uz": {
    "name": "Malika",
    "desc": "Biringiz tizzalarini bukib chalqancha yotadi, ikkinchingiz ustida o'tirib, orqaga suyanadi.",
    "steps": [
     "Pastdagi sherik tizzalarini bukadi.",
     "Yetakchi o'tirib, qo'llarini uning tizzalariga qo'yadi.",
     "Tempni yetakchi tanlaydi, pastdagi uni qo'llab turadi."
    ],
    "tip": "Orqaga suyanishda bel og'risa, tik o'tiring."
   },
   "ru": {
    "name": "Королева",
    "desc": "Один лежит на спине, согнув колени, второй сидит сверху, откинувшись назад.",
    "steps": [
     "Нижний партнёр сгибает колени.",
     "Ведущий садится и опирается руками на его колени.",
     "Темп выбирает ведущий, нижний поддерживает."
    ],
    "tip": "Если тяжело для спины, сядьте прямо."
   },
   "en": {
    "name": "Queen",
    "desc": "One lies back with knees bent, the other sits on top and leans back.",
    "steps": [
     "The partner below bends their knees.",
     "The leader sits and rests hands on those knees.",
     "The leader sets the pace; the other supports."
    ],
    "tip": "If leaning back strains the back, sit upright."
   }
  }
 },
 {
  "num": 22,
  "level": "intermediate",
  "place": "quiet",
  "mood": "romantic",
  "effort": "medium",
  "premium": true,
  "active": true,
  "rot": 0,
  "image": "/positions/p22.svg",
  "tr": {
   "uz": {
    "name": "Lotos",
    "desc": "Biringiz chordona quradi, ikkinchingiz tizzasiga yuzma-yuz o'tirib, qo'llariga tayanib orqaga egiladi.",
    "steps": [
     "Pastdagi sherik chordona quradi.",
     "Ikkinchingiz oyoqlarini uning beliga o'rab o'tiradi.",
     "Qo'llarga tayanib, sekin orqaga egiling."
    ],
    "tip": "Bilaklar charchasa, yana quchoqlashib o'tiring."
   },
   "ru": {
    "name": "Лотос",
    "desc": "Один сидит по-турецки, второй сидит на нём лицом и откидывается назад на руки.",
    "steps": [
     "Один садится по-турецки.",
     "Второй садится, обвив ногами его талию.",
     "Опираясь на руки, медленно отклоняйтесь назад."
    ],
    "tip": "Устанут запястья — снова обнимитесь."
   },
   "en": {
    "name": "Lotus",
    "desc": "One sits cross-legged, the other sits on their lap facing them and leans back on their hands.",
    "steps": [
     "One sits cross-legged.",
     "The other sits with legs around their waist.",
     "Lean back slowly, supported on your hands."
    ],
    "tip": "If your wrists tire, come back into a hug."
   }
  }
 },
 {
  "num": 23,
  "level": "intermediate",
  "place": "bedroom",
  "mood": "playful",
  "effort": "medium",
  "premium": true,
  "active": true,
  "rot": 0,
  "image": "/positions/p23.svg",
  "tr": {
   "uz": {
    "name": "Teskari yetakchi",
    "desc": "Biringiz chalqancha yotadi, ikkinchingiz ustida teskari tomonga qarab o'tiradi.",
    "steps": [
     "Pastdagi sherik qulay yotadi.",
     "Yetakchi tizzalab, oyoqlar tomonga qarab o'tiradi.",
     "Qo'llarni uning sonlariga qo'yib, tempni boshqaring."
    ],
    "tip": "Ko'z bilan aloqa yo'q, shuning uchun so'z bilan gaplashib turing."
   },
   "ru": {
    "name": "Обратная ведущая",
    "desc": "Один лежит на спине, второй сидит сверху лицом в другую сторону.",
    "steps": [
     "Нижний партнёр удобно ложится.",
     "Ведущий встаёт на колени лицом к ногам.",
     "Опирайтесь руками на его бёдра и задавайте темп."
    ],
    "tip": "Нет зрительного контакта — говорите словами."
   },
   "en": {
    "name": "Reverse lead",
    "desc": "One lies on their back, the other sits on top facing the other way.",
    "steps": [
     "The partner below lies comfortably.",
     "The leader kneels facing their feet.",
     "Rest hands on their thighs and set the pace."
    ],
    "tip": "No eye contact here, so keep talking."
   }
  }
 },
 {
  "num": 24,
  "level": "intermediate",
  "place": "quiet",
  "mood": "playful",
  "effort": "medium",
  "premium": true,
  "active": true,
  "rot": 0,
  "image": "/positions/p24.svg",
  "tr": {
   "uz": {
    "name": "Qayiq",
    "desc": "Yuzma-yuz o'tirib, oyoqlarni ko'tarasiz va qo'l ushlashib muvozanat saqlaysiz.",
    "steps": [
     "Yuzma-yuz o'tiring, tovonlar bir-biriga tegsin.",
     "Qo'llarni ushlab, oyoqlarni sekin ko'taring.",
     "Muvozanatni topib, kulib oling."
    ],
    "tip": "Bu ko'proq o'yin: yiqilsangiz ham kulgili."
   },
   "ru": {
    "name": "Лодка",
    "desc": "Сидя лицом к лицу, поднимите ноги и держитесь за руки для равновесия.",
    "steps": [
     "Сядьте лицом к лицу, стопы касаются.",
     "Возьмитесь за руки и медленно поднимите ноги.",
     "Найдите равновесие и посмейтесь."
    ],
    "tip": "Это скорее игра: упасть тоже весело."
   },
   "en": {
    "name": "Boat",
    "desc": "Sit face to face, lift your legs and hold hands to balance.",
    "steps": [
     "Sit facing, soles touching.",
     "Hold hands and slowly lift your legs.",
     "Find your balance and have a laugh."
    ],
    "tip": "It's more of a game: falling over is part of the fun."
   }
  }
 },
 {
  "num": 25,
  "level": "intermediate",
  "place": "bedroom",
  "mood": "romantic",
  "effort": "medium",
  "premium": true,
  "active": true,
  "rot": 0,
  "image": "/positions/p25.svg",
  "tr": {
   "uz": {
    "name": "Ayvon",
    "desc": "Biringiz karavot chetida o'tiradi, ikkinchingiz uning qarshisida tik turadi.",
    "steps": [
     "Karavot chetiga o'tiring, oyoqlar yerda.",
     "Sherigingiz tizzalaringiz orasida turadi.",
     "Belidan quchoqlab, uni o'zingizga torting."
    ],
    "tip": "Bo'y farqi katta bo'lsa, yostiqqa o'tiring."
   },
   "ru": {
    "name": "Терраса",
    "desc": "Один сидит на краю кровати, второй стоит перед ним.",
    "steps": [
     "Сядьте на край кровати, ноги на полу.",
     "Партнёр встаёт между ваших колен.",
     "Обнимите за талию и притяните к себе."
    ],
    "tip": "При большой разнице в росте сядьте на подушку."
   },
   "en": {
    "name": "Porch",
    "desc": "One sits on the edge of the bed, the other stands in front of them.",
    "steps": [
     "Sit on the bed edge, feet on the floor.",
     "Your partner stands between your knees.",
     "Hold their waist and draw them close."
    ],
    "tip": "If heights differ a lot, sit on a pillow."
   }
  }
 },
 {
  "num": 26,
  "level": "intermediate",
  "place": "quiet",
  "mood": "romantic",
  "effort": "medium",
  "premium": true,
  "active": true,
  "rot": 0,
  "image": "/positions/p26.svg",
  "tr": {
   "uz": {
    "name": "Kreslo",
    "desc": "Biringiz kresloda o'tiradi, ikkinchingiz oldida tizzalab, quchoqlashadi.",
    "steps": [
     "Kresloga qulay o'tiring.",
     "Sherigingiz oldingizda tizzalab turadi.",
     "Bir-biringizni quchoqlab, sekin yaqinlashing."
    ],
    "tip": "Tizzalar ostiga yostiq qo'ying."
   },
   "ru": {
    "name": "Кресло",
    "desc": "Один сидит в кресле, второй на коленях перед ним, в объятиях.",
    "steps": [
     "Удобно сядьте в кресло.",
     "Партнёр встаёт перед вами на колени.",
     "Обнимитесь и не спешите."
    ],
    "tip": "Подложите подушку под колени."
   },
   "en": {
    "name": "Armchair",
    "desc": "One sits in an armchair, the other kneels in front and they embrace.",
    "steps": [
     "Sit comfortably in the armchair.",
     "Your partner kneels in front of you.",
     "Embrace and take your time."
    ],
    "tip": "Put a cushion under the knees."
   }
  }
 },
 {
  "num": 27,
  "level": "intermediate",
  "place": "bedroom",
  "mood": "rhythmic",
  "effort": "medium",
  "premium": true,
  "active": true,
  "rot": 0,
  "image": "/positions/p27.svg",
  "tr": {
   "uz": {
    "name": "Ko'prik",
    "desc": "Biringiz chalqancha yotib, belini ko'taradi, ikkinchingiz qarshisida tizzalaydi.",
    "steps": [
     "Pastdagi sherik oyoqlarini bukib, tovonlarini to'shakka qo'yadi.",
     "Belini sekin ko'taradi.",
     "Tizzalagan sherik uni belidan ushlab qo'llab turadi."
    ],
    "tip": "Bel ostiga yostiq qo'ysangiz, kuch kam ketadi."
   },
   "ru": {
    "name": "Мост",
    "desc": "Один лежит на спине и приподнимает таз, второй на коленях напротив.",
    "steps": [
     "Нижний партнёр сгибает ноги, стопы на кровати.",
     "Медленно поднимает таз.",
     "Партнёр на коленях поддерживает за талию."
    ],
    "tip": "Подушка под поясницей сэкономит силы."
   },
   "en": {
    "name": "Bridge",
    "desc": "One lies back and lifts their hips, the other kneels facing them.",
    "steps": [
     "The partner below bends their knees, feet flat.",
     "They slowly lift their hips.",
     "The kneeling partner supports their waist."
    ],
    "tip": "A pillow under the hips saves effort."
   }
  }
 },
 {
  "num": 28,
  "level": "intermediate",
  "place": "bedroom",
  "mood": "rhythmic",
  "effort": "medium",
  "premium": true,
  "active": true,
  "rot": 0,
  "image": "/positions/p28.svg",
  "tr": {
   "uz": {
    "name": "Yo'lbars",
    "desc": "Biringiz to'rt oyoqlab turadi, ikkinchingiz orqasida tizzalaydi.",
    "steps": [
     "Yumshoq yuzada to'rt oyoqlab turing.",
     "Sherigingiz orqangizda tizzalaydi.",
     "Uni belidan ushlab, tempni birga tanlang."
    ],
    "tip": "Qo'llar charchasa, tirsaklarga yoki yostiqqa tayaning."
   },
   "ru": {
    "name": "Тигр",
    "desc": "Один стоит на четвереньках, второй на коленях сзади.",
    "steps": [
     "Встаньте на четвереньки на мягком.",
     "Партнёр встаёт на колени сзади.",
     "Он держит за талию, темп выбирайте вместе."
    ],
    "tip": "Устанут руки — опуститесь на локти или подушку."
   },
   "en": {
    "name": "Tiger",
    "desc": "One is on all fours, the other kneels behind them.",
    "steps": [
     "Get on all fours on something soft.",
     "Your partner kneels behind you.",
     "They hold your waist; choose the pace together."
    ],
    "tip": "If your arms tire, drop to your elbows or a pillow."
   }
  }
 },
 {
  "num": 29,
  "level": "intermediate",
  "place": "bedroom",
  "mood": "rhythmic",
  "effort": "medium",
  "premium": true,
  "active": true,
  "rot": 0,
  "image": "/positions/p29.svg",
  "tr": {
   "uz": {
    "name": "Kapalak",
    "desc": "Biringiz chalqancha yotib, oyoqlarini tizzalagan sherigining yelkasiga qo'yadi.",
    "steps": [
     "Pastdagi sherik chalqancha yotadi.",
     "Ikkinchingiz qarshisida tizzalab turadi.",
     "Oyoqlarni sekin uning yelkasiga qo'ying."
    ],
    "tip": "Cho'zilish qiyin bo'lsa, oyoqlarni pastroq, ko'kragiga qo'ying."
   },
   "ru": {
    "name": "Бабочка",
    "desc": "Один лежит на спине, ноги на плечах партнёра, который стоит на коленях.",
    "steps": [
     "Нижний партнёр ложится на спину.",
     "Второй встаёт на колени напротив.",
     "Медленно положите ноги ему на плечи."
    ],
    "tip": "Если тяжело тянуться, опустите ноги ниже, на грудь."
   },
   "en": {
    "name": "Butterfly",
    "desc": "One lies back with legs resting on the shoulders of their kneeling partner.",
    "steps": [
     "The partner below lies on their back.",
     "The other kneels facing them.",
     "Slowly rest the legs on their shoulders."
    ],
    "tip": "If the stretch is too much, rest the legs lower, on their chest."
   }
  }
 },
 {
  "num": 30,
  "level": "intermediate",
  "place": "quiet",
  "mood": "playful",
  "effort": "medium",
  "premium": true,
  "active": true,
  "rot": 0,
  "image": "/positions/p30.svg",
  "tr": {
   "uz": {
    "name": "Arg'imchoq",
    "desc": "Biringiz stulda o'tiradi, ikkinchingiz unga orqa o'girib tizzasiga o'tiradi.",
    "steps": [
     "Mustahkam stulga o'tiring.",
     "Sherigingiz orqasini ko'kragingizga berib o'tiradi.",
     "Uni belidan quchoqlab, sekin chayqaling."
    ],
    "tip": "Oyoqlar yerga tegib tursa, muvozanat oson."
   },
   "ru": {
    "name": "Качели",
    "desc": "Один сидит на стуле, второй садится к нему на колени спиной.",
    "steps": [
     "Сядьте на устойчивый стул.",
     "Партнёр садится спиной к вашей груди.",
     "Обнимите за талию и мягко покачивайтесь."
    ],
    "tip": "Ноги на полу помогают держать равновесие."
   },
   "en": {
    "name": "Swing",
    "desc": "One sits on a chair, the other sits on their lap facing away.",
    "steps": [
     "Sit on a sturdy chair.",
     "Your partner sits back against your chest.",
     "Hold their waist and rock gently."
    ],
    "tip": "Feet on the floor keep you balanced."
   }
  }
 },
 {
  "num": 31,
  "level": "intermediate",
  "place": "travel",
  "mood": "romantic",
  "effort": "low",
  "premium": true,
  "active": true,
  "rot": 0,
  "image": "/positions/p31.svg",
  "tr": {
   "uz": {
    "name": "Mehmonxona",
    "desc": "Kresloda biringiz ikkinchisining tizzasiga yonlama o'tiradi. Sayohat kechalari uchun.",
    "steps": [
     "Biringiz kresloga o'tiradi.",
     "Ikkinchingiz yonlama tizzasiga o'tirib, oyoqlarini suyanchiqqa qo'yadi.",
     "Bosh yelkada, kunni eslang."
    ],
    "tip": "Yangi joy yangi kayfiyat beradi: telefonsiz bir soat ajrating."
   },
   "ru": {
    "name": "Отель",
    "desc": "В кресле один сидит боком на коленях у другого. Для вечеров в поездке.",
    "steps": [
     "Один садится в кресло.",
     "Второй садится боком, ноги на подлокотнике.",
     "Голова на плече — вспомните прошедший день."
    ],
    "tip": "Новое место — новое настроение: выделите час без телефонов."
   },
   "en": {
    "name": "Hotel",
    "desc": "In an armchair, one sits sideways on the other's lap. For nights away.",
    "steps": [
     "One sits in the armchair.",
     "The other sits sideways, legs over the armrest.",
     "Head on shoulder, talk about the day."
    ],
    "tip": "A new place sets a new mood: take an hour without phones."
   }
  }
 },
 {
  "num": 32,
  "level": "intermediate",
  "place": "bath",
  "mood": "calm",
  "effort": "low",
  "premium": true,
  "active": true,
  "rot": 0,
  "image": "/positions/p32.svg",
  "tr": {
   "uz": {
    "name": "Vanna",
    "desc": "Iliq vannada biringiz ikkinchisining bag'riga suyanib o'tiradi.",
    "steps": [
     "Vannani iliq (issiq emas) suv bilan to'ldiring.",
     "Biringiz orqaga suyanib o'tiradi, ikkinchingiz oldiga o'tiradi.",
     "Quchoqlab, sokin dam oling."
    ],
    "tip": "Sirpanmaydigan gilamcha qo'ying va suvni juda issiq qilmang."
   },
   "ru": {
    "name": "Ванна",
    "desc": "В тёплой ванне один сидит, прислонившись к другому.",
    "steps": [
     "Наполните ванну тёплой (не горячей) водой.",
     "Один садится, второй — перед ним, спиной.",
     "Обнимитесь и спокойно отдохните."
    ],
    "tip": "Положите нескользящий коврик и не делайте воду слишком горячей."
   },
   "en": {
    "name": "Bath",
    "desc": "In a warm bath, one sits leaning back against the other.",
    "steps": [
     "Fill the tub with warm, not hot, water.",
     "One sits back, the other sits in front.",
     "Hold each other and relax."
    ],
    "tip": "Use a non-slip mat and keep the water from getting too hot."
   }
  }
 },
 {
  "num": 33,
  "level": "intermediate",
  "place": "bath",
  "mood": "romantic",
  "effort": "medium",
  "premium": true,
  "active": true,
  "rot": 0,
  "image": "/positions/p33.svg",
  "tr": {
   "uz": {
    "name": "Dush",
    "desc": "Dush ostida biringiz ikkinchisini orqadan quchoqlaydi.",
    "steps": [
     "Suv haroratini birga tanlang.",
     "Biringiz orqadan quchoqlaydi.",
     "Bir-biringizning yelkasini silang."
    ],
    "tip": "Polga sirpanmaydigan gilamcha qo'ying, devordagi tutqichdan foydalaning."
   },
   "ru": {
    "name": "Душ",
    "desc": "Под душем один обнимает другого сзади.",
    "steps": [
     "Вместе выберите температуру воды.",
     "Один обнимает сзади.",
     "Погладьте друг другу плечи."
    ],
    "tip": "Положите нескользящий коврик, держитесь за поручень."
   },
   "en": {
    "name": "Shower",
    "desc": "Under the shower, one holds the other from behind.",
    "steps": [
     "Choose the water temperature together.",
     "One holds the other from behind.",
     "Rub each other's shoulders."
    ],
    "tip": "Use a non-slip mat and a grab bar."
   }
  }
 },
 {
  "num": 34,
  "level": "intermediate",
  "place": "bedroom",
  "mood": "rhythmic",
  "effort": "medium",
  "premium": true,
  "active": true,
  "rot": 0,
  "image": "/positions/p34.svg",
  "tr": {
   "uz": {
    "name": "Qaldirg'och",
    "desc": "Biringiz qorni bilan yotadi, ikkinchingiz ustida qo'llariga tayanib yotadi.",
    "steps": [
     "Pastdagi sherik qorni bilan qulay yotadi.",
     "Ustdagi sherik og'irligini qo'llariga tashlaydi.",
     "Qulaymi, deb so'rab, tempni moslang."
    ],
    "tip": "Pastdagining qorni ostiga yupqa yostiq qo'ying."
   },
   "ru": {
    "name": "Ласточка",
    "desc": "Один лежит на животе, второй сверху, опираясь на руки.",
    "steps": [
     "Нижний ложится на живот.",
     "Верхний переносит вес на руки.",
     "Спросите, удобно ли, и подстройте темп."
    ],
    "tip": "Подложите тонкую подушку под живот нижнего."
   },
   "en": {
    "name": "Swallow",
    "desc": "One lies on their front, the other lies over them, propped on their arms.",
    "steps": [
     "The partner below lies on their front.",
     "The one on top keeps weight on their arms.",
     "Ask if it feels good and adjust the pace."
    ],
    "tip": "A thin pillow under the lower partner's hips helps."
   }
  }
 },
 {
  "num": 35,
  "level": "intermediate",
  "place": "bedroom",
  "mood": "calm",
  "effort": "medium",
  "premium": true,
  "active": true,
  "rot": 0,
  "image": "/positions/p35.svg",
  "tr": {
   "uz": {
    "name": "Yonbosh",
    "desc": "Biringiz yonboshlab yotadi, ikkinchingiz uning orqasida tizzalaydi.",
    "steps": [
     "Biringiz yonboshlab, tizzalarini bukib yotadi.",
     "Sherigingiz orqangizda tizzalaydi.",
     "Qo'lini sonningizga qo'yib, sekin harakatlanadi."
    ],
    "tip": "Pastdagi sherik uchun bel og'rig'i bo'lsa, eng qulay holatlardan biri."
   },
   "ru": {
    "name": "На боку",
    "desc": "Один лежит на боку, второй стоит на коленях сзади.",
    "steps": [
     "Один ложится на бок, согнув колени.",
     "Партнёр встаёт на колени сзади.",
     "Кладёт руку на бедро и двигается медленно."
    ],
    "tip": "Одно из самых удобных положений при боли в спине."
   },
   "en": {
    "name": "Side kneel",
    "desc": "One lies on their side, the other kneels behind them.",
    "steps": [
     "One lies on their side, knees bent.",
     "The partner kneels behind.",
     "They rest a hand on the hip and move slowly."
    ],
    "tip": "One of the easiest positions if there's back pain."
   }
  }
 },
 {
  "num": 36,
  "level": "advanced",
  "place": "quiet",
  "mood": "playful",
  "effort": "high",
  "premium": true,
  "active": true,
  "rot": 0,
  "image": "/positions/p36.svg",
  "tr": {
   "uz": {
    "name": "Akrobat",
    "desc": "Biringiz tik turib, ikkinchisini ko'taradi; u oyoqlarini beliga o'raydi. Kuch talab qiladi.",
    "steps": [
     "Pastdagi sherik oyoqlarini keng qo'yib turadi.",
     "Ikkinchingiz bo'ynidan quchoqlab, oyoqlarini beliga o'raydi.",
     "Qisqa vaqt turing, keyin karavotga o'ting."
    ],
    "tip": "Devor yoki stol yonida qiling, belni ehtiyot qiling."
   },
   "ru": {
    "name": "Акробат",
    "desc": "Один стоит и поднимает другого, тот обвивает ногами его талию. Требует сил.",
    "steps": [
     "Нижний ставит ноги широко.",
     "Второй обнимает за шею и обвивает ногами талию.",
     "Постойте недолго, затем переходите на кровать."
    ],
    "tip": "Делайте рядом со стеной или столом, берегите спину."
   },
   "en": {
    "name": "Acrobat",
    "desc": "One stands and lifts the other, who wraps their legs around their waist. Takes strength.",
    "steps": [
     "The standing partner plants feet wide.",
     "The other holds their neck and wraps legs around their waist.",
     "Stay briefly, then move to the bed."
    ],
    "tip": "Do it near a wall or table and protect your back."
   }
  }
 },
 {
  "num": 37,
  "level": "advanced",
  "place": "quiet",
  "mood": "rhythmic",
  "effort": "high",
  "premium": true,
  "active": true,
  "rot": 0,
  "image": "/positions/p37.svg",
  "tr": {
   "uz": {
    "name": "Stol",
    "desc": "Biringiz stol chetida o'tiradi, ikkinchingiz uning qarshisida tik turadi.",
    "steps": [
     "Mustahkam, qimirlamaydigan stol tanlang.",
     "Biringiz chetiga o'tirib, oyoqlarini sherigining beliga o'raydi.",
     "Turgan sherik uni belidan ushlab turadi."
    ],
    "tip": "Stol ustiga adyol yoki sochiq to'shang."
   },
   "ru": {
    "name": "Стол",
    "desc": "Один сидит на краю стола, второй стоит перед ним.",
    "steps": [
     "Выберите прочный, устойчивый стол.",
     "Один садится на край и обвивает ногами партнёра.",
     "Стоящий держит его за талию."
    ],
    "tip": "Постелите на стол плед или полотенце."
   },
   "en": {
    "name": "Table",
    "desc": "One sits on the edge of a table, the other stands facing them.",
    "steps": [
     "Pick a sturdy table that won't move.",
     "One sits on the edge and wraps legs around the other.",
     "The standing partner holds their waist."
    ],
    "tip": "Lay a blanket or towel on the table."
   }
  }
 },
 {
  "num": 38,
  "level": "advanced",
  "place": "quiet",
  "mood": "rhythmic",
  "effort": "high",
  "premium": true,
  "active": true,
  "rot": 0,
  "image": "/positions/p38.svg",
  "tr": {
   "uz": {
    "name": "Soya",
    "desc": "Biringiz devorga qarab qo'llarini tiraydi, ikkinchingiz orqasida turadi.",
    "steps": [
     "Devorga qarab turing, qo'llarni devorga tiring.",
     "Sherigingiz orqangizda turadi.",
     "U belingizdan ushlab, tempni birga tanlaysiz."
    ],
    "tip": "Bo'y farqi bo'lsa, past turgan sherik kichik zinaga tursin."
   },
   "ru": {
    "name": "Тень",
    "desc": "Один стоит лицом к стене, упираясь руками, второй сзади.",
    "steps": [
     "Встаньте лицом к стене, упритесь руками.",
     "Партнёр встаёт сзади.",
     "Он держит за талию, темп выбирайте вместе."
    ],
    "tip": "При разнице в росте пусть один встанет на ступеньку."
   },
   "en": {
    "name": "Shadow",
    "desc": "One faces a wall with hands on it, the other stands behind.",
    "steps": [
     "Face the wall with your hands on it.",
     "Your partner stands behind you.",
     "They hold your waist; choose the pace together."
    ],
    "tip": "If heights differ, the shorter partner can stand on a step."
   }
  }
 },
 {
  "num": 39,
  "level": "advanced",
  "place": "bedroom",
  "mood": "rhythmic",
  "effort": "high",
  "premium": true,
  "active": true,
  "rot": 0,
  "image": "/positions/p39.svg",
  "tr": {
   "uz": {
    "name": "Yoy",
    "desc": "Biringiz oldinga egilib, qo'llarini karavotga tiraydi, ikkinchingiz orqasida turadi.",
    "steps": [
     "Karavot oldida turing, qo'llarni unga tiring.",
     "Sherigingiz orqangizda turadi.",
     "Belidan ushlab, sekin boshlang."
    ],
    "tip": "Qo'llar charchasa, tirsaklarga tushing."
   },
   "ru": {
    "name": "Лук",
    "desc": "Один наклоняется вперёд, упираясь руками в кровать, второй стоит сзади.",
    "steps": [
     "Встаньте у кровати и упритесь в неё руками.",
     "Партнёр встаёт сзади.",
     "Держась за талию, начните медленно."
    ],
    "tip": "Устанут руки — опуститесь на локти."
   },
   "en": {
    "name": "Bow",
    "desc": "One bends forward with hands on the bed, the other stands behind.",
    "steps": [
     "Stand by the bed and lean your hands on it.",
     "Your partner stands behind you.",
     "Holding your waist, start slowly."
    ],
    "tip": "If your arms tire, lower onto your elbows."
   }
  }
 },
 {
  "num": 40,
  "level": "advanced",
  "place": "bedroom",
  "mood": "rhythmic",
  "effort": "high",
  "premium": true,
  "active": true,
  "rot": 0,
  "image": "/positions/p40.svg",
  "tr": {
   "uz": {
    "name": "Ko'tarilish",
    "desc": "Biringiz tovonlariga o'tiradi, ikkinchingiz chalqancha yotib, belini uning sonlariga qo'yadi.",
    "steps": [
     "Biringiz tizzalab, tovonlariga o'tiradi.",
     "Ikkinchingiz chalqancha yotib, belini uning sonlariga ko'taradi.",
     "O'tirgan sherik belidan ushlab qo'llaydi."
    ],
    "tip": "Bel ostiga yostiq qo'ysangiz, kamroq kuch ketadi."
   },
   "ru": {
    "name": "Подъём",
    "desc": "Один сидит на пятках, второй лежит на спине, положив таз на его бёдра.",
    "steps": [
     "Один садится на пятки.",
     "Второй ложится на спину и кладёт таз ему на бёдра.",
     "Сидящий поддерживает за талию."
    ],
    "tip": "Подушка под поясницей облегчит задачу."
   },
   "en": {
    "name": "Rise",
    "desc": "One sits back on their heels, the other lies back with hips resting on their thighs.",
    "steps": [
     "One sits back on their heels.",
     "The other lies back and lifts their hips onto the thighs.",
     "The sitting partner supports the waist."
    ],
    "tip": "A pillow under the lower back makes it easier."
   }
  }
 },
 {
  "num": 41,
  "level": "advanced",
  "place": "bedroom",
  "mood": "playful",
  "effort": "high",
  "premium": true,
  "active": true,
  "rot": 0,
  "image": "/positions/p41.svg",
  "tr": {
   "uz": {
    "name": "Bambuk",
    "desc": "Biringiz yonboshlab yotib, bir oyog'ini tizzalagan sherigining yelkasiga qo'yadi.",
    "steps": [
     "Yonboshlab yoting.",
     "Sherigingiz tizzalab, oyog'ingizni yelkasiga oladi.",
     "Cho'zilishni sezib, qulay burchakni toping."
    ],
    "tip": "Oldin cho'zilish mashqi qiling, og'riq bo'lsa to'xtang."
   },
   "ru": {
    "name": "Бамбук",
    "desc": "Один лежит на боку, подняв одну ногу на плечо партнёра, который на коленях.",
    "steps": [
     "Лягте на бок.",
     "Партнёр на коленях кладёт вашу ногу себе на плечо.",
     "Почувствуйте растяжку и найдите удобный угол."
    ],
    "tip": "Сначала разомнитесь, при боли остановитесь."
   },
   "en": {
    "name": "Bamboo",
    "desc": "One lies on their side with one leg raised onto the kneeling partner's shoulder.",
    "steps": [
     "Lie on your side.",
     "Your kneeling partner rests your leg on their shoulder.",
     "Feel the stretch and find a comfortable angle."
    ],
    "tip": "Stretch first, and stop if anything hurts."
   }
  }
 },
 {
  "num": 42,
  "level": "advanced",
  "place": "quiet",
  "mood": "playful",
  "effort": "high",
  "premium": true,
  "active": true,
  "rot": 0,
  "image": "/positions/p42.svg",
  "tr": {
   "uz": {
    "name": "Mayin to'lqin",
    "desc": "Biringiz stulda o'tiradi, ikkinchingiz tizzasiga yuzma-yuz o'tirib, qo'llarini yerga tirab orqaga egiladi.",
    "steps": [
     "Mustahkam stulga o'tiring.",
     "Sherigingiz yuzma-yuz tizzangizga o'tiradi.",
     "U sekin orqaga egiladi, siz belidan mahkam ushlaysiz."
    ],
    "tip": "Bosh aylansa, darhol tik o'tiring."
   },
   "ru": {
    "name": "Мягкая волна",
    "desc": "Один сидит на стуле, второй на нём лицом и откидывается назад, упираясь руками в пол.",
    "steps": [
     "Сядьте на устойчивый стул.",
     "Партнёр садится к вам лицом.",
     "Он медленно откидывается назад, вы крепко держите за талию."
    ],
    "tip": "Если закружится голова, сразу выпрямитесь."
   },
   "en": {
    "name": "Lean back",
    "desc": "One sits on a chair, the other sits facing them and leans back with hands to the floor.",
    "steps": [
     "Sit on a sturdy chair.",
     "Your partner sits facing you.",
     "They slowly lean back while you hold their waist firmly."
    ],
    "tip": "If you feel dizzy, sit up right away."
   }
  }
 },
 {
  "num": 43,
  "level": "advanced",
  "place": "bedroom",
  "mood": "playful",
  "effort": "high",
  "premium": true,
  "active": true,
  "rot": 0,
  "image": "/positions/p43.svg",
  "tr": {
   "uz": {
    "name": "Shoxlar",
    "desc": "Biringiz chalqancha yotadi, ikkinchingiz ustida teskari o'tirib, oldinga egiladi.",
    "steps": [
     "Pastdagi sherik oyoqlarini cho'zib yotadi.",
     "Yetakchi teskari o'tirib, qo'llarini uning boldirlariga qo'yadi.",
     "Oldinga egilib, tempni boshqaring."
    ],
    "tip": "Ko'z aloqasi yo'q, shuning uchun gaplashib turing."
   },
   "ru": {
    "name": "Ветви",
    "desc": "Один лежит на спине, второй сидит сверху спиной к нему и наклоняется вперёд.",
    "steps": [
     "Нижний лежит, вытянув ноги.",
     "Ведущий садится спиной и опирается на его голени.",
     "Наклонитесь вперёд и задавайте темп."
    ],
    "tip": "Нет зрительного контакта — говорите."
   },
   "en": {
    "name": "Branches",
    "desc": "One lies back, the other sits on top facing away and leans forward.",
    "steps": [
     "The partner below lies with legs straight.",
     "The leader sits facing away, hands on their shins.",
     "Lean forward and set the pace."
    ],
    "tip": "There's no eye contact, so keep talking."
   }
  }
 },
 {
  "num": 44,
  "level": "advanced",
  "place": "travel",
  "mood": "playful",
  "effort": "high",
  "premium": true,
  "active": true,
  "rot": 0,
  "image": "/positions/p44.svg",
  "tr": {
   "uz": {
    "name": "Zina",
    "desc": "Biringiz bir oyog'ini zinaga qo'yib turadi, ikkinchingiz orqasida turadi.",
    "steps": [
     "Past, mustahkam zina yoki kursicha toping.",
     "Bir oyog'ingizni unga qo'ying.",
     "Sherigingiz orqadan quchoqlab, muvozanatni ushlaydi."
    ],
    "tip": "Bo'y farqini tenglashtirishning oson usuli."
   },
   "ru": {
    "name": "Ступенька",
    "desc": "Один ставит ногу на ступеньку, второй стоит сзади.",
    "steps": [
     "Найдите низкую устойчивую ступеньку или табурет.",
     "Поставьте на неё одну ногу.",
     "Партнёр обнимает сзади и держит равновесие."
    ],
    "tip": "Простой способ сгладить разницу в росте."
   },
   "en": {
    "name": "Step",
    "desc": "One stands with a foot on a step, the other stands behind.",
    "steps": [
     "Find a low, sturdy step or stool.",
     "Put one foot up on it.",
     "Your partner holds you from behind for balance."
    ],
    "tip": "An easy way to even out a height difference."
   }
  }
 },
 {
  "num": 45,
  "level": "special",
  "place": "bedroom",
  "mood": "romantic",
  "effort": "low",
  "premium": true,
  "active": true,
  "rot": 0,
  "image": "/positions/p45.svg",
  "event": "Yangi yil",
  "tr": {
   "uz": {
    "name": "Yulduzli tun",
    "desc": "Boshlaringiz bir-biriga tegib, qarama-qarshi yo'nalishda yotasiz va qo'l ushlashasiz. Yangi yil kechasi uchun.",
    "steps": [
     "Gilam yoki karavotga, boshlar bir-biriga tegadigan qilib yoting.",
     "Qo'llaringizni ushlang.",
     "Kelgusi yil uchun bitta orzuingizni ayting."
    ],
    "tip": "Shiftga yulduzli chiroq qo'ysangiz, kayfiyat yanada yaxshi."
   },
   "ru": {
    "name": "Звёздная ночь",
    "desc": "Лёжа головами друг к другу, в разные стороны, держась за руки. Для новогодней ночи.",
    "steps": [
     "Лягте так, чтобы головы касались.",
     "Возьмитесь за руки.",
     "Расскажите друг другу одно желание на новый год."
    ],
    "tip": "Гирлянда-звёзды на потолке добавит настроения."
   },
   "en": {
    "name": "Starry night",
    "desc": "Lying head to head in opposite directions, holding hands. For New Year's Eve.",
    "steps": [
     "Lie down so your heads touch.",
     "Hold hands.",
     "Share one wish for the coming year."
    ],
    "tip": "Star lights on the ceiling add to the mood."
   }
  }
 },
 {
  "num": 46,
  "level": "special",
  "place": "quiet",
  "mood": "playful",
  "effort": "medium",
  "premium": true,
  "active": true,
  "rot": 0,
  "image": "/positions/p46.svg",
  "event": "8-mart",
  "tr": {
   "uz": {
    "name": "Bahor",
    "desc": "Biringiz ikkinchisini orqasida ko'tarib yuradi. 8-mart uchun o'yinqaroq quchoq.",
    "steps": [
     "Pastdagi sherik biroz egiladi.",
     "Ikkinchingiz orqasiga chiqib, bo'ynidan quchoqlaydi.",
     "Xonani aylanib, kulib oling."
    ],
    "tip": "Bel og'risa, buni qilmang. Yumshoq gilam ustida bo'ling."
   },
   "ru": {
    "name": "Весна",
    "desc": "Один несёт другого на спине. Игривое объятие к 8 марта.",
    "steps": [
     "Нижний чуть наклоняется.",
     "Второй забирается на спину и обнимает за шею.",
     "Пройдитесь по комнате и посмейтесь."
    ],
    "tip": "При боли в спине лучше не делать. Будьте над мягким ковром."
   },
   "en": {
    "name": "Spring",
    "desc": "One carries the other on their back. A playful hug for March 8.",
    "steps": [
     "The carrying partner bends a little.",
     "The other climbs on and hugs their neck.",
     "Walk around the room and laugh."
    ],
    "tip": "Skip it if you have back pain, and stay over a soft rug."
   }
  }
 },
 {
  "num": 47,
  "level": "intermediate",
  "place": "bedroom",
  "mood": "romantic",
  "effort": "medium",
  "premium": true,
  "active": true,
  "rot": 0,
  "image": "/positions/p47.svg",
  "tr": {
   "uz": {
    "name": "Qisqich",
    "desc": "Biringiz o'tiradi, ikkinchingiz chalqancha yotib, oyoqlarini uning beliga o'raydi.",
    "steps": [
     "Biringiz oyoqlarini cho'zib o'tiradi.",
     "Ikkinchingiz chalqancha yotib, oyoqlarini uning beliga o'raydi.",
     "O'tirgan sherik uni sonidan ushlab turadi."
    ],
    "tip": "Pastdagining boshi ostiga yostiq qo'ying."
   },
   "ru": {
    "name": "Объятие ногами",
    "desc": "Один сидит, второй лежит на спине и обвивает его ногами за талию.",
    "steps": [
     "Один садится, вытянув ноги.",
     "Второй ложится на спину и обвивает его ногами.",
     "Сидящий держит его за бёдра."
    ],
    "tip": "Подложите подушку под голову лежащего."
   },
   "en": {
    "name": "Clasp",
    "desc": "One sits up, the other lies back and wraps their legs around their waist.",
    "steps": [
     "One sits with legs stretched out.",
     "The other lies back and wraps their legs around the sitter.",
     "The sitting partner holds their hips."
    ],
    "tip": "Put a pillow under the lying partner's head."
   }
  }
 },
 {
  "num": 48,
  "level": "intermediate",
  "place": "bedroom",
  "mood": "playful",
  "effort": "medium",
  "premium": true,
  "active": true,
  "rot": 0,
  "image": "/positions/p48.svg",
  "tr": {
   "uz": {
    "name": "Mayatnik",
    "desc": "Biringiz karavot chetida o'tiradi, ikkinchingiz unga orqa o'girib tizzasiga o'tiradi, oyoqlari yerda.",
    "steps": [
     "Karavot chetiga o'tiring.",
     "Sherigingiz orqa o'girib tizzangizga o'tiradi.",
     "U oyoqlari bilan tempni boshqaradi, siz belidan quchoqlaysiz."
    ],
    "tip": "Oyoqlar yerga to'liq tegishi uchun karavot balandligi mos bo'lsin."
   },
   "ru": {
    "name": "Маятник",
    "desc": "Один сидит на краю кровати, второй садится спиной к нему, ноги на полу.",
    "steps": [
     "Сядьте на край кровати.",
     "Партнёр садится к вам на колени спиной.",
     "Он задаёт темп ногами, вы обнимаете за талию."
    ],
    "tip": "Высота кровати должна позволять ставить стопы на пол."
   },
   "en": {
    "name": "Pendulum",
    "desc": "One sits on the bed edge, the other sits on their lap facing away, feet on the floor.",
    "steps": [
     "Sit on the bed edge.",
     "Your partner sits on your lap facing away.",
     "They set the pace with their feet; you hold their waist."
    ],
    "tip": "The bed should be low enough for feet to rest flat."
   }
  }
 },
 {
  "num": 49,
  "level": "beginner",
  "place": "bedroom",
  "mood": "calm",
  "effort": "low",
  "premium": false,
  "active": true,
  "rot": 0,
  "image": "/positions/p49.svg",
  "tr": {
   "uz": {
    "name": "Kitob",
    "desc": "Biringiz suyanchiqqa suyanib o'tiradi, ikkinchingiz boshini uning soniga qo'yib yotadi.",
    "steps": [
     "Suyanchiqqa yostiq qo'yib o'tiring.",
     "Sherigingiz yonboshlab, boshini soningizga qo'yadi.",
     "Sochini silab, kitob o'qing yoki gaplashing."
    ],
    "tip": "Bir-biringizga ovoz chiqarib kitob o'qish ajoyib odat."
   },
   "ru": {
    "name": "Книга",
    "desc": "Один сидит у изголовья, второй лежит, положив голову ему на бедро.",
    "steps": [
     "Сядьте, подложив подушку к изголовью.",
     "Партнёр ложится на бок, голова на вашем бедре.",
     "Гладьте волосы, читайте или разговаривайте."
    ],
    "tip": "Читать друг другу вслух — прекрасная привычка."
   },
   "en": {
    "name": "Storybook",
    "desc": "One sits against the headboard, the other lies with their head on their thigh.",
    "steps": [
     "Sit with a pillow against the headboard.",
     "Your partner lies on their side, head on your thigh.",
     "Stroke their hair, read aloud or just talk."
    ],
    "tip": "Reading aloud to each other is a lovely habit."
   }
  }
 },
 {
  "num": 50,
  "level": "advanced",
  "place": "bedroom",
  "mood": "romantic",
  "effort": "high",
  "premium": true,
  "active": true,
  "rot": 0,
  "image": "/positions/p50.svg",
  "tr": {
   "uz": {
    "name": "Qoya",
    "desc": "Biringiz tovonlariga o'tiradi, ikkinchingiz tizzasiga yuzma-yuz o'tirib, qo'llariga tayanib orqaga egiladi.",
    "steps": [
     "Biringiz tizzalab, tovonlariga o'tiradi.",
     "Ikkinchingiz yuzma-yuz o'tirib, oyoqlarini beliga o'raydi.",
     "Qo'llariga tayanib orqaga egiladi, pastdagi belidan ushlaydi."
    ],
    "tip": "Tizzalar tolsa, chordonaga o'ting."
   },
   "ru": {
    "name": "Скала",
    "desc": "Один сидит на пятках, второй на нём лицом и откидывается назад на руки.",
    "steps": [
     "Один садится на пятки.",
     "Второй садится лицом и обвивает его ногами.",
     "Откидывается на руки, нижний держит за талию."
    ],
    "tip": "Устанут колени — сядьте по-турецки."
   },
   "en": {
    "name": "Rock",
    "desc": "One sits back on their heels, the other sits facing them and leans back on their hands.",
    "steps": [
     "One sits back on their heels.",
     "The other sits facing them, legs around their waist.",
     "They lean back on their hands while the other holds their waist."
    ],
    "tip": "If knees tire, switch to sitting cross-legged."
   }
  }
 }
];
