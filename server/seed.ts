// Namuna ma'lumotlar. Hamma matn intim bo'lmagan (non-explicit), munosabat va salomatlik yo'nalishida.
// Admin paneldan tahrirlanadi.
import type { Article, Effort, Lang, Level, Mood, Place, Position, PositionText, Section } from '../shared/types';

type Tri = Record<Lang, string>;

const STEPS: Record<Mood, Record<Lang, string[]>> = {
  romantic: {
    uz: ["Xonani iliq va sokin qiling, telefonlarni chetga qo'ying.", "Bir-biringizga qarab, shoshilmasdan yaqinlashing.", "Ritmni birga toping va bir-biringizdan qulayligini so'rang."],
    ru: ['Сделайте комнату тёплой и тихой, отложите телефоны.', 'Повернитесь друг к другу и не спешите.', 'Найдите общий ритм и спрашивайте, удобно ли партнёру.'],
    en: ['Make the room warm and quiet, put phones away.', 'Face each other and take your time.', 'Find a shared rhythm and check in on comfort.'],
  },
  playful: {
    uz: ["Kayfiyatni hazil va tabassum bilan boshlang.", "Kim boshqarishini navbat bilan almashtiring.", "Nima yoqqanini ochiq ayting, kulishdan uyalmang."],
    ru: ['Начните с шутки и улыбки.', 'По очереди меняйтесь, кто ведёт.', 'Открыто говорите, что нравится, и не стесняйтесь смеяться.'],
    en: ['Start with a joke and a smile.', 'Take turns deciding who leads.', 'Say openly what you enjoy, and laugh freely.'],
  },
  rhythmic: {
    uz: ["Qulay holatni toping, kerak bo'lsa yostiq qo'ying.", "Sekin boshlang va tempni birga oshiring.", "Charchasangiz to'xtab, nafasingizni rostlang."],
    ru: ['Найдите удобное положение, при необходимости подложите подушку.', 'Начните медленно и вместе меняйте темп.', 'Устали — остановитесь и переведите дыхание.'],
    en: ['Find a comfortable setup, add a pillow if needed.', 'Start slowly and change the pace together.', 'Pause to catch your breath whenever you need.'],
  },
  calm: {
    uz: ["Yorug'likni pasaytiring, yoqimli musiqa qo'ying.", "Bir-biringizni quchoqlab, nafasni moslang.", "Gaplashing: bugun nimani his qildingiz?"],
    ru: ['Приглушите свет, включите приятную музыку.', 'Обнимитесь и синхронизируйте дыхание.', 'Поговорите: что вы сегодня чувствовали?'],
    en: ['Dim the lights and put on soft music.', 'Hold each other and match your breathing.', 'Talk: how did today feel for you?'],
  },
};

const TIPS: Record<Effort, Tri> = {
  low: { uz: "yostiq qo'shsangiz bel uchun qulayroq bo'ladi.", ru: 'подушка под спину сделает положение удобнее.', en: 'a pillow under the back makes it more comfortable.' },
  medium: { uz: "oldindan bir-biringizga nima yoqishini so'rab oling.", ru: 'заранее спросите друг друга, что нравится.', en: 'ask each other beforehand what feels good.' },
  high: { uz: "charchoq sezilsa, oddiyroq holatga o'ting. Asosiysi qulaylik.", ru: 'если устали, перейдите к более простому варианту. Главное — комфорт.', en: 'if it gets tiring, switch to something simpler. Comfort comes first.' },
};

interface P { level: Level; place: Place; mood: Mood; effort: Effort; rot: number; name: Tri; desc: Tri; event?: string }

