import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import AnalyticsConsent from "@/components/AnalyticsConsent";
import Script from "next/script";

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "@id": "https://www.filefastglobal.com/#business",

  name: "FileFast Global",

  url: "https://www.filefastglobal.com",

  logo: "https://www.filefastglobal.com/logo.png",

  image: "https://www.filefastglobal.com/og-image.png",

  description:
    "FileFast Global supports businesses with GST, income tax, business registrations, licences, bookkeeping, accounting, TDS and cross-border VAT coordination across India and international markets.",

  telephone: "+91 9444614182",

  email: "contact@filefastglobal.com",

  knowsAbout: [
    "Goods and Services Tax (GST) compliance in India",
    "Income tax return preparation and filing in India",
    "Tax Deducted at Source (TDS) and Tax Collected at Source (TCS)",
    "Business registrations and licensing in India",
    "Bookkeeping and accounting support",
    "International VAT compliance coordination",
    "Cross-border business compliance"
  ],

  contactPoint: {
    "@type": "ContactPoint",
    telephone: "+91 9444614182",
    email: "contact@filefastglobal.com",
    contactType: "customer support",
    areaServed: ["IN", "GB", "EU", "AE", "US"],
    availableLanguage: ["English", "Tamil"]
  },

  hasMap: "https://www.google.com/maps/search/?api=1&query=FileFast&query_place_id=ChIJ_fs-e95nUjoRqme2a-4Babg",

  areaServed: [
    "India",
    "United Kingdom",
    "European Union",
    "United Arab Emirates",
    "United States"
  ],

  address: {
    "@type": "PostalAddress",
    streetAddress: "122-72, RA Puram, Thideer Nagar, Kotturpuram",
    addressLocality: "Chennai",
    addressRegion: "Tamil Nadu",
    postalCode: "600028",
    addressCountry: "IN"
  },

  sameAs: [
    "https://www.instagram.com/file_fast/",
    "https://www.google.com/maps/search/?api=1&query=FileFast&query_place_id=ChIJ_fs-e95nUjoRqme2a-4Babg"
  ]
};

export const metadata = {
  // Keep metadata URLs anchored to the one canonical production domain,
  // including when Vercel builds preview deployments.
  metadataBase: new URL("https://www.filefastglobal.com"),

  alternates: {
    canonical: "/",
  },

  icons: {
    icon: [{ url: "/logo.png", type: "image/png" }],
    shortcut: ["/logo.png"],
    apple: [{ url: "/logo.png", type: "image/png" }],
  },

  title: {
    default: "FileFast Global | GST, Income Tax, Accounting & Global Tax Compliance",
    template: "%s | FileFast Global",
  },

  description:
    "FileFast Global provides GST filing, income tax returns, business registrations, licences, bookkeeping, accounting, TDS and cross-border VAT coordination from Chennai, India.",

  keywords: [
    "global tax consultant",
    "international tax consultant",
    "GST registration Chennai",
    "GST return filing",
    "ITR filing India",
    "UK VAT registration support",
    "EU VAT compliance coordination",
    "UAE VAT registration support",
    "US tax filing coordination",
    "business registration India",
    "FileFast Global"
  ],

  openGraph: {
    siteName: "FileFast Global",
    type: "website",
    url: "https://www.filefastglobal.com",
    title: "FileFast Global | GST, Income Tax, Accounting & Global Tax Compliance",
    description:
      "Practical GST, tax, VAT and compliance support for India and cross-border business.",

    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "FileFast Global",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "FileFast Global | GST, Income Tax, Accounting & Global Tax Compliance",
    description:
      "GST, income tax, business registrations, accounting and cross-border tax coordination from Chennai, India.",
    images: ["/og-image.png"],
  },

  ...(process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION ? { verification: { google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION } } : {}),

  robots: {
    index: true,
    follow: true,
  },
};



export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="font-body antialiased">
        {process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID ? (
          <>
            <Script id="filefast-google-consent-default" strategy="beforeInteractive">{`window.dataLayer = window.dataLayer || []; window.gtag = function(){window.dataLayer.push(arguments);}; window.gtag("consent", "default", {analytics_storage: "denied", ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied", wait_for_update: 500});`}</Script>
            <Script src={`https://www.googletagmanager.com/gtag/js?id=${process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID}`} strategy="afterInteractive" />
            <Script id="filefast-google-analytics-init" strategy="afterInteractive">{`window.gtag("js", new Date()); window.gtag("config", "${process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID}", {send_page_view: true});`}</Script>
            <AnalyticsConsent />
          </>
        ) : null}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }} />
        <Header />
        <main>{children}</main>
        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  );
}
