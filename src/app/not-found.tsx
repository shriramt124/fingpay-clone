import Link from "next/link";
import SiteChrome from "@/components/SiteChrome";

export default function NotFound() {
  return (
    <SiteChrome>
    <section className="not-found">
      <div className="container">
        <h1>Page not found</h1>
        <p>The page you are looking for is not available.</p>
        <Link href="/" className="fp-btn fp-btn-red">
          Back to home
        </Link>
      </div>
    </section>
    </SiteChrome>
  );
}
