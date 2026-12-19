import Link from "next/link";
import ActionButton from "./ActionButton";

export default function Header() {
  return (
    <header className="fp-header">
      <div className="fp-topbar">
        <div className="container-narrow fp-topbar-inner">
          <Link href="/" className="fp-logo-box" aria-label="Fingpay home">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/wp-content/uploads/2025/11/Group-1000011034.svg"
              alt="Fingpay"
              width={93}
              height={80}
            />
          </Link>
          <p className="fp-announce">
            Tapits Technologies <span>(Fingpay)</span> is RBI authorised Payment
            Aggregator for online &amp; physical payments
          </p>
          <ActionButton action="contact" className="fp-know-more">
            Know More
          </ActionButton>
        </div>
      </div>
    </header>
  );
}
