import React from 'react';
import { Link } from 'react-router-dom';
import { useAudio } from '../context/AudioContext';
import { useLanguage } from '../context/LanguageContext';

const Footer = () => {
  const { playClickSFX } = useAudio();
  const { t } = useLanguage();

  return (
    <footer className="site-footer" style={{ borderTop: 'var(--nb-border)' }}>
      <div className="container">
        <div className="row g-4 g-lg-5">
          {/* Brand Column */}
          <div className="col-lg-4 col-md-6">
            <div className="footer-brand">
              <Link to="/" className="footer-logo text-nb-dark" onClick={() => playClickSFX()}><span className="text-accent">DHI</span>VA<span className="footer-dot">.</span></Link>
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
              <li><Link to="/" onClick={() => playClickSFX()} className="text-nb-muted fw-bold">Showcase</Link></li>
              <li><Link to="/home" onClick={() => playClickSFX()} className="text-nb-muted fw-bold">Home</Link></li>
              <li><Link to="/home#about" onClick={() => playClickSFX()} className="text-nb-muted fw-bold">About</Link></li>
              <li><Link to="/home#projects" onClick={() => playClickSFX()} className="text-nb-muted fw-bold">Projects</Link></li>
              <li><Link to="/home#contact" onClick={() => playClickSFX()} className="text-nb-muted fw-bold">Contact</Link></li>
            </ul>
          </div>

          {/* Services */}
          <div className="col-lg-3 col-md-6 col-6">
            <h2 className="footer-heading text-nb-dark">{t('Services', 'Layanan')}</h2>
            <ul className="footer-links">
              <li><Link to="/home#contact" onClick={() => playClickSFX()} className="text-nb-muted fw-bold">Landing Page</Link></li>
              <li><Link to="/home#contact" onClick={() => playClickSFX()} className="text-nb-muted fw-bold">Company Profile</Link></li>
              <li><Link to="/home#contact" onClick={() => playClickSFX()} className="text-nb-muted fw-bold">{t('E-Commerce Website', 'Web Toko Online')}</Link></li>
              <li><Link to="/home#contact" onClick={() => playClickSFX()} className="text-nb-muted fw-bold">{t('Travel & Tour Web', 'Web Travel & Tour')}</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="col-lg-3 col-md-6">
            <h2 className="footer-heading text-nb-dark">{t('Contact', 'Kontak')}</h2>
            <ul className="footer-contact list-unstyled">
              <li className="mb-2">
                <i className="fas fa-envelope me-2 text-accent"></i>
                <a href="mailto:agusprana31@gmail.com" className="text-nb-muted fw-bold">agusprana31@gmail.com</a>
              </li>
              <li className="mb-2">
                <i className="fab fa-whatsapp me-2 text-accent"></i>
                <a href="https://wa.me/6282247250393" target="_blank" rel="noopener noreferrer" className="text-nb-muted fw-bold">+62 822 4725 0393</a>
              </li>
              <li>
                <i className="fas fa-map-marker-alt me-2 text-accent"></i>
                <span className="text-nb-muted fw-bold">Bali, Indonesia</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="footer-bottom mt-5 pt-4 pb-4" style={{ borderTop: 'var(--nb-border)' }}>
          <div className="footer-bottom-inner d-flex justify-content-between align-items-center flex-wrap">
            <p className="footer-copyright mb-0 text-nb-dark fw-bold">&copy; 2025 Putu Agus Prana Dhiva Satvika. All Rights Reserved.</p>
            <p className="footer-credit mb-0 mt-2 mt-md-0 text-nb-dark fw-bold">Thanks for Visiting . <span className="text-accent">DHI</span>VA</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
