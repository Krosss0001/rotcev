import type { ReactNode } from "react";
import { heroLinks, platformLinks, type PlatformKey } from "./data/links";

const brandAssets = {
  avatar: "/brand/v7-avatar.png",
  heroBanner: "/brand/v7-hero-banner.png"
};

const linkCopy: Record<PlatformKey, string> = {
  twitch: "Стріми та live-чат",
  tiktok: "Кліпи та найкращі моменти",
  telegram: "Анонси та новини",
  discord: "Голос, squad та community",
  donate: "Підтримати стрім"
};

const communityPills = ["Стріми", "Кліпи", "Кастомки", "Squad", "Community"];

const specs = [
  ["CPU", "Intel Core i5-13600K"],
  ["GPU", "MSI GeForce RTX 4070 Ti SUPER 16G"],
  ["RAM", "32GB DDR5"],
  ["Monitor", "MSI MPG 271QRX QD-OLED 240Hz"],
  ["Mouse", "Logitech G Pro X Superlight 2"],
  ["Mic", "HyperX QuadCast S"],
  ["Headset", "HyperX Cloud Alpha Wireless"],
  ["Webcam", "Logitech MX Brio 705"]
];

const rules = ["Повага", "Без токсичності", "Без спаму", "Дружня атмосфера"];

function Icon({ type }: { type: PlatformKey }) {
  const common = {
    viewBox: "0 0 32 32",
    role: "img",
    "aria-hidden": true,
    focusable: false
  } as const;

  switch (type) {
    case "twitch":
      return (
        <svg {...common} className="icon">
          <path d="M8 4h20v14l-5 5h-5l-4 5v-5H8z" />
          <path d="M13 9v8M20 9v8" />
        </svg>
      );
    case "tiktok":
      return (
        <svg {...common} className="icon">
          <path d="M18 5v14.5a5.5 5.5 0 1 1-5.5-5.5" />
          <path d="M18 7c1.6 4 4.1 6 8 6" />
        </svg>
      );
    case "telegram":
      return (
        <svg {...common} className="icon">
          <path d="M27 6 5 15l8 3 3 8z" />
          <path d="m13 18 5 4 9-16" />
        </svg>
      );
    case "discord":
      return (
        <svg {...common} className="icon">
          <path d="M9 10c4.7-2.2 9.3-2.2 14 0l2 12c-2.8 2.2-5.3 3-7.5 3l-1.5-2.4L14.5 25c-2.2 0-4.7-.8-7.5-3z" />
          <path d="M12.5 17.2h.1M19.4 17.2h.1" />
        </svg>
      );
    case "donate":
      return (
        <svg {...common} className="icon">
          <path d="M16 27s-10-6-10-14a5.5 5.5 0 0 1 10-3.2A5.5 5.5 0 0 1 26 13c0 8-10 14-10 14z" />
          <path d="m16 11-2.2 5H17l-1 5 3.6-7h-3.1z" />
        </svg>
      );
  }
}

function ExternalLink({
  href,
  className,
  children,
  ariaLabel
}: {
  href: string;
  className?: string;
  children: ReactNode;
  ariaLabel?: string;
}) {
  return (
    <a className={className} href={href} target="_blank" rel="noreferrer noopener" aria-label={ariaLabel}>
      {children}
    </a>
  );
}

