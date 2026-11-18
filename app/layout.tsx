import type { Metadata, Viewport } from "next";
import "./globals.css";
import { DisclosureBar, Header, Footer } from "@/components/Chrome";
import { Analytics } from "@/components/Analytics";
import { SITE_URL, SITE_NAME } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  applicationName: SITE_NAME,
  icons: { icon: "/images/favicon.svg" },
};

export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#101827" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-2 focus:top-2 focus:z-50 focus:rounded focus:bg-white focus:p-3">
          Skip to content
        </a>
        <DisclosureBar />
        <Header source="site" />
        {children}
        <Footer />
        <Analytics />
      </body>
    </html>
  );
}
