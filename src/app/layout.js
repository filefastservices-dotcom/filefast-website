import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import AnalyticsConsent from "@/components/AnalyticsConsent";

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "@id": "https://www.filefastglobal.com/#business",

  name: "FileFast Global",

  url: "https://www.filefastglobal.com",

  logo: "https://www.filefastglobal.com/logo.png",

  image: "https://www.filefastglobal.com/og-image.png",

  description:
    "Tax, VAT and compliance support for Indian businesses and internationally expanding founders.",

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

  hasMap: "https://www.google.com/maps/search/?api=1&query=FileFast&query_place_id=ChIJ_fs-e95nUjoRqme2a-4¶»§q«^