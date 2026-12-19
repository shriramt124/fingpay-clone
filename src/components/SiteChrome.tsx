import Header from "./Header";
import Footer from "./Footer";
import ContactDialog from "./ContactDialog";
import PathsDialog from "./PathsDialog";

/** Header, footer and dialogs shared by every public page (including the 404 page). */
export default function SiteChrome({ children }: { children: React.ReactNode }) {
  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <Header />
      <main id="main">{children}</main>
      <Footer />
      <ContactDialog />
      <PathsDialog />
    </>
  );
}
