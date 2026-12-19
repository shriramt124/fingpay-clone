import { heroBullets, heroStats } from "@/lib/fingpay";
import { getClientLogos } from "@/lib/content/public";
import ActionButton from "./ActionButton";
import HeroVideo from "./HeroVideo";
import LogoMarquee from "./LogoMarquee";

function CheckCircle() {
  return (
    <svg
      className="hero-check"
      viewBox="0 0 24 24"
      aria-hidden="true"
      focusable="false"
    >
      <circle cx="12" cy="12" r="10" fill="#E55A6A" />
      <path
        d="m7.5 12.2 3 3 6-6.3"
        fill="none"
        stroke="#fff"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default async function Hero() {
  const logos = await getClientLogos();
  return (
    <section className="fp-hero" aria-labelledby="hero-title">
      <div className="container-narrow hero-grid">
        <div className="hero-copy">
          <h1 id="hero-title">
            <span className="red">Digital Payments</span>
            <br />
            Without Digital Barriers
          </h1>
          <ul className="hero-points">
            {heroBullets.map((bullet) => (
              <li key={bullet}>
                <CheckCircle />
                <span>{bullet}</span>
              </li>
            ))}
          </ul>
          <ActionButton action="contact" className="fp-btn fp-btn-red hero-cta">
            Get Started
          </ActionButton>
          <dl className="hero-stats">
            {heroStats.map((stat) => (
              <div className="hero-stat" key={stat.label}>
                <dt>{stat.label}</dt>
                <dd>
                  {stat.prefix ? `${stat.prefix} ` : ""}
                  {stat.value}
                  {stat.suffix.startsWith("K") ? ` ${stat.suffix}` : stat.suffix}
                </dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="hero-media">
          <HeroVideo />
        </div>
      </div>

      <LogoMarquee logos={logos} />
    </section>
  );
}
