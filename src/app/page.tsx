import type { ReactNode } from "react";
import Image from "next/image";
import { config } from "../../config";
import { StudioGallery } from "./components/studio-gallery";
import { MobileActionBar, SiteNavigation } from "./components/site-navigation";

function whatsappUrl(message: string) {
  return `https://wa.me/${config.whatsappNumber}?text=${encodeURIComponent(
    `Hello ${config.businessName}, ${message}`,
  )}`;
}

function ArrowIcon({ diagonal = false }: { diagonal?: boolean }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 16 16" fill="none">
      {diagonal ? (
        <path d="M4 12 12 4M5 4h7v7" stroke="currentColor" strokeWidth="1.4" />
      ) : (
        <path d="M2.5 8h10m-4-4 4 4-4 4" stroke="currentColor" strokeWidth="1.4" />
      )}
    </svg>
  );
}

function ServiceIcon({ name }: { name: string }) {
  const paths: Record<string, ReactNode> = {
    sparkles: (
      <>
        <path d="m12 3 1.6 5.4L19 10l-5.4 1.6L12 17l-1.6-5.4L5 10l5.4-1.6L12 3Z" />
        <path d="m19 14 .9 2.1L22 17l-2.1.9L19 20l-.9-2.1L16 17l2.1-.9L19 14ZM5 3l.7 1.8L7.5 5.5l-1.8.7L5 8l-.7-1.8-1.8-.7 1.8-.7L5 3Z" />
      </>
    ),
    shield: (
      <>
        <path d="M12 3 19 6v5c0 4.4-3 7.7-7 10-4-2.3-7-5.6-7-10V6l7-3Z" />
        <path d="m9 12 2 2 4-4" />
      </>
    ),
    interior: (
      <>
        <path d="M5 18V8a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v10M5 13h14M8 6V4m8 2V4M7 18v2m10-2v2" />
        <path d="M9 10h6" />
      </>
    ),
    car: (
      <>
        <path d="m5 11 1.7-4.3A2.5 2.5 0 0 1 9 5h6a2.5 2.5 0 0 1 2.3 1.7L19 11l2 1.5V18h-2v2h-2v-2H7v2H5v-2H3v-5.5L5 11Z" />
        <path d="M5 11h14M7 14h.01M17 14h.01" />
      </>
    ),
  };

  return (
    <svg
      aria-hidden="true"
      className="service-icon"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.25"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {paths[name] ?? paths.sparkles}
    </svg>
  );
}

function SectionHeading({
  eyebrow,
  title,
  copy,
}: {
  eyebrow: string;
  title: string;
  copy?: string;
}) {
  return (
    <div className="section-heading">
      <span className="eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      {copy && <p>{copy}</p>}
    </div>
  );
}

function ProcessIcon({ name }: { name: string }) {
  const paths: Record<string, ReactNode> = {
    message: (
      <>
        <path d="M4 5h16v12H9l-5 4V5Z" />
        <path d="M8 9h8M8 13h5" />
      </>
    ),
    quote: (
      <>
        <path d="M6 3h9l4 4v14H6z" />
        <path d="M14 3v5h5M9 12h7M9 16h7" />
      </>
    ),
    calendar: (
      <>
        <rect x="4" y="5" width="16" height="16" rx="1" />
        <path d="M8 3v4m8-4v4M4 10h16m-11 5h2m3 0h2m-7 3h2" />
      </>
    ),
    check: (
      <>
        <path d="M12 3 19 6v5c0 4.4-3 7.7-7 10-4-2.3-7-5.6-7-10V6l7-3Z" />
        <path d="m9 12 2 2 4-4" />
      </>
    ),
  };

  return (
    <svg
      className="process-icon"
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.25"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {paths[name] ?? paths.message}
    </svg>
  );
}

