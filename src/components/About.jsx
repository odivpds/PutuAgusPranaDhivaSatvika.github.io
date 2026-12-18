import React, { useRef, useState, useEffect } from 'react';
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
  useMotionValue,
  useAnimationFrame,
  AnimatePresence
} from 'framer-motion';

import certToeic from '../context/image copy 2.png';
import certIc3 from '../context/image copy.png';
import certDb from '../context/image.png';
import certJinom from '../context/WhatsApp Image 2026-08-11 at 14.56.07.jpeg';
import resumeFile from '../context/Resume-PutuAgusPranaDhivaSatvika.pdf';

import confetti from 'canvas-confetti';
import { useLanguage } from '../context/LanguageContext';
import { shouldSkipMotion } from '../utils/seoRuntime';

const MotionDiv = motion.div;
const MotionA = motion.a;
const MotionH2 = motion.h2;
const MotionH3 = motion.h3;
const MotionP = motion.p;

const TECH_STACK_ITEMS = [
  { icon: 'fab fa-laravel', label: 'Laravel' },
  { icon: 'fab fa-react', label: 'ReactJS' },
  { icon: 'fab fa-node-js', label: 'NodeJS' },
  { icon: 'fab fa-js', label: 'JavaScript' },
  { icon: 'fab fa-php', label: 'PHP' },
  { icon: 'fa-solid fa-database', label: 'MySQL' }
];

const wrapPercent = (min, max, value) => {
  const range = max - min;
  return ((((value - min) % range) + range) % range) + min;
};

const VelocityTechMarquee = ({ skipMotion }) => {
  const baseX = useMotionValue(0);
  const directionRef = useRef(-1);
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, {
    damping: 42,
    stiffness: 260
  });
  const velocityFactor = useTransform(smoothVelocity, [-1200, 0, 1200], [-3.2, 0, 3.2], {
    clamp: true
  });

  useAnimationFrame((_, delta) => {
    if (skipMotion) return;
    const clampedDelta = Math.min(delta, 50) / 1000;
    const vf = velocityFactor.get();

    if (vf < -0.05) {
      directionRef.current = 1;
    } else if (vf > 0.05) {
      directionRef.current = -1;
    }

    const baseSpeed = 2.6; // % per second
    const moveBy = directionRef.current * (baseSpeed + Math.abs(vf) * 3.8) * clampedDelta;
    baseX.set(wrapPercent(-50, 0, baseX.get() + moveBy));
  });

  const x = useTransform(baseX, (v) => `${v}%`);

  return (
    <div className="velocity-marquee-viewport">
      <MotionDiv
        className="velocity-marquee-track"
        style={skipMotion ? undefined : { x }}
      >
        {[0, 1, 2, 3].map((groupIndex) => (
          <React.Fragment key={groupIndex}>
            {TECH_STACK_ITEMS.map((item) => (
              <MotionDiv
                key={`${groupIndex}-${item.label}`}
                className="velocity-marquee-item"
                whileHover={skipMotion ? undefined : { y: -3, transition: { duration: 0.22 } }}
              >
                <i className={`${item.icon} fa-2x mb-2 text-nb-dark`} aria-hidden="true"></i>
                <p className="small text-nb-muted fw-medium mb-0">{item.label}</p>
              </MotionDiv>
            ))}
          </React.Fragment>
        ))}
      </MotionDiv>
    </div>
  );
};

