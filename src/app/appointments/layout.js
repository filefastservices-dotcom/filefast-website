export const metadata = {
  title: "Book a Consultation for GST & Business Compliance",
  description: "Request a FileFast Global consultation for GST, income tax, business registrations, accounting or international tax coordination. We confirm scope and availability before booking.",
  alternates: { canonical: "/appointments" },
  openGraph: {
    url: "https://www.filefastglobal.com/appointments",
    title: "Book a Consultation for GST & Business Compliance | FileFast Global",
    description: "Share your requirement and preferred time. FileFast will confirm scope and availability before the appointment is booked.",
  },
  robots: {
    index: false,
    follow: true
  }
};

export default function AppointmentsLayout({ children }) {
  return children;
}
