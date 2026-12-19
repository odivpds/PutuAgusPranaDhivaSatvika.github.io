import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';

const MotionHeader = motion.header;
const MotionDiv = motion.div;
const MotionButton = motion.button;
const MotionSpan = motion.span;
const NAV_EASE = [0.22, 1, 0.36, 1];
import { useAudio } from '../context/AudioContext';
import { useTheme } from '../context/ThemeContext';
import { useLanguage } from '../context/LanguageContext';
import { shouldSkipMotion } from '../utils/seoRuntime';

const showcaseNavLinks = [
  { label: 'Home', to: '/home', hash: 'home', variant: 'showcase-cta' }
];

const fullNavLinks = [
  { label: 'Showcase', to: '/', match: (path) => path === '/' || path.startsWith('/project/') },
  { label: 'Home', to: '/home', hash: 'home' },
  { label: 'Projects', to: '/home#projects', hash: 'projects' },
  { label: 'About', to: '/home#about', hash: 'about' },
  { label: 'Contact', to: '/home#contact', hash: 'contact' },
  {
    label: 'Portofolio',
    href: 'https://drive.google.com/drive/folders/1Gyw3-Gotec8eDSgS2hvTS1I_m2DBsFZ5?usp=sharing',
    external: true
  }
];

const Navbar = ({
  visible = true,
  isCurtainTransition = false
}) => {
  const [scrolled, setScrolled] = useState(false);
  const [openMenuRouteKey, setOpenMenuRouteKey] = useState(null);
  const [openSettingsRouteKey, setOpenSettingsRouteKey] = useState(null);
  const [activeHashState, setActiveHashState] = useState(null);
  const settingsMenuRef = useRef(null);
  const { playClickSFX } = useAudio();
  const { isDark, toggleTheme } = useTheme();
  const { lang, toggleLang, t } = useLanguage();
  const prefersReducedMotion = shouldSkipMotion(useReducedMotion());
  const location = useLocation();
  const normalizedPathname =
    location.pathname.length > 1 ? location.pathname.replace(/\/+$/, '') : location.pathname;

  const currentRouteKey = `${normalizedPathname}${location.hash}`;
  const mobileOpen = openMenuRouteKey === currentRouteKey;
  const settingsOpen = openSettingsRouteKey === currentRouteKey;

  const setMobileOpen = (next) => {
    setOpenMenuRouteKey((prev) => {
      const currentlyOpen = prev === currentRouteKey;
      const shouldOpen = typeof next === 'function' ? next(currentlyOpen) : next;
      if (shouldOpen) setOpenSettingsRouteKey(null);
      return shouldOpen ? currentRouteKey : null;
    });
  };

  const setSettingsOpen = (next) => {
    setOpenSettingsRouteKey((prev) => {
      const currentlyOpen = prev === currentRouteKey;
      const shouldOpen = typeof next === 'function' ? next(currentlyOpen) : next;
      if (shouldOpen) setOpenMenuRouteKey(null);
      return shouldOpen ? currentRouteKey : null;
    });
  };

  const isShowcase = normalizedPathname === '/';
  const isHomeRoute = normalizedPathname === '/home';

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen && !settingsOpen) return undefined;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setOpenMenuRouteKey(null);
        setOpenSettingsRouteKey(null);
      }
    };
    const handlePointerDown = (e) => {
      if (
        settingsOpen &&
        settingsMenuRef.current &&
        !settingsMenuRef.current.contains(e.target)
      ) {
        setOpenSettingsRouteKey(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('pointerdown', handlePointerDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('pointerdown', handlePointerDown);
    };
  }, [mobileOpen, settingsOpen]);

  const handleNavClick = (e, item) => {
    playClickSFX();
    setMobileOpen(false);
    setSettingsOpen(false);

    if (item.hash && isHomeRoute) {
      e.preventDefault();
      setActiveHashState({ routeKey: location.key, hash: `#${item.hash}` });
      const element = document.getElementById(item.hash);
      if (element) {
        window.scrollTo({
          top: Math.max(0, element.offsetTop - 74),
          behavior: 'smooth'
        });
        window.history.pushState(null, '', `/home#${item.hash}`);
      }
    }
  };

  const handleThemeToggle = () => {
    playClickSFX();
    toggleTheme();
  };

  const inkPrimary = isDark ? '#f2f1ed' : '#111111';
  const inkMuted = isDark ? '#8f8e88' : '#6b6a65';
  const subtleBorder = isDark ? 'rgba(255, 255, 255, 0.16)' : 'rgba(17, 17, 17, 0.16)';
  const pillSurface = isDark ? 'rgba(18, 18, 18, 0.88)' : 'rgba(255, 255, 255, 0.78)';
  const activePillBg = isDark ? 'rgba(255, 255, 255, 0.08)' : 'rgba(17, 17, 17, 0.055)';

  const headerBg = isShowcase
    ? 'transparent'
    : scrolled || mobileOpen
      ? isDark
        ? 'rgba(11, 11, 11, 0.92)'
        : 'rgba(247, 246, 243, 0.92)'
      : isDark
        ? 'rgba(11, 11, 11, 0.78)'
        : 'rgba(247, 246, 243, 0.8)';
  const hairline = isDark ? 'rgba(255, 255, 255, 0.1)' : 'rgba(17, 17, 17, 0.1)';

  const resolvedHomeHash =
    activeHashState?.routeKey === location.key
      ? activeHashState.hash
      : location.hash || '#home';

  const isActiveLink = (item) => {
    if (item.external) return false;
    if (item.match) return item.match(normalizedPathname);
    if (item.hash && isHomeRoute) {
      return resolvedHomeHash === `#${item.hash}`;
    }
    return false;
  };

  const headerTransitionDelay = prefersReducedMotion
    ? '0s'
    : isCurtainTransition
      ? '0.24s'
      : '0s';
  const headerTransitionDuration = prefersReducedMotion ? '0s' : '0.58s';

  const showcaseMenuTransition = prefersReducedMotion
    ? { duration: 0 }
    : isCurtainTransition
      ? {
        duration: isShowcase ? 0.56 : 0.36,
        delay: isShowcase ? 0.36 : 0.16,
        ease: NAV_EASE
      }
      : { duration: 0.28, delay: 0, ease: NAV_EASE };

  const fullMenuTransition = prefersReducedMotion
    ? { duration: 0 }
    : isCurtainTransition
      ? {
        duration: isShowcase ? 0.44 : 0.56,
        delay: isShowcase ? 0.22 : 0.26,
        ease: NAV_EASE
      }
      : { duration: 0.28, delay: 0, ease: NAV_EASE };

  const pillTransition = prefersReducedMotion
    ? { duration: 0 }
    : isCurtainTransition
      ? {
        duration: isShowcase ? 0.58 : 0.38,
        delay: isShowcase ? 0.44 : 0.14,
        ease: NAV_EASE
      }
      : { duration: 0.28, delay: 0, ease: NAV_EASE };

  const mobileDrawerVariants = prefersReducedMotion
    ? {
      closed: { opacity: 0 },
      open: { opacity: 1, transition: { duration: 0.01 } }
    }
    : {
      closed: {
        opacity: 0,
        y: -16,
        scale: 0.96,
        transition: {
          duration: 0.26,
          ease: [0.4, 0, 1, 1],
          staggerChildren: 0.018,
          staggerDirection: -1
        }
      },
      open: {
        opacity: 1,
        y: 0,
        scale: 1,
        transition: {
          duration: 0.44,
          ease: NAV_EASE,
          delayChildren: 0.05,
          staggerChildren: 0.036
        }
      }
    };

  const mobileItemVariants = prefersReducedMotion
    ? {
      closed: { opacity: 0 },
      open: { opacity: 1, transition: { duration: 0.01 } }
    }
    : {
      closed: {
        opacity: 0,
        y: -8,
        x: 6,
        transition: { duration: 0.18, ease: [0.4, 0, 1, 1] }
      },
      open: {
        opacity: 1,
        y: 0,
        x: 0,
        transition: { duration: 0.36, ease: NAV_EASE }
      }
    };

  const getItemLabel = (item) => {
    if (item.label === 'Portofolio') return t('Portfolio', 'Portofolio');
    return item.label;
  };

  const renderSettingsMenu = () => (
    <div
      ref={settingsMenuRef}
      style={{ position: 'relative', flexShrink: 0 }}
    >
      <MotionButton
        type="button"
        onClick={() => {
          playClickSFX();
          setSettingsOpen((prev) => !prev);
        }}
        whileTap={prefersReducedMotion ? undefined : { scale: 0.92 }}
        aria-expanded={settingsOpen}
        aria-haspopup="menu"
        aria-controls="navbar-preferences-menu"
        aria-label={t('Open preferences (language & theme)', 'Buka pengaturan (bahasa & tema)')}
        title={t('Language & Theme', 'Bahasa & Tema')}
        className="p-0 d-inline-flex flex-column align-items-center justify-content-center"
        style={{
          width: '30px',
          height: '30px',
          gap: '3px',
          background: settingsOpen ? activePillBg : 'transparent',
          border: `1px solid ${settingsOpen ? subtleBorder : 'transparent'}`,
          borderRadius: '2px',
          cursor: 'pointer',
          transition: prefersReducedMotion
            ? 'none'
            : 'background-color 0.22s ease, border-color 0.22s ease'
        }}
      >
        {[0, 1, 2].map((dot) => (
          <span
            key={dot}
            aria-hidden="true"
            style={{
              width: '3px',
              height: '3px',
              borderRadius: '999px',
              backgroundColor: inkPrimary,
              opacity: settingsOpen ? 1 : 0.78,
              display: 'block'
            }}
          />
        ))}
      </MotionButton>

      <AnimatePresence>
        {settingsOpen && (
          <MotionDiv
            key="navbar-preferences-menu"
            id="navbar-preferences-menu"
            role="menu"
            aria-label={t('Preferences', 'Pengaturan')}
            initial={
              prefersReducedMotion
                ? { opacity: 0 }
                : { opacity: 0, y: -8, scale: 0.97 }
            }
            animate={
              prefersReducedMotion
                ? { opacity: 1 }
                : { opacity: 1, y: 0, scale: 1 }
            }
            exit={
              prefersReducedMotion
                ? { opacity: 0 }
                : { opacity: 0, y: -6, scale: 0.97 }
            }
            transition={
              prefersReducedMotion
                ? { duration: 0.01 }
                : { duration: 0.24, ease: NAV_EASE }
            }
            style={{
              position: 'absolute',
              top: 'calc(100% + 10px)',
              right: 0,
              minWidth: '214px',
              backgroundColor: isDark
                ? 'rgba(13, 13, 13, 0.98)'
                : 'rgba(247, 246, 243, 0.98)',
              backdropFilter: 'blur(14px)',
              border: `1px solid ${subtleBorder}`,
              borderRadius: '4px',
              boxShadow: isDark
                ? '0 16px 40px rgba(0, 0, 0, 0.55)'
                : '0 16px 40px rgba(17, 17, 17, 0.08)',
              padding: '10px',
              transformOrigin: 'top right',
              zIndex: 1050
            }}
          >
            <div
              className="pb-2 mb-2 px-1"
              style={{
                borderBottom: `1px solid ${hairline}`,
                fontSize: '0.64rem',
                fontWeight: 600,
                letterSpacing: '0.14em',
                textTransform: 'uppercase',
                color: inkMuted
              }}
            >
              {t('Preferences', 'Pengaturan')}
            </div>

            {/* Language Row */}
            <button
              type="button"
              role="menuitem"
              onClick={() => {
                playClickSFX();
                toggleLang();
              }}
              aria-label={t('Switch language to Indonesian', 'Ganti bahasa ke Inggris')}
              className="w-100 border-0 bg-transparent d-flex align-items-center justify-content-between px-2 py-2"
              style={{
                borderRadius: '2px',
                cursor: 'pointer',
                color: inkPrimary,
                fontSize: '0.78rem',
                transition: 'background-color 0.2s ease'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = activePillBg;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = 'transparent';
              }}
            >
              <span className="d-inline-flex align-items-center gap-2" style={{ color: inkMuted, fontSize: '0.74rem', letterSpacing: '0.06em', textTransform: 'uppercase' }}>
                <i className="fas fa-globe" aria-hidden="true" style={{ fontSize: '0.78rem', width: '14px', textAlign: 'center' }} />
                <span>{t('Language', 'Bahasa')}</span>
              </span>
              <span
                className="d-inline-flex align-items-center"
                style={{
                  gap: '4px',
                  fontFamily: "'Space Grotesk', sans-serif",
                  fontSize: '0.74rem',
                  letterSpacing: '0.04em'
                }}
              >
                <span style={{ fontWeight: lang === 'en' ? 700 : 400, color: lang === 'en' ? inkPrimary : inkMuted, opacity: lang === 'en' ? 1 : 0.45 }}>
                  EN
                </span>
                <span style={{ color: inkMuted, opacity: 0.35 }}>/</span>
                <span style={{ fontWeight: lang === 'id' ? 700 : 400, color: lang === 'id' ? inkPrimary : inkMuted, opacity: lang === 'id' ? 1 : 0.45 }}>
                  ID
                </span>
              </span>
            </button>

            <div aria-hidden="true" style={{ height: '1px', backgroundColor: hairline, margin: '4px 6px' }} />

            {/* Theme Row */}
            <button
              type="button"
              role="menuitem"
              onClick={handleThemeToggle}
              aria-label={isDark ? t('Switch to light mode', 'Aktifkan mode terang') : t('Switch to dark mode', 'Aktifkan mode gelap')}
              className="w-100 border-0 bg-transparent d-flex align-items-center justify-content-between px-2 py-2"
              style={{
                borderRadius: '2px',
                cursor: 'pointer',
                color: inkPrimary,
                fontSize: '0.78rem',
                transition: 'background-color 0.2s ease'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = activePillBg;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = 'transparent';
              }}
            >
              <span className="d-inline-flex align-items-center gap-2" style={{ color: inkMuted, fontSize: '0.74rem', letterSpacing: '0.06em', textTransform: 'uppercase' }}>
                <i className={`fas ${isDark ? 'fa-moon' : 'fa-sun'}`} aria-hidden="true" style={{ fontSize: '0.78rem', width: '14px', textAlign: 'center' }} />
                <span>{t('Theme', 'Tema')}</span>
              </span>
              <span
                className="d-inline-flex align-items-center gap-2"
                style={{
                  fontSize: '0.72rem',
                  fontWeight: 500,
                  letterSpacing: '0.08em',
                  textTransform: 'uppercase',
                  color: inkPrimary
                }}
              >
                <span>{isDark ? t('Dark', 'Gelap') : t('Light', 'Terang')}</span>
                <span
                  aria-hidden="true"
                  style={{
                    width: '28px',
                    height: '16px',
                    borderRadius: '999px',
                    border: `1px solid ${subtleBorder}`,
                    backgroundColor: isDark ? inkPrimary : 'transparent',
                    position: 'relative',
                    display: 'inline-block',
                    transition: 'background-color 0.22s ease'
                  }}
                >
                  <span
                    style={{
                      position: 'absolute',
                      top: '2px',
                      left: isDark ? '14px' : '2px',
                      width: '10px',
                      height: '10px',
                      borderRadius: '999px',
                      backgroundColor: isDark ? '#0b0b0b' : inkPrimary,
                      transition: 'left 0.22s cubic-bezier(0.22, 1, 0.36, 1)'
                    }}
                  />
                </span>
              </span>
            </button>
          </MotionDiv>
        )}
      </AnimatePresence>
    </div>
  );

  const renderDesktopNavItem = (item) => {
    const active = isActiveLink(item);
    const label = getItemLabel(item);
    if (item.external) {
      return (
        <a
          key={item.label}
          href={item.href}
          target="_blank"
          rel="noreferrer"
          onClick={() => playClickSFX()}
          className="editorial-nav-link text-decoration-none d-inline-flex align-items-center"
          style={{
            color: inkMuted,
            fontWeight: 400,
            fontSize: '0.72rem',
            letterSpacing: '0.1em',
            textTransform: 'uppercase',
            padding: '4px 6px',
            lineHeight: 1,
            whiteSpace: 'nowrap',
            transition: 'color 0.24s ease, opacity 0.24s ease'
          }}
        >
          {label}
        </a>
      );
    }
    const isShowcaseButton = item.variant === 'showcase-cta';
    return (
      <Link
        key={item.label}
        to={item.to}
        onClick={(e) => handleNavClick(e, item)}
        className="editorial-nav-link text-decoration-none d-inline-flex align-items-center"
        style={{
          color: active || isShowcaseButton ? inkPrimary : inkMuted,
          fontWeight: active ? 600 : isShowcaseButton ? 500 : 400,
          fontSize: isShowcaseButton ? '0.76rem' : active ? '0.88rem' : '0.72rem',
          letterSpacing: active && !isShowcaseButton ? '0.08em' : '0.1em',
          textTransform: 'uppercase',
          background: 'transparent',
          border: isShowcaseButton ? `1px solid ${subtleBorder}` : 'none',
          boxShadow: 'none',
          borderRadius: isShowcaseButton ? '2px' : 0,
          padding: isShowcaseButton ? '5px 14px' : '4px 6px',
          lineHeight: 1,
          whiteSpace: 'nowrap',
          transition: 'font-size 0.28s cubic-bezier(0.22, 1, 0.36, 1), color 0.24s ease, opacity 0.24s ease'
        }}
      >
        {label}
      </Link>
    );
  };

  return (
    <MotionHeader
      initial={prefersReducedMotion ? false : { opacity: 0, y: -14 }}
      animate={{
        opacity: visible ? 1 : 0,
        y: visible ? 0 : -14
      }}
      transition={{
        duration: 0.7,
        delay: visible && isShowcase ? 0.08 : 0,
        ease: [0.22, 1, 0.36, 1]
      }}
      className="editorial-nav fixed-top"
      style={{
        backgroundColor: headerBg,
        backdropFilter: isShowcase ? 'blur(0px)' : 'blur(12px)',
        borderBottom: isShowcase ? '1px solid transparent' : `1px solid ${hairline}`,
        transitionProperty: 'background-color, border-color, backdrop-filter',
        transitionDuration: headerTransitionDuration,
        transitionTimingFunction: 'cubic-bezier(0.22, 1, 0.36, 1)',
        transitionDelay: headerTransitionDelay,
        pointerEvents: visible ? 'auto' : 'none',
        zIndex: 1030
      }}
    >
      <div
        className="w-100 px-3 px-md-5 d-flex align-items-center justify-content-between position-relative"
        style={{
          minHeight: '64px',
          gap: '16px',
          zIndex: 2
        }}
      >
        {/* Left: Editorial Brand & Role */}
        <Link
          to="/"
          onClick={() => {
            playClickSFX();
            setMobileOpen(false);
          }}
          className="text-decoration-none d-inline-flex align-items-center gap-2"
          style={{ flexShrink: 0, whiteSpace: 'nowrap' }}
        >
          <span
            style={{
              color: inkPrimary,
              fontFamily: "'Cormorant Garamond', Georgia, serif",
              fontWeight: 600,
              fontSize: '1.22rem',
              letterSpacing: '0.06em',
              lineHeight: 1
            }}
          >
            DHIVA
          </span>
          <span
            className="d-none d-sm-inline"
            style={{
              color: inkMuted,
              fontWeight: 400,
              fontSize: '0.72rem',
              letterSpacing: '0.08em',
              textTransform: 'uppercase'
            }}
          >
            Full Stack Developer
          </span>
        </Link>

        {/* Center: Subtle Soft-Neobrutalist Status Pill (glides upward/downward synced with sheet) */}
        <div
          className="d-none d-lg-block"
          aria-hidden={!isShowcase}
          style={{
            position: 'absolute',
            left: '50%',
            top: '50%',
            transform: 'translate(-50%, -50%)',
            pointerEvents: 'none'
          }}
        >
          <MotionDiv
            initial={false}
            animate={
              isShowcase
                ? { opacity: 1, y: 0, scale: 1 }
                : { opacity: 0, y: -12, scale: 0.95 }
            }
            transition={pillTransition}
            className="d-inline-flex align-items-center gap-2 text-center"
            style={{
              background: pillSurface,
              color: inkMuted,
              border: `1px solid ${subtleBorder}`,
              boxShadow: 'none',
              borderRadius: '2px',
              padding: '4px 13px',
              fontSize: '0.7rem',
              fontWeight: 500,
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
              whiteSpace: 'nowrap'
            }}
          >
            <span
              aria-hidden="true"
              style={{
                width: '4px',
                height: '4px',
                borderRadius: '999px',
                background: inkPrimary,
                display: 'inline-block',
                opacity: 0.75
              }}
            />
            <span>{t('Available for projects', 'Terbuka untuk proyek')}</span>
          </MotionDiv>
        </div>

        {/* Right: Unified Nav Controls + 3-Dots Preferences Menu */}
        <div
          className="d-flex align-items-center"
          style={{ gap: '8px', flexShrink: 0 }}
        >
          {/* Desktop Nav Links (persistent dual-track directional slide) */}
          <nav
            aria-label={t('Main navigation', 'Navigasi utama')}
            className="d-none d-lg-flex align-items-center"
            style={{ gap: '14px', flexShrink: 0 }}
          >
            <div
              style={{
                display: 'grid',
                alignItems: 'center',
                overflow: 'hidden',
                padding: '4px 4px',
                margin: '-4px 0'
              }}
            >
              <MotionDiv
                initial={false}
                animate={
                  isShowcase
                    ? { opacity: 1, x: 0 }
                    : { opacity: 0, x: -22 }
                }
                transition={showcaseMenuTransition}
                aria-hidden={!isShowcase}
                inert={!isShowcase}
                className="d-flex align-items-center"
                style={{
                  gridArea: '1 / 1',
                  justifySelf: 'end',
                  gap: '14px',
                  pointerEvents: isShowcase ? 'auto' : 'none'
                }}
              >
                {showcaseNavLinks.map(renderDesktopNavItem)}
              </MotionDiv>

              <MotionDiv
                initial={false}
                animate={
                  !isShowcase
                    ? { opacity: 1, x: 0 }
                    : { opacity: 0, x: 28 }
                }
                transition={fullMenuTransition}
                aria-hidden={isShowcase}
                inert={isShowcase}
                className="d-flex align-items-center"
                style={{
                  gridArea: '1 / 1',
                  justifySelf: 'end',
                  gap: '14px',
                  pointerEvents: !isShowcase ? 'auto' : 'none'
                }}
              >
                {fullNavLinks.map(renderDesktopNavItem)}
              </MotionDiv>
            </div>
          </nav>

          {/* Mobile Right Controls (persistent dual-track directional slide) */}
          <div
            className="d-grid d-lg-none align-items-center"
            style={{
              overflow: 'hidden',
              padding: '4px 4px',
              margin: '-4px 0',
              flexShrink: 0
            }}
          >
            <MotionDiv
              initial={false}
              animate={
                isShowcase
                  ? { opacity: 1, x: 0 }
                  : { opacity: 0, x: -18 }
              }
              transition={showcaseMenuTransition}
              aria-hidden={!isShowcase}
              inert={!isShowcase}
              className="d-flex align-items-center gap-2"
              style={{
                gridArea: '1 / 1',
                justifySelf: 'end',
                pointerEvents: isShowcase ? 'auto' : 'none'
              }}
            >
              {showcaseNavLinks.map((item) => {
                const active = isActiveLink(item);
                const isShowcaseButton = item.variant === 'showcase-cta';
                return (
                  <Link
                    key={item.label}
                    to={item.to}
                    onClick={(e) => handleNavClick(e, item)}
                    className="editorial-nav-link text-decoration-none"
                    style={{
                      color: active || isShowcaseButton ? inkPrimary : inkMuted,
                      fontWeight: active || isShowcaseButton ? 500 : 400,
                      fontSize: '0.74rem',
                      letterSpacing: '0.1em',
                      textTransform: 'uppercase',
                      background: active ? activePillBg : 'transparent',
                      border:
                        active || isShowcaseButton
                          ? `1px solid ${subtleBorder}`
                          : '1px solid transparent',
                      boxShadow: 'none',
                      borderRadius: '2px',
                      padding: '4px 11px',
                      whiteSpace: 'nowrap'
                    }}
                  >
                    {getItemLabel(item)}
                  </Link>
                );
              })}
            </MotionDiv>

            <MotionDiv
              initial={false}
              animate={
                !isShowcase
                  ? { opacity: 1, x: 0 }
                  : { opacity: 0, x: 18 }
              }
              transition={fullMenuTransition}
              aria-hidden={isShowcase}
              inert={isShowcase}
              className="d-flex align-items-center gap-2"
              style={{
                gridArea: '1 / 1',
                justifySelf: 'end',
                pointerEvents: !isShowcase ? 'auto' : 'none'
              }}
            >

            <MotionButton
              type="button"
              onClick={() => {
                playClickSFX();
                setMobileOpen((prev) => !prev);
              }}
              whileTap={prefersReducedMotion ? undefined : { scale: 0.95, x: 1, y: 1 }}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={mobileOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
              className="d-inline-flex align-items-center gap-2"
              style={{
                height: '30px',
                padding: '0 10px 0 11px',
                background: mobileOpen ? activePillBg : 'transparent',
                color: inkPrimary,
                border: `1px solid ${subtleBorder}`,
                boxShadow: 'none',
                borderRadius: '2px',
                fontSize: '0.74rem',
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                fontWeight: 500,
                whiteSpace: 'nowrap',
                cursor: 'pointer',
                transition: prefersReducedMotion
                  ? 'none'
                  : 'background-color 0.28s cubic-bezier(0.22, 1, 0.36, 1)'
              }}
            >
              <span
                style={{
                  display: 'grid',
                  alignItems: 'center',
                  overflow: 'hidden',
                  height: '18px',
                  minWidth: '36px',
                  textAlign: 'left'
                }}
              >
                <MotionSpan
                  initial={false}
                  animate={
                    mobileOpen
                      ? { y: '-115%', opacity: 0 }
                      : { y: '0%', opacity: 1 }
                  }
                  transition={
                    prefersReducedMotion
                      ? { duration: 0 }
                      : { duration: 0.34, ease: NAV_EASE }
                  }
                  style={{ gridArea: '1 / 1', lineHeight: '18px' }}
                >
                  Menu
                </MotionSpan>
                <MotionSpan
                  initial={false}
                  animate={
                    mobileOpen
                      ? { y: '0%', opacity: 1 }
                      : { y: '115%', opacity: 0 }
                  }
                  transition={
                    prefersReducedMotion
                      ? { duration: 0 }
                      : { duration: 0.34, ease: NAV_EASE }
                  }
                  style={{ gridArea: '1 / 1', lineHeight: '18px' }}
                >
                  Close
                </MotionSpan>
              </span>

              <span
                aria-hidden="true"
                style={{
                  position: 'relative',
                  width: '15px',
                  height: '12px',
                  display: 'inline-block',
                  flexShrink: 0
                }}
              >
                <MotionSpan
                  initial={false}
                  animate={
                    mobileOpen
                      ? { y: 5, rotate: 45 }
                      : { y: 0, rotate: 0 }
                  }
                  transition={
                    prefersReducedMotion
                      ? { duration: 0 }
                      : {
                        duration: 0.38,
                        delay: mobileOpen ? 0.04 : 0,
                        ease: NAV_EASE
                      }
                  }
                  style={{
                    position: 'absolute',
                    top: 0,
                    right: 0,
                    width: '15px',
                    height: '1.8px',
                    borderRadius: '999px',
                    backgroundColor: 'currentColor',
                    transformOrigin: 'center'
                  }}
                />
                <MotionSpan
                  initial={false}
                  animate={
                    mobileOpen
                      ? { opacity: 0, x: 6, scaleX: 0.2 }
                      : { opacity: 1, x: 0, scaleX: 1 }
                  }
                  transition={
                    prefersReducedMotion
                      ? { duration: 0 }
                      : {
                        duration: mobileOpen ? 0.22 : 0.3,
                        delay: mobileOpen ? 0 : 0.08,
                        ease: NAV_EASE
                      }
                  }
                  style={{
                    position: 'absolute',
                    top: '5px',
                    right: 0,
                    width: '10px',
                    height: '1.8px',
                    borderRadius: '999px',
                    backgroundColor: 'currentColor',
                    transformOrigin: 'right center'
                  }}
                />
                <MotionSpan
                  initial={false}
                  animate={
                    mobileOpen
                      ? { y: -5, rotate: -45 }
                      : { y: 0, rotate: 0 }
                  }
                  transition={
                    prefersReducedMotion
                      ? { duration: 0 }
                      : {
                        duration: 0.38,
                        delay: mobileOpen ? 0.04 : 0,
                        ease: NAV_EASE
                      }
                  }
                  style={{
                    position: 'absolute',
                    top: '10px',
                    right: 0,
                    width: '15px',
                    height: '1.8px',
                    borderRadius: '999px',
                    backgroundColor: 'currentColor',
                    transformOrigin: 'center'
                  }}
                />
              </span>
            </MotionButton>
          </MotionDiv>
        </div>

        {/* Always-accessible 3-dots menu for Language & Theme across all viewports */}
        {renderSettingsMenu()}
      </div>
      </div>

      {/* Mobile Editorial Neo-Brutalist Backdrop & Floating Drawer */}
      <AnimatePresence>
        {!isShowcase && mobileOpen && (
          <MotionDiv
            key="mobile-nav-scrim"
            aria-hidden="true"
            className="d-lg-none"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={
              prefersReducedMotion
                ? { duration: 0 }
                : { duration: 0.32, ease: NAV_EASE }
            }
            onClick={() => {
              playClickSFX();
              setMobileOpen(false);
            }}
            style={{
              position: 'absolute',
              top: '100%',
              left: 0,
              right: 0,
              height: '100dvh',
              backgroundColor: isDark
                ? 'rgba(4, 4, 8, 0.56)'
                : 'rgba(26, 26, 46, 0.26)',
              zIndex: 0
            }}
          />
        )}

        {!isShowcase && mobileOpen && (
          <MotionDiv
            key="mobile-nav-drawer"
            id="mobile-nav-drawer"
            role="dialog"
            aria-label="Menu navigasi mobile"
            className="d-lg-none"
            variants={mobileDrawerVariants}
            initial="closed"
            animate="open"
            exit="closed"
            style={{
              position: 'absolute',
              top: 'calc(100% + 10px)',
              left: '12px',
              right: '12px',
              maxHeight: 'calc(100dvh - 88px)',
              overflowY: 'auto',
              backgroundColor: isDark
                ? 'rgba(13, 13, 13, 0.98)'
                : 'rgba(247, 246, 243, 0.98)',
              border: `1px solid ${subtleBorder}`,
              boxShadow: isDark
                ? '0 16px 40px rgba(0, 0, 0, 0.55)'
                : '0 16px 40px rgba(17, 17, 17, 0.08)',
              borderRadius: '4px',
              padding: '12px 14px 14px',
              transformOrigin: 'top right',
              zIndex: 1
            }}
          >
            {/* Drawer Meta Header Strip */}
            <MotionDiv
              variants={mobileItemVariants}
              className="d-flex align-items-center justify-content-between pb-2 mb-2"
              style={{ borderBottom: `1px solid ${hairline}` }}
            >
              <span
                style={{
                  fontSize: '0.68rem',
                  fontWeight: 700,
                  letterSpacing: '0.1em',
                  color: inkMuted
                }}
              >
                {t('NAVIGATION', 'NAVIGASI')}
              </span>
            </MotionDiv>

            <div className="d-flex flex-column gap-1">
              {fullNavLinks.map((item, idx) => {
                const indexLabel = String(idx + 1).padStart(2, '0');

                if (item.external) {
                  return (
                    <MotionDiv
                      key={item.label}
                      variants={mobileItemVariants}
                      whileTap={prefersReducedMotion ? undefined : { scale: 0.985, x: 3 }}
                    >
                      <a
                        href={item.href}
                        target="_blank"
                        rel="noreferrer"
                        onClick={() => {
                          playClickSFX();
                          setMobileOpen(false);
                        }}
                        className="text-decoration-none d-flex align-items-center justify-content-between"
                        style={{
                          color: inkMuted,
                          fontSize: '0.96rem',
                          fontWeight: 500,
                          padding: '10px 10px',
                          borderRadius: '9px'
                        }}
                      >
                        <span className="d-inline-flex align-items-center gap-3">
                          <span
                            style={{
                              fontSize: '0.68rem',
                              fontWeight: 700,
                              fontVariantNumeric: 'tabular-nums',
                              color: inkMuted,
                              opacity: 0.72,
                              minWidth: '18px'
                            }}
                          >
                            {indexLabel}
                          </span>
                          <span>{getItemLabel(item)}</span>
                        </span>
                        <i className="fas fa-arrow-up-right-from-square small" />
                      </a>
                    </MotionDiv>
                  );
                }

                const active = isActiveLink(item);
                const nextItem = fullNavLinks[idx + 1];
                const nextActive = nextItem ? isActiveLink(nextItem) : false;
                const showDivider = !active && !nextActive && idx < fullNavLinks.length - 1;

                return (
                  <MotionDiv
                    key={item.label}
                    variants={mobileItemVariants}
                    whileTap={prefersReducedMotion ? undefined : { scale: 0.985, x: 3 }}
                  >
                    <Link
                      to={item.to}
                      onClick={(e) => handleNavClick(e, item)}
                      className="text-decoration-none d-flex align-items-center justify-content-between"
                      style={{
                        color: active ? inkPrimary : inkMuted,
                        fontWeight: active ? 600 : 400,
                        fontSize: active ? '1.08rem' : '0.92rem',
                        background: 'transparent',
                        border: 'none',
                        boxShadow: 'none',
                        borderRadius: 0,
                        padding: '10px 6px',
                        transition: 'font-size 0.25s cubic-bezier(0.22, 1, 0.36, 1), color 0.2s ease'
                      }}
                    >
                      <span className="d-inline-flex align-items-center gap-3">
                        <span
                          style={{
                            fontSize: '0.68rem',
                            fontWeight: 700,
                            fontVariantNumeric: 'tabular-nums',
                            color: active ? inkPrimary : inkMuted,
                            opacity: active ? 0.95 : 0.72,
                            minWidth: '18px'
                          }}
                        >
                          {indexLabel}
                        </span>
                        <span>{getItemLabel(item)}</span>
                      </span>

                      {active ? (
                        <span
                          className="d-inline-flex align-items-center gap-1"
                          style={{
                            fontSize: '0.7rem',
                            color: 'var(--nb-accent)',
                            fontWeight: 700
                          }}
                        >
                          <span
                            aria-hidden="true"
                            style={{
                              width: '6px',
                              height: '6px',
                              borderRadius: '999px',
                              background: 'var(--nb-accent)',
                              display: 'inline-block'
                            }}
                          />
                          {t('Active', 'Aktif')}
                        </span>
                      ) : (
                        <i
                          className="fas fa-arrow-right"
                          style={{ fontSize: '0.72rem', opacity: 0.48 }}
                        />
                      )}
                    </Link>
                    {showDivider && (
                      <div
                        aria-hidden="true"
                        style={{
                          height: '1px',
                          backgroundColor: hairline,
                          margin: '2px 10px 0'
                        }}
                      />
                    )}
                  </MotionDiv>
                );
              })}
            </div>
          </MotionDiv>
        )}
      </AnimatePresence>
    </MotionHeader>
  );
};

export default Navbar;