function App() {
  return (
    <main>
      <header className="site-header">
        <a className="brand-link" href="#top" aria-label="V7 Games home">
          V7 Games
        </a>
        <div className="header-actions">
          <nav className="header-links" aria-label="Social links">
            {platformLinks.map((link) => (
              <ExternalLink key={link.key} href={link.href}>
                {link.label}
              </ExternalLink>
            ))}
          </nav>
          <ExternalLink className="header-watch" href={heroLinks.twitch}>
            Watch
          </ExternalLink>
        </div>
      </header>

      <section className="hero" id="top" aria-labelledby="hero-title">
        <div className="hero-bg" aria-hidden="true" />
        <div className="hero-copy">
          <p className="eyebrow">V7 Games Community</p>
          <h1 id="hero-title">VECTO007R</h1>
          <p className="subtitle">Streamer / Gamer / V7 Games</p>
          <p className="hero-text">
            Стрімер, геймер і засновник V7 Games Community. Живі стріми, командна гра,
            клатч-моменти та атмосфера справжнього gaming-комюніті.
          </p>
          <div className="actions" aria-label="Primary links">
            <ExternalLink className="button primary" href={heroLinks.twitch}>
              Watch on Twitch
            </ExternalLink>
            <ExternalLink className="button secondary" href={heroLinks.telegram}>
              Join Telegram
            </ExternalLink>
            <ExternalLink className="button quiet" href={heroLinks.donate}>
              Support Stream
            </ExternalLink>
          </div>
        </div>

        <aside className="hero-visual" aria-label="V7 Games brand visual">
          <div className="profile-card">
            <div className="profile-image">
              <img src={brandAssets.avatar} alt="V7 Games logo" />
            </div>
            <div className="profile-meta">
              <span className="live-dot">Online</span>
              <h2>Vecto007R</h2>
              <p>V7 Games Community</p>
              <div className="profile-tags" aria-label="Profile status">
                <span>Online</span>
                <span>Creator</span>
                <span>Community</span>
              </div>
            </div>
          </div>
        </aside>
      </section>

      <section className="links-section" aria-labelledby="links-title">
        <div className="section-heading">
          <p className="eyebrow">Links</p>
          <h2 id="links-title">Основні платформи</h2>
        </div>
        <div className="link-grid">
          {platformLinks.map((link) => (
            <ExternalLink key={link.key} className="link-card" href={link.href}>
              <span className="icon-wrap">
                <Icon type={link.key} />
              </span>
              <span>
                <strong>{link.label}</strong>
                <small>{linkCopy[link.key]}</small>
              </span>
            </ExternalLink>
          ))}
        </div>
      </section>

      <section className="about-section" aria-labelledby="about-title">
        <div className="section-heading">
          <p className="eyebrow">About</p>
          <h2 id="about-title">Про Vecto007R</h2>
        </div>
        <div className="text-column accent-copy">
          <p>Vecto007R - стрімер, геймер і засновник V7 Games Community.</p>
          <p>
            Тут живі стріми, командна гра, клатч-моменти, спілкування з глядачами,
            веселі ситуації та атмосфера справжнього gaming-комюніті.
          </p>
          <p>
            V7 Community - це місце для людей, які люблять ігри, командний вайб і
            якісний контент.
          </p>
        </div>
      </section>

      <section className="community-section" aria-labelledby="community-title">
        <div className="section-heading">
          <p className="eyebrow">Community</p>
          <h2 id="community-title">V7 Games Community</h2>
        </div>
        <div className="community-content">
          <p>Стріми, кліпи, кастомки, командна гра, активності та майбутні проєкти.</p>
          <div className="pill-list" aria-label="Community features">
            {communityPills.map((pill) => (
              <span key={pill}>{pill}</span>
            ))}
          </div>
        </div>
      </section>

      <section className="setup-section" aria-labelledby="setup-title">
        <div className="section-heading">
          <p className="eyebrow">Setup</p>
          <h2 id="setup-title">V7 Battlestation</h2>
        </div>
        <div className="spec-list">
          {specs.map(([label, value]) => (
            <div className="spec-row" key={label}>
              <span>{label}</span>
              <strong>{value}</strong>
            </div>
          ))}
        </div>
      </section>

      <section className="rules-section" aria-labelledby="rules-title">
        <div className="section-heading">
          <p className="eyebrow">Rules</p>
          <h2 id="rules-title">Community Rules</h2>
        </div>
        <div className="rules-content">
          <p>Граємо жорстко, але спілкуємось з повагою.</p>
          <div className="rule-list">
            {rules.map((rule) => (
              <span key={rule}>{rule}</span>
            ))}
          </div>
        </div>
      </section>

      <section className="final-section" aria-labelledby="final-title">
        <img src={brandAssets.avatar} alt="" aria-hidden="true" />
        <div>
          <h2 id="final-title">Приєднуйся до V7 Community</h2>
          <p>
            Підписуйся на Twitch, заходь у Telegram та Discord, дивись кліпи в TikTok і
            підтримуй розвиток V7 Games.
          </p>
          <div className="actions">
            <ExternalLink className="button primary" href={heroLinks.twitch}>
              Twitch
            </ExternalLink>
            <ExternalLink className="button secondary" href={heroLinks.telegram}>
              Telegram
            </ExternalLink>
            <ExternalLink className="button secondary" href={heroLinks.discord}>
              Discord
            </ExternalLink>
            <ExternalLink className="button quiet" href={heroLinks.donate}>
              Donate
            </ExternalLink>
          </div>
        </div>
      </section>

      <footer className="site-footer">
        <span>Vecto007R 2026</span>
        <span>Powered by V7 Games</span>
      </footer>
    </main>
  );
}

export default App;