const POS: P[] = [
  // Boshlang'ich (bepul)
  { level: 'beginner', place: 'bedroom', mood: 'romantic', effort: 'low', rot: -20, name: { uz: 'Oy nuri', ru: 'Лунный свет', en: 'Moonlight' }, desc: { uz: "Ko'zma-ko'z, shoshilmasdan bo'ladigan yaqinlik. Bir-biringizni his qilish va suhbatlashish uchun eng qulay holat.", ru: 'Неспешная близость лицом к лицу. Самое удобное положение, чтобы чувствовать друг друга и разговаривать.', en: 'Slow, face-to-face closeness. The easiest way to feel each other and keep talking.' } },
  { level: 'beginner', place: 'bedroom', mood: 'calm', effort: 'low', rot: 30, name: { uz: 'Yonma-yon', ru: 'Бок о бок', en: 'Side by side' }, desc: { uz: "Yonboshlab, biri ikkinchisini orqadan quchoqlagan holat. Charchagan kechalar uchun.", ru: 'Лёжа на боку, один обнимает другого со спины. Для уставших вечеров.', en: 'Lying on your sides, one holding the other from behind. For tired evenings.' } },
  { level: 'beginner', place: 'quiet', mood: 'romantic', effort: 'low', rot: -45, name: { uz: 'Quchoq', ru: 'Объятие', en: 'Embrace' }, desc: { uz: "O'tirgan holda bir-biringizni mahkam quchoqlash. Ishonch va iliqlik hissi.", ru: 'Сидя, крепко обнимите друг друга. Чувство доверия и тепла.', en: 'Sitting and holding each other close. Pure trust and warmth.' } },
  { level: 'beginner', place: 'bedroom', mood: 'calm', effort: 'low', rot: 70, name: { uz: 'Sokin tong', ru: 'Тихое утро', en: 'Quiet morning' }, desc: { uz: "Ertalabki dangasa yaqinlik: hech qayoqqa shoshilmaysiz.", ru: 'Ленивая утренняя близость: никуда не нужно спешить.', en: 'Lazy morning closeness with nowhere to rush.' } },
  { level: 'beginner', place: 'bedroom', mood: 'calm', effort: 'low', rot: 10, name: { uz: 'Bulut', ru: 'Облако', en: 'Cloud' }, desc: { uz: "Ko'p yostiqlar bilan yumshoq va qulay holat. Belga yuk tushmaydi.", ru: 'Мягкое положение с большим количеством подушек. Без нагрузки на спину.', en: 'A soft setup with lots of pillows. Easy on the back.' } },
  { level: 'beginner', place: 'quiet', mood: 'romantic', effort: 'low', rot: -70, name: { uz: 'Shabada', ru: 'Бриз', en: 'Breeze' }, desc: { uz: "Biringiz yetaklaydi, ikkinchingiz shunchaki dam oladi. Keyin almashasiz.", ru: 'Один ведёт, другой просто отдыхает. Потом меняетесь.', en: 'One leads while the other relaxes. Then you swap.' } },
  { level: 'beginner', place: 'bedroom', mood: 'romantic', effort: 'low', rot: 50, name: { uz: "Ko'zgu", ru: 'Зеркало', en: 'Mirror' }, desc: { uz: "Bir-biringizga qarab o'tirasiz va harakatlarni ko'zgudek takrorlaysiz.", ru: 'Сидите лицом друг к другу и повторяете движения, как в зеркале.', en: 'Sit facing each other and mirror each other’s moves.' } },
  { level: 'beginner', place: 'quiet', mood: 'calm', effort: 'low', rot: -5, name: { uz: 'Iliq kecha', ru: 'Тёплый вечер', en: 'Warm evening' }, desc: { uz: "Adyol ostida, sokin musiqa bilan. Suhbat va teginish.", ru: 'Под одеялом, с тихой музыкой. Разговор и прикосновения.', en: 'Under a blanket with soft music. Talking and touch.' } },
  // O'rta (Premium)
  { level: 'intermediate', place: 'bedroom', mood: 'rhythmic', effort: 'medium', rot: 95, name: { uz: "To'lqin", ru: 'Волна', en: 'Wave' }, desc: { uz: "Ritmli, to'lqinsimon harakatlar. Tempni birga boshqarasiz.", ru: 'Ритмичные, волнообразные движения. Темп задаёте вместе.', en: 'Rhythmic, wave-like movement. You set the pace together.' } },
  { level: 'intermediate', place: 'quiet', mood: 'playful', effort: 'medium', rot: -110, name: { uz: 'Raqs', ru: 'Танец', en: 'Dance' }, desc: { uz: "Sekin raqsdan boshlanadigan o'yinqaroq kecha.", ru: 'Игривый вечер, который начинается с медленного танца.', en: 'A playful evening that starts with a slow dance.' } },
  { level: 'intermediate', place: 'bedroom', mood: 'rhythmic', effort: 'medium', rot: -70, name: { uz: "Ko'prik", ru: 'Мост', en: 'Bridge' }, desc: { uz: "Biroz kuch talab qiladi. Oldindan cho'zilish mashqi foydali.", ru: 'Требует немного сил. Полезно заранее размяться.', en: 'Takes a little strength. A quick stretch beforehand helps.' } },
  { level: 'intermediate', place: 'travel', mood: 'playful', effort: 'medium', rot: 140, name: { uz: 'Yulduz', ru: 'Звезда', en: 'Star' }, desc: { uz: "Mehmonxona yoki sayohat kechasi uchun yangilik.", ru: 'Что-то новое для вечера в отеле или в поездке.', en: 'Something new for a hotel or travel night.' } },
  { level: 'intermediate', place: 'quiet', mood: 'calm', effort: 'medium', rot: 0, name: { uz: 'Lotus', ru: 'Лотос', en: 'Lotus' }, desc: { uz: "O'tirgan holda, nafasni moslab bo'ladigan chuqur yaqinlik.", ru: 'Глубокая близость сидя, с синхронным дыханием.', en: 'Deep, seated closeness with matched breathing.' } },
  { level: 'intermediate', place: 'bath', mood: 'romantic', effort: 'medium', rot: 160, name: { uz: 'Kamalak', ru: 'Радуга', en: 'Rainbow' }, desc: { uz: "Iliq vanna va shamlar bilan romantik kecha.", ru: 'Романтический вечер с тёплой ванной и свечами.', en: 'A romantic night with a warm bath and candles.' } },
  { level: 'intermediate', place: 'travel', mood: 'rhythmic', effort: 'medium', rot: -150, name: { uz: 'Shamol', ru: 'Ветер', en: 'Wind' }, desc: { uz: "Yangi joyda, yangi kayfiyatda. Tempni o'zgartirib turing.", ru: 'Новое место, новое настроение. Меняйте темп.', en: 'New place, new mood. Keep changing the pace.' } },
  { level: 'intermediate', place: 'bath', mood: 'calm', effort: 'medium', rot: 120, name: { uz: 'Daryo', ru: 'Река', en: 'River' }, desc: { uz: "Dushdan keyin, iliq va bo'shashgan holatda.", ru: 'После душа, в тепле и расслаблении.', en: 'After a shower, warm and relaxed.' } },
  // Tajribali (Premium)
  { level: 'advanced', place: 'bedroom', mood: 'playful', effort: 'high', rot: 200, name: { uz: 'Sirli kecha', ru: 'Таинственная ночь', en: 'Mystery night' }, desc: { uz: "Ko'zni bog'lab, faqat teginish va ovoz bilan. Ishonch o'yini.", ru: 'С завязанными глазами, только прикосновения и голос. Игра доверия.', en: 'Blindfolded, only touch and voice. A game of trust.' } },
  { level: 'advanced', place: 'bedroom', mood: 'rhythmic', effort: 'high', rot: -200, name: { uz: 'Olov', ru: 'Пламя', en: 'Flame' }, desc: { uz: "Energiya talab qiladi. Ikkovingiz ham dam olgan kunga saqlang.", ru: 'Требует энергии. Оставьте на день, когда оба отдохнули.', en: 'High energy. Save it for a day when you are both rested.' } },
  { level: 'advanced', place: 'travel', mood: 'playful', effort: 'high', rot: 230, name: { uz: "Tog'", ru: 'Гора', en: 'Mountain' }, desc: { uz: "Kuch va muvozanat kerak. Xavfsizlikni unutmang.", ru: 'Нужны сила и равновесие. Помните о безопасности.', en: 'Needs strength and balance. Keep it safe.' } },
  { level: 'advanced', place: 'bath', mood: 'rhythmic', effort: 'high', rot: -230, name: { uz: "Bo'ron", ru: 'Шторм', en: 'Storm' }, desc: { uz: "Tez temp va ehtiros. Sirpanmaydigan gilam qo'ying.", ru: 'Быстрый темп и страсть. Постелите нескользящий коврик.', en: 'Fast pace and passion. Use a non-slip mat.' } },
  { level: 'advanced', place: 'quiet', mood: 'romantic', effort: 'high', rot: 260, name: { uz: 'Orbita', ru: 'Орбита', en: 'Orbit' }, desc: { uz: "Bir-biringiz atrofida aylanib, holatni almashtirib turasiz.", ru: 'Вы плавно меняете положение, вращаясь друг вокруг друга.', en: 'You keep changing places, circling around each other.' } },
  { level: 'advanced', place: 'bedroom', mood: 'playful', effort: 'high', rot: -260, name: { uz: 'Kompas', ru: 'Компас', en: 'Compass' }, desc: { uz: "Har gal yo'nalishni sherigingiz tanlaydi.", ru: 'Каждый раз направление выбирает партнёр.', en: 'Each time, your partner picks the direction.' } },
  // Maxsus tadbir
  { level: 'special', place: 'quiet', mood: 'romantic', effort: 'medium', rot: 15, event: '14-fevral', name: { uz: 'Valentin', ru: 'Валентин', en: 'Valentine' }, desc: { uz: "Sevishganlar kuni uchun: kechki ovqat, xat va sokin kecha.", ru: 'Ко Дню влюблённых: ужин, письмо и тихий вечер.', en: 'For Valentine’s Day: dinner, a letter and a quiet night.' } },
  { level: 'special', place: 'travel', mood: 'romantic', effort: 'medium', rot: -15, event: '14-fevral', name: { uz: 'Yubiley', ru: 'Юбилей', en: 'Anniversary' }, desc: { uz: "To'y yilligingiz uchun: birinchi uchrashuvni eslang.", ru: 'К годовщине свадьбы: вспомните первое свидание.', en: 'For your anniversary: relive your first date.' } },
];

