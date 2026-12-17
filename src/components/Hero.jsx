import React, { useState, useEffect } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import agusPranaImg from '../assets/AgusPrana.jpg';
import { useLanguage } from '../context/LanguageContext';
import { shouldSkipMotion } from '../utils/seoRuntime';

const MotionDiv = motion.div;

const Hero = () => {
  const { t } = useLanguage();
  const skipMotion = shouldSkipMotion(useReducedMotion());
  const { scrollY } = useScroll();
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 992);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // Image moves down at 50% speed of scroll for parallax on desktop
  const yImage = useTransform(scrollY, [0, 1000], [0, 500]);
  // Image moves sideways for parallax on mobile
  const xImage = useTransform(scrollY, [0, 1000], [0, 150]);

  return (
    <section
      id="home"
      aria-label={t('Introduction', 'Perkenalan')}
      className="hero-section"
      style={{
        position: 'relative',
        overflow: 'hidden',
        minHeight: 'min(100vh, 960px)',
        maxHeight: '960px',
        backgroundColor: 'var(--nb-bg)'
      }}
    >
      <div className="container h-100 position-relative pt-5 pt-lg-0" style={{ zIndex: 10 }}>
        <div className="row h-100 align-items-center flex-column-reverse flex-lg-row text-center text-lg-start mt-0 mt-lg-0">
          <MotionDiv className="col-lg-7 content-column mb-5 mb-lg-0">
            <MotionDiv
              initial={skipMotion ? false : { y: 28, opacity: 1, rotate: -1 }}
              animate={{ y: 0, opacity: 1, rotate: 0 }}
              transition={
                skipMotion
                  ? { duration: 0 }
                  : { type: 'spring', stiffness: 250, damping: 20, delay: 0.05 }
              }
            >
              <p
                className="h5 text-accent fw-bold mb-3 mt-5 mt-lg-0"
                style={{ letterSpacing: '1px' }}
              >
                DHIVA | FULL STACK WEB DEVELOPER
              </p>
              <h1
                className="display-5 display-lg-3 text-nb-dark mb-4"
                style={{ fontWeight: 800, textTransform: 'uppercase', letterSpacing: '-2px' }}
              >
                {t(
                  'Building Digital Solutions with Precision.',
                  'Membangun Solusi Digital dengan Presisi.'
                )}
              </h1>
              <p className="lead text-nb-muted mb-5 px-2 px-lg-0" style={{ fontWeight: 500 }}>
                {t(
                  'Crafting functional web applications with clean code using Laravel, ReactJS, and NodeJS.',
                  'Membangun aplikasi web yang fungsional dengan kode yang bersih menggunakan Laravel, ReactJS, dan NodeJS.'
                )}
              </p>
              <div className="d-flex gap-3 justify-content-center justify-content-lg-start flex-wrap">
                <a href="#projects" className="btn btn-accent px-4 py-3 fw-bold w-sm-100">
                  {t('View Projects', 'Lihat Project')}
                </a>
                <a
                  href="#contact"
                  className="btn btn-outline-accent px-4 py-3 fw-bold w-sm-100"
                  style={{ background: 'var(--nb-surface)' }}
                >
                  {t('Contact Me', 'Hubungi Saya')}
                </a>
              </div>
            </MotionDiv>
          </MotionDiv>

          <MotionDiv
            className="col-lg-5"
            style={{
              y: skipMotion || isMobile ? 0 : yImage,
              x: skipMotion || !isMobile ? 0 : xImage
            }}
          >
            <MotionDiv
              initial={
                skipMotion ? false : { x: 48, y: 24, opacity: 1, rotate: 10, scale: 0.92 }
              }
              animate={{ x: 0, y: 0, opacity: 1, rotate: 5, scale: 1 }}
              transition={
                skipMotion
                  ? { duration: 0 }
                  : { type: 'spring', stiffness: 200, damping: 17, delay: 0.12 }
              }
              whileHover={
                skipMotion
                  ? undefined
                  : { rotate: 0, scale: 1.05, transition: { type: 'spring', stiffness: 300 } }
              }
              className="mt-0 mt-lg-0"
            >
              <div
                style={{
                  position: 'relative',
                  width: '100%',
                  maxWidth: 'clamp(220px, 60vw, 350px)',
                  margin: '0 auto',
                  marginBottom: '2rem'
                }}
              >
                {/* Decorative Tape */}
                <div
                  aria-hidden="true"
                  style={{
                    position: 'absolute',
                    top: '-15px',
                    left: '50%',
                    transform: 'translateX(-50%) rotate(-5deg)',
                    width: '100px',
                    height: '35px',
                    background: 'var(--nb-surface)',
                    border: 'var(--nb-border-sm)',
                    boxShadow: 'var(--nb-shadow-hover)',
                    zIndex: 2
                  }}
                ></div>

                {/* Polaroid Frame */}
                <div
                  style={{
                    border: 'var(--nb-border)',
                    boxShadow: '3px 3px 0px var(--nb-accent)',
                    borderRadius: '0',
                    overflow: 'hidden',
                    aspectRatio: '1',
                    background: 'var(--nb-surface)',
                    padding: '15px 15px 40px 15px',
                    position: 'relative'
                  }}
                >
                  <img
                    src={agusPranaImg}
                    alt="Putu Agus Prana Dhiva Satvika (DHIVA) — Full Stack Web Developer"
                    width="1029"
                    height="1200"
                    fetchPriority="high"
                    decoding="async"
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                      objectPosition: 'center',
                      filter: 'contrast(1.1) saturate(1.1)',
                      border: 'var(--nb-border-sm)'
                    }}
                  />
                </div>
              </div>
            </MotionDiv>
          </MotionDiv>
        </div>
      </div>
    </section>
  );
};

export default Hero;
