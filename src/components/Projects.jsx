import React, { useState, useEffect, useRef } from 'react';
import { motion, useMotionValue, useReducedMotion } from 'framer-motion';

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
    desktopMarginTop
  } = project;
  const [isHovered, setIsHovered] = useState(false);
  const [isMobileFocused, setIsMobileFocused] = useState(false);
  const cardRef = useRef(null);

  // Auto-color focus on mobile when the card passes through the center viewport band
  useEffect(() => {
    if (mode !== 'mobile' || !cardRef.current || typeof IntersectionObserver === 'undefined') {
      return undefined;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsMobileFocused(entry.isIntersecting);
      },
      { rootMargin: '-30% 0px -30% 0px', threshold: 0.1 }
    );
    observer.observe(cardRef.current);
    return () => observer.disconnect();
  }, [mode]);

  const isColorActive = isHovered || (mode === 'mobile' && isMobileFocused);
  const borderColor = isDark ? 'rgba(255, 255, 255, 0.12)' : 'rgba(17, 17, 17, 0.12)';
  const restingShadow = 'none';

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
          filter: isColorActive ? 'grayscale(0%) contrast(1)' : 'grayscale(100%) contrast(1.04)',
          transition: 'filter 0.55s cubic-bezier(0.22, 1, 0.36, 1)'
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
              background: isDark ? 'rgba(11, 11, 11, 0.86)' : 'rgba(247, 246, 243, 0.92)',
              color: isDark ? '#f2f1ed' : '#111111',
              border: `1px solid ${isDark ? 'rgba(255,255,255,0.16)' : 'rgba(17,17,17,0.14)'}`,
              boxShadow: 'none',
              borderRadius: '2px',
              padding: '3px 8px',
              fontSize: '0.66rem',
              letterSpacing: '0.06em',
              textTransform: 'uppercase',
              fontWeight: 500,
              lineHeight: 1.25
            }}
          >
            {tech}
          </span>
        ))}
      </div>
    </>
  );

  const cardMotionProps = {
    className: "d-block position-relative overflow-hidden text-decoration-none",
    whileHover: {
      borderColor: isDark ? 'rgba(255, 255, 255, 0.28)' : 'rgba(17, 17, 17, 0.28)',
      transition: { duration: 0.35, ease: [0.22, 1, 0.36, 1] }
    },
    onMouseEnter: () => setIsHovered(true),
    onMouseLeave: () => setIsHovered(false),
    onFocus: () => setIsHovered(true),
    onBlur: () => setIsHovered(false),
    style: {
      background: isDark ? '#121212' : '#ffffff',
      border: `1px solid ${borderColor}`,
      boxShadow: restingShadow,
      borderRadius: '3px',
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
      style={wrapperStyle}
      initial={
        prefersReducedMotion
          ? false
          : { clipPath: 'inset(14% 0% 0% 0%)', opacity: 0, y: 18 }
      }
      whileInView={{ clipPath: 'inset(0% 0% 0% 0%)', opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.18 }}
      transition={
        prefersReducedMotion
          ? { duration: 0 }
          : {
              duration: 0.78,
              delay: (index % 2) * 0.08,
              ease: [0.22, 1, 0.36, 1]
            }
      }
    >
      {cardElement}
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
  const staticDoodleProgress = useMotionValue(0);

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
      id="projects"
      className="bg-darker position-relative"
      style={{
        paddingTop: '96px',
        paddingBottom: '120px',
        borderTop: 'var(--nb-border)',
        overflowX: 'clip',
        transition: 'background-color 0.3s ease'
      }}
    >
      {/* Calm Static Tech-Stack Doodles Background */}
      <ProjectsDoodles
        scrollProgress={staticDoodleProgress}
        isDark={isDark}
        prefersReducedMotion
      />

      <div className="w-100 px-2 px-md-4 position-relative" style={{ zIndex: 2 }}>
        <h2 className="visually-hidden">{t('Featured Projects', 'Proyek Pilihan')}</h2>
        {/* Abstract Asymmetric Editorial Grid with Curtain Unveil */}
        <div style={gridStyle}>
          {projectsData.map((rawProject, index) => {
            const project = getLocalizedProject(rawProject, lang);
            return (
              <AbstractProjectCard
                key={project.slug}
                project={project}
                index={index}
                mode={mode}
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
