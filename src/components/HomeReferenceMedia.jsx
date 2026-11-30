import Link from "next/link";
import Image from "next/image";

const PHOTOS = [
  {
    title: "A modern business workspace",
    credit: "Photo by Blake Wisz on Unsplash",
    href: "https://unsplash.com/photos/man-working-on-laptop-in-modern-office-meeting-room-6PndD8S9XMw",
    src: "https://images.unsplash.com/photo-1770048532712-4fde5ef7eb90?auto=format&fit=crop&w=1500&q=85",
    className: "media-photo--wide"
  },
  {
    title: "Digital invoicing and finance",
    credit: "Photo by SumUp on Unsplash",
    href: "https://unsplash.com/photos/a-person-sitting-at-a-desk-with-a-laptop-and-papers-YDe0nOZyLHI",
    src: "https://images.unsplash.com/photo-1735825764485-93a381fd5779?auto=format&fit=crop&w=1000&q=85",
    className: "media-photo--small"
  },
  {
    title: "Reviewing business documents",
    credit: "Photo by Vitaly Gariev on Unsplash",
    href: "https://unsplash.com/photos/man-in-office-reviewing-documents-at-desk-documents-cX62K66gMUk",
    src: "https://images.unsplash.com/photo-1758876020300-76a782ca51c6?auto=format&fit=crop&w=1000&q=85",
    className: "media-photo--small"
  }
];

const VIDEOS = [
  {
    title: "How to file ITR-1",
    publisher: "Income Tax Department, Government of India",
    videoId: "S7V2HkkknbM",
    source: "https://www.youtube.com/watch?v=S7V2HkkknbM"
  },
  {
    title: "How to file ITR in offline mode",
    publisher: "Income Tax Department, Government of India",
    videoId: "naIvEN0I1WY",
    source: "https://www.youtube.com/watch?v=naIvEN0I1WY"
  },
  {
    title: "How to file ITR-4",
    publisher: "Income Tax Department, Government of India",
    videoId: "kemaNkvJ_HU",
    source: "https://www.youtube.com/watch?v=kemaNkvJ_HU"
  }
];

export default function HomeReferenceMedia() {
  return (
    <section className="home-media-section border-y border-silver/70 bg-white py-16 sm:py-20">
      <div className="container-page">
        <div className="grid gap-10 lg:grid-cols-[.9fr_1.1fr] lg:items-end">
          <div>
            <p className="eyebrow">Inside the FileFast approach</p>
            <h2 className="mt-2 max-w-xl font-display text-3xl font-semibold leading-tight text-navy sm:text-4xl">
              Clear records. Confident decisions. Better business routines.
            </h2>
            <p className="mt-4 max-w-xl text-sm leading-7 text-navy/70">
              Good compliance starts with organised documents, careful reconciliation and a clear next step.
              FileFast helps individuals, founders and online sellers bring those pieces together.
            </p>
            <Link href="/about" className="mt-6 inline-flex text-sm font-semibold text-gold-dark underline underline-offset-4">
              Learn about FileFast Global →
            </Link>
          </div>
          <div className="home-photo-grid" aria-label="Reference photography showing modern business and finance workspaces">
            {PHOTOS.map((photo) => (
              <figure key={photo.title} className={`home-photo-card ${photo.className}`}>
                <div className="home-photo-image">
                  <Image
                    src={photo.src}
                    alt={photo.title}
                    width={1400}
                    height={1000}
                    sizes={photo.className === "media-photo--wide" ? "(max-width: 639px) 100vw, 45vw" : "(max-width: 639px) 50vw, 28vw"}
                    className="home-photo-image__img"
                    loading="lazy"
                  />
                  <figcaption>
                    <span>{photo.title}</span>
                    <a href={photo.href} target="_blank" rel="noopener noreferrer">{photo.credit} ↗</a>
                  </figcaption>
                </div>
              </figure>
            ))}
          </div>
        </div>

        <div className="mt-16 border-t border-silver/70 pt-12">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="eyebrow">Official learning resources</p>
              <h2 className="mt-2 font-display text-2xl font-semibold text-navy sm:text-3xl">Watch practical tax-filing tutorials</h2>
              <p className="mt-2 max-w-2xl text-sm leading-6 text-navy/65">
                These videos are published by the Income Tax Department. Use them as general portal guidance and always check the current year's forms and instructions.
              </p>
            </div>
            <Link href="https://www.incometax.gov.in/iec/foportal/help/how-to-file-itr1-form-sahaj" target="_blank" className="text-sm font-semibold text-gold-dark underline underline-offset-4">
              Official ITR-1 user manual ↗
            </Link>
          </div>
          <div className="mt-7 grid gap-6 lg:grid-cols-2">
            {VIDEOS.map((video) => (
              <article key={video.videoId} className="home-video-card">
                <div className="home-video-frame">
                  <iframe
                    src={`https://www.youtube-nocookie.com/embed/${video.videoId}`}
                    title={video.title + " — " + video.publisher}
                    loading="lazy"
                    referrerPolicy="strict-origin-when-cross-origin"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                  />
                </div>
                <div className="flex flex-wrap items-start justify-between gap-3 p-4">
                  <div>
                    <h3 className="font-semibold text-navy">{video.title}</h3>
                    <p className="mt-1 text-xs text-navy/55">{video.publisher}</p>
                  </div>
                  <a href={video.source} target="_blank" rel="noopener noreferrer" className="text-xs font-semibold text-gold-dark underline underline-offset-4">Open on YouTube ↗</a>
                </div>
              </article>
            ))}
          </div>
          <div className="mt-8 grid gap-3 sm:grid-cols-2">
            <a href="https://tutorial.gst.gov.in/userguide/returns/index.htm#t=Creation_of_Outward_Supplies_Return_in_GSTR-1.htm" target="_blank" rel="noopener noreferrer" className="rounded-xl border border-silver/70 bg-slate-50 p-4 transition hover:border-gold hover:bg-white">
              <span className="text-[10px] font-bold uppercase tracking-wider text-gold-dark">Official GST Portal Manual</span>
              <span className="mt-2 block font-semibold text-navy">GSTR-1 return preparation</span>
              <span className="mt-1 block text-xs leading-5 text-navy/60">Portal guidance for outward supply reporting and filing.</span>
            </a>
            <a href="https://tutorial.gst.gov.in/userguide/returns/Create_and_Submit_GSTR3B.htm" target="_blank" rel="noopener noreferrer" className="rounded-xl border border-silver/70 bg-slate-50 p-4 transition hover:border-gold hover:bg-white">
              <span className="text-[10px] font-bold uppercase tracking-wider text-gold-dark">Official GST Portal Manual</span>
              <span className="mt-2 block font-semibold text-navy">GSTR-3B filing guide</span>
              <span className="mt-1 block text-xs leading-5 text-navy/60">Steps to create, save, pay and submit the return.</span>
            </a>
          </div>
          <p className="mt-4 text-xs leading-5 text-navy/45">
            Videos are embedded from the publisher's public YouTube channel. FileFast is not the publisher and does not control third-party video availability.
          </p>
        </div>
      </div>
    </section>
  );
}
