import LeadForm from "@/components/LeadForm";

export const metadata = {
  openGraph: {
    url: "https://www.filefastglobal.com/contact",
    title: "Contact Us | FileFast Global",
    description: "Get in touch with FileFast for GST, Income Tax, Business Registration and Compliance services.",
  },
  alternates: { canonical: "/contact" },
  title: "Contact Us",
  description: "Get in touch with FileFast for GST, Income Tax, Business Registration and Compliance services."
};

export default function ContactPage() {
  return (
    <section className="contact-page container-page py-14 sm:py-20">
      <p className="eyebrow text-center">Contact FileFast Global</p>
      <h1 className="mt-2 text-center font-display text-4xl font-semibold text-navy sm:text-5xl">Let’s discuss your compliance requirements.</h1>
      <p className="mx-auto mt-4 max-w-2xl text-center text-sm leading-7 text-navy/65">Share the service you need, the country you operate in and the best way to reach you. We will review the details and confirm the appropriate next step.</p>

      <div className="contact-page__grid mt-10 grid gap-8 lg:grid-cols-[.85fr_1.15fr]">
        <div>
          <div className="contact-page__details space-y-4 rounded-xl border border-silver/70 bg-[#F8F9FB] p-6 text-sm text-navy/80">
            <p>
              <span className="font-semibold text-navy">Phone: </span>
              <a href="tel:+919444614182" className="hover:text-gold-dark">+91 94446 14182</a>
            </p>
            <p>
              <span className="font-semibold text-navy">Email: </span>
              <a href="mailto:contact@filefastglobal.com" className="hover:text-gold-dark">
                contact@filefastglobal.com
              </a>
            </p>
            <p>
              <span className="font-semibold text-navy">Additional Email: </span>
              <a href="mailto:filefast.services@gmail.com" className="hover:text-gold-dark">
                filefast.services@gmail.com
              </a>
            </p>
            <p>
              <span className="font-semibold text-navy">Office: </span>
              122-72, RA Puram, Thideer Nagar, Kotturpuram, Chennai, Tamil Nadu – 600028
            </p>
          </div>

          <div className="contact-page__map mt-5 overflow-hidden rounded-xl border border-silver/70">
            <iframe
              title="FileFast Office Location"
              className="h-72 w-full"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              src="https://www.google.com/maps?q=Kotturpuram,Chennai,Tamil+Nadu+600028&output=embed"
            />
          </div>
        </div>

        <div className="contact-page__form rounded-xl border border-silver/70 bg-white p-6 shadow-sm sm:p-8">
          <p className="font-display text-lg font-semibold text-navy">Send Us a Message</p>
          <div className="mt-5">
            <LeadForm />
          </div>
        </div>
      </div>
    </section>
  );
}
