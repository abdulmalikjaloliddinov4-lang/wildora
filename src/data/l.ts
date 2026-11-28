import type { L } from "@/i18n/config";

/** Build a translated string: l(english, russian, uzbek). */
export const l = (en: string, ru: string, uz: string): L => ({ en, ru, uz });
