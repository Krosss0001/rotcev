export type PlatformKey = "twitch" | "tiktok" | "discord" | "telegram" | "donate";

export type PlatformLink = {
  key: PlatformKey;
  label: string;
  href: string;
  description: string;
  cta: string;
};

export const platformLinks: PlatformLink[] = [
  {
    key: "twitch",
    label: "Twitch",
    href: "https://www.twitch.tv/vecto007r",
    description: "Стріми, live-чат і головні ефіри Vecto007R",
    cta: "Watch live"
  },
  {
    key: "tiktok",
    label: "TikTok",
    href: "https://www.tiktok.com/@vecto007rv7",
    description: "Кліпи, хайлайти та найкращі моменти зі стрімів",
    cta: "Watch clips"
  },
  {
    key: "telegram",
    label: "Telegram",
    href: "https://t.me/Vecto007R",
    description: "Анонси, новини, кастомки та оновлення V7 Community",
    cta: "Join updates"
  },
  {
    key: "discord",
    label: "Discord",
    href: "https://discord.gg/SkGn6PwAE",
    description: "Голосовий чат, squad, community та ігри разом",
    cta: "Join squad"
  },
  {
    key: "donate",
    label: "Donate",
    href: "https://vecto007r.donatik.ua/",
    description: "Підтримка стріму, контенту та розвитку V7 Games",
    cta: "Support"
  }
];

export const heroLinks = {
  twitch: "https://www.twitch.tv/vecto007r",
  telegram: "https://t.me/Vecto007R",
  donate: "https://vecto007r.donatik.ua/",
  discord: "https://discord.gg/SkGn6PwAE",
  tiktok: "https://www.tiktok.com/@vecto007rv7"
} as const;
