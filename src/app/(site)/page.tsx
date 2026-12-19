import Hero from "@/components/Hero";
import IndustryTabs from "@/components/IndustryTabs";
import ApiTabs from "@/components/ApiTabs";
import Testimonials from "@/components/Testimonials";
import MediaGrid from "@/components/MediaGrid";
import ProblemsCarousel from "@/components/ProblemsCarousel";
import EcosystemTabs from "@/components/EcosystemTabs";
import Icon from "@/components/Icon";
import {
  getBankLogos,
  getFeatured,
  getImpactStats,
  getJobs,
  getLeaders,
  getMediaPosts,
  getTestimonials,
} from "@/lib/content/public";

export default async function Home() {
  const [bankLogos, impactStats, leaders, featured, testimonials, mediaPosts, jobs] = await Promise.all([
    getBankLogos(),
    getImpactStats(),
    getLeaders(),
    getFeatured(),
    getTestimonials(),
    getMediaPosts(),
    getJobs(),
  ]);

  return (
    <>
      <Hero />

      <section className="industries" id="industries" aria-labelledby="industries-title">
        <div className="container">
          <h2 id="industries-title" className="section-title">
            Trusted Across Diverse Industries
          </h2>
          <IndustryTabs />
        </div>
      </section>

      <section className="api-section" id="solutions" aria-labelledby="api-title">
        <div className="container">
          <h2 id="api-title" className="section-title">
            Our Financial API Solutions
          </h2>
          <ApiTabs />
        </div>
      </section>

      <Testimonials featured={featured} testimonials={testimonials} />

      <MediaGrid posts={mediaPosts} />

      <section className="about-section" id="about-us" aria-labelledby="about-title">
        <div className="container">
          <h2 id="about-title" className="section-title">
            About Fingpay
          </h2>
          <div className="vm-grid">
            <article className="vm-card">
              <h3>Our Vision</h3>
              <p>
                To be india’s most trusted digital payments backbone – reliable at
                scale, accessible to every community
              </p>
            </article>
            <article className="vm-card">
              <h3>Our Mission</h3>
              <p>
                Build a secure, always-on payments platform that’s simple to integrate
                – enabling transparent settlements and wider digital access.
              </p>
            </article>
          </div>
        </div>
      </section>

      <ProblemsCarousel />

      {bankLogos.length > 0 && (
        <section className="banks-section" aria-labelledby="banks-title">
          <div className="container">
            <h2 id="banks-title" className="banks-title">
              Our Banking Partners
            </h2>
            <div className="banks-row">
              {bankLogos.map((bank) => (
                // eslint-disable-next-line @next/next/no-img-element
                <img key={bank.src} src={bank.src} alt={bank.alt} />
              ))}
            </div>
          </div>
        </section>
      )}

      {impactStats.length > 0 && (
        <section className="stats-strip" aria-label="Fingpay impact numbers">
          <div className="container">
            <div className="stats-grid">
              {impactStats.map((stat) => (
                <div className="stat-tile" key={stat.label}>
                  <span className="stat-icon" aria-hidden="true">
                    <Icon name={stat.icon as "store" | "coins" | "building" | "pin"} />
                  </span>
                  <div className="stat-num">{stat.value}</div>
                  <p className="stat-label">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {leaders.length > 0 && (
        <section className="team-section" id="leadership" aria-labelledby="team-title">
          <div className="container">
            <h2 id="team-title" className="section-title">
              Meet The Minds Behind Fingpay
            </h2>
            <div className="team-grid">
              {leaders.map((leader) => (
                <article className="team-card" key={leader.name}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    className="team-photo"
                    src={leader.photo}
                    alt={`${leader.name}, ${leader.role}`}
                  />
                  <div className="team-info">
                    <h3 className="team-name">{leader.name}</h3>
                    <p className="team-desc">
                      {leader.line}
                      <br />
                      {leader.role}
                    </p>
                  </div>
                  {leader.linkedin && (
                    <a
                      className="team-in"
                      href={leader.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${leader.name} on LinkedIn`}
                    >
                      in
                    </a>
                  )}
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      <EcosystemTabs jobs={jobs} />
    </>
  );
}
