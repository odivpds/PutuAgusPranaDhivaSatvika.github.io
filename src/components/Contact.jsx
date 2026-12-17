import React, { useState, useEffect } from 'react';
import { motion, useReducedMotion, AnimatePresence } from 'framer-motion';
import { useAudio } from '../context/AudioContext';
import { useLanguage } from '../context/LanguageContext';
import { shouldSkipMotion } from '../utils/seoRuntime';

const Contact = () => {
  const { playClickSFX } = useAudio();
  const { t } = useLanguage();
  const skipMotion = shouldSkipMotion(useReducedMotion());
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState(null);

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
    <section id="contact" className="section-padding">
      <div className="container">
        <motion.div
          className="contact-box p-5 rounded-4"
          style={{ background: 'var(--nb-surface)', border: 'var(--nb-border)', boxShadow: 'var(--nb-shadow)' }}
          initial={skipMotion ? false : { opacity: 0, y: 80, scale: 0.94 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={skipMotion ? { duration: 0 } : { type: "spring", stiffness: 300, damping: 22 }}
        >
          <div className="row align-items-center">
            <div className="col-lg-5 mb-4 mb-lg-0">
              <h2 className="text-nb-dark display-6 fw-bold">{t("Let's Collaborate", 'Mari Berkolaborasi')}</h2>
              <p className="text-nb-muted fw-500">
                {t(
                  "Have a project idea or need help building a website? I'm ready to help.",
                  'Punya ide proyek atau butuh bantuan pengembangan web? Saya siap membantu.'
                )}
              </p>

              <div className="mt-4">
                <div className="d-flex align-items-center mb-3">
                  <motion.div whileHover={{ scale: 1.15, rotate: 10, y: -3, boxShadow: '2px 2px 0px var(--nb-dark)' }} className="icon-circle me-3" style={{ background: 'var(--nb-yellow)', width: '40px', height: '40px', display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: '50%', border: 'var(--nb-border-sm)', cursor: 'pointer' }}>
                    <i className="fas fa-envelope text-dark"></i>
                  </motion.div>
                  <span className="text-nb-dark fw-bold">agusprana31@gmail.com</span>
                </div>
                <div className="d-flex align-items-center mb-3">
                  <motion.div whileHover={{ scale: 1.15, rotate: -10, y: -3, boxShadow: '2px 2px 0px var(--nb-dark)' }} className="icon-circle me-3" style={{ background: 'var(--nb-cyan)', width: '40px', height: '40px', display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: '50%', border: 'var(--nb-border-sm)', cursor: 'pointer' }}>
                    <i className="fab fa-github text-dark"></i>
                  </motion.div>
                  <span className="text-nb-dark fw-bold">odivpds</span>
                </div>
              </div>
            </div>

            <div className="col-lg-7">
              <AnimatePresence>
                {status && (
                  <motion.div
                    initial={{ opacity: 0, y: -30, scale: 0.8, rotate: -3 }}
                    animate={{ opacity: 1, y: 0, scale: 1, rotate: 0 }}
                    exit={{ opacity: 0, x: 200, scale: 0.5, rotate: 15 }}
                    transition={{ type: "spring", stiffness: 400, damping: 25 }}
                    className={`alert alert-${status.type} border-0 fw-bold`}
                    style={{ border: 'var(--nb-border-sm)', boxShadow: '2px 2px 0px var(--nb-dark)' }}
                  >
                    {status.message}
                  </motion.div>
                )}
              </AnimatePresence>

              <form action="https://formsubmit.co/3e133d8a2f9dda6d1550734e0d0a3594" method="POST" onSubmit={handleSubmit}>
                <input type="hidden" name="_subject" value="Pesan Baru dari Portfolio!" />
                <input type="hidden" name="_template" value="table" />
                <input type="hidden" name="_captcha" value="false" />
                <input type="hidden" name="_next" value={window.location.href} />

                <div className="row g-3">
                  <div className="col-md-6">
                    <motion.input type="text" name="name" className="form-control" placeholder={t('Your Name', 'Nama Anda')} aria-label={t('Your Name', 'Nama Anda')} required whileFocus={{ scale: 1.01, x: -2, y: -2, boxShadow: '2.5px 2.5px 0px var(--nb-dark)' }} transition={{ type: 'spring', stiffness: 400 }} />
                  </div>
                  <div className="col-md-6">
                    <motion.input type="email" name="email" className="form-control" placeholder={t('Your Email', 'Email Anda')} aria-label={t('Your Email', 'Email Anda')} required whileFocus={{ scale: 1.01, x: -2, y: -2, boxShadow: '2.5px 2.5px 0px var(--nb-dark)' }} transition={{ type: 'spring', stiffness: 400 }} />
                  </div>
                  <div className="col-12">
                    <motion.textarea name="message" className="form-control" rows="4" placeholder={t('Your Message', 'Pesan Anda')} aria-label={t('Your Message', 'Pesan Anda')} required whileFocus={{ scale: 1.01, x: -2, y: -2, boxShadow: '2.5px 2.5px 0px var(--nb-dark)' }} transition={{ type: 'spring', stiffness: 400 }}></motion.textarea>
                  </div>
                  <div className="col-12 mt-4">
                    <motion.button type="submit" className="btn btn-accent w-100 fw-bold py-3 text-uppercase" disabled={loading} whileHover={{ x: 1, y: 1, boxShadow: '1px 1px 0px var(--nb-dark)' }} whileTap={{ scale: 0.99, x: 2, y: 2, boxShadow: '0px 0px 0px var(--nb-dark)' }}>
                      {loading ? (
                        <span className="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span>
                      ) : (
                        <>{t('Send Message', 'Kirim Pesan')} <i className="fas fa-paper-plane ms-2"></i></>
                      )}
                    </motion.button>
                  </div>
                </div>
              </form>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;