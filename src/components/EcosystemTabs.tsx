"use client";

import { useState } from "react";
import { ecosystemStats } from "@/lib/fingpay";
import type { Job } from "@/lib/content/public";
import ActionButton from "./ActionButton";
import Icon from "./Icon";
import { onTablistKeyDown } from "@/lib/tabKeys";

const tabs = [
  { id: "client", label: "Client" },
  { id: "employee", label: "Employee" },
  { id: "csr", label: "CSR Partner" },
];

export default function EcosystemTabs({ jobs }: { jobs: Job[] }) {
  const [active, setActive] = useState("client");

  return (
    <section className="ecosystem-section" id="ecosystem" aria-labelledby="ecosystem-title">
      <div className="container">
        <h2 id="ecosystem-title" className="section-title">
          Join the Fingpay Ecosystem
        </h2>

        <div className="eco-tabs" role="tablist" aria-label="Join the Fingpay ecosystem" onKeyDown={onTablistKeyDown}>
          {tabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              id={`eco-tab-${tab.id}`}
              aria-selected={active === tab.id}
              tabIndex={active === tab.id ? 0 : -1}
              aria-controls={`eco-panel-${tab.id}`}
              className={`eco-tab ${active === tab.id ? "is-active" : ""}`}
              onClick={() => setActive(tab.id)}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {active === "client" && (
          <div
            className="eco-panel eco-panel-client"
            role="tabpanel"
            id="eco-panel-client"
            aria-labelledby="eco-tab-client"
          >
            <div className="eco-left">
              <h3 className="eco-heading">
                Build On India’s Trusted Payments &amp; Collections Platform
              </h3>
              <p className="eco-copy">
                Scale your business on Fingpay’s platform for digital payments, cash
                management, with instant settlement, reconciliation and Identity
                Verification. Go live faster with Plug and Play App or secure
                integrations.
              </p>
              <div className="eco-stats">
                {ecosystemStats.map((stat) => (
                  <div className="eco-stat" key={stat.label}>
                    <Icon name="check" className="eco-check" />
                    <div>
                      <div className="eco-stat-value">{stat.value}</div>
                      <p>{stat.label}</p>
                    </div>
                  </div>
                ))}
              </div>
              <ActionButton action="contact" className="fp-btn fp-btn-red eco-cta">
                Talk to Our Solutions Team
              </ActionButton>

              <p className="eco-cert-title">Certifications</p>
              <a
                className="cert-card"
                href="https://seal.panaceainfosec.com/index.php?certid=CERT71B758F564"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="View Fingpay PCI DSS and PCI P2PE certificates"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/wp-content/uploads/2025/12/New-Project-3.png"
                  alt="PCI DSS Compliant"
                />
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/wp-content/uploads/2025/12/New-Project-5.png"
                  alt="PCI P2PE Certified"
                />
              </a>
            </div>
            <div className="eco-client-grid">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/wp-content/uploads/2025/12/WhatsApp-Image-2026-02-11-at-2.11.19-AM.jpeg"
                alt="Fingpay clients including Botree, Muthoot Finance, Svatantra, PayPoint, CSQUARE, EBixCash, Satya, Tata Capital, Bajaj Finserv, IIFL Finance, Marg, CreditAccess Grameen, InstaKart, SK Finance, CMS, Satin, Shriram Finance, Asirvad, Medica and RapiPay"
              />
            </div>
          </div>
        )}

        {active === "employee" && (
          <div
            className="eco-panel eco-panel-split"
            role="tabpanel"
            id="eco-panel-employee"
            aria-labelledby="eco-tab-employee"
          >
            <div className="eco-left">
              <h3 className="eco-heading">Want to be part of Fingpay &amp; create impact?</h3>
              <p className="eco-copy">
                Be part of a dynamic fintech team &amp; believes at full individual
                ownership and shaping the future of digital payments.
              </p>
              {jobs.length === 0 ? (
                <p className="eco-copy">There are no open positions right now. Please check back soon.</p>
              ) : (
                <div className="job-list">
                  {jobs.map((job) => (
                  <article className="job-card" key={`${job.title}-${job.url}`}>
                    <div className="job-head">
                      <span className="job-status">
                        <span className="job-dot" aria-hidden="true" />
                        Active
                      </span>
                      <span className="job-location">
                        {job.location} <span aria-hidden="true">|</span> {job.mode}
                      </span>
                    </div>
                    <h4>{job.title}</h4>
                    <dl className="job-meta">
                      <div>
                        <dt>Employment Type:</dt>
                        <dd>{job.type}</dd>
                      </div>
                      <div>
                        <dt>Experience:</dt>
                        <dd>{job.experience}</dd>
                      </div>
                    </dl>
                    <a
                      className="fp-btn fp-btn-red"
                      href={job.url}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      View Details
                    </a>
                  </article>
                  ))}
                </div>
              )}
            </div>
            <div className="eco-photo-collage">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/wp-content/uploads/2025/12/WhatsApp-Image-2026-01-08-at-4.19.06-PM.jpeg"
                alt="Fingpay team members at office events and celebrations"
              />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/wp-content/uploads/2026/02/11966602-d649-4776-b29a-462c1f4bdfca.jpg"
                alt="Fingpay team group photo"
              />
            </div>
          </div>
        )}

        {active === "csr" && (
          <div
            className="eco-panel eco-panel-split"
            role="tabpanel"
            id="eco-panel-csr"
            aria-labelledby="eco-tab-csr"
          >
            <div className="eco-left">
              <h3 className="eco-heading">Creating Impact Where It Matters Most</h3>
              <p className="eco-copy">
                At Fingpay, we believe meaningful change happens when technology, intent,
                and collaboration come together.
                <br />
                We work closely with <strong>NGOs, government institutions, hospitals, schools, and
                grassroots initiatives</strong> to enable access, dignity, and opportunity
                for underserved communities.
                <br />
                If you’re driving change on the ground, we’d be proud to support and
                partner with you on this journey.
              </p>
              <p className="eco-cert-title">CSR Partners Associated So far</p>
              <div className="csr-logos">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/wp-content/uploads/2025/11/4fe478dcf3d08eff89daa0509899ffc62aa49a2a.png"
                  alt="Muskaan Dreams"
                />
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/wp-content/uploads/2025/12/Prawes-copy.png"
                  alt="Prawes"
                />
              </div>
              <ActionButton action="contact" className="fp-btn fp-btn-red eco-cta">
                Get Started
              </ActionButton>
            </div>
            <div className="csr-flyers">
              {[
                ["WhatsApp-Image-2026-02-01-at-8.44.37-PM.jpeg", "Fingpay CSR activity: free medical camp supported by Fingpay and Aastha Hospital, Jaipur"],
                ["WhatsApp-Image-2026-02-01-at-8.44.33-PM.jpeg", "Fingpay CSR activity: Digital Shiksha initiative at a government girls senior secondary school"],
                ["WhatsApp-Image-2026-02-01-at-8.44.28-PM.jpeg", "Fingpay CSR activity: Indore, a city without begging"],
              ].map(([file, alt]) => (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  key={file}
                  src={`/wp-content/uploads/2026/02/${file}`}
                  alt={alt}
                />
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