export function seedPositions(): Position[] {
  const now = new Date().toISOString();
  return POS.map((p, i) => {
    const tr = {} as Record<Lang, PositionText>;
    (['uz', 'ru', 'en'] as Lang[]).forEach(l => {
      tr[l] = { name: p.name[l], desc: p.desc[l], steps: STEPS[p.mood][l], tip: TIPS[p.effort][l] };
    });
    return {
      id: i + 1, num: i + 1, level: p.level, place: p.place, mood: p.mood, effort: p.effort,
      premium: p.level !== 'beginner', active: true, rot: p.rot, event: p.event, tr, createdAt: now,
    };
  });
}

interface A { section: Section; author: string; role: string; minutes: number; color: string; tr: Record<Lang, { title: string; sub: string; intro: string; sections: [string, string][] }> }

const ARTS: A[] = [
  {
    section: 'men', author: '[Shifokor ismi]', role: 'Urolog-androlog', minutes: 6, color: '#7FB8E8',
    tr: {
      uz: { title: 'Erkak salomatligi: qachon shifokorga borish kerak', sub: 'Urolog va androlog maslahatlari, oddiy tilda', intro: "Ko'p erkaklar muammoni yillar davomida e'tiborsiz qoldiradi. Aslida ko'p holatlar erta aniqlansa, oson hal bo'ladi. Quyida shifokorga murojaat qilish kerak bo'lgan belgilar.", sections: [['Belgilar 3 oydan ortiq davom etsa', "Vaqtinchalik charchoq normal holat. Lekin muammo uzoq davom etsa, sababini aniqlash kerak."], ["Og'riq yoki noqulaylik bo'lsa", "Har qanday og'riq tanadan kelgan signal. Uni chidab yurmasdan, tekshiruvdan o'ting."], ["Yillik profilaktik ko'rik", "35 yoshdan keyin yiliga bir marta urologga borish va oddiy tahlillar topshirish tavsiya etiladi."]] },
      ru: { title: 'Мужское здоровье: когда идти к врачу', sub: 'Советы уролога и андролога простым языком', intro: 'Многие мужчины годами не обращают внимания на проблему. Хотя многое легко решается, если выявить вовремя. Вот признаки, при которых стоит обратиться к врачу.', sections: [['Симптомы держатся дольше 3 месяцев', 'Временная усталость — это нормально. Но если проблема затянулась, нужно найти причину.'], ['Есть боль или дискомфорт', 'Любая боль — сигнал тела. Не терпите, пройдите обследование.'], ['Ежегодный профилактический осмотр', 'После 35 лет рекомендуется раз в год посещать уролога и сдавать простые анализы.']] },
      en: { title: "Men's health: when to see a doctor", sub: 'Advice from a urologist, in plain words', intro: 'Many men ignore a problem for years, though most issues are easy to solve when caught early. Here are the signs that mean it is time to see a doctor.', sections: [['Symptoms last more than 3 months', 'Short-term tiredness is normal. If a problem lingers, find the cause.'], ['There is pain or discomfort', 'Any pain is a signal from your body. Don’t put up with it, get checked.'], ['A yearly check-up', 'After 35, a yearly visit to a urologist and basic tests are recommended.']] },
    },
  },
  {
    section: 'men', author: '[Psixolog ismi]', role: 'Oilaviy psixolog', minutes: 5, color: '#7FD1C1',
    tr: {
      uz: { title: "Stress va kayfiyat yaqinlikka qanday ta'sir qiladi", sub: 'Ish, charchoq va munosabatlar', intro: "Stress nafaqat kayfiyatga, balki juftlik o'rtasidagi iliqlikka ham ta'sir qiladi. Buni tushunish birinchi qadam.", sections: [["Stress tanada qanday ishlaydi", "Uzoq stressda tana \"himoya\" rejimiga o'tadi, istak va energiya kamayadi. Bu kasallik emas, signal."], ['Gaplashish yordam beradi', "Kun qanday o'tganini 10 daqiqa gaplashish ham tarangilikni sezilarli kamaytiradi."], ['Oddiy odatlar', "Kechki sayr, uyqu tartibi va telefonni yotoqdan uzoqda qoldirish yaxshi natija beradi."]] },
      ru: { title: 'Как стресс и настроение влияют на близость', sub: 'Работа, усталость и отношения', intro: 'Стресс влияет не только на настроение, но и на тепло в паре. Понять это — первый шаг.', sections: [['Как стресс действует на тело', 'При долгом стрессе тело переходит в «защитный» режим, желание и энергия снижаются. Это не болезнь, а сигнал.'], ['Разговор помогает', 'Даже 10 минут разговора о том, как прошёл день, заметно снижают напряжение.'], ['Простые привычки', 'Вечерняя прогулка, режим сна и телефон подальше от кровати дают хороший результат.']] },
      en: { title: 'How stress and mood affect intimacy', sub: 'Work, tiredness and relationships', intro: 'Stress affects not only your mood but also the warmth between partners. Understanding this is the first step.', sections: [['How stress works in the body', 'Under long stress the body goes into “protect” mode and desire and energy drop. It is a signal, not an illness.'], ['Talking helps', 'Even 10 minutes about how your day went noticeably lowers tension.'], ['Simple habits', 'An evening walk, a sleep routine and keeping the phone away from bed all help.']] },
    },
  },
  {
    section: 'men', author: '[Shifokor ismi]', role: 'Endokrinolog', minutes: 7, color: '#FFC96B',
    tr: {
      uz: { title: 'Uyqu, sport va gormonlar', sub: "Sog'lom turmush tarzi va energiya", intro: "Yaxshi uyqu va muntazam harakat gormonlar muvozanati uchun eng arzon \"dori\".", sections: [['Uyqu 7-8 soat', "Kam uxlash energiya va kayfiyatni pasaytiradi. Har kuni bir vaqtda yotishga harakat qiling."], ['Haftada 3 marta harakat', "Yugurish, suzish yoki kuch mashqlari qon aylanishini yaxshilaydi."], ['Ovqatlanish', "Sabzavot, baliq, yong'oq va yetarli suv. Kechqurun og'ir ovqatdan saqlaning."]] },
      ru: { title: 'Сон, спорт и гормоны', sub: 'Здоровый образ жизни и энергия', intro: 'Хороший сон и регулярное движение — самое доступное «лекарство» для гормонального баланса.', sections: [['Сон 7–8 часов', 'Недосып снижает энергию и настроение. Старайтесь ложиться в одно время.'], ['Движение 3 раза в неделю', 'Бег, плавание или силовые улучшают кровообращение.'], ['Питание', 'Овощи, рыба, орехи и достаточно воды. Вечером избегайте тяжёлой еды.']] },
      en: { title: 'Sleep, exercise and hormones', sub: 'Healthy habits and energy', intro: 'Good sleep and regular movement are the cheapest “medicine” for hormone balance.', sections: [['Sleep 7–8 hours', 'Short sleep lowers energy and mood. Try to go to bed at the same time.'], ['Move 3 times a week', 'Running, swimming or strength training improves circulation.'], ['Food', 'Vegetables, fish, nuts and enough water. Avoid heavy meals late at night.']] },
    },
  },
  {
    section: 'women', author: '[Shifokor ismi]', role: 'Ginekolog', minutes: 7, color: '#F2A7C3',
    tr: {
      uz: { title: 'Ayol salomatligi: sikl va kayfiyat', sub: 'Ginekolog maslahatlari, savol-javob shaklida', intro: "Oylik sikl davomida energiya va kayfiyat o'zgarishi tabiiy. Buni bilish o'zingizni va juftingizni tushunishga yordam beradi.", sections: [["Siklning bosqichlari", "Har bir bosqichda gormonlar darajasi o'zgaradi, shu bilan kayfiyat va istak ham."], ["Kuzatib boring", "Ilovada yoki daftarda siklni belgilash o'zgarishlarni oldindan bilishga yordam beradi."], ["Qachon shifokorga", "Kuchli og'riq, sikl buzilishi yoki odatiy bo'lmagan belgilar bo'lsa, ginekologga murojaat qiling."]] },
      ru: { title: 'Женское здоровье: цикл и настроение', sub: 'Советы гинеколога в формате вопрос-ответ', intro: 'Энергия и настроение естественно меняются в течение цикла. Знание этого помогает понять себя и партнёра.', sections: [['Фазы цикла', 'На каждой фазе меняется уровень гормонов, а вместе с ним настроение и желание.'], ['Отслеживайте', 'Отмечайте цикл в приложении или блокноте, чтобы заранее знать об изменениях.'], ['Когда к врачу', 'Сильная боль, сбои цикла или необычные симптомы — повод обратиться к гинекологу.']] },
      en: { title: "Women's health: cycle and mood", sub: 'A gynecologist answers common questions', intro: 'Energy and mood naturally change through the monthly cycle. Knowing this helps you understand yourself and your partner.', sections: [['Phases of the cycle', 'Hormone levels change in each phase, and so do mood and desire.'], ['Track it', 'Logging your cycle in an app or notebook helps you see changes coming.'], ['When to see a doctor', 'Strong pain, irregular cycles or unusual symptoms are a reason to see a gynecologist.']] },
    },
  },
  {
    section: 'women', author: '[Shifokor ismi]', role: 'Ginekolog', minutes: 8, color: '#7FD1C1',
    tr: {
      uz: { title: "Tug'ruqdan keyingi yaqinlik", sub: 'Tiklanish, sabr va muloqot', intro: "Tug'ruqdan keyin tana va his-tuyg'ular tiklanishi uchun vaqt kerak. Bu davr juftlik uchun ham yangi bosqich.", sections: [["Shifokor ruxsati", "Odatda 6 haftalik ko'rikdan keyin shifokor tavsiyasi bilan harakat qiling."], ["Charchoq normal", "Uyqusiz tunlar istakka ta'sir qiladi. Bu vaqtinchalik, o'zingizni ayblamang."], ["Juftingiz bilan gaplashing", "Qo'rquv va istaklaringizni ochiq ayting. Kichik iliqliklardan boshlang."]] },
      ru: { title: 'Близость после родов', sub: 'Восстановление, терпение и общение', intro: 'После родов телу и чувствам нужно время на восстановление. Для пары это тоже новый этап.', sections: [['Разрешение врача', 'Обычно после осмотра через 6 недель, по рекомендации врача.'], ['Усталость — это нормально', 'Бессонные ночи влияют на желание. Это временно, не вините себя.'], ['Говорите с партнёром', 'Открыто делитесь страхами и желаниями. Начните с маленьких проявлений тепла.']] },
      en: { title: 'Closeness after childbirth', sub: 'Recovery, patience and talking', intro: 'After giving birth, the body and feelings need time to recover. It is a new stage for the couple too.', sections: [["Your doctor's OK", 'Usually after the 6-week check-up, following your doctor’s advice.'], ['Tiredness is normal', 'Sleepless nights affect desire. It is temporary, don’t blame yourself.'], ['Talk with your partner', 'Share fears and wishes openly. Start with small moments of warmth.']] },
    },
  },
  {
    section: 'women', author: '[Psixolog ismi]', role: 'Psixolog', minutes: 4, color: '#7FB8E8',
    tr: {
      uz: { title: 'Erkakni tushunish: u nimani kutadi', sub: "E'tibor, minnatdorchilik va so'zlar", intro: "Erkaklar ko'pincha his-tuyg'ularini so'z bilan emas, harakat bilan ifodalaydi. Buni bilish ko'p tushunmovchiliklarni yo'qotadi.", sections: [["Minnatdorchilik", "Kichik ishlarni ham payqab, rahmat aytish unga katta kuch beradi."], ["Hurmat va ishonch", "Qarorlarida qo'llab-quvvatlash yaqinlikni kuchaytiradi."], ["Ochiq so'rash", "Taxmin qilmasdan, \"Senga nima yoqadi?\" deb so'rang."]] },
      ru: { title: 'Понять мужчину: чего он ждёт', sub: 'Внимание, благодарность и слова', intro: 'Мужчины часто выражают чувства не словами, а делами. Понимание этого снимает много недоразумений.', sections: [['Благодарность', 'Замечать даже мелочи и благодарить — это даёт ему много сил.'], ['Уважение и доверие', 'Поддержка его решений укрепляет близость.'], ['Спрашивайте прямо', 'Не гадайте — спросите: «Что тебе нравится?»']] },
      en: { title: 'Understanding him: what he hopes for', sub: 'Attention, gratitude and words', intro: 'Men often show feelings through actions rather than words. Knowing this clears up many misunderstandings.', sections: [['Gratitude', 'Noticing small things and saying thanks gives him a lot of strength.'], ['Respect and trust', 'Supporting his decisions builds closeness.'], ['Ask openly', 'Don’t guess. Ask: “What do you enjoy?”']] },
    },
  },
  {
    section: 'both', author: '[Psixolog ismi]', role: 'Oilaviy psixolog', minutes: 5, color: '#FFC96B',
    tr: {
      uz: { title: "Bir-biringiz bilan ochiq gaplashish san'ati", sub: "Uyalmasdan, xafa qilmasdan istaklar haqida", intro: "Ko'p juftliklar istaklari haqida gapirishdan uyaladi. Lekin ochiq suhbat yaqinlikning asosi.", sections: [["To'g'ri vaqt tanlang", "Charchagan yoki janjallashgan paytda emas, sokin va iliq vaqtda gaplashing."], ["\"Men\" bilan boshlang", "\"Sen hech qachon...\" o'rniga \"Menga ... yoqadi\" deng."], ["Tinglang", "Javob berishga shoshilmang. Avval tushunishga harakat qiling."]] },
      ru: { title: 'Искусство открытого разговора', sub: 'О желаниях — без стыда и обид', intro: 'Многие пары стесняются говорить о желаниях. Но открытый разговор — основа близости.', sections: [['Выберите момент', 'Не в усталости или после ссоры, а в спокойное и тёплое время.'], ['Начинайте с «я»', 'Вместо «ты никогда...» скажите «мне нравится...».'], ['Слушайте', 'Не спешите отвечать. Сначала постарайтесь понять.']] },
      en: { title: 'The art of talking openly', sub: 'About wishes, without shame or hurt', intro: 'Many couples feel shy talking about what they want. Yet open conversation is the base of closeness.', sections: [['Pick the right moment', 'Not when tired or after a fight, but at a calm, warm time.'], ['Start with “I”', 'Instead of “you never…”, say “I enjoy…”.'], ['Listen', 'Don’t rush to reply. Try to understand first.']] },
    },
  },
  {
    section: 'both', author: '[Psixolog ismi]', role: 'Oilaviy psixolog', minutes: 4, color: '#B79CFF',
    tr: {
      uz: { title: 'Romantik kechani rejalashtirish', sub: 'Kichik tayyorgarlik, katta taassurot', intro: "Romantika tasodifan emas, ozgina rejalashtirish bilan keladi.", sections: [["Vaqtni belgilang", "Kalendarga \"faqat ikkovimiz\" kechasini yozing va uni hech narsaga almashtirmang."], ["Muhit", "Shamlar, yoqimli musiqa, telefonlar o'chiq."], ["Kutilmagan sovg'a", "Qo'lda yozilgan xat yoki birinchi uchrashuvni eslatuvchi narsa."]] },
      ru: { title: 'Как спланировать романтический вечер', sub: 'Немного подготовки — много впечатлений', intro: 'Романтика приходит не случайно, а с небольшой подготовкой.', sections: [['Назначьте время', 'Запишите в календарь вечер «только вдвоём» и не меняйте его.'], ['Атмосфера', 'Свечи, приятная музыка, телефоны выключены.'], ['Сюрприз', 'Письмо от руки или вещь, напоминающая о первом свидании.']] },
      en: { title: 'Planning a romantic evening', sub: 'A little prep, a big impression', intro: 'Romance rarely happens by chance. It comes with a bit of planning.', sections: [['Set the date', 'Put a “just us” evening in the calendar and protect it.'], ['Atmosphere', 'Candles, soft music, phones off.'], ['A small surprise', 'A handwritten note or something that recalls your first date.']] },
    },
  },
  {
    section: 'both', author: '[Psixolog ismi]', role: 'Oilaviy psixolog', minutes: 5, color: '#FF7A59',
    tr: {
      uz: { title: 'Janjaldan keyin yarashish', sub: "Kelishmovchilikni yaqinlikka aylantirish", intro: "Har bir juftlikda kelishmovchilik bo'ladi. Muhimi, undan keyin qanday yarashishingiz.", sections: [["Tanaffus oling", "Jahl chiqqanda 20 daqiqa tanaffus qiling. Keyin sokin gaplashing."], ["Kechirim so'rash", "\"Seni xafa qilganimdan afsusdaman\" degan oddiy gap ko'p narsani o'zgartiradi."], ["Birga yechim", "Kim haqligini emas, keyingi safar nima qilishni kelishing."]] },
      ru: { title: 'Как помириться после ссоры', sub: 'Превратить конфликт в близость', intro: 'Ссоры бывают в каждой паре. Важно, как вы миритесь после.', sections: [['Сделайте паузу', 'В гневе возьмите 20 минут паузы. Потом поговорите спокойно.'], ['Извинитесь', 'Простое «мне жаль, что я тебя обидел(а)» меняет многое.'], ['Решение вместе', 'Договоритесь не о том, кто прав, а о том, что делать в следующий раз.']] },
      en: { title: 'Making up after a fight', sub: 'Turning conflict into closeness', intro: 'Every couple argues. What matters is how you make up afterwards.', sections: [['Take a break', 'When angry, take 20 minutes. Then talk calmly.'], ['Apologise', 'A simple “I’m sorry I hurt you” changes a lot.'], ['Solve it together', 'Agree on what to do next time, not on who was right.']] },
    },
  },
];

