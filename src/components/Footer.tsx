import Link from "next/link";
import { legalLinks } from "@/lib/fingpay";
import ActionButton from "./ActionButton";

export default function Footer() {
  return (
    <footer className="fp-footer">
      <div className="container footer-grid">
        <div className="footer-col footer-brand-col">
          <Link href="/" className="footer-logo" aria-label="Fingpay home">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/wp-content/uploads/2025/11/Group-1000011034.svg"
              alt="Fingpay"
              width={62}
              height={62}
            />
          </Link>

          <div className="social-row">
            <a
              href="https://www.linkedin.com/company/fingpay/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Fingpay on LinkedIn"
            >
              <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                <path
                  fill="currentColor"
                  d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9h4v12H3V9Zm7 0h3.8v1.7h.1c.5-1 1.8-2 3.7-2 4 0 4.7 2.6 4.7 6V21h-4v-5.5c0-1.3 0-3-1.8-3s-2.1 1.4-2.1 2.9V21h-4V9Z"
                />
              </svg>
            </a>
            <span role="img" aria-label="X (Twitter)">
              <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                <path
                  fill="currentColor"
                  d="M18.9 2H22l-6.8 7.8L23.2 22h-6.3l-4.9-6.4L6.4 22H3.3l7.3-8.3L1 2h6.5l4.4 5.9L18.9 2Zm-1.1 18h1.7L7.4 3.8H5.6L17.8 20Z"
                />
              </svg>
            </span>
            <a
              href="https://www.facebook.com/fingpay"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Fingpay on Facebook"
            >
              <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                <path
                  fill="currentColor"
                  d="M13.5 22v-8h2.7l.4-3.1h-3.1V8.9c0-.9.3-1.5 1.6-1.5H17V4.6c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2.1H7.5V14h2.8v8h3.2Z"
                />
              </svg>
            </a>
            <span role="img" aria-label="YouTube">
              <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                <rect x="1.5" y="4.5" width="21" height="15" rx="4" fill="currentColor" />
                <path d="m10 8.5 5.5 3.5-5.5 3.5v-7Z" fill="#FDEDEE" />
              </svg>
            </span>
          </div>

          <p className="footer-tight">
            <strong>Grievance Nodal Officer</strong>
            <br />
            Mr. Rahul Sisodiya
          </p>
          <p className="footer-tight">
            <strong>Phone No.</strong>{" "}
            <a href="tel:+919770904283">+91 9770904283</a>
            <br />
            <strong>Email:</strong>{" "}
            <a href="mailto:Nodalofficer@tapits.in">Nodalofficer@tapits.in</a>
          </p>
          <p className="footer-tight">
            <strong>CIN:</strong> U72900MP2016PTC040639
            <br />
            <strong>GST:</strong> 23AAFCT7179K1ZV
          </p>
        </div>

        <div className="footer-col">
          <h2 className="footer-title">About Us</h2>
          <p>
            <strong>Tapits Technologies Pvt. Ltd.</strong>
            <br />
            Mumbai | Hyderabad | Indore
          </p>
          <p>
            <strong>Registered Office:</strong>
            <br />
            20 Dhenu Market, INDORE 452003, (M.P.)
          </p>
          <p>
            <strong>Additional Office:</strong>
            <br />
            Laxmi Tower, Bharat Nagar Rd, G Block BKC, Bandra Kurla Complex, Bandra
            East, Mumbai, Maharashtra 400051
          </p>
          <p>
            35, Paigah Colony, Begumpet, Secunderabad, Hyderabad, Telangana 500003
          </p>
          <p>
            <strong>Email:</strong> <a href="mailto:info@tapits.in">info@tapits.in</a>
          </p>
        </div>

        <nav className="footer-col" aria-labelledby="footer-company">
          <h2 className="footer-title" id="footer-company">
            Company
          </h2>
          <ul className="footer-links">
            <li>
              <Link href="/#about-us">About Us</Link>
            </li>
            <li>
              <a
                href="https://www.fingpay.co.in/jobs/"
                target="_blank"
                rel="noopener noreferrer"
              >
                Careers
              </a>
            </li>
            <li>
              <Link href="/#media">Media Insights</Link>
            </li>
            <li>
              <Link href="/blog">Blog</Link>
            </li>
            <li>
              <ActionButton action="paths" className="footer-link-btn">
                Developer Sections
              </ActionButton>
            </li>
            <li>
              <ActionButton action="contact" className="footer-link-btn">
                Contact
              </ActionButton>
            </li>
          </ul>
        </nav>

        <nav className="footer-col" aria-labelledby="footer-legal">
          <h2 className="footer-title" id="footer-legal">
            Legal
          </h2>
          <ul className="footer-links">
            {legalLinks.map((link) => (
              <li key={link.href}>
                <a href={link.href} target="_blank" rel="noopener noreferrer">
                  {link.label}
                </a>
              </li>
            ))}
            <li>
              <Link href="/accessibility">Accessibility Statement</Link>
            </li>
          </ul>
        </nav>
      </div>

      <div className="container footer-bottom">
        <p>Website Developed by AI</p>
        <p>© 2026 Fingpay. All rights reserved. | RBI Authorised Payment Aggregator</p>
      </div>

      <a href="#top" className="scroll-top" aria-label="Scroll to top">
        <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" focusable="false">
          <path
            d="m5 14 7-7 7 7"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </a>
    </footer>
  );
}
