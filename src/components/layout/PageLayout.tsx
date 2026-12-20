// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";

interface PageLayoutProps {
  children: React.ReactNode;
}

export function PageLayout({ children }: PageLayoutProps) {
  return (
    <>
      <Navbar />
      <main id="main-content" role="main">
        {children}
      </main>
      <Footer />
    </>
  );
}
