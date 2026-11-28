import type { L } from "@/i18n/config";
import type { Habitat } from "./types";
import { l } from "./l";

export interface Biome {
  id: Habitat;
  share: string; // approx. share of Earth's land surface
  coords: [number, number];
  color: string;
  climate: L;
  text: L;
  force: L;
  image: string; // slug of an animal whose photo represents the biome
}

export const biomes: Biome[] = [
  {
    id: "savanna", share: "~20%", coords: [-2.3, 34.8], color: "#D4A24C", image: "african-lion",
    climate: l("20–35 °C · 500–1,300 mm rain", "20–35 °C · 500–1300 мм осадков", "20–35 °C · 500–1300 mm yogʻin"),
    text: l("Open grasslands with scattered trees, shaped by wet and dry seasons, fire and vast herds of grazing animals.",
      "Открытые травяные равнины с редкими деревьями, сформированные сменой сезонов, пожарами и огромными стадами травоядных.",
      "Siyrak daraxtli ochiq oʻtloqlar; ularni namli va quruq mavsumlar, yongʻinlar va ulkan oʻtxoʻr podalari shakllantiradi."),
    force: l("Speed, teamwork and long-distance migration.", "Скорость, командная работа и дальние миграции.", "Tezlik, jamoaviy harakat va uzoq migratsiyalar."),
  },
  {
    id: "rainforest", share: "~6%", coords: [-1.4, 29.6], color: "#6B8F5E", image: "mountain-gorilla",
    climate: l("22–30 °C · 2,000–10,000 mm rain", "22–30 °C · 2000–10 000 мм осадков", "22–30 °C · 2000–10 000 mm yogʻin"),
    text: l("Warm, wet, many-layered forests holding more than half of all land species on Earth.",
      "Тёплые влажные многоярусные леса, где живёт больше половины всех наземных видов Земли.",
      "Yer yuzidagi barcha quruqlik turlarining yarmidan koʻpi yashaydigan iliq, nam, koʻp qavatli oʻrmonlar."),
    force: l("Climbing, camouflage and plant-based diets.", "Лазание, маскировка и растительная пища.", "Daraxtga chiqish, niqoblanish va oʻsimlik ozuqasi."),
  },
  {
    id: "arctic", share: "~10%", coords: [72, -40], color: "#9fc3d6", image: "polar-bear",
    climate: l("−50 to +10 °C · very dry", "−50…+10 °C · очень сухо", "−50…+10 °C · juda quruq"),
    text: l("Sea ice, tundra and permafrost where summer is short and the sun may not set — or rise — for weeks.",
      "Морской лёд, тундра и вечная мерзлота, где лето короткое, а солнце неделями не заходит — или не восходит.",
      "Dengiz muzi, tundra va abadiy muzloq; bu yerda yoz qisqa, quyosh esa haftalab botmaydi — yoki chiqmaydi."),
    force: l("Insulation, fat reserves and life on ice.", "Теплоизоляция, запасы жира и жизнь на льду.", "Issiqlik saqlash, yogʻ zaxiralari va muzda yashash."),
  },
  {
    id: "forest", share: "~16%", coords: [48.0, 135.0], color: "#8FBA5A", image: "siberian-tiger",
    climate: l("−40 to +30 °C · four seasons", "−40…+30 °C · четыре сезона", "−40…+30 °C · toʻrt fasl"),
    text: l("Temperate and boreal (taiga) forests stretching across Russia, Canada and Europe — the largest land biome.",
      "Умеренные и бореальные (таёжные) леса России, Канады и Европы — крупнейший наземный биом.",
      "Rossiya, Kanada va Yevropa boʻylab choʻzilgan moʻtadil va boreal (tayga) oʻrmonlari — eng katta quruqlik biomi."),
    force: l("Surviving cold winters: thick fur, hibernation, solitary hunting.", "Выживание зимой: густой мех, спячка, одиночная охота.", "Qishda omon qolish: qalin moʻyna, qishki uyqu, yolgʻiz ov."),
  },
  {
    id: "mountains", share: "~12%", coords: [41.6, 70.1], color: "#E0B341", image: "snow-leopard",
    climate: l("Cold, thin air above 3,000 m", "Холодно, разреженный воздух выше 3000 м", "3000 m dan baland — sovuq, siyrak havo"),
    text: l("From the Tian Shan and Pamir to the Himalaya and Rockies: steep cliffs, alpine meadows and glaciers.",
      "От Тянь-Шаня и Памира до Гималаев и Скалистых гор: крутые скалы, альпийские луга и ледники.",
      "Tyan-Shan va Pomirdan Himolay va Qoyali togʻlargacha: tik qoyalar, alp oʻtloqlari va muzliklar."),
    force: l("Agility, big lungs and large paws.", "Ловкость, большие лёгкие и широкие лапы.", "Chaqqonlik, katta oʻpka va keng panjalar."),
  },
  {
    id: "wetlands", share: "~6%", coords: [-18.9, 22.7], color: "#5FA36B", image: "nile-crocodile",
    climate: l("Seasonal floods · warm water", "Сезонные разливы · тёплая вода", "Mavsumiy toshqinlar · iliq suv"),
    text: l("Rivers, deltas, lakes and swamps such as the Okavango Delta and the Nile — lifelines in dry lands.",
      "Реки, дельты, озёра и болота, такие как дельта Окаванго и Нил, — источники жизни в засушливых землях.",
      "Okavango deltasi va Nil kabi daryo, delta, koʻl va botqoqlar — quruq yerlardagi hayot manbalari."),
    force: l("Ambush, swimming and patience.", "Засада, плавание и терпение.", "Pistirma, suzish va sabr."),
  },
  {
    id: "desert", share: "~20%", coords: [42.0, 64.0], color: "#FFB68F", image: "cheetah",
    climate: l("Under 250 mm rain · hot or cold", "Менее 250 мм осадков · жарко или холодно", "250 mm dan kam yogʻin · issiq yoki sovuq"),
    text: l("Hot and cold deserts, including Central Asia's Kyzylkum and Karakum, where water is the rarest resource.",
      "Жаркие и холодные пустыни, включая Кызылкум и Каракум Средней Азии, где вода — самый редкий ресурс.",
      "Issiq va sovuq choʻllar, jumladan Markaziy Osiyoning Qizilqum va Qoraqumi — bu yerda suv eng kamyob boylik."),
    force: l("Saving water, moving at night, covering great distances.", "Экономия воды, ночная активность и большие переходы.", "Suvni tejash, tunda harakat qilish va katta masofalarni bosib oʻtish."),
  },
];
