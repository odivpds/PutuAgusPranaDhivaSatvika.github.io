import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { useLanguage } from '../context/LanguageContext';
import { shouldSkipMotion } from '../utils/seoRuntime';
import {
  CORE_SERVICES,
  PRICING_ADDONS,
  PRICING_INTRO,
  PRICING_PACKAGES,
  SERVICES_FINAL_CTA,
  SERVICES_HERO,
  SERVICES_SOCIAL_PROOF,
  WORK_PROCESS_STEPS,
  WORKING_TERMS,
  buildServicesWhatsAppUrl
} from '../data/servicesData';

const MotionDiv = motion.div;
const MotionH1 = motion.h1;

const EASE_EDITORIAL = [0.22, 1, 0.36, 1];

const Services = () => {
  const { lang, t } = useLanguage();
  const skipMotion = shouldSkipMotion(useReducedMotion());

  const [selectedPackageId, setSelectedPackageId] = useState(PRICING_PACKAGES[0].id);
  const [compareAll, setCompareAll] = useState(false);
  const [openAddonId, setOpenAddonId] = useState(null);
  const [openTermId, setOpenTermId] = useState(null);

  const pick = (entry) => (typeof entry === 'string' ? entry : entry[lang] || entry.en);

  const activePackage =
    PRICING_PACKAGES.find((pkg) => pkg.id === selectedPackageId) || PRICING_PACKAGES[0];

  const scrollToSection = (e, id) => {
    const el = document.getElementById(id);
    if (el) {
      e.preventDefault();
      window.scrollTo({
        top: Math.max(0, el.offsetTop - 78),
        behavior: skipMotion ? 'instant' : 'smooth'
      });
    }
  };

  const finalWhatsappHref = buildServicesWhatsAppUrl(
    pick(SERVICES_FINAL_CTA.defaultWhatsappMessage)
  );

  return (
    <main id="services-main" className="services-page">
      {/* SECTION 1: HERO */}
      <section className="services-hero" aria-labelledby="services-hero-heading">
        <div className="container">
          <div className="row align-items-end g-4">
            <div className="col-lg-9">
              <MotionH1
                id="services-hero-heading"
                className="services-hero-title text-nb-dark mb-4"
                initial={skipMotion ? false : { y: 18, opacity: 1 }}
                animate={{ y: 0, opacity: 1 }}
                transition={
                  skipMotion
                    ? { duration: 0 }
                    : { duration: 0.7, ease: EASE_EDITORIAL }
                }
              >
                {pick(SERVICES_HERO.headline)}
              </MotionH1>

              <MotionDiv
                initial={skipMotion ? false : { y: 14, opacity: 1 }}
                animate={{ y: 0, opacity: 1 }}
                transition={
                  skipMotion
                    ? { duration: 0 }
                    : { duration: 0.7, delay: 0.08, ease: EASE_EDITORIAL }
                }
              >
                <p className="services-hero-subtitle text-nb-muted mb-5">
                  {pick(SERVICES_HERO.subheadline)}
                </p>

                <div className="d-flex flex-wrap align-items-center gap-3">
                  <a
                    href="#services-cta"
                    onClick={(e) => scrollToSection(e, 'services-cta')}
                    className="btn btn-accent services-cta-btn"
                  >
                    {pick(SERVICES_HERO.primaryCta)}
                    <span className="ms-2" aria-hidden="true">↘</span>
                  </a>
                  <a
                    href="#services-pricing"
                    onClick={(e) => scrollToSection(e, 'services-pricing')}
                    className="btn btn-outline-accent services-cta-btn"
                  >
                    {pick(SERVICES_HERO.secondaryCta)}
                  </a>
                </div>
              </MotionDiv>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: CORE SERVICES (3 CARDS) */}
      <section
        id="core-services"
        className="services-section bg-darker"
        aria-labelledby="core-services-heading"
      >
        <div className="container">
          <div className="services-section-header mb-5">
            <h2 id="core-services-heading" className="section-title text-nb-dark m-0">
              {t('What I Build', 'Layanan Utama')}
            </h2>
          </div>

          <div className="row g-4">
            {CORE_SERVICES.map((service, idx) => (
              <div key={service.id} className="col-12 col-lg-4 d-flex">
                <MotionDiv
                  className="services-card w-100 d-flex flex-column"
                  initial={skipMotion ? false : { opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={
                    skipMotion
                      ? { duration: 0 }
                      : { duration: 0.65, delay: idx * 0.08, ease: EASE_EDITORIAL }
                  }
                >
                  <MotionDiv
                    className="experience-card-topline"
                    aria-hidden="true"
                    initial={skipMotion ? false : { scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={
                      skipMotion
                        ? { duration: 0 }
                        : { duration: 0.75, delay: idx * 0.08, ease: EASE_EDITORIAL }
                    }
                  />

                  <span className="services-card-number d-block mb-3">{service.number}</span>

                  <h3 className="services-card-title text-nb-dark mb-3">
                    {pick(service.title)}
                  </h3>

                  <p className="text-nb-muted services-card-desc mb-4">
                    {pick(service.description)}
                  </p>

                  <p className="services-bestfor text-nb-muted mb-4">
                    {pick(service.bestFor)}
                  </p>

                  <div className="mt-auto pt-3" style={{ borderTop: 'var(--nb-border)' }}>
                    <ul className="services-deliverables-list list-unstyled mb-0">
                      {pick(service.deliverables).map((item) => (
                        <li key={item}>
                          <span className="services-bullet-mark" aria-hidden="true">—</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </MotionDiv>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 3: HOW I WORK (4 STEPS) */}
      <section
        id="how-i-work"
        className="services-section"
        aria-labelledby="process-heading"
      >
        <div className="container">
          <div className="services-section-header mb-5">
            <h2 id="process-heading" className="section-title text-nb-dark m-0">
              {t('How I Work', 'Alur Kerja')}
            </h2>
          </div>

          <div className="row g-4 services-stepper-row">
            {WORK_PROCESS_STEPS.map((item, idx) => (
              <div key={item.step} className="col-12 col-md-6 col-lg-3">
                <MotionDiv
                  className="services-step-item h-100"
                  initial={skipMotion ? false : { opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={
                    skipMotion
                      ? { duration: 0 }
                      : { duration: 0.6, delay: idx * 0.08, ease: EASE_EDITORIAL }
                  }
                >
                  <div className="services-step-head">
                    <span className="services-step-num">{item.step}</span>
                    <span className="services-step-line" aria-hidden="true" />
                  </div>
                  <h3 className="services-step-title text-nb-dark mt-3 mb-2">
                    {pick(item.title)}
                  </h3>
                  <p className="text-nb-muted services-step-desc mb-0">
                    {pick(item.description)}
                  </p>
                </MotionDiv>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 4: ENGAGEMENT, PRICING & SCOPE OF WORK */}
      <section
        id="services-pricing"
        className="services-section bg-darker"
        aria-labelledby="pricing-heading"
      >
        <div className="container">
          <div className="row g-4 align-items-end mb-5">
            <div className="col-lg-8">
              <h2 id="pricing-heading" className="section-title text-nb-dark mb-2">
                {pick(PRICING_INTRO.headline)}
              </h2>
              <p className="text-nb-muted mb-0" style={{ maxWidth: '54ch', lineHeight: 1.65 }}>
                {pick(PRICING_INTRO.copy)}
              </p>
            </div>

            <div className="col-lg-4 d-flex justify-content-lg-end">
              <button
                type="button"
                className="btn btn-outline-accent services-compare-btn"
                onClick={() => setCompareAll((prev) => !prev)}
                aria-pressed={compareAll}
              >
                {compareAll
                  ? t('Tab View', 'Tampilan Tab')
                  : t('Compare All Packages', 'Bandingkan Semua Paket')}
              </button>
            </div>
          </div>

          {/* Interactive Package Tabs vs Compare-All 2x2 Grid */}
          {!compareAll ? (
            <div className="services-pricing-interactive">
              <div
                className="row g-3 mb-4"
                role="tablist"
                aria-label={t('Pricing packages', 'Paket harga')}
              >
                {PRICING_PACKAGES.map((pkg) => {
                  const isActive = pkg.id === activePackage.id;
                  return (
                    <div key={pkg.id} className="col-12 col-sm-6 col-lg-3">
                      <button
                        type="button"
                        role="tab"
                        id={`tab-${pkg.id}`}
                        aria-selected={isActive}
                        aria-controls={`panel-${pkg.id}`}
                        onClick={() => setSelectedPackageId(pkg.id)}
                        className={`services-pkg-tab w-100 text-start ${isActive ? 'is-active' : ''}`}
                      >
                        <div className="d-flex flex-wrap align-items-center justify-content-between gap-1 mb-2">
                          <span className="services-pkg-code">
                            {t('Package', 'Paket')} {pkg.code}
                          </span>
                          <span className="services-pkg-time">{pick(pkg.timeline)}</span>
                        </div>
                        <div className="services-pkg-tab-name">{pick(pkg.tabLabel)}</div>
                        <div className="services-pkg-tab-price mt-2">{pkg.price}</div>
                      </button>
                    </div>
                  );
                })}
              </div>

              <AnimatePresence mode="wait">
                <MotionDiv
                  key={activePackage.id}
                  id={`panel-${activePackage.id}`}
                  role="tabpanel"
                  aria-labelledby={`tab-${activePackage.id}`}
                  className="services-pkg-sheet"
                  initial={skipMotion ? false : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={skipMotion ? undefined : { opacity: 0, y: -8 }}
                  transition={
                    skipMotion
                      ? { duration: 0 }
                      : { duration: 0.32, ease: EASE_EDITORIAL }
                  }
                >
                  <div className="row g-4 g-lg-5 align-items-start">
                    <div className="col-lg-5">
                      <span className="services-eyebrow d-block mb-2">
                        {t('PACKAGE', 'PAKET')} {activePackage.code}
                      </span>
                      <h3 className="services-sheet-title text-nb-dark mb-3">
                        {pick(activePackage.name)}
                      </h3>

                      <div className="services-sheet-price-block mb-4">
                        <div className="services-sheet-price text-nb-dark">
                          {activePackage.price}
                        </div>
                        {activePackage.priceNote && (
                          <p className="text-nb-muted small mb-0 mt-1">
                            {pick(activePackage.priceNote)}
                          </p>
                        )}
                      </div>

                      <div className="services-sheet-meta-grid mb-4">
                        <div>
                          <span className="services-meta-label d-block mb-1">
                            {t('Timeline', 'Estimasi Waktu')}
                          </span>
                          <span className="text-nb-dark fw-medium small">
                            {pick(activePackage.timeline)}
                          </span>
                        </div>
                        <div>
                          <span className="text-nb-muted small d-block">
                            {pick(activePackage.bestFor)}
                          </span>
                        </div>
                      </div>

                      <a
                        href={buildServicesWhatsAppUrl(pick(activePackage.whatsappMessage))}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-accent services-cta-btn"
                      >
                        <i className="fab fa-whatsapp me-2" aria-hidden="true" />
                        {t('Discuss This Package', 'Diskusikan Paket Ini')}
                      </a>
                    </div>

                    <div className="col-lg-7">
                      <div className="services-scope-panel">
                        <span className="services-meta-label d-block mb-3">
                          {t('Scope of Work', 'Ruang Lingkup Pekerjaan')}
                        </span>
                        <ul className="services-scope-list list-unstyled mb-0">
                          {pick(activePackage.scope).map((point) => (
                            <li key={point} className="services-scope-item">
                              <span className="services-bullet-mark" aria-hidden="true">—</span>
                              <span className="text-nb-dark">{point}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                </MotionDiv>
              </AnimatePresence>
            </div>
          ) : (
            <div className="row g-4">
              {PRICING_PACKAGES.map((pkg) => (
                <div key={pkg.id} className="col-12 col-lg-6 d-flex">
                  <div className="services-pkg-sheet w-100 d-flex flex-column">
                    <div className="d-flex align-items-center justify-content-between gap-2 mb-2">
                      <span className="services-eyebrow">
                        {t('PACKAGE', 'PAKET')} {pkg.code}
                      </span>
                      <span className="services-pkg-time">{pick(pkg.timeline)}</span>
                    </div>
                    <h3 className="services-sheet-title text-nb-dark mb-2">
                      {pick(pkg.name)}
                    </h3>
                    <div className="services-sheet-price text-nb-dark mb-1">{pkg.price}</div>
                    {pkg.priceNote && (
                      <p className="text-nb-muted small mb-3">{pick(pkg.priceNote)}</p>
                    )}
                    <p className="text-nb-muted small mb-4">
                      {pick(pkg.bestFor)}
                    </p>
                    <ul className="services-scope-list list-unstyled mb-4">
                      {pick(pkg.scope).map((point) => (
                        <li key={point} className="services-scope-item">
                          <span className="services-bullet-mark" aria-hidden="true">—</span>
                          <span className="text-nb-dark">{point}</span>
                        </li>
                      ))}
                    </ul>
                    <div className="mt-auto">
                      <a
                        href={buildServicesWhatsAppUrl(pick(pkg.whatsappMessage))}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-outline-accent services-cta-btn w-100"
                      >
                        <i className="fab fa-whatsapp me-2" aria-hidden="true" />
                        {t('Inquire About Package', 'Tanyakan Paket')} {pkg.code}
                      </a>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Add-ons & Working Terms (Collapsed by default) */}
          <div className="row g-4 g-lg-5 mt-5 pt-4" style={{ borderTop: 'var(--nb-border)' }}>
            {/* Add-ons */}
            <div className="col-12 col-lg-6">
              <h3 className="h5 text-nb-dark mb-3">
                {t('Optional & External Costs', 'Biaya Tambahan & Eksternal')}
              </h3>

              <div className="services-accordion">
                {PRICING_ADDONS.map((addon) => {
                  const expanded = openAddonId === addon.id;
                  return (
                    <div key={addon.id} className="services-accordion-item">
                      <button
                        type="button"
                        className="services-accordion-trigger"
                        aria-expanded={expanded}
                        aria-controls={`addon-body-${addon.id}`}
                        onClick={() =>
                          setOpenAddonId((prev) => (prev === addon.id ? null : addon.id))
                        }
                      >
                        <span className="text-nb-dark fw-medium">{pick(addon.title)}</span>
                        <span className="services-accordion-sign" aria-hidden="true">
                          {expanded ? '−' : '+'}
                        </span>
                      </button>

                      <AnimatePresence initial={false}>
                        {expanded && (
                          <MotionDiv
                            id={`addon-body-${addon.id}`}
                            initial={skipMotion ? false : { height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={skipMotion ? undefined : { height: 0, opacity: 0 }}
                            transition={
                              skipMotion
                                ? { duration: 0 }
                                : { duration: 0.28, ease: EASE_EDITORIAL }
                            }
                            style={{ overflow: 'hidden' }}
                          >
                            <p className="services-accordion-body text-nb-muted mb-0">
                              {pick(addon.detail)}
                            </p>
                          </MotionDiv>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Terms & Working Agreement */}
            <div className="col-12 col-lg-6">
              <h3 className="h5 text-nb-dark mb-3">
                {t('Terms & Working Agreement', 'Syarat & Ketentuan Pengerjaan')}
              </h3>

              <div className="services-accordion">
                {WORKING_TERMS.map((term) => {
                  const expanded = openTermId === term.id;
                  return (
                    <div key={term.id} className="services-accordion-item">
                      <button
                        type="button"
                        className="services-accordion-trigger"
                        aria-expanded={expanded}
                        aria-controls={`term-body-${term.id}`}
                        onClick={() =>
                          setOpenTermId((prev) => (prev === term.id ? null : term.id))
                        }
                      >
                        <span className="text-nb-dark fw-medium">{pick(term.title)}</span>
                        <span className="services-accordion-sign" aria-hidden="true">
                          {expanded ? '−' : '+'}
                        </span>
                      </button>

                      <AnimatePresence initial={false}>
                        {expanded && (
                          <MotionDiv
                            id={`term-body-${term.id}`}
                            initial={skipMotion ? false : { height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={skipMotion ? undefined : { height: 0, opacity: 0 }}
                            transition={
                              skipMotion
                                ? { duration: 0 }
                                : { duration: 0.28, ease: EASE_EDITORIAL }
                            }
                            style={{ overflow: 'hidden' }}
                          >
                            <p className="services-accordion-body text-nb-muted mb-0">
                              {pick(term.detail)}
                            </p>
                          </MotionDiv>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 5: MINIMALIST SOCIAL PROOF */}
      <section
        id="services-proof"
        className="services-section"
        aria-labelledby="services-proof-heading"
      >
        <div className="container">
          <div className="d-flex flex-column flex-sm-row align-items-sm-end justify-content-between gap-3 mb-5">
            <h2 id="services-proof-heading" className="section-title text-nb-dark m-0">
              {pick(SERVICES_SOCIAL_PROOF.heading)}
            </h2>
            <Link to="/home#projects" className="services-proof-link">
              <span>{pick(SERVICES_SOCIAL_PROOF.workLinkLabel)}</span>
              <span className="services-proof-link-arrow" aria-hidden="true">→</span>
            </Link>
          </div>

          <div className="row g-4 g-lg-5">
            {SERVICES_SOCIAL_PROOF.testimonials.map((item, idx) => (
              <div key={item.id} className="col-12 col-md-6 d-flex">
                <MotionDiv
                  className="services-proof-card w-100 d-flex flex-column justify-content-between"
                  initial={skipMotion ? false : { opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={
                    skipMotion
                      ? { duration: 0 }
                      : { duration: 0.6, delay: idx * 0.08, ease: EASE_EDITORIAL }
                  }
                >
                  <blockquote className="services-proof-quote text-nb-dark mb-4">
                    &ldquo;{pick(item.quote)}&rdquo;
                  </blockquote>
                  <div className="services-proof-author pt-3">
                    <div className="text-nb-dark fw-medium small">{item.author}</div>
                    <div className="text-nb-muted services-proof-role">{pick(item.role)}</div>
                  </div>
                </MotionDiv>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 6: FINAL CTA */}
      <section
        id="services-cta"
        className="services-section bg-darker"
        aria-labelledby="services-cta-heading"
      >
        <div className="container">
          <MotionDiv
            className="services-final-cta text-center"
            initial={skipMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={
              skipMotion
                ? { duration: 0 }
                : { duration: 0.65, ease: EASE_EDITORIAL }
            }
          >
            <h2 id="services-cta-heading" className="services-final-title text-nb-dark mb-3">
              {pick(SERVICES_FINAL_CTA.headline)}
            </h2>
            <p className="services-final-subtitle text-nb-muted mx-auto mb-4">
              {pick(SERVICES_FINAL_CTA.subheadline)}
            </p>

            <div className="d-flex flex-wrap align-items-center justify-content-center gap-3 mt-4">
              <Link
                to="/home#contact"
                className="btn btn-accent services-cta-btn"
              >
                {pick(SERVICES_FINAL_CTA.connectLabel)}
                <span className="ms-2" aria-hidden="true">→</span>
              </Link>
              <a
                href={finalWhatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline-accent services-cta-btn"
              >
                <i className="fab fa-whatsapp me-2" aria-hidden="true" />
                {pick(SERVICES_FINAL_CTA.whatsappLabel)}
              </a>
            </div>
          </MotionDiv>
        </div>
      </section>
    </main>
  );
};

export default Services;
