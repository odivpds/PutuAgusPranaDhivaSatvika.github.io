import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion';
import { useAudio } from '../context/AudioContext';
import { useLanguage } from '../context/LanguageContext';
import { shouldSkipMotion } from '../utils/seoRuntime';

const MotionDiv = motion.div;
const MotionSpan = motion.span;

const WORDMARK_LETTERS = ['D', 'H', 'I', 'V', 'A'];

const ParallaxWordmarkChar = ({ char, index, total, progress, skipMotion }) => {
  const step = total > 1 ? index / (total - 1) : 0;
  const start = 0.04 + step * 0.2;
  const end = Math.min(0.96, start + 0.68);
  const fadeEnd = Math.min(end, start + 0.28);

  const y = useTransform(progress, [start, end], ['108%', '0%']);
  const opacity = useTransform(progress, [start, fadeEnd], [0.06, 1]);

  return (
    <span className="footer-wordmark-char-mask">
      <MotionSpan
        className="footer-wordmark-char"
        style={skipMotion ? undefined : { y, opacity }}
      >
        {char}
      </MotionSpan>
    </span>
  );
};

const Footer = () => {
  const { playClickSFX } = useAudio();
  const { t } = useLanguage();
  const skipMotion = shouldSkipMotion(useReducedMotion());
  const footerRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: footerRef,
    offset: ['start end', 'end end']
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 165,
    damping: 30,
    mass: 0.32,
    restDelta: 0.0005
  });

  // Upper footer links glide upward smoothly while the monumental wordmark lags & unveils from behind the bottom clip
  const contentParallaxY = useTransform(smoothProgress, [0, 0.85], [28, 0]);
  const wordmarkTrackY = useTransform(smoothProgress, [0, 1], ['22%', '0%']);

  return (
    <footer
      ref={footerRef}
      className="site-footer"
      style={{ borderTop: 'var(--nb-border)', overflow: 'hidden' }}
    >
      <MotionDiv
        className="container"
        style={skipMotion ? undefined : { y: contentParallaxY }}
      >
        <div className="row g-4 g-lg-5">
          {/* Brand Column */}
          <div className="col-lg-4 col-md-6">
            <div className="footer-brand">
              <Link to="/" className="footer-logo text-nb-dark" onClick={() => playClickSFX()}>DHIVA<span className="footer-dot">.</span></Link>
              <p className="footer-tagline text-nb-muted fw-500">
                {t(
                  'Full Stack Web Developer focused on precise, clean, and functional digital solutions.',
                  'Full Stack Web Developer berfokus pada solusi digital yang presisi, bersih, dan fungsional.'
                )}
              </p>
              <div className="footer-socials d-flex gap-2 mt-4">
                <a href="https://github.com/odivpds" target="_blank" rel="noopener noreferrer" aria-label="GitHub" onClick={() => playClickSFX()}><i className="fab fa-github"></i></a>
                <a href="https://wa.me/6282247250393" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" onClick={() => playClickSFX()}><i className="fab fa-whatsapp"></i></a>
                <a href="mailto:agusprana31@gmail.com" aria-label="Email" onClick={() => playClickSFX()}><i className="fas fa-envelope"></i></a>
                <a href="https://drive.google.com/drive/folders/1Gyw3-Gotec8eDSgS2hvTS1I_m2DBsFZ5?usp=sharing" target="_blank" rel="noopener noreferrer" aria-label="Portfolio" onClick={() => playClickSFX()}><i className="fas fa-folder-open"></i></a>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div className="col-lg-2 col-md-6 col-6">
            <h2 className="footer-heading text-nb-dark">{t('Navigation', 'Navigasi')}</h2>
            <ul className="footer-links">
              <li><Link to="/" onClick={() => playClickSFX()} className="text-nb-muted">Showcase</Link></li>
              <li><Link to="/home" onClick={() => playClickSFX()} className="text-nb-muted">Home</Link></li>
              <li><Link to="/home#about" onClick={() => playClickSFX()} className="text-nb-muted">About</Link></li>
              <li><Link to="/home#projects" onClick={() => playClickSFX()} className="text-nb-muted">Projects</Link></li>
              <li><Link to="/home#contact" onClick={() => playClickSFX()} className="text-nb-muted">Contact</Link></li>
            </ul>
          </div>

          {/* Services */}
          <div className="col-lg-3 col-md-6 col-6">
            <h2 className="footer-heading text-nb-dark">{t('Services', 'Layanan')}</h2>
            <ul className="footer-links">
              <li><Link to="/home#contact" onClick={() => playClickSFX()} className="text-nb-muted">Landing Page</Link></li>
              <li><Link to="/home#contact" onClick={() => playClickSFX()} className="text-nb-muted">Company Profile</Link></li>
              <li><Link to="/home#contact" onClick={() => playClickSFX()} className="text-nb-muted">{t('E-Commerce Website', 'Web Toko Online')}</Link></li>
              <li><Link to="/home#contact" onClick={() => playClickSFX()} className="text-nb-muted">{t('Travel & Tour Web', 'Web Travel & Tour')}</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="col-lg-3 col-md-6">
            <h2 className="footer-heading text-nb-dark">{t('Contact', 'Kontak')}</h2>
            <ul className="footer-contact list-unstyled">
              <li className="mb-2">
                <i className="fas fa-envelope me-2 text-nb-muted" aria-hidden="true"></i>
                <a href="mailto:agusprana31@gmail.com" className="text-nb-muted">agusprana31@gmail.com</a>
              </li>
              <li className="mb-2">
                <i className="fab fa-whatsapp me-2 text-nb-muted" aria-hidden="true"></i>
                <a href="https://wa.me/6282247250393" target="_blank" rel="noopener noreferrer" className="text-nb-muted">+62 822 4725 0393</a>
              </li>
              <li>
                <i className="fas fa-map-marker-alt me-2 text-nb-muted" aria-hidden="true"></i>
                <span className="text-nb-muted">Bali, Indonesia</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="footer-bottom mt-5 pt-4 pb-4" style={{ borderTop: 'var(--nb-border)' }}>
          <div className="footer-bottom-inner d-flex justify-content-between align-items-center flex-wrap">
            <p className="footer-copyright mb-0 text-nb-muted">&copy; 2025 Putu Agus Prana Dhiva Satvika. All Rights Reserved.</p>
            <p className="footer-credit mb-0 mt-2 mt-md-0 text-nb-muted">Thanks for Visiting · <span className="text-nb-dark fw-medium">DHIVA</span></p>
          </div>
        </div>
      </MotionDiv>

      {/* Monumental Parallax Wordmark Rise clipped from the bottom edge */}
      <div className="footer-wordmark-stage" aria-hidden="true">
        <div className="footer-wordmark-inner">
          <MotionDiv
            className="footer-wordmark-track"
            style={skipMotion ? undefined : { y: wordmarkTrackY }}
          >
            {WORDMARK_LETTERS.map((char, idx) => (
              <ParallaxWordmarkChar
                key={char}
                char={char}
                index={idx}
                total={WORDMARK_LETTERS.length}
                progress={smoothProgress}
                skipMotion={skipMotion}
              />
            ))}
          </MotionDiv>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
