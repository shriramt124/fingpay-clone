import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Accessibility Statement | Fingpay",
  description:
    "Fingpay's commitment to digital accessibility under RBI DAKSH, IS 17802, WCAG 2.1 Level AA and the RPwD Act, 2016.",
};

export default function AccessibilityPage() {
  return (
    <section className="statement">
      <div className="container statement-inner">
        <h1>Accessibility Statement</h1>
        <p className="statement-lead">
          Tapits Technologies (Fingpay) is committed to making its digital platforms
          usable by everyone, including Persons with Disabilities (PwDs), without the
          need for external assistance.
        </p>

        <h2>Standards we follow</h2>
        <ul>
          <li>RBI DAKSH advisory on digital accessibility</li>
          <li>IS 17802 (Part 1 and Part 2), the Indian standard for ICT accessibility</li>
          <li>Web Content Accessibility Guidelines (WCAG) 2.1, Level AA</li>
          <li>
            Rights of Persons with Disabilities (RPwD) Act, 2016, including Sections 40
            and 42
          </li>
        </ul>

        <h2>What we have done on this website</h2>
        <ul>
          <li>A &ldquo;Skip to content&rdquo; link and a clear page structure with landmarks and headings.</li>
          <li>Full keyboard operation, including arrow-key navigation within tab lists, with a visible focus indicator.</li>
          <li>Text alternatives for informative images, and a text description of the home page product video.</li>
          <li>Pause controls for the home page video and the scrolling client logos. Motion is turned off when your device is set to reduce motion.</li>
          <li>Labelled form fields, with errors described in text and not by colour alone.</li>
          <li>Text and button colours chosen to meet the WCAG AA contrast ratio.</li>
          <li>Layouts that adapt to different screen sizes and to larger text.</li>
        </ul>

        <h2>Ongoing work and known limitations</h2>
        <p>
          Accessibility is an ongoing effort. We test our platforms against WCAG 2.1
          Level AA, identify gaps, and fix them on a regular schedule. Some third-party
          content, such as embedded YouTube videos, is controlled by its provider and
          may not meet every requirement. If you find something on this site that is
          hard to use, please tell us.
        </p>

        <h2>Tell us about a problem</h2>
        <p>
          Email us at <a href="mailto:info@tapits.in">info@tapits.in</a> and describe
          the page, the problem, and the assistive technology you were using. We will
          reply with a way to get the information or service you need.
        </p>

        <p>
          <Link href="/" className="fp-btn fp-btn-red">
            Back to home
          </Link>
        </p>
      </div>
    </section>
  );
}
