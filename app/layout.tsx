import type { Metadata, Viewport } from "next";
import { Lora, Inter } from "next/font/google";
import "./globals.css";
import { DisclosureBar, Header, Footer } from "@/components/Chrome";
import { Analytics } from "@/components/Analytics";
import { SITE_URL, SITE_NAME } from "@/lib/site";

// Vendor fonts (measured): Lora for headings/body, Inter for buttons/UI. Self-hosted at build time by next/font.
const lora = Lora({ subsets: ["latin"], display: "swap", variable: "--font-lora" });
const inter = Inter({ subsets: ["latin"], display: "swap", variable: "--font-inter" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  applicationName: SITE_NAME,
  icons: { icon: "/images/favicon.svg" },
};

export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#0f0a06" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${lora.variable} ${inter.variable}`}>
      <body>
        <a href="#main" className="sr-only skip-link">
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
