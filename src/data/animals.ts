import type { Animal } from "./types";
import { l } from "./l";
import { sounds } from "./sounds";

const BY = "CC BY 2.0";
const BYSA3 = "CC BY-SA 3.0";
const BYSA4 = "CC BY-SA 4.0";

const felidae = l("Felidae (cats)", "Кошачьи (Felidae)", "Mushuksimonlar (Felidae)");
const carnivora = { class: "Mammalia", order: "Carnivora" };

export const animals: Animal[] = [
  // ───────────────────────────────── LION ─────────────────────────────────
  {
    slug: "african-lion",
    name: l("African Lion", "Африканский лев", "Afrika sheri"),
    sci: "Panthera leo",
    authority: "Linnaeus, 1758",
    status: "VU",
    classification: { ...carnivora, family: "Felidae", genus: "Panthera" },
    familyLabel: felidae,
    habitats: ["savanna"],
    diet: "carnivore",
    activity: "nocturnal",
    continents: ["africa", "asia"],
    stats: { weight: [120, 250], length: [1.4, 2.5], lifespan: [10, 14], speed: 80, population: 23000, trend: "down" },
    tagline: l(
      "The only truly social cat — a pride hunter of the African savanna.",
      "Единственная по-настоящему общественная кошка — охотник-прайд африканской саванны.",
      "Yagona haqiqiy toʻda boʻlib yashovchi mushuk — Afrika savannasining guruh boʻlib ov qiluvchi ovchisi.",
    ),
    intro: [
      l(
        "Among all living cats, the lion holds a unique place. While tigers, leopards and jaguars hunt alone in forests, the lion turned the open grasslands of Africa into a stage for teamwork.",
        "Среди всех живых кошек лев занимает особое место. Пока тигры, леопарды и ягуары охотятся поодиночке в лесах, лев превратил открытые равнины Африки в арену командной работы.",
        "Barcha tirik mushuklar orasida sher alohida oʻrin tutadi. Yoʻlbarslar, qoplonlar va yaguarlar oʻrmonlarda yolgʻiz ov qilsa, sher Afrikaning ochiq oʻtloqlarini jamoaviy ishlash maydoniga aylantirgan.",
      ),
      l(
        "A pride is built around related females who stay together for life, raise their cubs together and hunt together. Males join in coalitions of brothers or companions, defending the territory with roars that can be heard up to 8 km away.",
        "Прайд строится вокруг родственных самок, которые всю жизнь держатся вместе, вместе растят детёнышей и охотятся. Самцы объединяются в коалиции братьев или союзников и защищают территорию рёвом, слышным за 8 км.",
        "Toʻda umrbod birga yashaydigan, bolalarini birga katta qiladigan va birga ov qiladigan qarindosh urgʻochilar atrofida tuziladi. Erkaklar aka-uka yoki hamroh ittifoqlariga birlashib, 8 km uzoqdan eshitiladigan oʻkirish bilan hududni qoʻriqlaydi.",
      ),
    ],
    range: l(
      "Sub-Saharan Africa, plus a small population of Asiatic lions in Gir Forest, India.",
      "Африка южнее Сахары и небольшая популяция азиатских львов в лесу Гир (Индия).",
      "Saxroi Kabirdan janubdagi Afrika va Hindistonning Gir oʻrmonidagi kichik Osiyo sherlari populyatsiyasi.",
    ),
    coords: [[-2.3, 34.8], [-19.0, 23.5], [-24.0, 31.5], [21.1, 70.8]],
    ancestry: ["miacids", "proailurus", "pseudaelurus", "pantheraBlytheae", "pantheraSpelaea"],
    relatives: ["siberian-tiger", "snow-leopard", "Panthera pardus", "Panthera onca"],
    lifestyle: [
      {
        t: l("Pride life", "Жизнь прайда", "Toʻda hayoti"),
        d: l(
          "A pride usually has 4–15 related adult females, their cubs and a coalition of 1–4 males. Lionesses nurse each other's cubs and defend them together.",
          "В прайде обычно 4–15 родственных взрослых самок, их детёныши и коалиция из 1–4 самцов. Львицы кормят чужих детёнышей и вместе их защищают.",
          "Toʻdada odatda 4–15 qarindosh urgʻochi, ularning bolalari va 1–4 erkakdan iborat ittifoq boʻladi. Urgʻochilar bir-birining bolalarini emizadi va ularni birga himoya qiladi.",
        ),
      },
      {
        t: l("Hunting as a team", "Охота командой", "Jamoa boʻlib ov"),
        d: l(
          "Most hunts happen at night. Lionesses spread out: some drive prey forward while others wait in ambush. Their success rate rises sharply when they hunt together.",
          "Большинство охот проходит ночью. Львицы расходятся: одни гонят добычу, другие ждут в засаде. Вместе их успех заметно выше.",
          "Ovlarning aksariyati tunda boʻladi. Urgʻochi sherlar tarqalishadi: ba'zilari oʻljani haydaydi, boshqalari pistirmada kutadi. Birga ov qilganda omadlari ancha oshadi.",
        ),
      },
      {
        t: l("Masters of rest", "Мастера отдыха", "Dam olish ustalari"),
        d: l(
          "Lions rest for up to 20 hours a day. Saving energy in the heat lets them make short, explosive attacks when it matters.",
          "Львы отдыхают до 20 часов в сутки. Экономия сил в жару позволяет им совершать короткие взрывные атаки, когда это нужно.",
          "Sherlar kuniga 20 soatgacha dam oladi. Issiqda kuch tejash ularga zarur paytda qisqa va keskin hujum qilish imkonini beradi.",
        ),
      },
    ],
    day: [
      { hours: 20, label: l("Resting & sleeping", "Отдых и сон", "Dam olish va uyqu") },
      { hours: 2, label: l("Patrolling territory", "Обход территории", "Hududni aylanish") },
      { hours: 1, label: l("Social grooming & play", "Груминг и игры", "Bir-birini yalash va oʻyin") },
      { hours: 1, label: l("Hunting & feeding", "Охота и еда", "Ov va ovqatlanish") },
    ],
    dietText: l(
      "Lions hunt medium and large hoofed animals. An adult male can eat up to 30–40 kg of meat in one meal, then go several days without food. They also steal kills from hyenas and leopards.",
      "Львы охотятся на средних и крупных копытных. Взрослый самец может съесть до 30–40 кг мяса за раз и затем несколько дней обходиться без еды. Они также отбирают добычу у гиен и леопардов.",
      "Sherlar oʻrta va yirik tuyoqli hayvonlarni ovlaydi. Voyaga yetgan erkak bir martada 30–40 kg goʻsht yeyishi va keyin bir necha kun ovqatsiz yurishi mumkin. Ular sirtlon va qoplonlarning oʻljasini ham tortib oladi.",
    ),
    prey: [
      { name: l("Wildebeest", "Гну", "Gnu"), share: 35 },
      { name: l("Zebra", "Зебра", "Zebra"), share: 25 },
      { name: l("Cape buffalo", "Африканский буйвол", "Afrika qoʻtoni"), share: 20 },
      { name: l("Antelopes & warthogs", "Антилопы и бородавочники", "Antilopa va soʻgallichoʻchqalar"), share: 15 },
      { name: l("Other", "Другое", "Boshqa"), share: 5 },
    ],
    facts: [
      {
        t: l("The mane tells a story", "Грива рассказывает историю", "Yol hikoya qiladi"),
        d: l("A darker, fuller mane signals a healthy, well-fed male — and lionesses prefer such males.", "Тёмная и густая грива говорит о здоровом, сытом самце — и львицы предпочитают таких.", "Qora va qalin yol sogʻlom, toʻq erkakdan darak beradi — urgʻochilar aynan shundaylarni afzal koʻradi."),
      },
      {
        t: l("A roar you can feel", "Рёв, который ощущаешь", "His qilinadigan oʻkirish"),
        d: l("Flexible ligaments in the voice box let lions produce a roar of up to 114 decibels.", "Гибкие связки в гортани позволяют льву рычать с громкостью до 114 децибел.", "Hiqildoqdagi egiluvchan boylamlar sherga 114 desibelgacha oʻkirish imkonini beradi."),
      },
      {
        t: l("Lost kingdoms", "Утраченные земли", "Yoʻqotilgan hududlar"),
        d: l("Lions once lived from Greece to India. Today they survive in less than a tenth of their historic range.", "Когда-то львы жили от Греции до Индии. Сегодня они сохранились менее чем на десятой части прежнего ареала.", "Bir vaqtlar sherlar Gretsiyadan Hindistongacha yashagan. Bugun ular avvalgi hududining oʻndan biridan kamida qolgan."),
      },
    ],
    sounds: [sounds.lionRoar],
    image: { file: "Lion_waiting_in_Namibia.jpg", credit: "Kevin Pluck", license: BY },
    hero: { local: "/images/hero-lion.jpg", credit: "Wildora (AI-generated key art)", license: "Wildora" },
  },

  // ───────────────────────────────── TIGER ─────────────────────────────────
  {
    slug: "siberian-tiger",
    name: l("Siberian Tiger", "Амурский тигр", "Amur yoʻlbarsi"),
    sci: "Panthera tigris tigris",
    authority: "Linnaeus, 1758",
    status: "EN",
    classification: { ...carnivora, family: "Felidae", genus: "Panthera" },
    familyLabel: felidae,
    habitats: ["forest"],
    diet: "carnivore",
    activity: "crepuscular",
    continents: ["asia"],
    stats: { weight: [100, 300], length: [1.9, 3.3], lifespan: [10, 15], speed: 60, population: 750, trend: "up" },
    tagline: l(
      "The largest cat on Earth — a solitary ghost of the snowy taiga.",
      "Самая крупная кошка на Земле — одинокий призрак заснеженной тайги.",
      "Yer yuzidagi eng yirik mushuk — qorli tayganing yolgʻiz arvohi.",
    ),
    intro: [
      l(
        "The Siberian (Amur) tiger lives in the cold forests of the Russian Far East and north-east China, where winter temperatures fall below −40 °C. A thick winter coat and a layer of fat protect it from the cold.",
        "Амурский тигр живёт в холодных лесах Дальнего Востока России и северо-востока Китая, где зимой бывает ниже −40 °C. Густой зимний мех и слой жира защищают его от холода.",
        "Amur yoʻlbarsi Rossiyaning Uzoq Sharqi va Xitoyning shimoli-sharqidagi sovuq oʻrmonlarda yashaydi, u yerda qishda harorat −40 °C dan pastga tushadi. Qalin qishki moʻyna va yogʻ qatlami uni sovuqdan himoya qiladi.",
      ),
      l(
        "Hunted to fewer than 40 animals in the 1940s, it is one of conservation's great comebacks: today around 750 Amur tigers roam the wild. Taxonomists now group it with other mainland Asian tigers as Panthera tigris tigris.",
        "В 1940-х годах их осталось меньше 40, но сегодня это один из главных успехов охраны природы: в дикой природе живут около 750 амурских тигров. Сейчас систематики объединяют его с другими материковыми тиграми Азии как Panthera tigris tigris.",
        "1940-yillarda 40 tadan kamroq qolgan boʻlsa-da, bugun bu tabiatni muhofaza qilishning katta yutugʻi: yovvoyi tabiatda 750 ga yaqin Amur yoʻlbarsi yashaydi. Hozir sistematiklar uni Osiyo materigining boshqa yoʻlbarslari bilan Panthera tigris tigris deb birlashtiradi.",
      ),
    ],
    range: l(
      "Primorsky and Khabarovsk regions of Russia, and north-east China.",
      "Приморский и Хабаровский края России, северо-восток Китая.",
      "Rossiyaning Primorye va Xabarovsk oʻlkalari hamda Xitoyning shimoli-sharqi.",
    ),
    coords: [[45.3, 136.5], [43.1, 131.9], [48.5, 135.1], [43.9, 130.5]],
    ancestry: ["miacids", "proailurus", "pseudaelurus", "pantheraBlytheae", "pantheraZdanskyi"],
    relatives: ["african-lion", "snow-leopard", "Panthera pardus", "Panthera onca"],
    lifestyle: [
      {
        t: l("A solitary kingdom", "Одиночное царство", "Yolgʻiz saltanat"),
        d: l(
          "Adult tigers live alone. A male's territory can exceed 1,000 km², marked with scent and claw scratches on trees.",
          "Взрослые тигры живут поодиночке. Участок самца может превышать 1000 км² и отмечается запахом и задирами на деревьях.",
          "Voyaga yetgan yoʻlbarslar yolgʻiz yashaydi. Erkakning hududi 1000 km² dan oshishi mumkin va hid hamda daraxtlardagi tirnoq izlari bilan belgilanadi.",
        ),
      },
      {
        t: l("Stalk and ambush", "Подкрасться и напасть", "Poylab hujum qilish"),
        d: l(
          "Tigers creep close using cover, then attack from behind in a short rush. They can travel more than 20 km in a single night.",
          "Тигры подкрадываются под укрытием и нападают сзади коротким броском. За одну ночь они могут пройти более 20 км.",
          "Yoʻlbarslar pana joylardan yaqinlashib, orqadan qisqa sakrash bilan hujum qiladi. Bir kechada 20 km dan ortiq yoʻl bosishi mumkin.",
        ),
      },
      {
        t: l("Mothers and cubs", "Мать и тигрята", "Ona va bolalari"),
        d: l(
          "A mother raises 2–4 cubs alone for about two years, teaching them to hunt before they leave to find their own territory.",
          "Мать в одиночку растит 2–4 тигрят около двух лет и учит их охотиться, прежде чем они уйдут искать свой участок.",
          "Ona yoʻlbars 2–4 bolasini taxminan ikki yil yolgʻiz boqadi va ular oʻz hududini izlab ketishidan oldin ov qilishni oʻrgatadi.",
        ),
      },
    ],
    day: [
      { hours: 16, label: l("Resting & sleeping", "Отдых и сон", "Dam olish va uyqu") },
      { hours: 5, label: l("Travelling & patrolling", "Переходы и обход", "Yurish va aylanish") },
      { hours: 2, label: l("Stalking prey", "Выслеживание добычи", "Oʻljani poylash") },
      { hours: 1, label: l("Feeding", "Еда", "Ovqatlanish") },
    ],
    dietText: l(
      "Tigers prefer large prey. In the taiga their main food is red deer and wild boar; they also take sika deer, roe deer and occasionally young bears.",
      "Тигры предпочитают крупную добычу. В тайге основу рациона составляют изюбрь и кабан; также они добывают пятнистых оленей, косуль и иногда молодых медведей.",
      "Yoʻlbarslar yirik oʻljani afzal koʻradi. Taygada asosiy ozuqasi — bugʻu va yovvoyi choʻchqa; shuningdek, xolli bugʻu, elik va ba'zan yosh ayiqlarni ham ovlaydi.",
    ),
    prey: [
      { name: l("Red deer", "Изюбрь", "Qizil bugʻu"), share: 40 },
      { name: l("Wild boar", "Кабан", "Yovvoyi choʻchqa"), share: 35 },
      { name: l("Sika & roe deer", "Пятнистый олень и косуля", "Xolli bugʻu va elik"), share: 15 },
      { name: l("Other", "Другое", "Boshqa"), share: 10 },
    ],
    facts: [
      {
        t: l("Stripes are unique", "Полосы уникальны", "Yoʻllar betakror"),
        d: l("No two tigers have the same stripes — scientists identify individuals by them, like fingerprints.", "У двух тигров не бывает одинаковых полос — учёные узнают особей по ним, как по отпечаткам пальцев.", "Ikki yoʻlbarsning yoʻllari hech qachon bir xil boʻlmaydi — olimlar ularni barmoq izlaridek ajratadi."),
      },
      {
        t: l("Striped skin", "Полосатая кожа", "Yoʻl-yoʻl teri"),
        d: l("The stripe pattern is also visible on the tiger's skin, not just its fur.", "Полосатый узор виден и на коже тигра, а не только на шерсти.", "Yoʻl-yoʻl naqsh nafaqat moʻynada, balki yoʻlbars terisida ham koʻrinadi."),
      },
      {
        t: l("A strong swimmer", "Отличный пловец", "Mohir suzuvchi"),
        d: l("Unlike most cats, tigers like water and can swim several kilometres across rivers.", "В отличие от большинства кошек, тигры любят воду и могут переплывать реки на несколько километров.", "Koʻp mushuklardan farqli oʻlaroq, yoʻlbarslar suvni yaxshi koʻradi va daryolarni bir necha kilometr suzib oʻtadi."),
      },
    ],
    sounds: [],
    image: { file: "Walking_tiger_female.jpg", credit: "Charles J. Sharp", license: BYSA4 },
    hero: { local: "/images/hero-tiger.jpg", credit: "Wildora (AI-generated key art)", license: "Wildora" },
  },

  // ───────────────────────────────── WOLF ─────────────────────────────────
  {
    slug: "grey-wolf",
    name: l("Grey Wolf", "Серый волк", "Kulrang boʻri"),
    sci: "Canis lupus",
    authority: "Linnaeus, 1758",
    status: "LC",
    classification: { ...carnivora, family: "Canidae", genus: "Canis" },
    familyLabel: l("Canidae (dogs)", "Псовые (Canidae)", "Itsimonlar (Canidae)"),
    habitats: ["forest", "arctic", "mountains", "desert"],
    diet: "carnivore",
    activity: "cathemeral",
    continents: ["namerica", "europe", "asia"],
    stats: { weight: [25, 80], length: [1.0, 1.6], lifespan: [6, 8], speed: 60, population: 250000, trend: "stable" },
    tagline: l(
      "A family hunter that once ranged across the entire Northern Hemisphere.",
      "Семейный охотник, когда-то населявший всё Северное полушарие.",
      "Bir vaqtlar butun Shimoliy yarimsharda yashagan oilaviy ovchi.",
    ),
    intro: [
      l(
        "The grey wolf is the largest wild member of the dog family and the ancestor of every domestic dog. Wolves live in packs that are, at heart, families: a breeding pair and their offspring from the last few years.",
        "Серый волк — самый крупный дикий представитель семейства псовых и предок всех домашних собак. Волки живут стаями, которые по сути являются семьями: пара родителей и их потомство последних лет.",
        "Kulrang boʻri itsimonlar oilasining eng yirik yovvoyi vakili va barcha uy itlarining ajdodidir. Boʻrilar galada yashaydi, gala esa aslida oila: ota-ona juftligi va oxirgi yillardagi bolalari.",
      ),
      l(
        "Few animals have adapted to so many places — from Arctic tundra to deserts and mountains. In Uzbekistan, wolves still live in the deserts of Kyzylkum and the foothills of the Tian Shan.",
        "Немногие животные приспособились к стольким местам — от арктической тундры до пустынь и гор. В Узбекистане волки до сих пор живут в пустыне Кызылкум и предгорьях Тянь-Шаня.",
        "Kam hayvon shuncha koʻp joyga moslasha olgan — Arktika tundrasidan choʻl va togʻlargacha. Oʻzbekistonda boʻrilar hozir ham Qizilqum choʻlida va Tyan-Shan etaklarida yashaydi.",
      ),
    ],
    range: l(
      "North America, Europe and most of Asia, including Central Asia.",
      "Северная Америка, Европа и большая часть Азии, включая Центральную Азию.",
      "Shimoliy Amerika, Yevropa va Osiyoning katta qismi, jumladan Markaziy Osiyo.",
    ),
    coords: [[44.6, -110.5], [64.0, -150.0], [61.0, 30.0], [42.0, 64.0], [50.0, 105.0]],
    ancestry: ["miacids", "hesperocyon", "leptocyon", "eucyon", "canisMosbachensis"],
    relatives: ["Canis latrans", "Canis aureus", "Lycaon pictus"],
    lifestyle: [
      {
        t: l("The pack is a family", "Стая — это семья", "Gala — bu oila"),
        d: l(
          "Most packs have 5–12 wolves. Parents lead; young wolves help raise pups before leaving to start families of their own.",
          "В большинстве стай 5–12 волков. Ведут родители; молодые помогают растить щенков, а потом уходят создавать свои семьи.",
          "Koʻp galalarda 5–12 boʻri boʻladi. Ota-onalar boshqaradi; yoshlar boʻri bolalarini boqishga yordam beradi, keyin oʻz oilasini qurish uchun ketadi.",
        ),
      },
      {
        t: l("Endurance hunters", "Охотники на выносливость", "Chidamli ovchilar"),
        d: l(
          "Wolves test herds of deer, elk or bison, looking for weak animals, and can chase prey for kilometres at a steady trot.",
          "Волки «проверяют» стада оленей, лосей или бизонов в поисках слабых и могут преследовать добычу километрами ровной рысью.",
          "Boʻrilar zaif hayvonni izlab bugʻu, los yoki bizon podalarini «sinab koʻradi» va oʻljani kilometrlab bir maromda quvishi mumkin.",
        ),
      },
      {
        t: l("Why wolves howl", "Зачем волки воют", "Boʻrilar nega uvillaydi"),
        d: l(
          "Howling gathers the pack and warns neighbours away. On a calm night a howl can carry about 10 km.",
          "Вой собирает стаю и предупреждает соседей. В тихую ночь вой слышен примерно за 10 км.",
          "Uvillash galani yigʻadi va qoʻshnilarni ogohlantiradi. Sokin tunda uvillash taxminan 10 km ga eshitiladi.",
        ),
      },
    ],
    day: [
      { hours: 12, label: l("Resting at den or rendezvous site", "Отдых у логова", "Uya yonida dam olish") },
      { hours: 8, label: l("Travelling the territory", "Переходы по участку", "Hudud boʻylab yurish") },
      { hours: 3, label: l("Hunting", "Охота", "Ov") },
      { hours: 1, label: l("Social contact & play", "Общение и игры", "Muloqot va oʻyin") },
    ],
    dietText: l(
      "Wolves mainly hunt large hoofed animals, but they are flexible: they will also eat hares, rodents, carrion and even berries.",
      "Волки охотятся в основном на крупных копытных, но гибки в выборе: едят и зайцев, грызунов, падаль и даже ягоды.",
      "Boʻrilar asosan yirik tuyoqlilarni ovlaydi, lekin tanlovda moslashuvchan: quyon, kemiruvchilar, oʻlaksa va hatto rezavorlarni ham yeydi.",
    ),
    prey: [
      { name: l("Deer & elk", "Олени и лоси", "Bugʻu va loslar"), share: 60 },
      { name: l("Wild boar & bison", "Кабан и бизон", "Yovvoyi choʻchqa va bizon"), share: 15 },
      { name: l("Hares & rodents", "Зайцы и грызуны", "Quyon va kemiruvchilar"), share: 15 },
      { name: l("Carrion & other", "Падаль и другое", "Oʻlaksa va boshqalar"), share: 10 },
    ],
    facts: [
      {
        t: l("Every dog's ancestor", "Предок каждой собаки", "Har bir itning ajdodi"),
        d: l("All domestic dogs descend from wolves domesticated at least 15,000 years ago.", "Все домашние собаки произошли от волков, одомашненных не менее 15 000 лет назад.", "Barcha uy itlari kamida 15 000 yil oldin xonakilashtirilgan boʻrilardan kelib chiqqan."),
      },
      {
        t: l("Yellowstone's return", "Возвращение в Йеллоустон", "Yellouston’ga qaytish"),
        d: l("Wolves reintroduced to Yellowstone in 1995 changed how elk grazed, helping rivers and trees recover.", "Волки, возвращённые в Йеллоустон в 1995 году, изменили поведение лосей, что помогло восстановить реки и леса.", "1995-yilda Yellouston’ga qaytarilgan boʻrilar loslarning yaylovini oʻzgartirib, daryo va daraxtlarning tiklanishiga yordam berdi."),
      },
      {
        t: l("A powerful nose", "Мощный нюх", "Kuchli hid bilish"),
        d: l("A wolf's sense of smell is many times stronger than ours; it can smell prey more than 2 km away.", "Обоняние волка во много раз острее нашего; он чует добычу более чем за 2 км.", "Boʻrining hid bilishi bizdan koʻp marta kuchli; u oʻljani 2 km dan ortiq masofadan sezadi."),
      },
    ],
    sounds: [sounds.wolfHowls, sounds.wolfRally],
    image: { file: "Canis_lupus_265b.jpg", credit: "Chris Muiden", license: BYSA3 },
    hero: { local: "/images/hero-wolf.jpg", credit: "Wildora (AI-generated key art)", license: "Wildora" },
  },

  // ───────────────────────────── ELEPHANT ─────────────────────────────
  {
    slug: "african-elephant",
    name: l("African Bush Elephant", "Африканский саванный слон", "Afrika savanna fili"),
    sci: "Loxodonta africana",
    authority: "Blumenbach, 1797",
    status: "EN",
    classification: { class: "Mammalia", order: "Proboscidea", family: "Elephantidae", genus: "Loxodonta" },
    familyLabel: l("Elephantidae (elephants)", "Слоновые (Elephantidae)", "Filsimonlar (Elephantidae)"),
    habitats: ["savanna", "forest", "desert"],
    diet: "herbivore",
    activity: "cathemeral",
    continents: ["africa"],
    stats: { weight: [3000, 6000], length: [2.5, 4.0], lengthKind: "height", lifespan: [60, 70], speed: 40, population: 415000, trend: "down" },
    tagline: l(
      "The largest land animal on Earth — and one of the most intelligent.",
      "Самое крупное сухопутное животное Земли — и одно из самых умных.",
      "Yer yuzidagi eng yirik quruqlik hayvoni — va eng aqllilaridan biri.",
    ),
    intro: [
      l(
        "African bush elephants live in family herds led by the oldest female, the matriarch. Her memory of water holes and dangers, built over decades, can decide whether the family survives a drought.",
        "Африканские саванные слоны живут семейными стадами во главе со старшей самкой — матриархом. Её многолетняя память о водопоях и опасностях может решить, переживёт ли семья засуху.",
        "Afrika savanna fillari eng keksa urgʻochi — matriarx boshchiligidagi oilaviy podalarda yashaydi. Uning oʻn yillar davomida toʻplangan suv manbalari va xavflar haqidagi xotirasi oilaning qurgʻoqchilikdan omon qolishini hal qilishi mumkin.",
      ),
      l(
        "Elephants are 'ecosystem engineers': they dig for water, open paths through bush and spread the seeds of many trees. Poaching for ivory and habitat loss have made them endangered.",
        "Слоны — «инженеры экосистем»: они выкапывают воду, прокладывают тропы в зарослях и разносят семена многих деревьев. Браконьерство ради бивней и потеря мест обитания сделали их вымирающим видом.",
        "Fillar «ekotizim muhandislari»: ular suv qazib chiqaradi, butazorlarda yoʻl ochadi va koʻplab daraxtlar urugʻini tarqatadi. Fil suyagi uchun brakonerlik va yashash joylarining yoʻqolishi ularni yoʻqolib borayotgan turga aylantirdi.",
      ),
    ],
    range: l(
      "Savannas, woodlands and deserts of sub-Saharan Africa, from Kenya to Namibia.",
      "Саванны, редколесья и пустыни Африки южнее Сахары — от Кении до Намибии.",
      "Saxroi Kabirdan janubdagi Afrikaning savanna, siyrak oʻrmon va choʻllari — Keniyadan Namibiyagacha.",
    ),
    coords: [[-2.6, 37.3], [-18.5, 24.0], [-19.5, 13.5], [-7.6, 36.8]],
    ancestry: ["eritherium", "moeritherium", "palaeomastodon", "gomphotheres", "primelephas"],
    relatives: ["Loxodonta cyclotis", "Elephas maximus", "Mammuthus primigenius"],
    lifestyle: [
      {
        t: l("Led by grandmothers", "Во главе — бабушки", "Buvilar boshchiligida"),
        d: l(
          "Herds of related females and calves follow the matriarch. Adult males leave and live alone or in loose bachelor groups.",
          "Стада родственных самок и слонят следуют за матриархом. Взрослые самцы уходят и живут поодиночке или в свободных холостяцких группах.",
          "Qarindosh urgʻochilar va fil bolalari podasi matriarxga ergashadi. Voyaga yetgan erkaklar ketib, yolgʻiz yoki erkin «boʻydoqlar» guruhida yashaydi.",
        ),
      },
      {
        t: l("Talking through the ground", "Разговор через землю", "Yer orqali soʻzlashuv"),
        d: l(
          "Elephants make deep rumbles below the range of human hearing. These sounds travel through the air and ground for several kilometres.",
          "Слоны издают низкое урчание ниже порога человеческого слуха. Эти звуки распространяются по воздуху и земле на несколько километров.",
          "Fillar inson eshitish chegarasidan past boʻlgan chuqur gʻuldirash chiqaradi. Bu tovushlar havo va yer orqali bir necha kilometrga tarqaladi.",
        ),
      },
      {
        t: l("Always eating", "Всегда за едой", "Doim ovqatlanadi"),
        d: l(
          "An adult elephant eats about 150 kg of plants and drinks up to 200 litres of water a day.",
          "Взрослый слон съедает около 150 кг растений и выпивает до 200 литров воды в день.",
          "Voyaga yetgan fil kuniga taxminan 150 kg oʻsimlik yeydi va 200 litrgacha suv ichadi.",
        ),
      },
    ],
    day: [
      { hours: 16, label: l("Feeding", "Кормёжка", "Ovqatlanish") },
      { hours: 4, label: l("Walking to water", "Переход к воде", "Suvga yurish") },
      { hours: 3, label: l("Sleeping", "Сон", "Uyqu") },
      { hours: 1, label: l("Bathing & dust baths", "Купание и пылевые ванны", "Choʻmilish va chang vannasi") },
    ],
    dietText: l(
      "A strict plant-eater: grasses in the wet season, then leaves, bark, roots and fruit in the dry season.",
      "Исключительно растительноядный: в сезон дождей — травы, в сухой сезон — листья, кора, корни и плоды.",
      "Faqat oʻsimlikxoʻr: yomgʻirli mavsumda oʻt, quruq mavsumda barg, poʻstloq, ildiz va mevalar.",
    ),
    prey: [
      { name: l("Grasses", "Травы", "Oʻtlar"), share: 50 },
      { name: l("Leaves & twigs", "Листья и ветки", "Barg va novdalar"), share: 30 },
      { name: l("Bark & roots", "Кора и корни", "Poʻstloq va ildizlar"), share: 12 },
      { name: l("Fruit", "Плоды", "Mevalar"), share: 8 },
    ],
    facts: [
      {
        t: l("A trunk with 40,000 muscles", "Хобот из 40 000 мышц", "40 000 muskulli xartum"),
        d: l("The trunk is a fused nose and upper lip that can lift a tree branch or pick a single berry.", "Хобот — это сросшиеся нос и верхняя губа; им слон поднимает ветку или срывает одну ягоду.", "Xartum — qoʻshilib ketgan burun va ustki lab; fil u bilan shoxni koʻtaradi yoki bitta rezavorni uzadi."),
      },
      {
        t: l("Ears that cool", "Уши-радиаторы", "Sovutuvchi quloqlar"),
        d: l("Huge ears full of blood vessels work like radiators, releasing heat as the elephant flaps them.", "Огромные уши с множеством сосудов работают как радиатор и отдают тепло, когда слон ими машет.", "Qon tomirlariga boy ulkan quloqlar radiator kabi ishlaydi va fil ularni silkitganda issiqlik chiqaradi."),
      },
      {
        t: l("They remember", "Они помнят", "Ular eslab qoladi"),
        d: l("Elephants recognise family members after years apart and return to the bones of dead relatives.", "Слоны узнают родных спустя годы разлуки и возвращаются к костям умерших сородичей.", "Fillar yillar oʻtib ham oila aʼzolarini taniydi va oʻlgan qarindoshlari suyaklari oldiga qaytadi."),
      },
    ],
    sounds: [sounds.elephantTrumpet],
    image: { file: "African_Bush_Elephant.jpg", credit: "Muhammad Mahdi Karim", license: "GFDL 1.2", focus: "50% 40%" },
  },

  // ───────────────────────────── POLAR BEAR ─────────────────────────────
  {
    slug: "polar-bear",
    name: l("Polar Bear", "Белый медведь", "Oq ayiq"),
    sci: "Ursus maritimus",
    authority: "Phipps, 1774",
    status: "VU",
    classification: { ...carnivora, family: "Ursidae", genus: "Ursus" },
    familyLabel: l("Ursidae (bears)", "Медвежьи (Ursidae)", "Ayiqsimonlar (Ursidae)"),
    habitats: ["arctic"],
    diet: "carnivore",
    activity: "cathemeral",
    continents: ["arctic", "namerica", "europe", "asia"],
    stats: { weight: [150, 700], length: [1.8, 2.5], lifespan: [20, 25], speed: 40, population: 26000, trend: "down" },
    tagline: l(
      "A marine mammal on four legs — the hunter of the Arctic sea ice.",
      "Морское млекопитающее на четырёх лапах — охотник арктических льдов.",
      "Toʻrt oyoqli dengiz sutemizuvchisi — Arktika muzliklarining ovchisi.",
    ),
    intro: [
      l(
        "The polar bear is the largest land carnivore, yet it spends most of its life on sea ice. Scientists classify it as a marine mammal because it depends on the ocean for food.",
        "Белый медведь — самый крупный наземный хищник, но большую часть жизни проводит на морском льду. Учёные относят его к морским млекопитающим, ведь пищу он добывает в океане.",
        "Oq ayiq eng yirik quruqlik yirtqichi, lekin umrining koʻp qismini dengiz muzida oʻtkazadi. Olimlar uni dengiz sutemizuvchisi deb tasniflaydi, chunki u ozuqasini okeandan oladi.",
      ),
      l(
        "Its future is tied to the ice: as the Arctic warms and sea ice melts earlier each year, bears have less time to hunt seals and must fast for longer.",
        "Его будущее связано со льдом: с потеплением Арктики лёд тает всё раньше, у медведей остаётся меньше времени на охоту за тюленями, и голодать приходится дольше.",
        "Uning kelajagi muz bilan bogʻliq: Arktika isib, muz har yili ertaroq erigani sari ayiqlarda tyulen ovlash uchun vaqt kamayadi va ular uzoqroq och qolishga majbur boʻladi.",
      ),
    ],
    range: l(
      "The Arctic Ocean and coasts of Canada, Alaska, Greenland, Norway (Svalbard) and Russia.",
      "Северный Ледовитый океан и побережья Канады, Аляски, Гренландии, Норвегии (Шпицберген) и России.",
      "Shimoliy Muz okeani hamda Kanada, Alyaska, Grenlandiya, Norvegiya (Shpitsbergen) va Rossiya qirgʻoqlari.",
    ),
    coords: [[70.1, -143.6], [58.8, -94.2], [78.2, 15.6], [72.0, 140.0], [76.0, -40.0]],
    ancestry: ["miacids", "cephalogale", "ursavus", "ursusEtruscus", "ursusArctosEarly"],
    relatives: ["brown-bear", "Ursus americanus", "Ailuropoda melanoleuca"],
    lifestyle: [
      {
        t: l("Waiting at the breathing hole", "Ожидание у лунки", "Nafas teshigi oldida kutish"),
        d: l(
          "Polar bears hunt ringed and bearded seals, often waiting motionless for hours beside a hole in the ice until a seal comes up to breathe.",
          "Белые медведи охотятся на кольчатых нерп и морских зайцев, часами неподвижно поджидая у лунки, пока тюлень не вынырнет подышать.",
          "Oq ayiqlar halqali va soqolli tyulenlarni ovlaydi, koʻpincha muz teshigi yonida tyulen nafas olish uchun chiqquncha soatlab qimirlamay kutadi.",
        ),
      },
      {
        t: l("Long-distance swimmers", "Пловцы на дальние дистанции", "Uzoq masofaga suzuvchilar"),
        d: l(
          "Polar bears can swim for days; one female was tracked swimming continuously for about 9 days across the Beaufort Sea.",
          "Белые медведи могут плыть днями; одну самку отследили, когда она непрерывно плыла около 9 дней через море Бофорта.",
          "Oq ayiqlar kunlab suza oladi; bir urgʻochi Bofort dengizi orqali taxminan 9 kun toʻxtovsiz suzgani kuzatilgan.",
        ),
      },
      {
        t: l("Born in a snow den", "Рождение в снежной берлоге", "Qor uyasida tugʻilish"),
        d: l(
          "Pregnant females dig dens in snowdrifts. Cubs are born in midwinter weighing only about 0.6 kg.",
          "Беременные самки роют берлоги в сугробах. Медвежата рождаются посреди зимы весом всего около 0,6 кг.",
          "Boʻgʻoz urgʻochilar qor uyumlarida uya qazadi. Ayiq bolalari qish oʻrtasida atigi 0,6 kg vazn bilan tugʻiladi.",
        ),
      },
    ],
    day: [
      { hours: 14, label: l("Resting & sleeping", "Отдых и сон", "Dam olish va uyqu") },
      { hours: 5, label: l("Hunting & still-waiting", "Охота и ожидание", "Ov va kutish") },
      { hours: 4, label: l("Walking & swimming", "Ходьба и плавание", "Yurish va suzish") },
      { hours: 1, label: l("Feeding", "Еда", "Ovqatlanish") },
    ],
    dietText: l(
      "Polar bears eat mostly seal blubber, an energy-rich fat. When the ice melts they may scavenge whale carcasses or eat birds' eggs, but these cannot replace seals.",
      "Белые медведи едят в основном тюлений жир — очень калорийную пищу. Когда лёд тает, они подбирают туши китов или едят птичьи яйца, но это не заменяет тюленей.",
      "Oq ayiqlar asosan energiyaga boy tyulen yogʻini yeydi. Muz eriganda ular kit tanalarini yoki qush tuxumlarini yeyishi mumkin, ammo bu tyulenning oʻrnini bosa olmaydi.",
    ),
    prey: [
      { name: l("Ringed seal", "Кольчатая нерпа", "Halqali tyulen"), share: 70 },
      { name: l("Bearded seal", "Морской заяц", "Soqolli tyulen"), share: 20 },
      { name: l("Carrion, birds & eggs", "Падаль, птицы и яйца", "Oʻlaksa, qushlar va tuxumlar"), share: 10 },
    ],
    facts: [
      {
        t: l("Not really white", "На самом деле не белый", "Aslida oq emas"),
        d: l("Polar bear fur is transparent and the skin underneath is black, which helps absorb warmth from the sun.", "Шерсть белого медведя прозрачная, а кожа под ней чёрная — это помогает поглощать солнечное тепло.", "Oq ayiqning juni shaffof, uning ostidagi terisi esa qora — bu quyosh issiqligini yutishga yordam beradi."),
      },
      {
        t: l("A young species", "Молодой вид", "Yosh tur"),
        d: l("Polar bears evolved from brown bears within the last few hundred thousand years — very recently in evolutionary time.", "Белые медведи произошли от бурых в последние несколько сотен тысяч лет — совсем недавно по меркам эволюции.", "Oq ayiqlar qoʻngʻir ayiqlardan soʻnggi bir necha yuz ming yil ichida kelib chiqqan — evolyutsiya oʻlchovida juda yaqinda."),
      },
      {
        t: l("Smell through ice", "Нюх сквозь лёд", "Muz orqali hid bilish"),
        d: l("A polar bear can smell a seal's breathing hole under a metre of snow.", "Белый медведь чует лунку тюленя под метровым слоем снега.", "Oq ayiq bir metr qor ostidagi tyulen teshigini hidlay oladi."),
      },
    ],
    sounds: [],
    image: { file: "Polar_Bear_-_Alaska_(cropped).jpg", credit: "Alan D. Wilson", license: BYSA3 },
  },

  // ───────────────────────────── CHEETAH ─────────────────────────────
  {
    slug: "cheetah",
    name: l("Cheetah", "Гепард", "Gepard"),
    sci: "Acinonyx jubatus",
    authority: "Schreber, 1775",
    status: "VU",
    classification: { ...carnivora, family: "Felidae", genus: "Acinonyx" },
    familyLabel: felidae,
    habitats: ["savanna", "desert"],
    diet: "carnivore",
    activity: "diurnal",
    continents: ["africa", "asia"],
    stats: { weight: [21, 72], length: [1.1, 1.5], lifespan: [10, 12], speed: 100, population: 6500, trend: "down" },
    tagline: l(
      "The fastest land animal — built for a sprint of a few hundred metres.",
      "Самое быстрое сухопутное животное — создано для спринта в несколько сотен метров.",
      "Eng tez quruqlik hayvoni — bir necha yuz metrlik yugurish uchun yaratilgan.",
    ),
    intro: [
      l(
        "The cheetah is a cat built like a greyhound: a light body, long legs, a flexible spine and semi-retractable claws that grip the ground like running spikes.",
        "Гепард — кошка, сложённая как борзая: лёгкое тело, длинные ноги, гибкий позвоночник и полувтяжные когти, которые цепляются за землю, как шипы кроссовок.",
        "Gepard — tozi kabi tuzilgan mushuk: yengil tana, uzun oyoqlar, egiluvchan umurtqa pogʻonasi va yerga shipovkadek yopishadigan yarim tortiladigan tirnoqlar.",
      ),
      l(
        "Unlike most big cats, cheetahs hunt by day to avoid lions and hyenas, which often steal their kills. A cheetah once lived in Central Asia too — including Uzbekistan and Turkmenistan — but the Asiatic cheetah now survives only in Iran.",
        "В отличие от большинства крупных кошек, гепарды охотятся днём, избегая львов и гиен, которые часто отбирают добычу. Когда-то гепард жил и в Средней Азии — в том числе в Узбекистане и Туркменистане, — но азиатский гепард сохранился только в Иране.",
        "Koʻpchilik katta mushuklardan farqli oʻlaroq, gepardlar oʻljasini tez-tez tortib oladigan sher va sirtlonlardan qochish uchun kunduzi ov qiladi. Bir vaqtlar gepard Markaziy Osiyoda ham — jumladan Oʻzbekiston va Turkmanistonda — yashagan, ammo Osiyo gepardi hozir faqat Eronda qolgan.",
      ),
    ],
    range: l(
      "Eastern and southern Africa, scattered parts of the Sahel, and a tiny population in Iran.",
      "Восточная и Южная Африка, отдельные районы Сахеля и крошечная популяция в Иране.",
      "Sharqiy va Janubiy Afrika, Saxelning ayrim hududlari va Erondagi juda kichik populyatsiya.",
    ),
    coords: [[-1.5, 35.1], [-20.0, 17.0], [-23.5, 31.5], [34.6, 55.9]],
    ancestry: ["miacids", "proailurus", "pseudaelurus", "acinonyxPardinensis"],
    relatives: ["Puma concolor", "Herpailurus yagouaroundi", "african-lion"],
    lifestyle: [
      {
        t: l("Speed with a limit", "Скорость с пределом", "Chegarali tezlik"),
        d: l(
          "A chase rarely lasts more than 20–30 seconds. Cheetahs overheat and tire quickly, so they stalk close before sprinting.",
          "Погоня редко длится больше 20–30 секунд. Гепарды быстро перегреваются и устают, поэтому подкрадываются ближе перед рывком.",
          "Quvish kamdan-kam 20–30 soniyadan oshadi. Gepardlar tez qizib ketadi va charchaydi, shuning uchun sakrashdan oldin yaqinroq poylab boradi.",
        ),
      },
      {
        t: l("Brothers stay together", "Братья держатся вместе", "Aka-ukalar birga qoladi"),
        d: l(
          "Females live alone, but brothers often form lifelong coalitions to hold territories together.",
          "Самки живут поодиночке, а братья часто образуют пожизненные коалиции, чтобы вместе удерживать территорию.",
          "Urgʻochilar yolgʻiz yashaydi, aka-ukalar esa hududni birga ushlab turish uchun koʻpincha umrbod ittifoq tuzadi.",
        ),
      },
      {
        t: l("A cat that chirps", "Кошка, которая чирикает", "Chiriqlaydigan mushuk"),
        d: l(
          "Cheetahs cannot roar. Instead they purr loudly and make bird-like chirps to call their cubs.",
          "Гепарды не умеют рычать. Зато они громко мурлычут и издают птичье «чириканье», подзывая детёнышей.",
          "Gepardlar oʻkira olmaydi. Buning oʻrniga ular baland xurillaydi va bolalarini chaqirish uchun qushga oʻxshab chiriqlaydi.",
        ),
      },
    ],
    day: [
      { hours: 12, label: l("Resting in shade", "Отдых в тени", "Soyada dam olish") },
      { hours: 6, label: l("Sleeping at night", "Ночной сон", "Tungi uyqu") },
      { hours: 4, label: l("Scanning & stalking", "Наблюдение и подкрадывание", "Kuzatish va poylash") },
      { hours: 2, label: l("Hunting & eating fast", "Охота и быстрая еда", "Ov va tez ovqatlanish") },
    ],
    dietText: l(
      "Cheetahs hunt small and medium antelopes. They eat quickly, before larger predators arrive to steal the meal.",
      "Гепарды охотятся на мелких и средних антилоп. Едят они быстро, пока не подоспели более крупные хищники.",
      "Gepardlar kichik va oʻrta antilopalarni ovlaydi. Yirikroq yirtqichlar kelib qolmasdan tez ovqatlanadi.",
    ),
    prey: [
      { name: l("Thomson's & Grant's gazelles", "Газели Томсона и Гранта", "Tomson va Grant jayronlari"), share: 50 },
      { name: l("Impala & springbok", "Импала и спрингбок", "Impala va springbok"), share: 25 },
      { name: l("Young wildebeest", "Детёныши гну", "Gnu bolalari"), share: 15 },
      { name: l("Hares & birds", "Зайцы и птицы", "Quyon va qushlar"), share: 10 },
    ],
    facts: [
      {
        t: l("0 to 100 in about 3 seconds", "До 100 км/ч за ~3 секунды", "~3 soniyada 100 km/soat"),
        d: l("Cheetahs accelerate faster than most sports cars, reaching up to about 100 km/h in short bursts.", "Гепард разгоняется быстрее большинства спорткаров, развивая около 100 км/ч на коротких отрезках.", "Gepard koʻp sport mashinalaridan tezroq tezlashadi va qisqa masofada 100 km/soatga yetadi."),
      },
      {
        t: l("Tear marks", "«Слёзные» полосы", "«Koʻz yosh» chiziqlari"),
        d: l("The black lines under the eyes reduce sun glare, like a footballer's eye black.", "Чёрные линии под глазами уменьшают солнечные блики — как у футболистов.", "Koʻz ostidagi qora chiziqlar quyosh nurining aksini kamaytiradi — xuddi futbolchilardagidek."),
      },
      {
        t: l("Tail as a rudder", "Хвост-руль", "Rul vazifasidagi dum"),
        d: l("A long, flat tail helps the cheetah balance and turn sharply at full speed.", "Длинный плоский хвост помогает гепарду держать равновесие и резко поворачивать на полной скорости.", "Uzun, yassi dum gepardga muvozanat saqlash va toʻliq tezlikda keskin burilishga yordam beradi."),
      },
    ],
    sounds: [],
    image: { file: "TheCheethcat.jpg", credit: "James Temple", license: BY, focus: "50% 30%" },
  },

  // ───────────────────────────── GORILLA ─────────────────────────────
  {
    slug: "mountain-gorilla",
    name: l("Mountain Gorilla", "Горная горилла", "Togʻ gorillasi"),
    sci: "Gorilla beringei beringei",
    authority: "Matschie, 1903",
    status: "EN",
    classification: { class: "Mammalia", order: "Primates", family: "Hominidae", genus: "Gorilla" },
    familyLabel: l("Hominidae (great apes)", "Гоминиды (Hominidae)", "Odamsimonlar (Hominidae)"),
    habitats: ["rainforest", "mountains"],
    diet: "herbivore",
    activity: "diurnal",
    continents: ["africa"],
    stats: { weight: [70, 200], length: [1.4, 1.8], lifespan: [35, 40], speed: 40, population: 1060, trend: "up" },
    tagline: l(
      "A gentle giant of the misty volcanoes — and a conservation success story.",
      "Добрый великан туманных вулканов — и история успеха охраны природы.",
      "Tumanli vulqonlarning yuvosh giganti — va tabiatni muhofaza qilishning muvaffaqiyat tarixi.",
    ),
    intro: [
      l(
        "Mountain gorillas live in just two forests: the Virunga volcanoes (Rwanda, Uganda and DR Congo) and Bwindi Impenetrable Forest in Uganda, at altitudes of 2,200–4,300 m.",
        "Горные гориллы живут всего в двух лесах: на вулканах Вирунга (Руанда, Уганда и ДР Конго) и в непроходимом лесу Бвинди (Уганда) на высоте 2200–4300 м.",
        "Togʻ gorillalari faqat ikki oʻrmonda yashaydi: Virunga vulqonlari (Ruanda, Uganda va KDR) va Ugandadagi Bvindi oʻtib boʻlmas oʻrmonida, 2200–4300 m balandlikda.",
      ),
      l(
        "In the 1980s only about 250 remained. Thanks to rangers, vets and community tourism, there are now more than 1,000 — one of very few great apes whose numbers are rising.",
        "В 1980-х их оставалось около 250. Благодаря рейнджерам, ветеринарам и местному туризму сейчас их больше 1000 — один из немногих видов человекообразных обезьян, чья численность растёт.",
        "1980-yillarda ularning 250 ga yaqini qolgan edi. Qoʻriqchilar, veterinarlar va mahalliy turizm tufayli hozir ular 1000 dan ortiq — soni oʻsib borayotgan kam sonli odamsimon maymunlardan biri.",
      ),
    ],
    range: l(
      "Virunga Mountains (Rwanda, Uganda, DR Congo) and Bwindi Impenetrable National Park (Uganda).",
      "Горы Вирунга (Руанда, Уганда, ДР Конго) и национальный парк Бвинди (Уганда).",
      "Virunga togʻlari (Ruanda, Uganda, KDR) va Bvindi milliy bogʻi (Uganda).",
    ),
    coords: [[-1.48, 29.5], [-1.05, 29.7]],
    ancestry: ["purgatorius", "aegyptopithecus", "proconsul", "chororapithecus"],
    relatives: ["Gorilla gorilla", "Pan troglodytes", "Homo sapiens"],
    lifestyle: [
      {
        t: l("The silverback's family", "Семья сильвербэка", "Kumushrang yelkalining oilasi"),
        d: l(
          "Groups are led by a mature male whose back turns silver with age. He protects the group and decides where it travels each day.",
          "Группы ведёт взрослый самец, чья спина с возрастом становится серебристой. Он защищает группу и решает, куда она пойдёт.",
          "Guruhlarni yoshi bilan orqasi kumushrang tusga kiradigan katta erkak boshqaradi. U guruhni himoya qiladi va har kuni qayerga borishni hal qiladi.",
        ),
      },
      {
        t: l("A new nest every night", "Новое гнездо каждую ночь", "Har kecha yangi uya"),
        d: l(
          "Every evening each gorilla builds a nest of leaves and branches on the ground or in a tree to sleep in.",
          "Каждый вечер каждая горилла строит гнездо из листьев и веток на земле или на дереве, чтобы спать.",
          "Har oqshom har bir gorilla uxlash uchun yerda yoki daraxtda barg va shoxlardan uya quradi.",
        ),
      },
      {
        t: l("Chest-beating", "Удары в грудь", "Koʻkragiga urish"),
        d: l(
          "Silverbacks beat their chests to signal size and strength — the sound can carry more than a kilometre through the forest.",
          "Сильвербэки бьют себя в грудь, показывая размер и силу, — звук разносится по лесу больше чем на километр.",
          "Kumushrang yelkalilar oʻz kattaligi va kuchini koʻrsatish uchun koʻkragiga uradi — bu tovush oʻrmonda bir kilometrdan uzoqqa eshitiladi.",
        ),
      },
    ],
    day: [
      { hours: 12, label: l("Sleeping in nests", "Сон в гнёздах", "Uyalarda uxlash") },
      { hours: 7, label: l("Feeding", "Кормёжка", "Ovqatlanish") },
      { hours: 3, label: l("Midday rest & play", "Полуденный отдых и игры", "Tushki dam va oʻyin") },
      { hours: 2, label: l("Travelling", "Переходы", "Yurish") },
    ],
    dietText: l(
      "Mostly leaves, shoots and stems of wild celery, thistles, nettles and bamboo, plus some bark, roots and occasionally ants.",
      "В основном листья, побеги и стебли дикого сельдерея, чертополоха, крапивы и бамбука, а также кора, корни и иногда муравьи.",
      "Asosan yovvoyi selderey, qushqoʻnmas, qichitqi oʻt va bambukning barg, novda va poyalari, shuningdek poʻstloq, ildiz va ba'zan chumolilar.",
    ),
    prey: [
      { name: l("Leaves & shoots", "Листья и побеги", "Barg va novdalar"), share: 70 },
      { name: l("Stems & pith", "Стебли и сердцевина", "Poya va oʻzak"), share: 20 },
      { name: l("Roots, bark & fruit", "Корни, кора и плоды", "Ildiz, poʻstloq va meva"), share: 9 },
      { name: l("Insects", "Насекомые", "Hasharotlar"), share: 1 },
    ],
    facts: [
      {
        t: l("98% shared DNA", "98% общей ДНК", "98% umumiy DNK"),
        d: l("Gorillas share about 98% of their DNA with humans; only chimpanzees and bonobos are closer relatives.", "Гориллы разделяют с человеком около 98% ДНК; ближе к нам только шимпанзе и бонобо.", "Gorillalar inson bilan DNKning 98% ga yaqinini baham koʻradi; bizga faqat shimpanze va bonobolar yaqinroq."),
      },
      {
        t: l("Unique nose prints", "Уникальный «отпечаток носа»", "Betakror burun izi"),
        d: l("Researchers identify individual gorillas by the wrinkles on their noses.", "Исследователи узнают каждую гориллу по морщинкам на носу.", "Tadqiqotchilar har bir gorillani burnidagi ajinlardan taniydi."),
      },
      {
        t: l("Thick fur for the cold", "Густой мех от холода", "Sovuqqa qarshi qalin jun"),
        d: l("Mountain gorillas have longer, thicker fur than lowland gorillas because nights on the volcanoes are cold.", "У горных горилл мех длиннее и гуще, чем у равнинных, ведь ночи на вулканах холодные.", "Togʻ gorillalarining juni tekislik gorillalarinikidan uzunroq va qalinroq, chunki vulqonlardagi tunlar sovuq."),
      },
    ],
    sounds: [],
    image: { file: "Susa_group,_mountain_gorilla.jpg", credit: "d_proffer (Flickr)", license: BY, focus: "50% 35%" },
  },

  // ───────────────────────────── GOLDEN EAGLE ─────────────────────────────
  {
    slug: "golden-eagle",
    name: l("Golden Eagle", "Беркут", "Burgut"),
    sci: "Aquila chrysaetos",
    authority: "Linnaeus, 1758",
    status: "LC",
    classification: { class: "Aves", order: "Accipitriformes", family: "Accipitridae", genus: "Aquila" },
    familyLabel: l("Accipitridae (hawks & eagles)", "Ястребиные (Accipitridae)", "Qirgʻiysimonlar (Accipitridae)"),
    habitats: ["mountains", "desert", "savanna"],
    diet: "carnivore",
    activity: "diurnal",
    continents: ["namerica", "europe", "asia", "africa"],
    stats: { weight: [3, 6.7], length: [1.8, 2.3], lengthKind: "wingspan", lifespan: [20, 30], speed: 240, population: 300000, trend: "stable" },
    tagline: l(
      "A living descendant of the dinosaurs — and the hunting partner of Central Asia's berkutchi.",
      "Живой потомок динозавров — и охотничий напарник беркутчи Средней Азии.",
      "Dinozavrlarning tirik avlodi — va Markaziy Osiyo burgutchilarining ov hamrohi.",
    ),
    intro: [
      l(
        "Like all birds, the golden eagle is a living dinosaur: birds descend from small feathered theropods. Today it is one of the most widespread eagles, nesting on cliffs from Scotland to Japan and across North America.",
        "Как и все птицы, беркут — живой динозавр: птицы произошли от мелких пернатых теропод. Сегодня это один из самых широко распространённых орлов, гнездящийся на скалах от Шотландии до Японии и по всей Северной Америке.",
        "Barcha qushlar kabi burgut ham tirik dinozavr: qushlar kichik patli teropodlardan kelib chiqqan. Bugun u eng keng tarqalgan burgutlardan biri boʻlib, Shotlandiyadan Yaponiyagacha va butun Shimoliy Amerikadagi qoyalarda uya quradi.",
      ),
      l(
        "In Central Asia, including Uzbekistan and Kazakhstan, falconers called berkutchi have trained golden eagles to hunt foxes and hares for centuries.",
        "В Средней Азии, в том числе в Узбекистане и Казахстане, сокольники-беркутчи веками приручают беркутов для охоты на лис и зайцев.",
        "Markaziy Osiyoda, jumladan Oʻzbekiston va Qozogʻistonda, burgutchilar asrlar davomida burgutlarni tulki va quyon ovlashga oʻrgatib kelgan.",
      ),
    ],
    range: l(
      "Mountains and open country across North America, Europe, North Africa and Asia, including the mountains of Uzbekistan.",
      "Горы и открытые пространства Северной Америки, Европы, Северной Африки и Азии, включая горы Узбекистана.",
      "Shimoliy Amerika, Yevropa, Shimoliy Afrika va Osiyoning togʻ va ochiq hududlari, jumladan Oʻzbekiston togʻlari.",
    ),
    coords: [[57.5, -5.3], [41.3, 69.9], [43.0, -110.0], [47.0, 88.0], [36.0, 138.0]],
    ancestry: ["archosaurs", "archaeopteryx", "neornithes", "accipitrids"],
    relatives: ["Aquila heliaca", "Aquila audax", "Haliaeetus leucocephalus"],
    lifestyle: [
      {
        t: l("Partners for life", "Пара на всю жизнь", "Umrbod juftlik"),
        d: l(
          "Pairs usually stay together for many years and defend a large home range, often using several nests that they repair year after year.",
          "Пары обычно держатся вместе много лет и защищают большой участок, часто используя несколько гнёзд, которые чинят год за годом.",
          "Juftliklar odatda koʻp yillar birga yashaydi va katta hududni himoya qiladi, koʻpincha yildan-yilga taʼmirlanadigan bir nechta uyadan foydalanadi.",
        ),
      },
      {
        t: l("The stoop", "Пике", "Shoʻngʻish"),
        d: l(
          "When diving on prey, a golden eagle folds its wings and can reach roughly 240 km/h.",
          "Пикируя на добычу, беркут складывает крылья и может развить около 240 км/ч.",
          "Oʻljaga shoʻngʻiganda burgut qanotlarini yigʻadi va taxminan 240 km/soat tezlikka erishadi.",
        ),
      },
      {
        t: l("Eyes like binoculars", "Глаза как бинокль", "Durbindek koʻzlar"),
        d: l(
          "Its eyesight is several times sharper than a human's — it can spot a hare from more than a kilometre away.",
          "Его зрение в несколько раз острее человеческого — он замечает зайца более чем за километр.",
          "Uning koʻrish qobiliyati odamnikidan bir necha baravar oʻtkir — quyonni bir kilometrdan uzoqdan koʻradi.",
        ),
      },
    ],
    day: [
      { hours: 10, label: l("Roosting at night", "Ночёвка", "Tunash") },
      { hours: 8, label: l("Perching & watching", "Наблюдение с присады", "Qoʻnib kuzatish") },
      { hours: 4, label: l("Soaring & hunting", "Парение и охота", "Parvoz va ov") },
      { hours: 2, label: l("Nest care & feeding", "Гнездо и кормёжка", "Uya va ovqatlanish") },
    ],
    dietText: l(
      "Golden eagles mainly hunt medium-sized mammals such as hares, rabbits, marmots and ground squirrels, plus birds; in winter they also eat carrion.",
      "Беркуты охотятся в основном на средних млекопитающих — зайцев, кроликов, сурков и сусликов, а также на птиц; зимой едят и падаль.",
      "Burgutlar asosan quyon, tovushqon, sugʻur va yumronqoziq kabi oʻrta sutemizuvchilarni hamda qushlarni ovlaydi; qishda oʻlaksa ham yeydi.",
    ),
    prey: [
      { name: l("Hares & rabbits", "Зайцы и кролики", "Quyon va tovushqonlar"), share: 45 },
      { name: l("Marmots & ground squirrels", "Сурки и суслики", "Sugʻur va yumronqoziqlar"), share: 25 },
      { name: l("Birds", "Птицы", "Qushlar"), share: 20 },
      { name: l("Carrion & other", "Падаль и другое", "Oʻlaksa va boshqalar"), share: 10 },
    ],
    facts: [
      {
        t: l("A national symbol", "Национальный символ", "Milliy ramz"),
        d: l("The golden eagle is the national bird of Mexico, Albania, Germany, Austria and Kazakhstan.", "Беркут — национальная птица Мексики, Албании, Германии, Австрии и Казахстана.", "Burgut Meksika, Albaniya, Germaniya, Avstriya va Qozogʻistonning milliy qushi."),
      },
      {
        t: l("Feathered legs", "Оперённые ноги", "Patli oyoqlar"),
        d: l("Golden eagles have feathers down to their toes — a feature of the 'booted eagles'.", "У беркутов оперение доходит до пальцев — признак «сапожковых» орлов.", "Burgutlarning patlari barmoqlarigacha yetadi — bu «etikli» burgutlarning belgisi."),
      },
      {
        t: l("Huge nests", "Огромные гнёзда", "Ulkan uyalar"),
        d: l("Nests reused for decades can grow to 2 m wide and over 1 m deep.", "Гнёзда, используемые десятилетиями, достигают 2 м в ширину и более 1 м в глубину.", "Oʻn yillar davomida foydalaniladigan uyalar eni 2 m va chuqurligi 1 m dan oshishi mumkin."),
      },
    ],
    sounds: [sounds.eagleCall, sounds.eagleShort],
    image: { file: "Golden_Eagle_flying.jpg", credit: "Chuck Abbe", license: BY },
  },

  // ───────────────────────────── NILE CROCODILE ─────────────────────────────
  {
    slug: "nile-crocodile",
    name: l("Nile Crocodile", "Нильский крокодил", "Nil timsohi"),
    sci: "Crocodylus niloticus",
    authority: "Laurenti, 1768",
    status: "LC",
    classification: { class: "Reptilia", order: "Crocodilia", family: "Crocodylidae", genus: "Crocodylus" },
    familyLabel: l("Crocodylidae (crocodiles)", "Настоящие крокодилы (Crocodylidae)", "Haqiqiy timsohlar (Crocodylidae)"),
    habitats: ["wetlands", "savanna"],
    diet: "carnivore",
    activity: "cathemeral",
    continents: ["africa"],
    stats: { weight: [225, 750], length: [3.5, 5.0], lifespan: [45, 70], speed: 30, population: 250000, trend: "stable" },
    tagline: l(
      "A survivor whose family outlived the dinosaurs.",
      "Выживший, чья родословная пережила динозавров.",
      "Ajdodlari dinozavrlardan ham uzoq yashagan omon qoluvchi.",
    ),
    intro: [
      l(
        "The Nile crocodile is Africa's largest reptile. Crocodiles belong to the archosaurs — the same great group as dinosaurs and birds — and their lineage has survived for more than 200 million years.",
        "Нильский крокодил — самая крупная рептилия Африки. Крокодилы относятся к архозаврам — той же группе, что динозавры и птицы, — и их линия существует более 200 миллионов лет.",
        "Nil timsohi Afrikaning eng yirik sudralib yuruvchisi. Timsohlar arxozavrlarga — dinozavrlar va qushlar bilan bir guruhga mansub va ularning nasli 200 million yildan ortiq yashab kelmoqda.",
      ),
      l(
        "It is a patient ambush hunter, lying still in the water with only its eyes and nostrils above the surface, waiting for animals that come to drink.",
        "Это терпеливый охотник из засады: он неподвижно лежит в воде, выставив наружу только глаза и ноздри, и ждёт животных, пришедших на водопой.",
        "Bu sabrli pistirmachi ovchi: u suvda qimirlamay yotadi, faqat koʻzlari va burun teshiklari suvdan chiqib turadi, suv ichgani kelgan hayvonlarni kutadi.",
      ),
    ],
    range: l(
      "Rivers, lakes and swamps across sub-Saharan Africa and the Nile basin; also Madagascar.",
      "Реки, озёра и болота Африки южнее Сахары и бассейна Нила, а также Мадагаскар.",
      "Saxroi Kabirdan janubdagi Afrika va Nil havzasidagi daryo, koʻl va botqoqlar, shuningdek Madagaskar.",
    ),
    coords: [[-1.5, 35.0], [3.0, 32.0], [-17.9, 25.8], [-19.0, 46.7], [24.0, 32.9]],
    ancestry: ["archosaurs", "hesperosuchus", "protosuchus", "sarcosuchus", "crocodylus"],
    relatives: ["Crocodylus porosus", "Crocodylus suchus", "Alligator mississippiensis"],
    lifestyle: [
      {
        t: l("The great river crossing", "Великая переправа", "Buyuk daryo kechuvi"),
        d: l(
          "In East Africa, crocodiles gather at the Mara River each year to ambush migrating wildebeest and zebras.",
          "В Восточной Африке крокодилы ежегодно собираются на реке Мара, подстерегая мигрирующих гну и зебр.",
          "Sharqiy Afrikada timsohlar har yili Mara daryosida koʻchib yuruvchi gnu va zebralarni poylash uchun yigʻiladi.",
        ),
      },
      {
        t: l("Caring mothers", "Заботливые матери", "Gʻamxoʻr onalar"),
        d: l(
          "Females guard their nest for about three months, then carry the hatchlings gently to the water in their jaws.",
          "Самки около трёх месяцев охраняют гнездо, а затем бережно переносят вылупившихся детёнышей к воде в пасти.",
          "Urgʻochilar uyasini taxminan uch oy qoʻriqlaydi, soʻngra tuxumdan chiqqan bolalarini ogʻzida ehtiyotkorlik bilan suvga olib boradi.",
        ),
      },
      {
        t: l("Sunbathing to stay warm", "Греются на солнце", "Isinish uchun quyoshda yotish"),
        d: l(
          "As cold-blooded animals, crocodiles bask with open mouths to warm up and to release heat.",
          "Как холоднокровные животные, крокодилы греются на солнце с открытой пастью, чтобы нагреться и отдать лишнее тепло.",
          "Sovuqqonli hayvon sifatida timsohlar isinish va ortiqcha issiqlikni chiqarish uchun ogʻzini ochib quyoshda yotadi.",
        ),
      },
    ],
    day: [
      { hours: 10, label: l("Lying in water", "Лежание в воде", "Suvda yotish") },
      { hours: 8, label: l("Basking on banks", "Грелка на берегу", "Qirgʻoqda isinish") },
      { hours: 5, label: l("Night hunting", "Ночная охота", "Tungi ov") },
      { hours: 1, label: l("Feeding", "Еда", "Ovqatlanish") },
    ],
    dietText: l(
      "Young crocodiles eat insects, frogs and small fish. Adults eat mainly fish but can take antelopes, zebras and even buffalo at the water's edge.",
      "Молодые крокодилы едят насекомых, лягушек и мелкую рыбу. Взрослые питаются в основном рыбой, но могут схватить у воды антилопу, зебру и даже буйвола.",
      "Yosh timsohlar hasharot, qurbaqa va mayda baliq yeydi. Kattalari asosan baliq bilan oziqlanadi, lekin suv boʻyida antilopa, zebra va hatto qoʻtosni ham tutishi mumkin.",
    ),
    prey: [
      { name: l("Fish", "Рыба", "Baliq"), share: 70 },
      { name: l("Antelopes & zebras", "Антилопы и зебры", "Antilopa va zebralar"), share: 15 },
      { name: l("Birds & reptiles", "Птицы и рептилии", "Qushlar va sudralib yuruvchilar"), share: 10 },
      { name: l("Other", "Другое", "Boshqa"), share: 5 },
    ],
    facts: [
      {
        t: l("Temperature decides sex", "Пол решает температура", "Jinsni harorat belgilaydi"),
        d: l("The temperature of the nest determines whether hatchlings become males or females.", "Температура гнезда определяет, кем станут детёныши — самцами или самками.", "Uyaning harorati tuxumdan chiqadiganlarning erkak yoki urgʻochi boʻlishini belgilaydi."),
      },
      {
        t: l("One of the strongest bites", "Один из сильнейших укусов", "Eng kuchli tishlashlardan biri"),
        d: l("Crocodiles have one of the strongest bites ever measured in living animals.", "У крокодилов один из самых сильных укусов среди всех измеренных животных.", "Timsohlar oʻlchangan tirik hayvonlar orasida eng kuchli tishlashlardan biriga ega."),
      },
      {
        t: l("Hearts with a trick", "Сердце с секретом", "Sirli yurak"),
        d: l("A special valve lets a crocodile redirect blood away from its lungs during long dives.", "Особый клапан позволяет крокодилу отводить кровь от лёгких во время долгих погружений.", "Maxsus klapan timsohga uzoq shoʻngʻish paytida qonni oʻpkadan boshqa tomonga yoʻnaltirish imkonini beradi."),
      },
    ],
    sounds: [],
    image: { file: "Nile_crocodile_head.jpg", credit: "Leigh Bedford", license: BY },
  },

  // ───────────────────────────── SNOW LEOPARD ─────────────────────────────
  {
    slug: "snow-leopard",
    name: l("Snow Leopard", "Снежный барс", "Qor qoploni (irbis)"),
    sci: "Panthera uncia",
    authority: "Schreber, 1775",
    status: "VU",
    classification: { ...carnivora, family: "Felidae", genus: "Panthera" },
    familyLabel: felidae,
    habitats: ["mountains"],
    diet: "carnivore",
    activity: "crepuscular",
    continents: ["asia"],
    stats: { weight: [22, 55], length: [0.75, 1.3], lifespan: [10, 15], speed: 65, population: 4000, trend: "down" },
    tagline: l(
      "The 'ghost of the mountains' — including the mountains of Uzbekistan.",
      "«Призрак гор» — в том числе гор Узбекистана.",
      "«Togʻlar arvohi» — jumladan Oʻzbekiston togʻlarining ham.",
    ),
    intro: [
      l(
        "The snow leopard lives high in the mountains of Central and South Asia, usually between 3,000 and 4,500 m. In Uzbekistan it survives in the Chatkal and Gissar ranges, and it is a symbol of the region's wild mountains.",
        "Снежный барс живёт высоко в горах Центральной и Южной Азии, обычно на высоте 3000–4500 м. В Узбекистане он сохранился в Чаткальском и Гиссарском хребтах и стал символом диких гор региона.",
        "Irbis Markaziy va Janubiy Osiyoning baland togʻlarida, odatda 3000–4500 m balandlikda yashaydi. Oʻzbekistonda u Chotqol va Hisor tizmalarida saqlanib qolgan va mintaqa yovvoyi togʻlarining ramziga aylangan.",
      ),
      l(
        "So rarely seen that its population is still hard to count, it is threatened by poaching, loss of prey and conflict with herders.",
        "Его так редко видят, что численность до сих пор трудно подсчитать; ему угрожают браконьерство, сокращение добычи и конфликты с пастухами.",
        "U shunchalik kam koʻrinadiki, sonini hisoblash hali ham qiyin; unga brakonerlik, oʻljaning kamayishi va choʻponlar bilan toʻqnashuv tahdid soladi.",
      ),
    ],
    range: l(
      "Mountains of 12 countries: from the Himalaya and Tibet to the Tian Shan, Pamir and Altai, including Uzbekistan.",
      "Горы 12 стран: от Гималаев и Тибета до Тянь-Шаня, Памира и Алтая, включая Узбекистан.",
      "12 davlat togʻlari: Himolay va Tibetdan Tyan-Shan, Pomir va Oltoygacha, jumladan Oʻzbekiston.",
    ),
    coords: [[41.6, 70.1], [38.7, 68.5], [34.1, 77.6], [43.0, 85.0], [49.0, 91.0], [32.0, 88.0]],
    ancestry: ["miacids", "proailurus", "pseudaelurus", "pantheraBlytheae"],
    relatives: ["siberian-tiger", "african-lion", "Panthera pardus"],
    lifestyle: [
      {
        t: l("Built for cliffs", "Создан для скал", "Qoyalar uchun yaratilgan"),
        d: l(
          "Large paws work like snowshoes, short front legs and powerful back legs allow leaps of up to 9 m between rocks.",
          "Большие лапы работают как снегоступы, а мощные задние ноги позволяют прыгать между скалами до 9 м.",
          "Katta panjalar qor poyabzalidek ishlaydi, kuchli orqa oyoqlar esa qoyalar orasida 9 m gacha sakrash imkonini beradi.",
        ),
      },
      {
        t: l("A tail like a scarf", "Хвост-шарф", "Sharfdek dum"),
        d: l(
          "The long, thick tail helps with balance and is wrapped around the face like a scarf when the cat sleeps.",
          "Длинный пушистый хвост помогает держать равновесие, а во сне барс укрывает им морду, как шарфом.",
          "Uzun, qalin dum muvozanatga yordam beradi, irbis uxlaganda uni sharf kabi yuziga oʻraydi.",
        ),
      },
      {
        t: l("Quiet hunter", "Тихий охотник", "Sokin ovchi"),
        d: l(
          "Snow leopards cannot roar. They hunt at dawn and dusk, stalking wild sheep and goats on steep slopes.",
          "Снежные барсы не умеют рычать. Они охотятся на рассвете и в сумерках, выслеживая горных баранов и козлов на крутых склонах.",
          "Irbislar oʻkira olmaydi. Ular tong va shom paytida tik yonbagʻirlarda yovvoyi qoʻy va echkilarni poylab ov qiladi.",
        ),
      },
    ],
    day: [
      { hours: 14, label: l("Resting on ledges", "Отдых на уступах", "Qoya tokchalarida dam") },
      { hours: 6, label: l("Patrolling ridges", "Обход хребтов", "Tizmalarni aylanish") },
      { hours: 3, label: l("Stalking at dawn/dusk", "Охота в сумерках", "Shomda poylash") },
      { hours: 1, label: l("Feeding", "Еда", "Ovqatlanish") },
    ],
    dietText: l(
      "Its main prey are mountain ungulates — Siberian ibex, argali and blue sheep — plus marmots, pikas and birds. One large kill can feed it for a week.",
      "Основная добыча — горные копытные: сибирский козерог, архар и голубой баран, а также сурки, пищухи и птицы. Одной крупной добычи хватает на неделю.",
      "Asosiy oʻljasi — togʻ tuyoqlilari: Sibir togʻ echkisi, arxar va moviy qoʻy, shuningdek sugʻur, pishuxa va qushlar. Bitta yirik oʻlja unga bir haftaga yetadi.",
    ),
    prey: [
      { name: l("Siberian ibex", "Сибирский козерог", "Sibir togʻ echkisi"), share: 45 },
      { name: l("Argali & blue sheep", "Архар и голубой баран", "Arxar va moviy qoʻy"), share: 25 },
      { name: l("Marmots & pikas", "Сурки и пищухи", "Sugʻur va pishuxalar"), share: 20 },
      { name: l("Birds & other", "Птицы и другое", "Qushlar va boshqalar"), share: 10 },
    ],
    facts: [
      {
        t: l("Oldest big-cat lineage?", "Древнейшая ветвь больших кошек?", "Katta mushuklarning eng qadimgi shoxi?"),
        d: l("The oldest known Panthera fossil, from Tibet, looks strikingly like a snow leopard.", "Древнейшая известная окаменелость Panthera из Тибета поразительно похожа на снежного барса.", "Tibetdan topilgan eng qadimgi Panthera qazilmasi irbisga juda oʻxshaydi."),
      },
      {
        t: l("Closest to the tiger", "Ближе всех к тигру", "Yoʻlbarsga eng yaqin"),
        d: l("DNA shows the snow leopard's closest living relative is the tiger.", "ДНК показывает, что ближайший живой родственник снежного барса — тигр.", "DNK irbisning eng yaqin tirik qarindoshi yoʻlbars ekanini koʻrsatadi."),
      },
      {
        t: l("Smoky eyes", "Дымчатые глаза", "Tutunrang koʻzlar"),
        d: l("Unlike other big cats, snow leopards have pale green or grey eyes.", "В отличие от других больших кошек, у снежного барса светло-зелёные или серые глаза.", "Boshqa katta mushuklardan farqli oʻlaroq, irbisning koʻzlari och yashil yoki kulrang."),
      },
    ],
    sounds: [],
    image: { file: "Irbis4.JPG", credit: "Irbis1983 (Wikimedia Commons)", license: BYSA3 },
  },

  // ───────────────────────────── BROWN BEAR ─────────────────────────────
  {
    slug: "brown-bear",
    name: l("Brown Bear", "Бурый медведь", "Qoʻngʻir ayiq"),
    sci: "Ursus arctos",
    authority: "Linnaeus, 1758",
    status: "LC",
    classification: { ...carnivora, family: "Ursidae", genus: "Ursus" },
    familyLabel: l("Ursidae (bears)", "Медвежьи (Ursidae)", "Ayiqsimonlar (Ursidae)"),
    habitats: ["forest", "mountains", "arctic"],
    diet: "omnivore",
    activity: "crepuscular",
    continents: ["namerica", "europe", "asia"],
    stats: { weight: [80, 600], length: [1.5, 2.8], lifespan: [20, 30], speed: 56, population: 200000, trend: "stable" },
    tagline: l(
      "The giant omnivore of northern forests, from Kamchatka to Alaska — and the Tian Shan.",
      "Гигантский всеядный обитатель северных лесов от Камчатки до Аляски — и Тянь-Шаня.",
      "Kamchatkadan Alyaskagacha — va Tyan-Shangacha — shimoliy oʻrmonlarning ulkan hammaxoʻri.",
    ),
    intro: [
      l(
        "The brown bear is one of the largest land carnivores, yet most of its food is plants. Its size varies enormously: from about 80 kg in dry mountains to over 600 kg for salmon-fed Kodiak bears in Alaska.",
        "Бурый медведь — один из крупнейших наземных хищников, но большая часть его пищи — растения. Размеры сильно различаются: от ~80 кг в сухих горах до более 600 кг у кадьякских медведей Аляски, питающихся лососем.",
        "Qoʻngʻir ayiq eng yirik quruqlik yirtqichlaridan biri, lekin ozuqasining katta qismi oʻsimliklardir. Kattaligi juda farq qiladi: quruq togʻlarda ~80 kg dan Alyaskaning losos bilan oziqlanadigan Kodiak ayiqlarida 600 kg dan ortiq.",
      ),
      l(
        "A subspecies, the Tian Shan brown bear, lives in the mountains of Uzbekistan, Kyrgyzstan and Kazakhstan, known for its pale fur and white claws.",
        "Подвид — тяньшанский бурый медведь — живёт в горах Узбекистана, Кыргызстана и Казахстана; он известен светлым мехом и белыми когтями.",
        "Uning kenja turi — Tyan-Shan qoʻngʻir ayigʻi Oʻzbekiston, Qirgʻiziston va Qozogʻiston togʻlarida yashaydi; u och rangli juni va oq tirnoqlari bilan mashhur.",
      ),
    ],
    range: l(
      "Northern Eurasia and north-western North America, with isolated populations in Europe and Central Asia.",
      "Северная Евразия и северо-запад Северной Америки, с изолированными популяциями в Европе и Средней Азии.",
      "Shimoliy Yevrosiyo va Shimoliy Amerikaning shimoli-gʻarbi, Yevropa va Markaziy Osiyoda alohida populyatsiyalar bilan.",
    ),
    coords: [[57.5, -153.5], [56.0, 160.0], [62.0, 100.0], [41.5, 70.5], [45.5, 25.0], [61.5, 25.0]],
    ancestry: ["miacids", "cephalogale", "ursavus", "ursusEtruscus"],
    relatives: ["polar-bear", "Ursus americanus", "Ursus spelaeus"],
    lifestyle: [
      {
        t: l("The long winter sleep", "Долгая зимняя спячка", "Uzoq qishki uyqu"),
        d: l(
          "Brown bears spend up to 7 months in a den in winter, living off fat. Cubs are born in the den in January or February.",
          "Бурые медведи проводят в берлоге до 7 месяцев, живя за счёт жира. Медвежата рождаются в берлоге в январе–феврале.",
          "Qoʻngʻir ayiqlar qishda 7 oygacha inida yogʻ hisobiga yashaydi. Ayiq bolalari inida yanvar–fevralda tugʻiladi.",
        ),
      },
      {
        t: l("Fishing season", "Рыбный сезон", "Baliq mavsumi"),
        d: l(
          "In Alaska and Kamchatka, bears gather at rivers to catch salmon, sometimes eating dozens in a day.",
          "На Аляске и Камчатке медведи собираются у рек ловить лосося, иногда съедая десятки рыб за день.",
          "Alyaska va Kamchatkada ayiqlar losos tutish uchun daryolar boʻyida yigʻiladi va ba'zan kuniga oʻnlab baliq yeydi.",
        ),
      },
      {
        t: l("Mostly alone", "В основном в одиночку", "Asosan yolgʻiz"),
        d: l(
          "Adults live alone except for mothers with cubs, which stay with her for 2–3 years.",
          "Взрослые живут поодиночке, кроме матерей с медвежатами, которые остаются с ней 2–3 года.",
          "Kattalar yolgʻiz yashaydi, faqat ona ayiq bolalari bilan 2–3 yil birga boʻladi.",
        ),
      },
    ],
    day: [
      { hours: 10, label: l("Sleeping", "Сон", "Uyqu") },
      { hours: 10, label: l("Foraging & feeding", "Поиск корма и еда", "Ozuqa izlash va yeyish") },
      { hours: 3, label: l("Travelling", "Переходы", "Yurish") },
      { hours: 1, label: l("Resting & grooming", "Отдых и уход", "Dam olish va parvarish") },
    ],
    dietText: l(
      "A true omnivore: grasses, roots, berries and nuts make up most of its diet, plus insects, salmon, rodents and sometimes deer or carrion.",
      "Настоящий всеядный: основу питания составляют травы, корни, ягоды и орехи, а также насекомые, лосось, грызуны и иногда олени или падаль.",
      "Haqiqiy hammaxoʻr: ozuqasining asosini oʻt, ildiz, rezavor va yongʻoqlar tashkil qiladi, shuningdek hasharotlar, losos, kemiruvchilar va ba'zan bugʻu yoki oʻlaksa.",
    ),
    prey: [
      { name: l("Grasses, roots & berries", "Травы, корни и ягоды", "Oʻt, ildiz va rezavorlar"), share: 60 },
      { name: l("Fish (salmon)", "Рыба (лосось)", "Baliq (losos)"), share: 15 },
      { name: l("Insects & rodents", "Насекомые и грызуны", "Hasharot va kemiruvchilar"), share: 15 },
      { name: l("Deer & carrion", "Олени и падаль", "Bugʻu va oʻlaksa"), share: 10 },
    ],
    facts: [
      {
        t: l("Hump of muscle", "Мышечный горб", "Muskul doʻngi"),
        d: l("The shoulder hump is solid muscle that powers digging for roots and ground squirrels.", "Горб на плечах — это мышцы, которые помогают выкапывать корни и сусликов.", "Yelkadagi doʻng — ildiz va yumronqoziqlarni qazish uchun kuch beradigan muskul."),
      },
      {
        t: l("Faster than you think", "Быстрее, чем кажется", "Oʻylagandan ham tez"),
        d: l("Despite its size a brown bear can briefly run at about 56 km/h.", "Несмотря на размеры, бурый медведь может ненадолго разгоняться до ~56 км/ч.", "Kattaligiga qaramay, qoʻngʻir ayiq qisqa vaqt ~56 km/soat tezlikda yugura oladi."),
      },
      {
        t: l("Parent of the polar bear", "Предок белого медведя", "Oq ayiqning ajdodi"),
        d: l("Polar bears evolved from a population of brown bears, and the two can still interbreed.", "Белые медведи произошли от популяции бурых, и эти виды до сих пор могут скрещиваться.", "Oq ayiqlar qoʻngʻir ayiqlar populyatsiyasidan kelib chiqqan va ular hali ham chatisha oladi."),
      },
    ],
    sounds: [sounds.grizzlyFeeding],
    image: { file: "2010-kodiak-bear-1.jpg", credit: "Yathin S. Krishnappa", license: BYSA3 },
  },
];

export const animalBySlug = Object.fromEntries(animals.map((a) => [a.slug, a]));
export const allSounds = animals.flatMap((a) => a.sounds.map((s) => ({ ...s, animal: a })));
