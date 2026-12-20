import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Script from "next/script";

import "./globals.css";
import Footer from "./components/Footer";
import Navbar from "./components/Navbar";
import FloatingContact from "./components/FloatingContact";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.dellve.in"),

  title: {
    default:
      "DELLVE | Business Consulting, Product Innovation & Digital Growth",
    template: "%s | DELLVE",
  },

  description:
    "DELLVE helps startups, SMEs and enterprises with business consulting, product development, digital transformation, AI automation, SEO and digital marketing.",

  keywords: [
    "DELLVE",
    "Business Consulting Company in Hyderabad",
    "Management Consulting",
    "Product Development",
    "Product Innovation",
    "Digital Transformation",
    "AI Automation",
    "Digital Marketing",
    "SEO Services",
    "Business Growth",
    "Industrial Automation",
    "Aquaculture Automation",
  ],

  alternates: {
    canonical: "/",
  },

  openGraph: {
    title: "DELLVE | Business Consulting & Digital Growth",
    description:
      "Business consulting, product innovation, digital transformation and growth solutions.",
    url: "https://www.dellve.in",
    siteName: "DELLVE",
    locale: "en_IN",
    type: "website",
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">

        {/* GOOGLE TAG MANAGER */}
        <Script
          id="google-tag-manager"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              (function(w,d,s,l,i){
                w[l]=w[l]||[];
                w[l].push({
                  'gtm.start': new Date().getTime(),
                  event:'gtm.js'
                });
                var f=d.getElementsByTagName(s)[0],
                    j=d.createElement(s),
                    dl=l!='dataLayer'?'&l='+l:'';
                j.async=true;
                j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;
                f.parentNode.insertBefore(j,f);
              })(window,document,'script','dataLayer','GTM-MF88BXQS');
            `,
          }}
        />

        {/* GOOGLE TAG MANAGER NOSCRIPT */}
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-MF88BXQS"
            height="0"
            width="0"
            style={{
              display: "none",
              visibility: "hidden",
            }}
            title="Google Tag Manager"
          />
        </noscript>

        {/* GLOBAL NAVBAR */}
        <Navbar />

        {/* PAGE CONTENT */}
        <main className="flex-1">
          {children}
        </main>
<FloatingContact />
        {/* GLOBAL FOOTER */}
        <Footer />

      </body>
    </html>
  );
}