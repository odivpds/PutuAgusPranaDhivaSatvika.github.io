import React, { useState, useEffect, useRef } from 'react';
import { motion, useScroll, useTransform, useSpring, useReducedMotion } from 'framer-motion';

const MotionA = motion.a;
const MotionDiv = motion.div;
import { useTheme } from '../context/ThemeContext';
import { useAudio } from '../context/AudioContext';
import { useLanguage } from '../context/LanguageContext';
import { shouldSkipMotion } from '../utils/seoRuntime';
import ProjectsDoodles from './ProjectsDoodles';
import { projectsData, getLocalizedProject } from '../data/projectsData';

const useViewportMode = () => {
  const getMode = () => {
    if (typeof window === 'undefined') return 'desktop';
    if (window.innerWidth >= 992) return 'desktop';
    if (window.innerWidth >= 768) return 'tablet';
    return 'mobile';
  };

  const [mode, setMode] = useState(getMode);

  useEffect(() => {
    const handleResize = () => setMode(getMode());
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return mode;
};

const AbstractProjectCard = React.memo(({
  project,
  index,
  mode,
  sectionProgress,
  isDark,
  playClickSFX,
  prefersReducedMotion
}) => {
  const {
    title,
    image,
    techStack,
    link,
    desktopGridColumn,
    desktopMarginTop,
    parallaxRange,
    tiltRange,
    focusCenter
  } = project;
  const [isHovered, setIsHovered] = useState(false);
  const cardRef = useRef(null);

  // Scroll-scrubbed slow-motion alternating entrance for mobile cards
  const { scrollYProgress: cardScrollProgress } = useScroll({
    target: cardRef,
    offset: ['start 98%', 'start 66%']
  });

  const mobileEntranceSpring = useSpring(cardScrollProgress, {
    stiffness: 44,
    damping: 21,
    mass: 1.8
  });

  const mobileY = useTransform(mobileEntranceSpring, [0, 1], [68, 0]);
  const mobileOpacity = useTransform(mobileEntranceSpring, [0, 0.25, 1], [0.05, 0.78, 1]);
  const mobileScale = useTransform(mobileEntranceSpring, [0, 1], [0.95, 1]);

  // Derive parallax, tilt, and focus scale from single shared section scroll spring
  const activeParallaxRange =
    prefersReducedMotion
      ? [0, 0]
      : mode === 'desktop'
      ? parallaxRange
      : mode === 'tablet'
      ? index % 2 === 1
        ? [32, -32]
        : [12, -12]
      : [16, -16];

  const yParallax = useTransform(sectionProgress, [0, 1], activeParallaxRange);

  const focusRange = [
    Math.max(0, focusCenter - 0.35),
    focusCenter,
    Math.min(1, focusCenter + 0.35)
  ];

  const activeTiltRange =
    prefersReducedMotion || mode === 'mobile' ? [0, 0, 0] : tiltRange;

  const rotate = useTransform(sectionProgress, focusRange, activeTiltRange);
  const scale = useTransform(
    sectionProgress,
    focusRange,
    prefersReducedMotion || mode === 'mobile' ? [1, 1, 1] : [0.95, 1, 0.97]
  );

  const borderColor = isDark ? '#2c2c3a' : '#1a1a2e';
  const restingShadow = isDark ? '2px 2px 0px #1a1a26' : '2px 2px 0px #1a1a2e';
  const hoverShadow = isDark ? '3px 3px 0px var(--nb-accent)' : '3px 3px 0px #1a1a2e';

  const wrapperStyle =
    mode === 'desktop'
      ? {
          gridColumn: desktopGridColumn,
          marginTop: desktopMarginTop,
          position: 'relative',
          zIndex: isHovered ? 10 : 2
        }
      : mode === 'tablet'
      ? {
          marginTop: index % 2 === 1 ? '36px' : '0px',
          position: 'relative',
          zIndex: isHovered ? 10 : 2
        }
      : {
          position: 'relative',
          zIndex: isHovered ? 10 : 2
        };

  const innerContent = (
    <>
      <img
        src={image}
        alt={`${title} — ${project.category} project preview by DHIVA`}
        loading="lazy"
        decoding="async"
        style={{
          width: '100%',
          height: 'auto',
          display: 'block',
          transform: isHovered ? 'scale(1.02)' : 'scale(1)',
          transition: 'transform 0.3s cubic-bezier(0.165, 0.84, 0.44, 1)',
          willChange: 'transform'
        }}
      />

      {/* Small Tech Stack Pills in Top-Left Corner on Hover */}
      <div
        className="position-absolute d-flex flex-wrap"
        style={{
          top: '10px',
          left: '10px',
          maxWidth: 'calc(100% - 20px)',
          gap: '5px',
          opacity: isHovered ? 1 : 0,
          transform: isHovered ? 'translateY(0)' : 'translateY(-4px)',
          transition: 'opacity 0.18s ease, transform 0.18s ease',
          pointerEvents: 'none'
        }}
      >
        {techStack.map((tech) => (
          <span
            key={tech}
            style={{
              background: isDark ? 'rgba(14, 14, 19, 0.9)' : 'rgba(255, 255, 255, 0.94)',
              color: isDark ? '#f4f4f6' : '#1a1a2e',
              border: `1px solid ${isDark ? '#3c3c4e' : '#1a1a2e'}`,
              boxShadow: 'none',
              borderRadius: '4px',
              padding: '2px 7px',
              fontSize: '0.68rem',
              fontWeight: 700,
              lineHeight: 1.25
            }}
          >
            {tech}
          </span>
        ))}
      </div>
    </>
  );

  const isMobileAnimated = mode === 'mobile' && !prefersReducedMotion;

  const cardMotionProps = {
    className: "d-block position-relative overflow-hidden text-decoration-none",
    whileHover: {
      y: -4,
      x: -1,
      boxShadow: hoverShadow,
      borderColor: isDark ? 'var(--nb-accent)' : '#1a1a2e',
      transition: { type: 'spring', stiffness: 360, damping: 24 }
    },
    onMouseEnter: () => setIsHovered(true),
    onMouseLeave: () => setIsHovered(false),
    onFocus: () => setIsHovered(true),
    onBlur: () => setIsHovered(false),
    style: {
      background: isDark ? '#0e0e13' : '#ffffff',
      border: `1.5px solid ${borderColor}`,
      boxShadow: restingShadow,
      borderRadius: '10px',
      cursor: link ? 'pointer' : 'default',
      contain: 'layout paint'
    }
  };

  const cardElement = link ? (
    <MotionA
      href={link}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={title}
      onClick={() => playClickSFX()}
      {...cardMotionProps}
    >
      {innerContent}
    </MotionA>
  ) : (
    <MotionDiv
      tabIndex={0}
      aria-label={title}
      onClick={() => playClickSFX()}
      {...cardMotionProps}
    >
      {innerContent}
    </MotionDiv>
  );

  return (
    <MotionDiv
      ref={cardRef}
      style={{
        ...wrapperStyle,
        y: yParallax,
        rotate,
        scale,
        willChange: 'transform'
      }}
    >
      {isMobileAnimated ? (
        <MotionDiv
          style={{
            y: mobileY,
            opacity: mobileOpacity,
            scale: mobileScale,
            willChange: 'transform, opacity'
          }}
        >
          {cardElement}
        </MotionDiv>
      ) : (
        cardElement
      )}
    </MotionDiv>
  );
});

AbstractProjectCard.displayName = 'AbstractProjectCard';

const Projects = () => {
  const { isDark } = useTheme();
  const { playClickSFX } = useAudio();
  const { lang, t } = useLanguage();
  const mode = useViewportMode();
  const prefersReducedMotion = shouldSkipMotion(useReducedMotion());

  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start']
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 30,
    damping: 22,
    mass: 2.3
  });

  const gridStyle =
    mode === 'desktop'
      ? {
          display: 'grid',
          gridTemplateColumns: 'repeat(12, minmax(0, 1fr))',
          columnGap: '24px',
          rowGap: '56px',
          alignItems: 'start',
          position: 'relative',
          zIndex: 2
        }
      : mode === 'tablet'
      ? {
          display: 'grid',
          gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
          columnGap: '20px',
          rowGap: '32px',
          alignItems: 'start',
          position: 'relative',
          zIndex: 2
        }
      : {
          display: 'grid',
          gridTemplateColumns: '1fr',
          rowGap: '22px',
          position: 'relative',
          zIndex: 2
        };

  return (
    <section
      ref={sectionRef}
      id="projects"
      className="bg-darker position-relative"
      style={{
        paddingTop: '96px',
        paddingBottom: '120px',
        borderTop: isDark ? '1.5px solid #22222c' : 'var(--nb-border)',
        overflowX: 'clip',
        transition: 'background-color 0.3s ease'
      }}
    >
      {/* GPU-Composited Tech-Stack Doodles & Outlined Marquee Background */}
      <ProjectsDoodles
        scrollProgress={smoothProgress}
        isDark={isDark}
        prefersReducedMotion={prefersReducedMotion}
      />

      <div className="w-100 px-2 px-md-4 position-relative" style={{ zIndex: 2 }}>
        <h2 className="visually-hidden">{t('Featured Projects', 'Proyek Pilihan')}</h2>
        {/* Abstract Asymmetric Editorial Grid with Scroll Parallax */}
        <div style={gridStyle}>
          {projectsData.map((rawProject, index) => {
            const project = getLocalizedProject(rawProject, lang);
            return (
              <AbstractProjectCard
                key={project.slug}
                project={project}
                index={index}
                mode={mode}
                sectionProgress={smoothProgress}
                isDark={isDark}
                playClickSFX={playClickSFX}
                prefersReducedMotion={prefersReducedMotion}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Projects;