const About = () => {
  const { t } = useLanguage();
  const skipMotion = shouldSkipMotion(useReducedMotion());
  const [showDownloadAlert, setShowDownloadAlert] = useState(false);

  useEffect(() => {
    if (showDownloadAlert) {
      const timer = setTimeout(() => setShowDownloadAlert(false), 4000);
      return () => clearTimeout(timer);
    }
  }, [showDownloadAlert]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.12, delayChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 18 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] } }
  };

  const yearBadgeStyle = {
    backgroundColor: 'transparent',
    border: '1px solid var(--nb-border-color)',
    color: 'var(--nb-text-muted)',
    borderRadius: '2px',
    fontSize: '0.7rem',
    fontWeight: 500,
    letterSpacing: '0.08em',
    padding: '0.28rem 0.55rem',
    flexShrink: 0,
    whiteSpace: 'nowrap'
  };

  return (
    <>
      <AnimatePresence>
        {showDownloadAlert && (
          <MotionDiv
            initial={{ opacity: 0, y: 12, x: "-50%" }}
            animate={{ opacity: 1, y: 0, x: "-50%" }}
            exit={{ opacity: 0, y: -10, x: "-50%" }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            style={{
              position: 'fixed',
              bottom: '32px',
              left: '50%',
              zIndex: 9999,
              textAlign: 'center',
              pointerEvents: 'none',
              background: 'var(--nb-dark)',
              color: 'var(--nb-bg)',
              border: '1px solid var(--nb-border-color)',
              borderRadius: '2px',
              padding: '14px 28px',
              boxShadow: '0 14px 36px rgba(0, 0, 0, 0.14)'
            }}
          >
            <p className="m-0 text-uppercase" style={{
              fontSize: '0.78rem',
              fontWeight: 500,
              letterSpacing: '0.14em'
            }}>
              {t('Resume Downloaded — Thank You', 'CV Terunduh — Terima Kasih')}
            </p>
          </MotionDiv>
        )}
      </AnimatePresence>

      <section id="about" className="py-5 bg-darker" style={{ borderTop: 'var(--nb-border)', borderBottom: 'var(--nb-border)' }}>
        <div className="container">
          <MotionDiv
            className="text-center mb-4"
            initial={skipMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: skipMotion ? 0 : 0.6 }}
          >
            <p className="text-nb-muted text-uppercase mb-2" style={{ letterSpacing: '0.16em', fontSize: '0.72rem', fontWeight: 500 }}>MAIN TECH STACK</p>
            <h2 className="text-nb-dark h4 m-0">{t('Technologies & Programming Languages', 'Teknologi & Bahasa Pemrograman')}</h2>
          </MotionDiv>
          <VelocityTechMarquee skipMotion={skipMotion} />
        </div>
      </section>

      <section className="section-padding position-relative" style={{ overflowX: 'clip' }}>
        <div className="container position-relative" style={{ zIndex: 1 }}>
          <div className="row g-5 align-items-start">
            <MotionDiv
              className="col-lg-6 about-sticky-col"
              variants={containerVariants}
              initial={skipMotion ? false : "hidden"}
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
            >
              <MotionH2 variants={itemVariants} className="section-title">{t('About Me', 'Tentang Saya')}</MotionH2>
              <MotionP variants={itemVariants} className="text-nb-muted mb-4 fw-500">
                {t(
                  'I am an Informatics Engineering student at Institut Bisnis dan Teknologi Indonesia (INSTIKI) working as a front-end, back-end, and full-stack developer. Deeply interested in software architecture and database optimization, with hands-on experience building academic information systems and integrating third-party services.',
                  'Saya adalah mahasiswa Teknik Informatika di Institut Bisnis dan Teknologi Indonesia yang kini berprofesi sebagai junior front-end, back-end sampai fullstack developer. Memiliki minat besar dalam arsitektur software dan optimasi database. Berpengalaman dalam mengerjakan proyek sistem informasi akademik dan integrasi sistem pihak ketiga.'
                )}
              </MotionP>

              <MotionH3 variants={itemVariants} className="h5 text-nb-dark mb-4 mt-5 text-uppercase" style={{ letterSpacing: '0.1em', fontSize: '0.82rem', fontWeight: 600 }}>{t('Education', 'Pendidikan')}</MotionH3>
              <MotionDiv variants={itemVariants} whileHover={{ x: 4, backgroundColor: 'var(--nb-surface)' }} className="education-item mb-3 ps-3 py-2" style={{ borderLeft: '1px solid var(--nb-dark)', cursor: 'pointer', transition: 'background-color 0.2s ease' }}>
                <h4 className="h6 text-nb-dark mb-0 fw-semibold">{t('Science & Mathematics', 'MIPA')}</h4>
                <span className="text-nb-muted small">2019 — 2022</span>
                <p className="text-nb-muted small mt-1 mb-0">SMA Negeri 1 Tampaksiring</p>
              </MotionDiv>
              <MotionDiv variants={itemVariants} whileHover={{ x: 4, backgroundColor: 'var(--nb-surface)' }} className="education-item mb-4 ps-3 py-2" style={{ borderLeft: '1px solid var(--nb-dark)', cursor: 'pointer', transition: 'background-color 0.2s ease' }}>
                <h4 className="h6 text-nb-dark mb-0 fw-semibold">{t('B.Sc. in Informatics', 'S1 Informatika')}</h4>
                <span className="text-nb-muted small">2022 — 2026</span>
                <p className="text-nb-muted small mt-1 mb-0">Institut Bisnis dan Teknologi Indonesia</p>
              </MotionDiv>

              <MotionH3 variants={itemVariants} className="h5 text-nb-dark mb-4 mt-5 text-uppercase" style={{ letterSpacing: '0.1em', fontSize: '0.82rem', fontWeight: 600 }}>Tools &amp; Workflow</MotionH3>
              <MotionDiv variants={itemVariants} className="d-flex flex-wrap gap-2 mb-4">
                {['Git & GitHub', 'Docker', 'Postman', 'Figma', 'Linux / Ubuntu', 'SQLite', 'Trello'].map(tool => (
                  <span key={tool} className="text-nb-dark" style={{ background: 'transparent', border: '1px solid var(--nb-border-color)', borderRadius: '2px', fontSize: '0.78rem', fontWeight: 400, padding: '0.35rem 0.72rem', letterSpacing: '0.02em' }}>
                    {tool}
                  </span>
                ))}
              </MotionDiv>

              <MotionH3 variants={itemVariants} className="h5 text-nb-dark mb-4 mt-5 d-flex align-items-center flex-wrap gap-2 text-uppercase" style={{ letterSpacing: '0.1em', fontSize: '0.82rem', fontWeight: 600 }}>
                <span>{t('Certifications', 'Sertifikasi')}</span>
                <span className="text-nb-muted" style={{ border: '1px solid var(--nb-border-color)', borderRadius: '2px', fontSize: '0.62rem', padding: '0.24rem 0.55rem', fontWeight: 500, letterSpacing: '0.1em' }}>
                  {t('CLICK TO VERIFY', 'KLIK UNTUK VERIFIKASI')}
                </span>
              </MotionH3>

              <a href={certJinom} target="_blank" rel="noreferrer" className="text-decoration-none">
                <MotionDiv variants={itemVariants} whileHover={{ x: 4, backgroundColor: 'var(--nb-surface)' }} className="education-item mb-3 ps-3 py-2" style={{ borderLeft: '1px solid var(--nb-dark)', cursor: 'pointer', transition: 'background-color 0.2s ease' }}>
                  <div className="d-flex justify-content-between align-items-center pe-3">
                    <div>
                      <h4 className="h6 text-nb-dark mb-0 fw-semibold">Web Developer Internship</h4>
                      <span className="text-nb-muted small">2026</span>
                      <p className="text-nb-muted small mt-1 mb-0">PT. Jinom Network Indonesia</p>
                    </div>
                    <i className="fa-solid fa-qrcode fa-lg text-nb-muted opacity-50" aria-hidden="true" title="Verify Authenticity"></i>
                  </div>
                </MotionDiv>
              </a>

              <a href={certDb} target="_blank" rel="noreferrer" className="text-decoration-none">
                <MotionDiv variants={itemVariants} whileHover={{ x: 4, backgroundColor: 'var(--nb-surface)' }} className="education-item mb-3 ps-3 py-2" style={{ borderLeft: '1px solid var(--nb-dark)', cursor: 'pointer', transition: 'background-color 0.2s ease' }}>
                  <div className="d-flex justify-content-between align-items-center pe-3">
                    <div>
                      <h4 className="h6 text-nb-dark mb-0 fw-semibold">IT Specialist - Databases</h4>
                      <span className="text-nb-muted small">2025</span>
                      <p className="text-nb-muted small mt-1 mb-0">CertNexus / Pearson VUE</p>
                    </div>
                    <i className="fa-solid fa-qrcode fa-lg text-nb-muted opacity-50" aria-hidden="true" title="Verify Authenticity"></i>
                  </div>
                </MotionDiv>
              </a>

              <a href={certIc3} target="_blank" rel="noreferrer" className="text-decoration-none">
                <MotionDiv variants={itemVariants} whileHover={{ x: 4, backgroundColor: 'var(--nb-surface)' }} className="education-item mb-3 ps-3 py-2" style={{ borderLeft: '1px solid var(--nb-dark)', cursor: 'pointer', transition: 'background-color 0.2s ease' }}>
                  <div className="d-flex justify-content-between align-items-center pe-3">
                    <div>
                      <h4 className="h6 text-nb-dark mb-0 fw-semibold">IC3 GS6 LEVEL 1</h4>
                      <span className="text-nb-muted small">2024</span>
                      <p className="text-nb-muted small mt-1 mb-0">Certiport / Pearson VUE</p>
                    </div>
                    <i className="fa-solid fa-qrcode fa-lg text-nb-muted opacity-50" aria-hidden="true" title="Verify Authenticity"></i>
                  </div>
                </MotionDiv>
              </a>

              <a href={certToeic} target="_blank" rel="noreferrer" className="text-decoration-none">
                <MotionDiv variants={itemVariants} whileHover={{ x: 4, backgroundColor: 'var(--nb-surface)' }} className="education-item mb-3 ps-3 py-2" style={{ borderLeft: '1px solid var(--nb-dark)', cursor: 'pointer', transition: 'background-color 0.2s ease' }}>
                  <div className="d-flex justify-content-between align-items-center pe-3">
                    <div>
                      <h4 className="h6 text-nb-dark mb-0 fw-semibold">TOEIC Listening and Reading (Score: 550)</h4>
                      <span className="text-nb-muted small">2023</span>
                      <p className="text-nb-muted small mt-1 mb-0">INSTIKI / ETS</p>
                    </div>
                    <i className="fa-solid fa-qrcode fa-lg text-nb-muted opacity-50" aria-hidden="true" title="Verify Authenticity"></i>
                  </div>
                </MotionDiv>
              </a>

              {/* Tombol Download CV - Versi Desktop (Sembunyi di Mobile) */}
              <MotionDiv variants={itemVariants} className="mt-5 pt-3 d-none d-lg-block">
                <MotionA
                  href={resumeFile}
                  download="Resume - Putu Agus Prana Dhiva Satvika.pdf"
                  className="btn btn-accent d-inline-flex align-items-center gap-2"
                  style={{ padding: '0.85rem 1.65rem', textDecoration: 'none' }}
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.99 }}
                  onClick={() => {
                    confetti({
                      particleCount: 70,
                      spread: 55,
                      origin: { y: 0.7 },
                      colors: ['#111111', '#6b6a65', '#c8c5bc', '#f7f6f3']
                    });
                    setShowDownloadAlert(true);
                  }}
                >
                  <i className="fa-solid fa-file-arrow-down" aria-hidden="true"></i>
                  Download Resume / CV
                </MotionA>
              </MotionDiv>
            </MotionDiv>

            <div className="col-lg-6">
              <MotionH2
                variants={itemVariants}
                initial={skipMotion ? false : "hidden"}
                whileInView="visible"
                viewport={{ once: true, margin: "-50px" }}
                className="section-title"
              >
                {t('Experience', 'Pengalaman')}
              </MotionH2>

              <div>
                <MotionDiv
                  variants={itemVariants}
                  initial={skipMotion ? false : "hidden"}
                  whileInView="visible"
                  viewport={{ once: true, margin: "-50px" }}
                  whileHover={{ y: -2 }}
                  className="experience-card experience-card-editorial p-4 mb-4"
                  style={{ background: 'var(--nb-surface)', border: '1px solid var(--nb-border-color)', boxShadow: 'none' }}
                >
                  <MotionDiv
                    className="experience-card-topline"
                    aria-hidden="true"
                    initial={skipMotion ? false : { scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    viewport={{ once: true, margin: "-40px" }}
                    transition={skipMotion ? { duration: 0 } : { duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
                  />
                  <div className="d-flex justify-content-between align-items-start gap-2 mb-2">
                    <div className="d-flex align-items-baseline gap-2">
                      <span className="experience-index" aria-hidden="true">01</span>
                      <h3 className="h5 text-nb-dark fw-semibold mb-0">Game Developer Intern</h3>
                    </div>
                    <span style={yearBadgeStyle}>2024</span>
                  </div>
                  <p className="text-nb-muted small text-uppercase mb-3" style={{ letterSpacing: '0.08em', fontWeight: 500 }}>Hat and Cat Studio</p>
                  <ul className="text-nb-dark small mb-0">
                    <li>{t('Developed core gameplay mechanics using JavaScript and structured JSON configs.', 'Membangun mekanik gameplay menggunakan JavaScript dan JSON.')}</li>
                    <li>{t('Debugged and optimized JSON/JS gameplay script performance.', 'Debugging dan optimasi performa script JSON/JS.')}</li>
                  </ul>
                </MotionDiv>

                <MotionDiv
                  variants={itemVariants}
                  initial={skipMotion ? false : "hidden"}
                  whileInView="visible"
                  viewport={{ once: true, margin: "-50px" }}
                  whileHover={{ y: -2 }}
                  className="experience-card experience-card-editorial p-4 mb-4"
                  style={{ background: 'var(--nb-surface)', border: '1px solid var(--nb-border-color)', boxShadow: 'none' }}
                >
                  <MotionDiv
                    className="experience-card-topline"
                    aria-hidden="true"
                    initial={skipMotion ? false : { scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    viewport={{ once: true, margin: "-40px" }}
                    transition={skipMotion ? { duration: 0 } : { duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
                  />
                  <div className="d-flex justify-content-between align-items-start gap-2 mb-2">
                    <div className="d-flex align-items-baseline gap-2">
                      <span className="experience-index" aria-hidden="true">02</span>
                      <h3 className="h5 text-nb-dark fw-semibold mb-0">Full Stack Web Developer</h3>
                    </div>
                    <span style={yearBadgeStyle}>2025</span>
                  </div>
                  <p className="text-nb-muted small text-uppercase mb-3" style={{ letterSpacing: '0.08em', fontWeight: 500 }}>{t('Undergraduate Thesis - INSTIKI', 'Skripsi - INSTIKI')}</p>
                  <ul className="text-nb-dark small mb-0">
                    <li>{t('Built an Academic Performance Indicator Monitoring Information System using PHP, Laravel, JavaScript, and MySQL.', 'Membangun Sistem Informasi Monitoring Indikator Kinerja menggunakan PHP, Laravel, JavaScript dan MySQL.')}</li>
                  </ul>
                </MotionDiv>

                <MotionDiv
                  variants={itemVariants}
                  initial={skipMotion ? false : "hidden"}
                  whileInView="visible"
                  viewport={{ once: true, margin: "-50px" }}
                  whileHover={{ y: -2 }}
                  className="experience-card experience-card-editorial p-4 mb-4"
                  style={{ background: 'var(--nb-surface)', border: '1px solid var(--nb-border-color)', boxShadow: 'none' }}
                >
                  <MotionDiv
                    className="experience-card-topline"
                    aria-hidden="true"
                    initial={skipMotion ? false : { scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    viewport={{ once: true, margin: "-40px" }}
                    transition={skipMotion ? { duration: 0 } : { duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
                  />
                  <div className="d-flex justify-content-between align-items-start gap-2 mb-2">
                    <div className="d-flex align-items-baseline gap-2">
                      <span className="experience-index" aria-hidden="true">03</span>
                      <h3 className="h5 text-nb-dark fw-semibold mb-0">AI Chatbots Integration Intern</h3>
                    </div>
                    <span style={yearBadgeStyle}>2026</span>
                  </div>
                  <p className="text-nb-muted small text-uppercase mb-3" style={{ letterSpacing: '0.08em', fontWeight: 500 }}>PT JinomNetwork (Jinom AI)</p>
                  <ul className="text-nb-dark small mb-0">
                    <li className="mb-2">{t('Designed conversation flows and built front-end interfaces for a multi-agent chatbot system.', 'Merancang alur (flow) dan mengembangkan antarmuka (front-end) untuk sistem multi-agent chatbot.')}</li>
                    <li className="mb-2">{t('Integrated AI models (OpenAI-compatible & Claude) into Jinom Panel, Fonnte, and PingTalk.', 'Mengintegrasikan model AI (OpenAI compatible & Claude) ke dalam platform Jinom Panel, Fonnte, dan PingTalk.')}</li>
                    <li className="mb-2">{t('Built AI-assisted HR screening tools with image recognition and coordinate extraction.', 'Membangun fitur AI screening untuk HR dengan image recognition dan ekstraksi titik koordinat.')}</li>
                    <li className="mb-2">{t('Managed Vector Databases by ingesting company SOP datasets for accurate domain responses.', 'Mengelola Vector Database dengan injeksi dataset SOP perusahaan untuk respon AI yang relevan.')}</li>
                    <li className="mb-2">{t('Implemented SQLite-backed chat history storage enabling personalized automated greetings.', 'Mengimplementasikan penyimpanan chat history berbasis SQLite untuk fitur sapaan otomatis terpersonalisasi.')}</li>
                    <li>{t('Tuned AI accuracy through structured tool calling, query transformation, and persona adaptation (AO Jinom).', 'Optimasi performa AI melalui penyesuaian tools calling, query transformation, dan adopsi persona spesifik (AO Jinom).')}</li>
                  </ul>
                </MotionDiv>

                <MotionDiv
                  variants={itemVariants}
                  initial={skipMotion ? false : "hidden"}
                  whileInView="visible"
                  viewport={{ once: true, margin: "-50px" }}
                  whileHover={{ y: -2 }}
                  className="experience-card experience-card-editorial p-4 mb-4"
                  style={{ background: 'var(--nb-surface)', border: '1px solid var(--nb-border-color)', boxShadow: 'none' }}
                >
                  <MotionDiv
                    className="experience-card-topline"
                    aria-hidden="true"
                    initial={skipMotion ? false : { scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    viewport={{ once: true, margin: "-40px" }}
                    transition={skipMotion ? { duration: 0 } : { duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
                  />
                  <div className="d-flex justify-content-between align-items-start gap-2 mb-2">
                    <div className="d-flex align-items-baseline gap-2">
                      <span className="experience-index" aria-hidden="true">04</span>
                      <h3 className="h5 text-nb-dark fw-semibold mb-0">HRIS Developer Intern</h3>
                    </div>
                    <span style={yearBadgeStyle}>2026</span>
                  </div>
                  <p className="text-nb-muted small text-uppercase mb-3" style={{ letterSpacing: '0.08em', fontWeight: 500 }}>PT JinomNetwork (HR Jinom)</p>
                  <ul className="text-nb-dark small mb-0">
                    <li className="mb-2">{t('Developed a centralized recruitment dashboard consolidating applicant feeds automatically from Glints, Indeed, and internal portals.', 'Membangun dashboard rekrutmen terpusat yang mengonsolidasikan data pelamar otomatis (Glints, Indeed, Portal Internal).')}</li>
                    <li className="mb-2">{t('Built the Workforce Demand Analysis module featuring advanced multi-criteria filters.', 'Mengembangkan modul Analisa Kebutuhan Tenaga Kerja dengan fitur filter lanjutan.')}</li>
                    <li className="mb-2">{t('Automated job listing lifecycles including scheduled closing and real-time notifications.', 'Mengotomatisasi siklus manajemen lowongan, termasuk penutupan otomatis dan notifikasi real-time.')}</li>
                    <li>{t('Improved HR team UX with dedicated screening flows distinguishing Staff and Internship applicants.', 'Meningkatkan UX tim HR dengan alur penyaringan spesifik untuk membedakan pelamar posisi Staff dan Internship.')}</li>
                  </ul>
                </MotionDiv>

                <MotionDiv
                  variants={itemVariants}
                  initial={skipMotion ? false : "hidden"}
                  whileInView="visible"
                  viewport={{ once: true, margin: "-50px" }}
                  whileHover={{ y: -2 }}
                  className="experience-card experience-card-editorial p-4 mb-4"
                  style={{ background: 'var(--nb-surface)', border: '1px solid var(--nb-border-color)', boxShadow: 'none' }}
                >
                  <MotionDiv
                    className="experience-card-topline"
                    aria-hidden="true"
                    initial={skipMotion ? false : { scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    viewport={{ once: true, margin: "-40px" }}
                    transition={skipMotion ? { duration: 0 } : { duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
                  />
                  <div className="d-flex justify-content-between align-items-start gap-2 mb-2">
                    <div className="d-flex align-items-baseline gap-2">
                      <span className="experience-index" aria-hidden="true">05</span>
                      <h3 className="h5 text-nb-dark fw-semibold mb-0">Full-Stack Web Developer Intern</h3>
                    </div>
                    <span style={yearBadgeStyle}>2026</span>
                  </div>
                  <p className="text-nb-muted small text-uppercase mb-3" style={{ letterSpacing: '0.08em', fontWeight: 500 }}>PT JinomNetwork (Jinom.net CMS)</p>
                  <ul className="text-nb-dark small mb-0">
                    <li className="mb-2">{t('Bootstrapped the Laravel backend architecture for the Jinom.net web CMS.', 'Melakukan setup arsitektur back-end Laravel untuk CMS web Jinom.net.')}</li>
                    <li className="mb-2">{t('Built core CMS capabilities including the main dashboard, permission management, and job queue notifications.', 'Membangun fitur inti CMS termasuk dashboard utama, manajemen pengguna (permissions), dan sistem antrean pesan (job queue & notify).')}</li>
                    <li className="mb-2">{t('Integrated Single Sign-On (SSO) authentication across login workflows.', 'Mengintegrasikan sistem otentikasi Single Sign-On (SSO) pada antarmuka login.')}</li>
                    <li className="mb-2">{t('Built web scraping pipelines collecting hundreds of partner/reseller Point of Interest (POI) records from Google Maps.', 'Merancang web scraping untuk mengumpulkan ratusan data Point of Interest (POI) mitra/reseller dari Google Maps.')}</li>
                    <li>{t('Maintained local infrastructure, resolved Docker networking issues, and handled code integration conflict resolution.', 'Mengelola infrastruktur lokal, troubleshooting jaringan Docker, dan resolusi isu integrasi kode (merge conflict).')}</li>
                  </ul>
                </MotionDiv>
              </div>

              {/* Tombol Download CV - Versi Mobile (Muncul setelah pengalaman) */}
              <MotionDiv variants={itemVariants} className="mt-5 pt-3 text-center d-block d-lg-none">
                <MotionA
                  href={resumeFile}
                  download="Resume - Putu Agus Prana Dhiva Satvika.pdf"
                  className="btn btn-accent d-inline-flex align-items-center gap-2 w-100 justify-content-center"
                  style={{ padding: '0.95rem 1.5rem', textDecoration: 'none' }}
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.99 }}
                  onClick={() => {
                    confetti({
                      particleCount: 70,
                      spread: 55,
                      origin: { y: 0.7 },
                      colors: ['#111111', '#6b6a65', '#c8c5bc', '#f7f6f3']
                    });
                    setShowDownloadAlert(true);
                  }}
                >
                  <i className="fa-solid fa-file-arrow-down" aria-hidden="true"></i>
                  Download Resume / CV
                </MotionA>
              </MotionDiv>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default About;
