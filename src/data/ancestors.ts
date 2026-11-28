import type { Ancestor } from "./types";
import { l } from "./l";

/**
 * Prehistoric ancestors and close relatives.
 * Dates are approximate and rounded; where palaeontologists disagree about
 * direct ancestry the taxon is flagged `relative: true`.
 */
export const ancestors: Record<string, Ancestor> = {
  // ── Reptiles & birds ────────────────────────────────────────────
  archosaurs: {
    id: "archosaurs", name: "Early archosaurs", mya: 250,
    era: l("Early Triassic", "Ранний триас", "Ilk trias"),
    text: l(
      "The 'ruling reptiles' that arose after the Permian mass extinction. One branch led to crocodiles, the other to dinosaurs and birds.",
      "«Правящие рептилии», появившиеся после пермского вымирания. Одна ветвь привела к крокодилам, другая — к динозаврам и птицам.",
      "Perm qirilishidan keyin paydo boʻlgan «hukmron sudralib yuruvchilar». Bir shoxi timsohlarga, boshqasi dinozavr va qushlarga olib keldi.",
    ),
  },
  hesperosuchus: {
    id: "hesperosuchus", name: "Hesperosuchus", mya: 225,
    era: l("Late Triassic", "Поздний триас", "Kech trias"),
    text: l(
      "A slender, long-legged crocodylomorph about 1 m long that ran on land — a very different animal from today's ambush crocodiles.",
      "Стройный длинноногий крокодиломорф длиной около 1 м, бегавший по суше, — совсем не похожий на нынешних крокодилов-засадчиков.",
      "Quruqlikda yuguradigan, uzunligi 1 m ga yaqin, uzun oyoqli krokodilomorf — bugungi pistirmachi timsohlardan butunlay farq qiladi.",
    ),
    relative: true,
  },
  protosuchus: {
    id: "protosuchus", name: "Protosuchus", mya: 200,
    era: l("Early Jurassic", "Ранняя юра", "Ilk yura"),
    text: l(
      "A small armoured land crocodylomorph with a short skull. Its jaw muscles already resembled those of modern crocodiles.",
      "Небольшой бронированный наземный крокодиломорф с короткой головой. Челюстные мышцы уже напоминали крокодильи.",
      "Kalta bosh suyakli kichik zirhli quruqlik krokodilomorfi. Jagʻ muskullari allaqachon zamonaviy timsohlarnikiga oʻxshardi.",
    ),
    relative: true,
  },
  sarcosuchus: {
    id: "sarcosuchus", name: "Sarcosuchus imperator", mya: 112,
    era: l("Early Cretaceous", "Ранний мел", "Ilk boʻr"),
    text: l(
      "The 'SuperCroc' of Cretaceous Africa reached about 9–9.5 m. A distant cousin of crocodiles rather than a direct ancestor.",
      "«Суперкрок» мелового периода Африки длиной около 9–9,5 м. Дальний родственник крокодилов, а не прямой предок.",
      "Boʻr davri Afrikasining uzunligi 9–9,5 m ga yetgan «Superkroki». Timsohlarning bevosita ajdodi emas, uzoq qarindoshi.",
    ),
    relative: true,
  },
  crocodylus: {
    id: "crocodylus", name: "Early Crocodylus", mya: 8,
    era: l("Late Miocene", "Поздний миоцен", "Kech miotsen"),
    text: l(
      "The first members of the genus Crocodylus appear in the Miocene; crocodiles later crossed oceans and spread across the tropics.",
      "Первые представители рода Crocodylus появляются в миоцене; позже крокодилы пересекли океаны и расселились по тропикам.",
      "Crocodylus urugʻining ilk vakillari miotsenda paydo boʻladi; keyinroq timsohlar okeanlarni kesib oʻtib, tropiklarga tarqaldi.",
    ),
  },
  archaeopteryx: {
    id: "archaeopteryx", name: "Archaeopteryx", mya: 150,
    era: l("Late Jurassic", "Поздняя юра", "Kech yura"),
    text: l(
      "A feathered dinosaur from Germany with wings, teeth and a bony tail — the classic link between dinosaurs and birds.",
      "Пернатый динозавр из Германии с крыльями, зубами и костным хвостом — классическое звено между динозаврами и птицами.",
      "Germaniyadan topilgan qanotli, tishli va suyakli dumli patli dinozavr — dinozavrlar bilan qushlar orasidagi mashhur boʻgʻin.",
    ),
    relative: true,
  },
  neornithes: {
    id: "neornithes", name: "Early modern birds", mya: 66,
    era: l("End of the Cretaceous", "Конец мелового периода", "Boʻr davri oxiri"),
    text: l(
      "Only beaked, toothless birds survived the asteroid impact. Their descendants rapidly diversified into all living bird groups.",
      "Пережили падение астероида только беззубые птицы с клювом. Их потомки быстро дали начало всем современным группам птиц.",
      "Asteroid qulashidan faqat tumshuqli, tishsiz qushlar omon qoldi. Ularning avlodlari tezda barcha zamonaviy qush guruhlariga tarqaldi.",
    ),
  },
  accipitrids: {
    id: "accipitrids", name: "Early Accipitridae", mya: 30,
    era: l("Oligocene", "Олигоцен", "Oligotsen"),
    text: l(
      "Early hawks and eagles with hooked beaks and gripping talons appear in the fossil record as grasslands begin to spread.",
      "Ранние ястребы и орлы с крючковатым клювом и цепкими когтями появляются в летописи по мере распространения травяных равнин.",
      "Ilmoqsimon tumshuqli va changalli ilk qirgʻiy va burgutlar oʻtloqlar tarqala boshlaganda qazilmalarda paydo boʻladi.",
    ),
  },
  // ── Carnivorans (cats, dogs, bears) ─────────────────────────────
  miacids: {
    id: "miacids", name: "Miacidae", mya: 55,
    era: l("Early Eocene", "Ранний эоцен", "Ilk eotsen"),
    text: l(
      "Small, marten-like tree climbers with sharp carnassial teeth. They sit near the root of the carnivorans — the group that includes cats, dogs and bears.",
      "Небольшие древолазы, похожие на куниц, с режущими хищными зубами. Они стоят у корня хищных — группы кошек, собак и медведей.",
      "Suvsarga oʻxshash, oʻtkir yirtqich tishli kichik daraxt hayvonlari. Ular mushuk, it va ayiqlarni oʻz ichiga olgan yirtqichlar ildizida turadi.",
    ),
  },
  proailurus: {
    id: "proailurus", name: "Proailurus lemanensis", mya: 25,
    era: l("Late Oligocene · France", "Поздний олигоцен · Франция", "Kech oligotsen · Fransiya"),
    text: l(
      "The earliest true cat known, found at Saint-Gérand-le-Puy. It weighed about 9 kg, lived partly in trees and had retractable claws.",
      "Древнейшая известная настоящая кошка из Сен-Жеран-ле-Пюи. Весила около 9 кг, частично жила на деревьях и имела втяжные когти.",
      "Saint-Gérand-le-Puy’dan topilgan eng qadimgi haqiqiy mushuk. Taxminan 9 kg kelgan, qisman daraxtda yashagan va tirnoqlari ichkariga tortilgan.",
    ),
  },
  pseudaelurus: {
    id: "pseudaelurus", name: "Pseudaelurus", mya: 20,
    era: l("Early–Middle Miocene", "Ранний–средний миоцен", "Ilk–oʻrta miotsen"),
    text: l(
      "A lynx-sized cat that walked on its toes. Its descendants split into the sabre-toothed cats and the lineage of all modern cats.",
      "Кошка размером с рысь, ходившая на пальцах. Её потомки разделились на саблезубых кошек и линию всех современных кошек.",
      "Barmoqlarida yurgan silovsin kattaligidagi mushuk. Uning avlodlari qilichtishli mushuklarga va barcha zamonaviy mushuklar nasliga boʻlindi.",
    ),
  },
  pantheraBlytheae: {
    id: "pantheraBlytheae", name: "Panthera blytheae", mya: 5,
    era: l("Late Miocene–Pliocene · Tibet", "Поздний миоцен–плиоцен · Тибет", "Kech miotsen–pliotsen · Tibet"),
    text: l(
      "The oldest known member of the big-cat genus Panthera (4.1–5.95 million years old), discovered in Tibet. Its skull resembles a snow leopard's.",
      "Древнейший известный представитель рода больших кошек Panthera (4,1–5,95 млн лет), найден в Тибете. Череп похож на череп ирбиса.",
      "Katta mushuklar urugʻi Pantheraning maʼlum boʻlgan eng qadimgi vakili (4,1–5,95 mln yil), Tibetdan topilgan. Bosh suyagi irbisnikiga oʻxshaydi.",
    ),
  },
  pantheraSpelaea: {
    id: "pantheraSpelaea", name: "Panthera spelaea", mya: 0.4,
    era: l("Pleistocene · Ice Age Eurasia", "Плейстоцен · Евразия ледникового периода", "Pleystotsen · Muzlik davri Yevrosiyosi"),
    text: l(
      "The Eurasian cave lion, a sister species of the modern lion, painted on the walls of Chauvet Cave. It vanished about 14,000 years ago.",
      "Евразийский пещерный лев — сестринский вид современного льва, изображённый на стенах пещеры Шове. Исчез около 14 000 лет назад.",
      "Yevrosiyo gʻor sheri — zamonaviy sherning singil turi, Shove gʻori devorlarida tasvirlangan. Taxminan 14 000 yil oldin yoʻqolib ketgan.",
    ),
    relative: true,
  },
  pantheraZdanskyi: {
    id: "pantheraZdanskyi", name: "Panthera zdanskyi", mya: 2.2,
    era: l("Early Pleistocene · China", "Ранний плейстоцен · Китай", "Ilk pleystotsen · Xitoy"),
    text: l(
      "A small, early tiger-like cat known from a complete skull found in Gansu, China. It is the closest fossil relative of the living tiger.",
      "Небольшая ранняя тигроподобная кошка, известная по целому черепу из провинции Ганьсу (Китай). Ближайший ископаемый родственник тигра.",
      "Xitoyning Gansu viloyatidan topilgan toʻliq bosh suyagidan maʼlum kichik, ilk yoʻlbarssimon mushuk. Yoʻlbarsning eng yaqin qazilma qarindoshi.",
    ),
    relative: true,
  },
  acinonyxPardinensis: {
    id: "acinonyxPardinensis", name: "Acinonyx pardinensis", mya: 3,
    era: l("Pliocene–Pleistocene · Eurasia", "Плиоцен–плейстоцен · Евразия", "Pliotsen–pleystotsen · Yevrosiyo"),
    text: l(
      "The giant cheetah — up to twice the weight of today's cheetah — hunted across Europe and Asia before disappearing about 500,000 years ago.",
      "Гигантский гепард, вдвое тяжелее нынешнего, охотился в Европе и Азии и исчез около 500 000 лет назад.",
      "Bugungidan ikki baravar ogʻir boʻlgan ulkan gepard Yevropa va Osiyoda ov qilgan va taxminan 500 000 yil oldin yoʻqolgan.",
    ),
  },
  hesperocyon: {
    id: "hesperocyon", name: "Hesperocyon", mya: 40,
    era: l("Late Eocene · North America", "Поздний эоцен · Северная Америка", "Kech eotsen · Shimoliy Amerika"),
    text: l(
      "One of the earliest canids: a fox-sized animal with a long body and short legs that lived in North American forests.",
      "Один из древнейших псовых: животное размером с лису, с длинным телом и короткими лапами, живущее в лесах Северной Америки.",
      "Eng qadimgi itsimonlardan biri: uzun tanali, kalta oyoqli, tulki kattaligidagi Shimoliy Amerika oʻrmonlari hayvoni.",
    ),
  },
  leptocyon: {
    id: "leptocyon", name: "Leptocyon", mya: 32,
    era: l("Oligocene–Miocene", "Олигоцен–миоцен", "Oligotsen–miotsen"),
    text: l(
      "A small, slender fox-like canid. It is considered the ancestor of the Caninae — the group containing all living wolves, dogs and foxes.",
      "Небольшой стройный лисоподобный зверь. Считается предком подсемейства Caninae — всех живущих волков, собак и лис.",
      "Kichik, xipcha tulkisimon hayvon. U Caninae — barcha tirik boʻrilar, itlar va tulkilar guruhining ajdodi hisoblanadi.",
    ),
  },
  eucyon: {
    id: "eucyon", name: "Eucyon", mya: 9,
    era: l("Late Miocene", "Поздний миоцен", "Kech miotsen"),
    text: l(
      "A jackal-sized canid that crossed from North America into Eurasia and Africa, giving rise to the genus Canis.",
      "Псовое размером с шакала, перешедшее из Северной Америки в Евразию и Африку и давшее начало роду Canis.",
      "Shimoliy Amerikadan Yevrosiyo va Afrikaga oʻtgan, chiyaboʻri kattaligidagi itsimon; Canis urugʻini boshlab bergan.",
    ),
  },
  canisMosbachensis: {
    id: "canisMosbachensis", name: "Canis mosbachensis", mya: 0.8,
    era: l("Middle Pleistocene · Europe", "Средний плейстоцен · Европа", "Oʻrta pleystotsen · Yevropa"),
    text: l(
      "The Mosbach wolf, smaller than today's grey wolf, is widely regarded as its direct ancestor in Ice Age Europe.",
      "Мосбахский волк, меньше современного серого, считается его прямым предком в Европе ледникового периода.",
      "Bugungi kulrang boʻridan kichikroq Mosbax boʻrisi muzlik davri Yevropasida uning bevosita ajdodi hisoblanadi.",
    ),
  },
  cephalogale: {
    id: "cephalogale", name: "Cephalogale", mya: 30,
    era: l("Oligocene", "Олигоцен", "Oligotsen"),
    text: l(
      "A raccoon-sized early member of the bear family with a doglike build — the first chapter of the bear story.",
      "Ранний представитель семейства медвежьих размером с енота и собачьим телосложением — первая глава истории медведей.",
      "Yenot kattaligidagi, itsimon tuzilishli ayiqlar oilasining ilk vakili — ayiqlar tarixining birinchi bobi.",
    ),
  },
  ursavus: {
    id: "ursavus", name: "Ursavus", mya: 20,
    era: l("Early Miocene", "Ранний миоцен", "Ilk miotsen"),
    text: l(
      "The 'dawn bear', a dog-sized animal from which the living bear lineages eventually descended.",
      "«Медведь зари» размером с собаку, от которого в итоге произошли современные линии медведей.",
      "It kattaligidagi «tong ayigʻi» — undan oxir-oqibat zamonaviy ayiq nasllari kelib chiqqan.",
    ),
  },
  ursusEtruscus: {
    id: "ursusEtruscus", name: "Ursus etruscus", mya: 2.5,
    era: l("Pliocene–Pleistocene", "Плиоцен–плейстоцен", "Pliotsen–pleystotsen"),
    text: l(
      "The Etruscan bear of Europe and Asia — the likely common ancestor of brown bears, cave bears and polar bears.",
      "Этрусский медведь Европы и Азии — вероятный общий предок бурых, пещерных и белых медведей.",
      "Yevropa va Osiyoning etrusk ayigʻi — qoʻngʻir, gʻor va oq ayiqlarning ehtimoliy umumiy ajdodi.",
    ),
  },
  ursusArctosEarly: {
    id: "ursusArctosEarly", name: "Early Ursus arctos", mya: 0.5,
    era: l("Middle Pleistocene", "Средний плейстоцен", "Oʻrta pleystotsen"),
    text: l(
      "Brown bears appear in Eurasia; one Arctic population adapted to life on sea ice and gave rise to the polar bear.",
      "В Евразии появляются бурые медведи; одна арктическая популяция приспособилась к жизни на морском льду и дала начало белому медведю.",
      "Yevrosiyoda qoʻngʻir ayiqlar paydo boʻladi; Arktikadagi bir populyatsiya dengiz muzida yashashga moslashib, oq ayiqni boshlab berdi.",
    ),
  },
  // ── Proboscideans ───────────────────────────────────────────────
  eritherium: {
    id: "eritherium", name: "Eritherium azzouzorum", mya: 60,
    era: l("Paleocene · Morocco", "Палеоцен · Марокко", "Paleotsen · Marokash"),
    text: l(
      "The oldest known proboscidean: a fox-sized animal weighing about 5 kg, with no trunk and no tusks.",
      "Древнейший известный хоботный: зверёк размером с лису весом около 5 кг — без хобота и бивней.",
      "Maʼlum boʻlgan eng qadimgi xartumli: xartumi ham, qoziq tishlari ham boʻlmagan, taxminan 5 kg vaznli tulki kattaligidagi hayvon.",
    ),
  },
  moeritherium: {
    id: "moeritherium", name: "Moeritherium", mya: 37,
    era: l("Late Eocene · Egypt", "Поздний эоцен · Египет", "Kech eotsen · Misr"),
    text: l(
      "A pig-sized, semi-aquatic relative of elephants that lived like a hippo in Egyptian swamps. A side branch, not a direct ancestor.",
      "Полуводный родственник слонов размером со свинью, живший как бегемот в болотах Египта. Боковая ветвь, а не прямой предок.",
      "Misr botqoqlarida begemotdek yashagan, choʻchqa kattaligidagi yarim suvda yashovchi fil qarindoshi. Bevosita ajdod emas, yon shox.",
    ),
    relative: true,
  },
  palaeomastodon: {
    id: "palaeomastodon", name: "Palaeomastodon", mya: 35,
    era: l("Late Eocene–Oligocene", "Поздний эоцен–олигоцен", "Kech eotsen–oligotsen"),
    text: l(
      "About 2 m tall with a short trunk and small tusks in both jaws — an early step towards the elephant body plan.",
      "Ростом около 2 м, с коротким хоботом и небольшими бивнями на обеих челюстях — ранний шаг к облику слона.",
      "Boʻyi taxminan 2 m, kalta xartumli va ikkala jagʻida kichik qoziq tishlari bor — fil qiyofasi tomon ilk qadam.",
    ),
  },
  gomphotheres: {
    id: "gomphotheres", name: "Gomphotheriidae", mya: 20,
    era: l("Miocene", "Миоцен", "Miotsen"),
    text: l(
      "Elephant-sized proboscideans, often with four tusks, that spread across every continent except Australia and Antarctica.",
      "Хоботные размером со слона, часто с четырьмя бивнями, расселившиеся по всем континентам, кроме Австралии и Антарктиды.",
      "Koʻpincha toʻrtta qoziq tishli, fil kattaligidagi xartumlilar; Avstraliya va Antarktidadan boshqa barcha qitʻalarga tarqalgan.",
    ),
  },
  primelephas: {
    id: "primelephas", name: "Primelephas", mya: 7,
    era: l("Late Miocene · East Africa", "Поздний миоцен · Восточная Африка", "Kech miotsen · Sharqiy Afrika"),
    text: l(
      "The 'first elephant' — close to the common ancestor of African elephants, Asian elephants and mammoths.",
      "«Первый слон» — близок к общему предку африканских и азиатских слонов и мамонтов.",
      "«Birinchi fil» — Afrika va Osiyo fillari hamda mamontlarning umumiy ajdodiga yaqin.",
    ),
  },
  // ── Primates ────────────────────────────────────────────────────
  purgatorius: {
    id: "purgatorius", name: "Purgatorius", mya: 66,
    era: l("Earliest Paleocene", "Самый ранний палеоцен", "Eng ilk paleotsen"),
    text: l(
      "A tiny, squirrel-sized tree-climber living just after the dinosaurs' extinction — among the earliest primate-like mammals.",
      "Крошечный древолаз размером с белку, живший сразу после вымирания динозавров, — одно из первых приматоподобных млекопитающих.",
      "Dinozavrlar qirilib ketgandan soʻng yashagan olmaxon kattaligidagi mitti daraxt hayvoni — ilk primatsimon sutemizuvchilardan biri.",
    ),
    relative: true,
  },
  aegyptopithecus: {
    id: "aegyptopithecus", name: "Aegyptopithecus", mya: 30,
    era: l("Oligocene · Egypt", "Олигоцен · Египет", "Oligotsen · Misr"),
    text: l(
      "A cat-sized tree-dwelling primate from the Fayum of Egypt, close to the ancestors of all apes and Old World monkeys.",
      "Древесный примат размером с кошку из Файюма (Египет), близкий к предкам всех человекообразных и мартышкообразных обезьян.",
      "Misrning Fayum hududidan topilgan, mushuk kattaligidagi daraxtda yashovchi primat — barcha odamsimon maymunlar ajdodlariga yaqin.",
    ),
  },
  proconsul: {
    id: "proconsul", name: "Proconsul", mya: 20,
    era: l("Early Miocene · East Africa", "Ранний миоцен · Восточная Африка", "Ilk miotsen · Sharqiy Afrika"),
    text: l(
      "An early tailless ape from the forests of Kenya and Uganda, near the base of the ape family tree.",
      "Ранняя бесхвостая обезьяна из лесов Кении и Уганды, у основания древа человекообразных.",
      "Keniya va Uganda oʻrmonlaridan topilgan ilk dumsiz maymun — odamsimonlar daraxtining asosida turadi.",
    ),
  },
  chororapithecus: {
    id: "chororapithecus", name: "Chororapithecus", mya: 10,
    era: l("Late Miocene · Ethiopia", "Поздний миоцен · Эфиопия", "Kech miotsen · Efiopiya"),
    text: l(
      "Known from teeth adapted to tough plant food, it may be an early relative of gorillas soon after their split from the human–chimp line.",
      "Известен по зубам, приспособленным к грубой растительной пище; возможно, ранний родственник горилл после их отделения от линии человека и шимпанзе.",
      "Qattiq oʻsimlik ozuqasiga moslashgan tishlaridan maʼlum; ehtimol, odam–shimpanze chizigʻidan ajralganidan keyingi gorillalarning ilk qarindoshi.",
    ),
    relative: true,
  },
};