export function seedArticles(): Article[] {
  const now = new Date().toISOString();
  return ARTS.map((a, i) => {
    const tr = {} as Article['tr'];
    (['uz', 'ru', 'en'] as Lang[]).forEach(l => {
      const x = a.tr[l];
      tr[l] = { title: x.title, sub: x.sub, intro: x.intro, sections: x.sections.map(([t, b]) => ({ t, b })) };
    });
    return { id: i + 1, section: a.section, author: a.author, authorRole: a.role, minutes: a.minutes, color: a.color, status: 'published', tr, votes: { up: 0, down: 0 }, reads: 0, createdAt: now };
  });
}

export const DAILY_QUESTIONS: Record<Lang, string[]> = {
  uz: [
    "Bugun bir-biringizga nima uchun minnatdorsiz?",
    "Birinchi uchrashuvingizdan nimani eng yaxshi eslaysiz?",
    "Juftingizning qaysi odati sizni hali ham jilmaytiradi?",
    "Keyingi dam olish kunini qanday o'tkazishni xohlaysiz?",
    "Siz uchun eng romantik kecha qanday bo'ladi?",
    "Bu hafta juftingiz siz uchun qilgan kichik yaxshilik nima edi?",
    "Birga qaysi joyga sayohat qilishni orzu qilasiz?",
  ],
  ru: [
    'За что вы сегодня благодарны друг другу?',
    'Что вы лучше всего помните о первом свидании?',
    'Какая привычка партнёра до сих пор вызывает у вас улыбку?',
    'Как вы хотите провести следующие выходные?',
    'Каким был бы для вас самый романтичный вечер?',
    'Какую маленькую приятность партнёр сделал для вас на этой неделе?',
    'Куда вы мечтаете поехать вместе?',
  ],
  en: [
    'What are you grateful to each other for today?',
    'What do you remember best about your first date?',
    'Which of your partner’s habits still makes you smile?',
    'How would you like to spend next weekend?',
    'What would your most romantic evening look like?',
    'What small kindness did your partner do for you this week?',
    'Where do you dream of travelling together?',
  ],
};

