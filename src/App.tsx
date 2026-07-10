import type { ReactNode } from "react";
import { heroLinks, platformLinks, type PlatformKey } from "./data/links";

const brandAssets = {
  avatar: "/brand/v7-avatar.png",
  heroBanner: "/brand/v7-hero-banner.png",
  offlineScreen: "/brand/v7-offline-screen.png"
};

const featurePills = ["Стріми", "Кастомки", "Кліпи", "Командна гра", "Івенти", "Community"];
const identityBadges = ["STREAMS", "CLIPS", "CUSTOMS", "COMMUNITY", "V7 GAMES"];

const specs = [
  ["CPU", "Intel Core i5-13600K"],
  ["GPU", "MSI GeForce RTX 4070 Ti SUPER 16G"],
  ["RAM", "32GB DDR5"],
  ["Motherboard", "MSI Z790 Gaming Plus WiFi"],
  ["Monitor", "MSI MPG 271QRX QD-OLED 240Hz"],
  ["Mouse", "Logitech G Pro X Superlight 2"],
  ["Mic", "HyperX QuadCast S"],
  ["Headset", "HyperX Cloud Alpha Wireless"],
  ["Webcam", "Logitech MX Brio 705"]
];

const rules = ["Повага", "Без токсичності", "Без спаму", "Дружня атмосфера", "V7 Community"];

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
        <svg {...common} className="platform-icon">
          <path d="M8 4h20v14l-5 5h-5l-4 5v-5H8z" />
          <path d="M13 9v8M20 9v8" />
        </svg>
      );
    case "tiktok":
      return (
        <svg {...common} className="platform-icon">
          <path d="M18 5v14.5a5.5 5.5 0 1 1-5.5-5.5" />
          <path d="M18 7c1.6 4 4.1 6 8 6" />
        </svg>
      );
    case "telegram":
      return (
        <svg {...common} className="platform-icon">
          <path d="M27 6 5 15l8 3 3 8z" />
          <path d="m13 18 5 4 9-16" />
        </svg>
      );
    case "discord":
      return (
        <svg {...common} className="platform-icon">
          <path d="M9 10c4.7-2.2 9.3-2.2 14 0l2 12c-2.8 2.2-5.3 3-7.5 3l-1.5-2.4L14.5 25c-2.2 0-4.7-.8-7.5-3z" />
          <path d="M12.5 17.2h.1M19.4 17.2h.1" />
        </svg>
      );
    case "donate":
      return (
        <svg {...common} className="platform-icon">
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

function SignalBadge({ children }: { children: ReactNode }) {
  return (
    <p className="signal-badge">
      <span aria-hidden="true" />
      {children}
    </p>
  );
}

function SectionHeader({ kicker, title, id }: { kicker?: string; title: string; id: string }) {
  return (
    <div className="section-heading">
      {kicker ? <p className="section-kicker">{kicker}</p> : null}
      <h2 id={id}>{title}</h2>
    </div>
  );
}

function BrandBadge() {
  return (
    <div className="brand-badge" aria-label="V7 Games brand mark">
      <span className="brand-ring brand-ring-one" aria-hidden="true" />
      <span className="brand-ring brand-ring-two" aria-hidden="true" />
      <img src={brandAssets.avatar} alt="V7 Games metallic logo" />
      <span className="micro-label micro-label-a">SIGNAL ONLINE</span>
      <span className="micro-label micro-label-b">COMMUNITY ACTIVE</span>
      <span className="micro-label micro-label-c">STREAM READY</span>
    </div>
  );
}

function App() {
  return (
    <main className="site-shell">
      <div className="ambient-layer" aria-hidden="true">
        <span className="particle particle-a" />
        <span className="particle particle-b" />
        <span className="particle particle-c" />
        <span className="scanline" />
      </div>

      <section className="hero" aria-labelledby="hero-title">
        <div className="hero-media" aria-hidden="true" />
        <div className="hero-overlay" aria-hidden="true" />
        <div className="hero-content">
          <SignalBadge>LIVE SIGNAL // V7 GAMES</SignalBadge>
          <h1 id="hero-title">VECTO007R</h1>
          <p className="hero-kicker">Powered by V7 Games</p>
          <p className="hero-tagline">Welcome to V7 Community</p>
          <p className="hero-description">
            Стрімер, геймер і засновник V7 Games community. Живі стріми, командна гра,
            клатч-моменти та хай-тек атмосфера.
          </p>
          <div className="hero-actions" aria-label="Primary streamer links">
            <ExternalLink className="button button-primary" href={heroLinks.twitch} ariaLabel="Watch Vecto007R on Twitch">
              Watch on Twitch
            </ExternalLink>
            <ExternalLink className="button button-secondary" href={heroLinks.telegram} ariaLabel="Join Vecto007R Telegram">
              Join Telegram
            </ExternalLink>
            <ExternalLink className="button button-ghost" href={heroLinks.donate} ariaLabel="Support Vecto007R stream">
              Support Stream
            </ExternalLink>
          </div>
        </div>
        <div className="hero-visual">
          <BrandBadge />
        </div>
      </section>

      <section className="command-dock" aria-labelledby="dock-title">
        <div className="dock-heading">
          <p className="section-kicker">Command Links</p>
          <h2 id="dock-title">V7 Access Dock</h2>
        </div>
        <nav className="dock-links" aria-label="Main streamer platforms">
          {platformLinks.map((link) => (
            <ExternalLink
              key={link.key}
              className={`dock-link dock-${link.key}`}
              href={link.href}
              ariaLabel={`${link.label}: ${link.description}`}
            >
              <span className="dock-icon">
                <Icon type={link.key} />
              </span>
              <span>
                <strong>{link.label}</strong>
                <small>{link.description}</small>
              </span>
            </ExternalLink>
          ))}
        </nav>
      </section>

      <section className="identity section-block" aria-labelledby="identity-title">
        <div className="identity-copy">
          <SectionHeader id="identity-title" kicker="Streamer Identity" title="Vecto007R" />
          <p>Vecto007R - стрімер, геймер і засновник V7 Games community.</p>
          <p>
            Тут живі стріми, командна гра, клатч-моменти, спілкування з глядачами,
            веселі ситуації та хай-тек атмосфера справжнього gaming-комюніті.
          </p>
          <p className="signature-line">Welcome to V7 Community.</p>
        </div>
        <div className="identity-panel" aria-label="V7 identity signals">
          {identityBadges.map((badge) => (
            <span key={badge}>{badge}</span>
          ))}
        </div>
      </section>

      <section className="community section-block" aria-labelledby="community-title">
        <div>
          <SectionHeader id="community-title" kicker="Community Matrix" title="V7 Games Community" />
          <p>
            V7 Games - це gaming community навколо стрімів, командної гри, кліпів, кастомок,
            активностей та майбутніх проєктів.
          </p>
          <p>Це більше, ніж канал. Це V7 Community.</p>
        </div>
        <div className="pill-row" aria-label="V7 Games Community features">
          {featurePills.map((feature) => (
            <span key={feature}>{feature}</span>
          ))}
        </div>
      </section>

      <section className="stream-status section-block" aria-labelledby="stream-title">
        <div className="stream-frame">
          <img src={brandAssets.offlineScreen} alt="V7 Games stream offline visual" />
          <span className="stream-frame-label">Stream Offline // Next Live</span>
        </div>
        <div className="stream-copy">
          <SectionHeader id="stream-title" kicker="Broadcast Status" title="Stream Status" />
          <p>
            Графік стрімів публікується у Telegram та Discord. Підписуйся на канал і вмикай
            сповіщення, щоб не пропустити наступний ефір.
          </p>
          <div className="section-actions">
            <ExternalLink className="button button-primary" href={heroLinks.telegram}>
              Telegram Updates
            </ExternalLink>
            <ExternalLink className="button button-secondary" href={heroLinks.discord}>
              Discord Community
            </ExternalLink>
          </div>
        </div>
      </section>

      <section className="battlestation section-block" aria-labelledby="battlestation-title">
        <SectionHeader id="battlestation-title" kicker="Hardware Command Panel" title="V7 Battlestation" />
        <div className="spec-grid">
          {specs.map(([label, value]) => (
            <article className="spec-item" key={label}>
              <span>{label}</span>
              <strong>{value}</strong>
            </article>
          ))}
        </div>
      </section>

      <section className="rules section-block" aria-labelledby="rules-title">
        <div>
          <SectionHeader id="rules-title" kicker="Community Tone" title="Rules / Community Tone" />
          <p className="rules-lead">Граємо жорстко, але спілкуємось з повагою.</p>
        </div>
        <div className="rules-row">
          {rules.map((rule) => (
            <span key={rule}>{rule}</span>
          ))}
        </div>
      </section>

      <section className="final-cta" aria-labelledby="final-title">
        <SignalBadge>ALERT // COMMUNITY OPEN</SignalBadge>
        <h2 id="final-title">Join V7 Community</h2>
        <p>
          Підписуйся, заходь на стріми, приєднуйся до Telegram та Discord, підтримуй канал і ставай
          частиною V7 Games.
        </p>
        <div className="hero-actions">
          <ExternalLink className="button button-primary" href={heroLinks.twitch}>
            Twitch
          </ExternalLink>
          <ExternalLink className="button button-secondary" href={heroLinks.telegram}>
            Telegram
          </ExternalLink>
          <ExternalLink className="button button-secondary" href={heroLinks.discord}>
            Discord
          </ExternalLink>
          <ExternalLink className="button button-ghost" href={heroLinks.donate}>
            Donate
          </ExternalLink>
        </div>
      </section>

      <footer className="site-footer">
        <div>
          <strong>Vecto007R 2026</strong>
          <span>Powered by V7 Games</span>
          <span>Welcome to V7 Community</span>
        </div>
        <nav aria-label="Footer social links">
          {platformLinks.map((link) => (
            <ExternalLink key={link.key} href={link.href}>
              {link.label}
            </ExternalLink>
          ))}
        </nav>
      </footer>
    </main>
  );
}

export default App;