export default function Home() {
  const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: config.businessName,
    description: config.tagline,
    url: config.websiteUrl,
    telephone: config.phone,
    address: {
      "@type": "PostalAddress",
      streetAddress: config.address,
      addressCountry: config.countryCode,
    },
    openingHours: config.openingHoursSchema,
    geo: {
      "@type": "GeoCoordinates",
      latitude: config.coordinates.latitude,
      longitude: config.coordinates.longitude,
    },
  };

  return (
    <>
      <aside className="preview-banner">{config.previewNotice}</aside>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(localBusinessSchema).replace(/</g, "\\u003c"),
        }}
      />
      <SiteNavigation />
      <main>
        <section className="hero" id="home">
          <Image
            src={config.heroImage}
            alt={config.heroImageAlt}
            fill
            priority
            sizes="100vw"
            className="hero-image"
          />
          <div className="hero-shade" />
          <div className="hero-content page-gutter">
            <span className="eyebrow hero-eyebrow">AUTOMOTIVE DETAILING · {config.locationLabel}</span>
            <h1>{config.businessName}</h1>
            <p>{config.tagline}</p>
            <div className="hero-actions">
              <a
                className="button button-gold"
                href={whatsappUrl("I’d like to enquire about detailing for my car.")}
                target="_blank"
                rel="noreferrer"
              >
                Book on WhatsApp <ArrowIcon diagonal />
              </a>
              <a
                className="button button-outline"
                href={`tel:${config.phone.replace(/[^\d+]/g, "")}`}
              >
                Call now <ArrowIcon />
              </a>
            </div>
          </div>
          <a className="hero-scroll" href="#services">
            SCROLL TO EXPLORE <span />
          </a>
          <div className="hero-index">01 <span>/ 04</span></div>
        </section>

        <section className="intro-band page-gutter" aria-label="Studio introduction">
          <p>
            <span className="intro-mark">{config.businessName.charAt(0)}.</span>
            <span>{config.studioIntro}</span>
          </p>
          <span className="intro-aside">INDEPENDENTLY DRIVEN · DETAIL OBSESSED</span>
        </section>

        <section className="section services-section page-gutter" id="services">
          <SectionHeading
            eyebrow="THE SERVICES"
            title="Every detail, cared for."
            copy="From a full-body wash to interior cleaning and polishing, find the right care for your car or bike."
          />
          <div className="service-grid">
            {config.services.map((service, index) => (
              <article className="service-card" key={service.name}>
                <div className="service-card-top">
                  <ServiceIcon name={service.icon} />
                  <span className="card-index">0{index + 1}</span>
                </div>
                <h3>{service.name}</h3>
                <p>{service.description}</p>
                <a
                  className="text-link"
                  href={whatsappUrl(`I’m interested in your ${service.name} service.`)}
                  target="_blank"
                  rel="noreferrer"
                >
                  Enquire <ArrowIcon diagonal />
                </a>
              </article>
            ))}
          </div>
          <div className="services-cta">
            <p>Not sure where to start? Tell us about your car.</p>
            <a
              className="button button-gold"
              href={whatsappUrl("I’d like a quote for my car.")}
              target="_blank"
              rel="noreferrer"
            >
              Request a quote <ArrowIcon diagonal />
            </a>
          </div>
        </section>

        <section className="section gallery-section page-gutter" id="gallery">
          <SectionHeading
            eyebrow="FROM THE STUDIO"
            title="Care you can see."
            copy="A look inside the Dad's Car Spa workshop."
          />
          <StudioGallery photos={config.studioPhotos} />
          <p className="gallery-note">
            These are studio photos supplied for this concept. Add verified before-and-after pairs
            when available.
          </p>
        </section>

        <section className="process-section">
          <div className="page-gutter process-inner">
            <SectionHeading
              eyebrow="THE PROCESS"
              title="Simple, by design."
              copy="Great care starts with a good conversation."
            />
            <div className="process-grid">
              {config.howItWorks.map((step, index) => (
                <article className="process-step" key={step.title}>
                  <span className="step-number">0{index + 1}</span>
                  <ProcessIcon name={step.icon} />
                  <span className="step-rule" />
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {config.reviews.length >= 3 && (
          <section className="section reviews-section page-gutter" id="reviews">
            <SectionHeading eyebrow="KIND WORDS" title="Said by our clients." />
            <div className="review-grid">
              {config.reviews.map((review, index) => (
                <article className="review-card" key={`${review.name}-${index}`}>
                  <div className="review-stars" aria-label={`${review.rating} out of 5 stars`}>
                    {"★".repeat(Math.max(0, Math.min(5, review.rating)))}
                  </div>
                  <blockquote>“{review.text}”</blockquote>
                  <p className="review-name">{review.name}</p>
                </article>
              ))}
            </div>
          </section>
        )}

        <section className="trust-section" id="why-us">
          <div className="page-gutter trust-inner">
            <div className="trust-heading">
              <span className="eyebrow">THE {config.businessName.toUpperCase()} STANDARD</span>
              <h2>Care is the difference.</h2>
            </div>
            <div className="trust-grid">
              {config.whyChooseUs.map((item, index) => (
                <article className="trust-item" key={item.title}>
                  <span className="trust-number">0{index + 1}</span>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section faq-section page-gutter" id="faq">
          <div className="faq-layout">
            <div className="faq-intro">
              <SectionHeading
                eyebrow="GOOD TO KNOW"
                title="A few answers."
                copy="Still have a question? We’re always happy to talk it through."
              />
              <a
                className="text-link"
                href={whatsappUrl("I have a question about your detailing services.")}
                target="_blank"
                rel="noreferrer"
              >
                Ask us on WhatsApp <ArrowIcon diagonal />
              </a>
            </div>
            <div className="faq-list">
              {config.faq.map((item) => (
                <details className="faq-item" key={item.question}>
                  <summary>
                    <span>{item.question}</span>
                    <span className="faq-toggle" aria-hidden="true">+</span>
                  </summary>
                  <p>{item.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="location-section page-gutter" id="location">
          <div className="location-copy">
            <span className="eyebrow">FIND THE STUDIO</span>
            <h2>Good things<br />happen here.</h2>
            <p className="location-address">{config.address}</p>
            <div className="location-hours">
              <span className="eyebrow">OPENING HOURS</span>
              <p>{config.openingHours}</p>
            </div>
            <div className="location-actions" id="contact">
              <a
                className="button button-gold"
                href={`tel:${config.phone.replace(/[^\d+]/g, "")}`}
              >
                Call {config.phone} <ArrowIcon diagonal />
              </a>
              <a
                className="text-link"
                href={whatsappUrl("I’d like to get in touch with the studio.")}
                target="_blank"
                rel="noreferrer"
              >
                Message us <ArrowIcon diagonal />
              </a>
            </div>
          </div>
          <div className="map-frame">
            <iframe
              src={config.mapEmbedUrl}
              title={`Map showing ${config.businessName}`}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
            <a
              className="map-caption"
              href={config.mapLink}
              target="_blank"
              rel="noreferrer"
            >
              FIND US ON MAPS <ArrowIcon diagonal />
            </a>
          </div>
        </section>
      </main>

      <footer className="site-footer page-gutter">
        <div className="footer-main">
          <a href="#home" className="footer-brand" aria-label={`${config.businessName}, home`}>
            {config.businessName}
          </a>
          <p className="footer-tagline">{config.tagline}</p>
          <div className="footer-links">
            <a href={`tel:${config.phone.replace(/[^\d+]/g, "")}`}>{config.phone}</a>
            <span>{config.address}</span>
          </div>
        </div>
        <div className="footer-bottom">
          <a
            className="button button-gold footer-cta"
            href={whatsappUrl("I’d like to enquire about detailing for my car.")}
            target="_blank"
            rel="noreferrer"
          >
            Book on WhatsApp <ArrowIcon diagonal />
          </a>
          <div className="social-links">
            {config.social.instagram && (
              <a href={config.social.instagram} target="_blank" rel="noreferrer">
                Instagram <ArrowIcon diagonal />
              </a>
            )}
            {config.social.facebook && (
              <a href={config.social.facebook} target="_blank" rel="noreferrer">
                Facebook <ArrowIcon diagonal />
              </a>
            )}
            <a
              href={whatsappUrl("I’d like to get in touch with the studio.")}
              target="_blank"
              rel="noreferrer"
            >
              WhatsApp <ArrowIcon diagonal />
            </a>
          </div>
          <p className="footer-credit">Website by {config.websiteBy}.</p>
        </div>
      </footer>
      <MobileActionBar />
    </>
  );
}