// ---------- Qisqa videolar (namuna). src yo'q: ilovada animatsiyali maskot bilan ko'rsatiladi. ----------
import type { Video, VideoCat, VideoText } from '../shared/types';

interface V { cat: VideoCat; ep: string; free: boolean; color: string; likes: number; tr: Record<Lang, VideoText> }
const VIDS: V[] = [
  { cat: 'both', ep: '12-dars', free: true, color: '#3A2030', likes: 89, tr: {
    uz: { title: 'Gaplashishni qayerdan boshlash kerak?', topic: 'Kechki suhbat uchun 3 savol', sub1: 'Birinchi savol: bugun seni', sub2: 'nima quvontirdi?', q: "Suhbatni qanday savol bilan boshlagan ma'qul?", opts: ['"Nega doim kech qolasan?"', '"Bugun seni nima quvontirdi?"', '"Telefoningni qo\'y"'], ok: 1 },
    ru: { title: 'С чего начать разговор?', topic: '3 вопроса для вечерней беседы', sub1: 'Первый вопрос: что тебя', sub2: 'сегодня порадовало?', q: 'С какого вопроса лучше начать разговор?', opts: ['«Почему ты всегда опаздываешь?»', '«Что тебя сегодня порадовало?»', '«Убери телефон»'], ok: 1 },
    en: { title: 'Where to start a conversation?', topic: '3 questions for an evening talk', sub1: 'First question: what made', sub2: 'you happy today?', q: 'Which question is a better way to start a talk?', opts: ['“Why are you always late?”', '“What made you happy today?”', '“Put your phone down”'], ok: 1 },
  } },
  { cat: 'men', ep: '7-dars', free: true, color: '#1E2C33', likes: 214, tr: {
    uz: { title: "Charchoq yaqinlikka qanday ta'sir qiladi?", topic: 'Erkaklar uchun: stress va kayfiyat', sub1: 'Uyqu yetishmasa,', sub2: 'kayfiyat ham tushadi', q: 'Kattalarga kuniga necha soat uyqu tavsiya etiladi?', opts: ['4–5 soat', '7–9 soat', '12 soat'], ok: 1 },
    ru: { title: 'Как усталость влияет на близость?', topic: 'Для мужчин: стресс и настроение', sub1: 'Когда не хватает сна,', sub2: 'падает и настроение', q: 'Сколько часов сна в сутки рекомендуют взрослым?', opts: ['4–5 часов', '7–9 часов', '12 часов'], ok: 1 },
    en: { title: 'How does tiredness affect closeness?', topic: 'For men: stress and mood', sub1: 'When sleep is short,', sub2: 'mood drops too', q: 'How many hours of sleep are recommended for adults?', opts: ['4–5 hours', '7–9 hours', '12 hours'], ok: 1 },
  } },
  { cat: 'women', ep: '3-dars', free: true, color: '#2B1F3D', likes: 156, tr: {
    uz: { title: 'Kichik odatlar katta farq qiladi', topic: "Ayollar uchun: o'zingizga e'tibor", sub1: 'Kun davomida 10 daqiqa', sub2: "faqat o'zingiz uchun", q: "O'zingizga vaqt ajratish nima beradi?", opts: ['Stressni kamaytiradi', 'Hech narsa', 'Faqat vaqtni oladi'], ok: 0 },
    ru: { title: 'Маленькие привычки многое меняют', topic: 'Для женщин: забота о себе', sub1: '10 минут в день', sub2: 'только для себя', q: 'Что даёт время для себя?', opts: ['Снижает стресс', 'Ничего', 'Только отнимает время'], ok: 0 },
    en: { title: 'Small habits make a big difference', topic: 'For women: caring for yourself', sub1: '10 minutes a day', sub2: 'just for you', q: 'What does time for yourself give you?', opts: ['Less stress', 'Nothing', 'It only takes time'], ok: 0 },
  } },
  { cat: 'both', ep: '4-dars', free: true, color: '#3A2B1E', likes: 97, tr: {
    uz: { title: 'Minnatdorchilik kuchi', topic: 'Har kuni bitta rahmat', sub1: 'Kichik "rahmat" ham', sub2: 'yaqinlikni oshiradi', q: 'Minnatdorchilikni qanchalik tez-tez aytish kerak?', opts: ['Faqat bayramlarda', 'Har kuni, kichik ishlar uchun ham', 'Umuman shart emas'], ok: 1 },
    ru: { title: 'Сила благодарности', topic: 'Одно «спасибо» в день', sub1: 'Даже маленькое «спасибо»', sub2: 'сближает', q: 'Как часто стоит благодарить партнёра?', opts: ['Только по праздникам', 'Каждый день, даже за мелочи', 'Совсем не обязательно'], ok: 1 },
    en: { title: 'The power of gratitude', topic: 'One thank-you a day', sub1: 'Even a small “thank you”', sub2: 'brings you closer', q: 'How often should you thank your partner?', opts: ['Only on holidays', 'Every day, even for small things', 'It’s not needed'], ok: 1 },
  } },
  { cat: 'men', ep: '9-dars', free: false, color: '#1E2C33', likes: 132, tr: {
    uz: { title: "Sport va yurak salomatligi", topic: 'Erkaklar uchun: harakat', sub1: 'Haftada 150 daqiqa', sub2: "yurish ham yetarli", q: "JSST kattalarga haftasiga qancha o'rtacha faollik tavsiya qiladi?", opts: ['30 daqiqa', '150 daqiqa', '10 soat'], ok: 1 },
    ru: { title: 'Спорт и здоровье сердца', topic: 'Для мужчин: движение', sub1: '150 минут в неделю —', sub2: 'хватит даже ходьбы', q: 'Сколько умеренной активности в неделю рекомендует ВОЗ взрослым?', opts: ['30 минут', '150 минут', '10 часов'], ok: 1 },
    en: { title: 'Exercise and heart health', topic: 'For men: keep moving', sub1: '150 minutes a week —', sub2: 'even walking counts', q: 'How much moderate activity per week does the WHO recommend for adults?', opts: ['30 minutes', '150 minutes', '10 hours'], ok: 1 },
  } },
  { cat: 'women', ep: '5-dars', free: false, color: '#3A2030', likes: 178, tr: {
    uz: { title: 'Profilaktik ko\'rikni unutmang', topic: 'Ayollar uchun: salomatlik', sub1: 'Yiliga bir marta', sub2: "ginekologga ko'rinish", q: 'Ginekologga profilaktik ko\'rik qanchalik tez-tez tavsiya etiladi?', opts: ['Faqat og\'riq bo\'lsa', 'Yiliga bir marta', 'Har 10 yilda'], ok: 1 },
    ru: { title: 'Не забывайте о профилактике', topic: 'Для женщин: здоровье', sub1: 'Раз в год —', sub2: 'визит к гинекологу', q: 'Как часто рекомендуют профилактический осмотр у гинеколога?', opts: ['Только при боли', 'Раз в год', 'Раз в 10 лет'], ok: 1 },
    en: { title: 'Don’t skip check-ups', topic: 'For women: health', sub1: 'Once a year —', sub2: 'see your gynecologist', q: 'How often is a preventive gynecology check-up recommended?', opts: ['Only when in pain', 'Once a year', 'Every 10 years'], ok: 1 },
  } },
];

export function seedVideos(): Video[] {
  const now = new Date().toISOString();
  return VIDS.map((v, i) => ({ id: i + 1, order: i + 1, cat: v.cat, ep: v.ep, free: v.free, active: true, color: v.color, tr: v.tr, likes: v.likes, views: 0, createdAt: now }));
}
