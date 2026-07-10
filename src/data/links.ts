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
    description: "Live streams",
    cta: "Watch"
  },
  {
    key: "tiktok",
    label: "TikTok",
    href: "https://www.tiktok.com/vecto007rv7",
    description: "Clips and highlights",
    cta: "Clips"
  },
  {
    key: "telegram",
    label: "Telegram",
    href: "https://t.me/Vecto007R",
    description: "V7 Community updates",
    cta: "Updates"
  },
  {
    key: "discord",
    label: "Discord",
    href: "https://discord.gg/SkGn6PwAE",
    description: "Voice and squad",
    cta: "Join"
  },
  {
    key: "donate",
    label: "Donate",
    href: "https://vecto007r.donatik.ua/",
    description: "Support V7 Games",
    cta: "Support"
  }
];

export const heroLinks = {
  twitch: "https://www.twitch.tv/vecto007r",
  telegram: "https://t.me/Vecto007R",
  donate: "https://vecto007r.donatik.ua/",
  discord: "https://discord.gg/SkGn6PwAE"
} as const;
