import React, { useState, useEffect, useRef } from 'react';
import {
  motion,
  useReducedMotion,
  AnimatePresence,
  useScroll,
  useSpring,
  useTransform
} from 'framer-motion';
import { useAudio } from '../context/AudioContext';
import { useLanguage } from '../context/LanguageContext';
import { shouldSkipMotion } from '../utils/seoRuntime';

const MotionDiv = motion.div;
const MotionButton = motion.button;
const MotionSpan = motion.span;

const Contact = () => {
  const { playClickSFX } = useAudio();
  const { t } = useLanguage();
  const skipMotion = shouldSkipMotion(useReducedMotion());
  const sectionRef = useRef(null);
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start']
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 150,
    damping: 28,
    mass: 0.35,
    restDelta: 0.0005
  });

  // Foreground contact card glides gently while the clipped bottom wordmark rises slower behind it
  const boxParallaxY = useTransform(smoothProgress, [0, 0.55, 1], [26, 0, -12]);
  const wordmarkRiseY = useTransform(smoothProgress, [0.05, 0.72, 1], ['86%', '8%', '-10%']);
  const wordmarkRevealOpacity = useTransform(smoothProgress, [0.05, 0.35, 0.9], [0, 1, 0.85]);

  // Efek untuk menghilangkan alert secara otomatis setelah beberapa detik
  useEffect(() => {
    if (status) {
      const timer = setTimeout(() => {
        setStatus(null);
      }, 4000);
      return () => clearTimeout(timer);
    }
  }, [status]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    playClickSFX();
    setLoading(true);

    const form = e.target;
    const formData = new FormData(form);
    const data = Object.fromEntries(formData.entries());

    try {
      const res = await fetch("https://formsubmit.co/ajax/3e133d8a2f9dda6d1550734e0d0a3594", {
        method: "POST",
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify(data)
      });

      if (res.ok) {
        setStatus({ type: 'success', message: t('Message sent!', 'Pesan terkirim!') });
        form.reset();
      } else {
        setStatus({
          type: 'danger',
          message: t('Failed to send. Please verify email configuration first.', 'Gagal mengirim. Verifikasi email dahulu.')
        });
      }
    } catch (error) {
      console.error(error);
      alert(t('Network error occurred. Please check your connection or ad-blocker.', 'Terjadi kesalahan jaringan. Coba matikan Ad-blocker jika ada.'));
    } finally {
      setLoading(false);
    }
  };

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="section-padding contact-parallax-section"
    >
      <div className="container">
        <MotionDiv
          style={skipMotion ? undefined : { y: boxParallaxY }}
        >
          <MotionDiv
            className="contact-box p-4 p-md-5"
            style={{ background: 'var(--nb-surface)', border: '1px solid var(--nb-border-color)', borderRadius: '4px', boxShadow: 'none' }}
            initial={skipMotion ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={skipMotion ? { duration: 0 } : { duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="row align-items-center">
              <div className="col-lg-5 mb-4 mb-lg-0">
                <h2 className="text-nb-dark display-6">{t("Let's Collaborate", 'Mari Berkolaborasi')}</h2>
                <p className="text-nb-muted">
                  {t(
                    "Have a project idea or need help building a website? I'm ready to help.",
                    'Punya ide proyek atau butuh bantuan pengembangan web? Saya siap membantu.'
                  )}
                </p>

                <div className="mt-4">
                  <div className="d-flex align-items-center mb-3">
                    <MotionDiv whileHover={{ y: -2 }} className="icon-circle me-3" style={{ background: 'transparent', width: '38px', height: '38px', display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: '2px', border: '1px solid var(--nb-border-color)' }}>
                      <i className="fas fa-envelope text-nb-dark" aria-hidden="true"></i>
                    </MotionDiv>
                    <span className="text-nb-dark fw-medium text-break">agusprana31@gmail.com</span>
                  </div>
                  <div className="d-flex align-items-center mb-3">
                    <MotionDiv whileHover={{ y: -2 }} className="icon-circle me-3" style={{ background: 'transparent', width: '38px', height: '38px', display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: '2px', border: '1px solid var(--nb-border-color)' }}>
                      <i className="fab fa-github text-nb-dark" aria-hidden="true"></i>
                    </MotionDiv>
                    <span className="text-nb-dark fw-medium">odivpds</span>
                  </div>
                </div>
              </div>

              <div className="col-lg-7">
                <AnimatePresence>
                  {status && (
                    <MotionDiv
                      initial={{ opacity: 0, y: -12 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.25 }}
                      className={`alert alert-${status.type} fw-medium`}
                      style={{ border: '1px solid var(--nb-border-color)', borderRadius: '2px', boxShadow: 'none' }}
                    >
                      {status.message}
                    </MotionDiv>
                  )}
                </AnimatePresence>

                <form action="https://formsubmit.co/3e133d8a2f9dda6d1550734e0d0a3594" method="POST" onSubmit={handleSubmit}>
                  <input type="hidden" name="_subject" value="Pesan Baru dari Portfolio!" />
                  <input type="hidden" name="_template" value="table" />
                  <input type="hidden" name="_captcha" value="false" />
                  <input type="hidden" name="_next" value={window.location.href} />

                  <div className="row g-3">
                    <div className="col-md-6">
                      <input type="text" name="name" className="form-control" placeholder={t('Your Name', 'Nama Anda')} aria-label={t('Your Name', 'Nama Anda')} required />
                    </div>
                    <div className="col-md-6">
                      <input type="email" name="email" className="form-control" placeholder={t('Your Email', 'Email Anda')} aria-label={t('Your Email', 'Email Anda')} required />
                    </div>
                    <div className="col-12">
                      <textarea name="message" className="form-control" rows="4" placeholder={t('Your Message', 'Pesan Anda')} aria-label={t('Your Message', 'Pesan Anda')} required></textarea>
                    </div>
                    <div className="col-12 mt-4">
                      <MotionButton type="submit" className="btn btn-accent w-100 py-3" disabled={loading} whileTap={{ scale: 0.99 }}>
                        {loading ? (
                          <span className="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span>
                        ) : (
                          <>{t('Send Message', 'Kirim Pesan')} <i className="fas fa-paper-plane ms-2"></i></>
                        )}
                      </MotionButton>
                    </div>
                  </div>
                </form>
              </div>
            </div>
          </MotionDiv>
        </MotionDiv>
      </div>

      {/* Parallax Wordmark Rise behind the lower baseline of Contact */}
      <div className="contact-wordmark-stage" aria-hidden="true">
        <MotionDiv
          style={skipMotion ? undefined : { opacity: wordmarkRevealOpacity }}
        >
          <MotionSpan
            className="contact-wordmark-text"
            style={skipMotion ? undefined : { y: wordmarkRiseY }}
          >
            LET'S CONNECT
          </MotionSpan>
        </MotionDiv>
      </div>
    </section>
  );
};

export default Contact;