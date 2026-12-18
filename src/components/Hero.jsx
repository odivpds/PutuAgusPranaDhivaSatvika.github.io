import React, { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion';
import agusPranaImg from '../assets/AgusPrana.jpg';
import { useLanguage } from '../context/LanguageContext';
import { shouldSkipMotion } from '../utils/seoRuntime';

const MotionDiv = motion.div;
const MotionH1 = motion.h1;
const MotionImg = motion.img;

const Hero = () => {
  const { t } = useLanguage();
  const skipMotion = shouldSkipMotion(useReducedMotion());
  const heroRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start']
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 26,
    mass: 0.35,
    restDelta: 0.0005
  });

  // Inner-frame lens parallax: portrait box stays locked to text baseline while photo pans inside
  const innerPhotoY = useTransform(smoothProgress, [0, 1], ['-4%', '10%']);
  const statementY = useTransform(smoothProgress, [0, 1], [0, -14]);

  return (
    <section
      id="home"
      ref={heroRef}
      aria-label={t('Introduction', 'Perkenalan')}
      className="hero-section hero-editorial"
    >
      <div className="container position-relative" style={{ zIndex: 10 }}>
        {/* Interlocking Portrait & Editorial Statement */}
        <div className="hero-editorial-stage">
          <MotionDiv
            className="hero-editorial-portrait"
            initial={skipMotion ? false : { y: 18, opacity: 1, scale: 0.98 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            transition={
              skipMotion
                ? { duration: 0 }
                : { duration: 0.75, ease: [0.22, 1, 0.36, 1], delay: 0.05 }
            }
          >
            <MotionImg
              src={agusPranaImg}
              alt="Putu Agus Prana Dhiva Satvika (DHIVA) — Full Stack Web Developer"
              width="1029"
              height="1200"
              fetchPriority="high"
              decoding="async"
              style={
                skipMotion
                  ? undefined
                  : { y: innerPhotoY, scale: 1.12, willChange: 'transform' }
              }
            />
          </MotionDiv>

          <MotionH1
            className="hero-editorial-statement"
            style={skipMotion ? undefined : { y: statementY }}
            initial={skipMotion ? false : { y: 20, opacity: 1 }}
            animate={{ y: 0, opacity: 1 }}
            transition={
              skipMotion
                ? { duration: 0 }
                : { duration: 0.75, ease: [0.22, 1, 0.36, 1], delay: 0.1 }
            }
          >
            {t(
              "I'm Dhiva, a Full Stack Web Developer based in Bali. From interactive landing pages to complex enterprise systems — my work blends clean architecture with refined editorial craft using Laravel, ReactJS, and NodeJS. Every product is built to feel fast, intentional, and effortless to use.",
              'Saya Dhiva, seorang Full Stack Web Developer dari Bali. Dari landing page interaktif hingga sistem informasi yang kompleks — karya saya memadukan arsitektur kode yang bersih dengan estetika editorial menggunakan Laravel, ReactJS, dan NodeJS. Setiap produk dibangun agar terasa cepat, presisi, dan nyaman digunakan.'
            )}
          </MotionH1>
        </div>
      </div>
    </section>
  );
};

export default Hero;
