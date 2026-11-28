import type { Sound } from "./types";
import { l } from "./l";

const C = "https://upload.wikimedia.org/wikipedia/commons";
const page = (f: string) => `https://commons.wikimedia.org/wiki/File:${f}`;

/** Ogg files on Commons have an MP3 transcode — listed first so Safari/iOS can play them. */
function ogg(hash: string, file: string) {
  const q = encodeURIComponent(file).replace(/%2C/g, ",");
  return [`${C}/transcoded/${hash}/${q}/${q}.mp3`, `${C}/${hash}/${q}`];
}

export const sounds = {
  lionRoar: {
    id: "lionRoar",
    title: l("Male lion roar", "Рёв льва-самца", "Erkak sherning oʻkirishi"),
    src: ogg("7/7d", "Lion_raring-sound1TamilNadu178.ogg"),
    page: page("Lion_raring-sound1TamilNadu178.ogg"),
    credit: "Info-farmer (Wikimedia Commons)",
    license: "CC BY-SA 3.0",
    note: l("Recorded from a male lion in Tamil Nadu, India.", "Запись льва-самца, Тамилнад, Индия.", "Hindistonning Tamilnad shtatida erkak sherdan yozib olingan."),
  },
  wolfHowls: {
    id: "wolfHowls",
    title: l("Wolf pack howls", "Вой волчьей стаи", "Boʻrilar galasining uvillashi"),
    src: ogg("8/87", "Wolf_howls.ogg"),
    page: page("Wolf_howls.ogg"),
    credit: "U.S. Fish and Wildlife Service",
    license: "Public domain",
  },
  wolfRally: {
    id: "wolfRally",
    title: l("Rally howl of European wolves", "Сбор стаи: европейские волки", "Yevropa boʻrilarining yigʻilish uvillashi"),
    src: ogg("8/84", "Rallying.ogg"),
    page: page("Rallying.ogg"),
    credit: "UK Wolf Conservation Trust (Wikimedia Commons)",
    license: "CC BY-SA",
  },
  elephantTrumpet: {
    id: "elephantTrumpet",
    title: l("Elephant trumpet", "Трубный зов слона", "Filning karnay ovozi"),
    src: ogg("4/40", "Elephant_voice_-_trumpeting.ogg"),
    page: page("Elephant_voice_-_trumpeting.ogg"),
    credit: "Wikimedia Commons contributor",
    license: "CC0",
    note: l(
      "Recorded from an Asian elephant; African elephants trumpet in a very similar way.",
      "Запись азиатского слона; африканские слоны трубят очень похоже.",
      "Osiyo filidan yozib olingan; Afrika fillari ham deyarli xuddi shunday ovoz chiqaradi.",
    ),
  },
  eagleCall: {
    id: "eagleCall",
    title: l("Golden eagle calls", "Крик беркута", "Burgutning chaqiruvi"),
    src: ogg("c/cf", "Golden_Eagle_(Aquila_chrysaetos)_(W1CDR0001387_BD6).ogg"),
    page: page("Golden_Eagle_(Aquila_chrysaetos)_(W1CDR0001387_BD6).ogg"),
    credit: "Lawrence Shove · British Library Wildlife Sounds",
    license: "CC BY-SA 4.0",
    note: l("Kinlochewe, Scotland, July 1969.", "Кинлохью, Шотландия, июль 1969.", "Kinloxyu, Shotlandiya, 1969-yil iyul."),
  },
  eagleShort: {
    id: "eagleShort",
    title: l("Golden eagle — short call", "Беркут — короткий крик", "Burgut — qisqa chaqiruv"),
    src: ogg("4/46", "Golden_eagle.ogg"),
    page: page("Golden_eagle.ogg"),
    credit: "Bubulcus (Wikimedia Commons)",
    license: "CC BY 3.0",
  },
  grizzlyFeeding: {
    id: "grizzlyFeeding",
    title: l("Grizzly bear feeding", "Гризли за едой", "Grizli ovqatlanmoqda"),
    src: [`${C}/e/ea/Yellowstone_sound_library_-_Grizzly_Bear_Eating_-_002.mp3`],
    page: page("Yellowstone_sound_library_-_Grizzly_Bear_Eating_-_002.mp3"),
    credit: "National Park Service · Yellowstone Sound Library",
    license: "Public domain",
    note: l(
      "A grizzly (North American brown bear) feeding on a bison carcass in Yellowstone.",
      "Гризли (североамериканский бурый медведь) ест тушу бизона в Йеллоустоне.",
      "Grizli (Shimoliy Amerika qoʻngʻir ayigʻi) Yellouston bogʻida bizon tanasini yemoqda.",
    ),
  },
} satisfies Record<string, Sound>;
