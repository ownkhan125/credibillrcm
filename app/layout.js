import { Inter, Plus_Jakarta_Sans, Newsreader } from "next/font/google";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import SmoothScroll from "@/components/animations/SmoothScroll";
import AmbientMotion from "@/components/animations/AmbientMotion";
import "./globals.css";

// Body text.
const bodyFont = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-body",
  display: "swap",
});

// Headings.
const headingFont = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  style: ["normal", "italic"],
  variable: "--font-heading",
  display: "swap",
});

// Serif italic accent words inside headings and quotes.
const accentFont = Newsreader({
  subsets: ["latin"],
  weight: ["400", "600"],
  style: ["normal", "italic"],
  variable: "--font-accent",
  display: "swap",
});

export const metadata = {
  title: "Physician-Founded Medical Billing Company in McKinney, TX | Credibill RCM",
  description:
    "Medical billing and RCM built by a practicing dermatologist. Reduce denials, recover A/R and see every claim clearly. Get a free billing audit.",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${bodyFont.variable} ${headingFont.variable} ${accentFont.variable}`}
    >
      <body>
        <Header />
        <AmbientMotion />
        <SmoothScroll>
          <main className="site-main">{children}</main>
          <Footer />
        </SmoothScroll>
      </body>
    </html>
  );
}
