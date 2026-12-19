import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { BrowserRouter as Router, Navigate, useLocation } from 'react-router-dom';
import { animate, motion, useMotionValue, useReducedMotion, useTransform } from 'framer-motion';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ShowcaseGallery from './components/ShowcaseGallery';
import Home from './pages/Home';
import ProjectDetail from './pages/ProjectDetail';
import Services from './pages/Services';
import { useAudio } from './context/AudioContext';
import { useTheme } from './context/ThemeContext';
import { useLanguage } from './context/LanguageContext';
import useWeightedScroll from './hooks/useWeightedScroll';
import { applyDocumentSeo, shouldSkipMotion } from './utils/seoRuntime';

let hasCompletedOpeningIntro = false;

const MotionDiv = motion.div;

const FORWARD_EASE = [0.25, 1, 0.35, 1];
const RETURN_EASE = [0.32, 0.72, 0, 1];

const VERTICAL_COVER_DURATION = 1.15;
const VERTICAL_REVEAL_DURATION = 1.55;
const HORIZONTAL_PUSH_DURATION = 1.02;
const HORIZONTAL_POP_DURATION = 1.24;
const PROJECT_SWITCH_DURATION = 1.05;

const VERTICAL_REVEAL_DELAY_MS = 200;
const COLD_SHOWCASE_DELAY_MS = 240;
const HORIZONTAL_POP_DELAY_MS = 140;
const PROJECT_SWITCH_DELAY_MS = 130;

const CONTENT_SLOTS = ['home', 'services', 'project-a', 'project-b'];

const normalizePath = (pathname) => {
  if (!pathname || pathname === '/') return '/';
  return pathname.replace(/\/+$/, '') || '/';
};

const getRouteKey = (pathname) => {
  const normalized = normalizePath(pathname);
  if (normalized === '/') return 'showcase';
  if (normalized === '/home') return 'home';
  if (normalized === '/services') return 'services';
  if (normalized.startsWith('/project/')) return 'project';
  return 'unknown';
};

const getSlotForKey = (routeKey, projectSlot) => {
  if (routeKey === 'project') return projectSlot;
  return routeKey;
};

const ScrollManager = ({ isTransitioning }) => {
  const { pathname, hash } = useLocation();
  const prevTransitioningRef = useRef(isTransitioning);

  useEffect(() => {
    const justFinishedTransition = prevTransitioningRef.current && !isTransitioning;
    prevTransitioningRef.current = isTransitioning;

    if (isTransitioning) return undefined;

    if (justFinishedTransition && !hash) {
      return undefined;
    }

    if (hash) {
      const timer = setTimeout(() => {
        const id = hash.replace('#', '');
        const element = document.getElementById(id);
        if (element) {
          window.scrollTo({
            top: Math.max(0, element.offsetTop - 74),
            behavior: 'smooth'
          });
        }
      }, 90);
      return () => clearTimeout(timer);
    }

    window.scrollTo({ top: 0, behavior: 'instant' });
    return undefined;
  }, [pathname, hash, isTransitioning]);

  return null;
};

const renderSlotContent = (slotKey, routePath, deferHomeBelowFold) => {
  if (slotKey === 'home') {
    return (
      <>
        <Home deferBelowFold={deferHomeBelowFold} />
        {!deferHomeBelowFold && <Footer />}
      </>
    );
  }
  if (slotKey === 'services') {
    return (
      <>
        <Services />
        <Footer />
      </>
    );
  }
  if (slotKey === 'project-a' || slotKey === 'project-b') {
    const normalized = normalizePath(routePath);
    const slug = normalized.startsWith('/project/') ? normalized.slice('/project/'.length) : '';
    return (
      <>
        <ProjectDetail slugOverride={slug} />
        <Footer />
      </>
    );
  }
  return null;
};

const EMPTY_TRANSITION = {
  active: false,
  axis: null,
  horizontalMode: 'push',
  baseSlot: null,
  coverSlot: null,
  basePath: null,
  coverPath: null,
  baseScrollY: 0,
  coverScrollY: 0,
  deferHomeBelowFold: false
};

const AppContent = () => {
  const { playClickSFX } = useAudio();
  const { isDark } = useTheme();
  const { lang, t } = useLanguage();
  const prefersReducedMotion = useReducedMotion();
  const skipMotion = shouldSkipMotion(prefersReducedMotion);
  const location = useLocation();
  const normalizedPathname = normalizePath(location.pathname);

  const isShowcaseRoute =
    normalizedPathname === '/' && !['#home', '#about', '#projects', '#contact'].includes(location.hash);
  const currentKey = getRouteKey(normalizedPathname);

  const [showcaseNavVisible, setShowcaseNavVisible] = useState(() => {
    if (hasCompletedOpeningIntro) return true;
    if (shouldSkipMotion(false)) return true;
    return false;
  });

  useEffect(() => {
    applyDocumentSeo(normalizedPathname, lang);
  }, [normalizedPathname, lang]);

  const [hasWarmShowcase, setHasWarmShowcase] = useState(() => isShowcaseRoute);
  const [activeProjectSlot, setActiveProjectSlot] = useState('project-a');
  const [transitionState, setTransitionState] = useState(EMPTY_TRANSITION);

  const cancelTransitionRef = useRef(null);
  const activeProjectSlotRef = useRef('project-a');
  const transitionMetaRef = useRef(EMPTY_TRANSITION);
  const pendingSettlementScrollRef = useRef({ apply: false, y: 0 });

  const progress = useMotionValue(0);
  const verticalCoverY = useTransform(progress, [0, 1], ['100%', '0%']);
  const horizontalCoverX = useTransform(progress, [0, 1], ['100%', '0%']);
  const horizontalBaseX = useTransform(progress, [0, 1], ['0%', '-10%']);
  const projectNextCoverX = useTransform(progress, [0, 1], ['100%', '0%']);
  const projectNextBaseX = useTransform(progress, [0, 1], ['0%', '-28%']);
  const projectPrevCoverX = useTransform(progress, [0, 1], ['-100%', '0%']);
  const projectPrevBaseX = useTransform(progress, [0, 1], ['0%', '28%']);
  const scrimOpacity = useTransform(progress, [0, 1], [0, 1]);

  const currentSlot = getSlotForKey(currentKey, activeProjectSlot);
  const isTransitionActive =
    transitionState.active &&
    !skipMotion &&
    (currentSlot === transitionState.baseSlot || currentSlot === transitionState.coverSlot);

  const isVerticalTransition = isTransitionActive && transitionState.axis === 'vertical';
  const isHorizontalTransition = isTransitionActive && transitionState.axis === 'horizontal';
  const isShowcaseVisible = isShowcaseRoute || isVerticalTransition;
  const keepShowcaseMounted =
    isShowcaseVisible || (hasWarmShowcase && currentKey !== 'unknown');

  useWeightedScroll(!isShowcaseRoute && !isTransitionActive && !skipMotion);

  useEffect(() => {
    document.body.classList.remove('locked');
    return () => {
      if (cancelTransitionRef.current) {
        cancelTransitionRef.current();
        cancelTransitionRef.current = null;
      }
    };
  }, []);

  useEffect(() => {
    const handlePopState = () => {
      if (cancelTransitionRef.current) {
        cancelTransitionRef.current();
        cancelTransitionRef.current = null;
      }
      pendingSettlementScrollRef.current = { apply: false, y: 0 };
      transitionMetaRef.current = EMPTY_TRANSITION;
      setTransitionState(EMPTY_TRANSITION);
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useLayoutEffect(() => {
    if (!isTransitionActive && pendingSettlementScrollRef.current.apply) {
      const targetY = pendingSettlementScrollRef.current.y;
      pendingSettlementScrollRef.current = { apply: false, y: 0 };
      window.scrollTo({ top: targetY, behavior: 'instant' });
    }
  }, [isTransitionActive]);

  if (location.pathname === '/' && ['#home', '#about', '#projects', '#contact'].includes(location.hash)) {
    return <Navigate to={`/home${location.hash}`} replace />;
  }

  const cancelActiveTransition = () => {
    if (cancelTransitionRef.current) {
      cancelTransitionRef.current();
      cancelTransitionRef.current = null;
    }
  };

  const prepareRouteTransition = (
    fromPath,
    toPath,
    capturedScrollY = 0,
    hasHash = false,
    projectNavDir = null
  ) => {
    if (prefersReducedMotion) return;

    const fromKey = getRouteKey(fromPath);
    const toKey = getRouteKey(toPath);
    if (fromKey === 'unknown' || toKey === 'unknown') return;
    if (fromPath === toPath) return;

    const isProjectToProject = fromKey === 'project' && toKey === 'project';
    if (fromKey === toKey && !isProjectToProject) return;

    const prevMeta = transitionMetaRef.current;
    const wasActive = prevMeta.active;
    const currentProjSlot = activeProjectSlotRef.current;

    const isSameActivePair =
      wasActive &&
      ((fromKey === getRouteKey(prevMeta.basePath || '') &&
        toKey === getRouteKey(prevMeta.coverPath || '')) ||
        (fromKey === getRouteKey(prevMeta.coverPath || '') &&
          toKey === getRouteKey(prevMeta.basePath || '')));

    let axis;
    let horizontalMode = 'push';
    let baseSlot;
    let coverSlot;
    let basePath;
    let coverPath;
    let targetValue;
    let baseDuration;
    let easeCurve;
    let delayMs = 0;
    let baseScrollY = 0;
    let coverScrollY = 0;

    if (isProjectToProject) {
      const nextProjSlot = currentProjSlot === 'project-a' ? 'project-b' : 'project-a';
      axis = 'horizontal';
      horizontalMode = projectNavDir === 'prev' ? 'project-prev' : 'project-next';
      baseSlot = currentProjSlot;
      coverSlot = nextProjSlot;
      basePath = fromPath;
      coverPath = toPath;
      targetValue = 1;
      baseDuration = PROJECT_SWITCH_DURATION;
      easeCurve = RETURN_EASE;
      delayMs = PROJECT_SWITCH_DELAY_MS;
      baseScrollY = capturedScrollY;
      coverScrollY = 0;
    } else if (fromKey === 'showcase' || toKey === 'showcase') {
      axis = 'vertical';
      baseSlot = 'showcase';
      coverSlot = getSlotForKey(fromKey === 'showcase' ? toKey : fromKey, currentProjSlot);
      basePath = '/';
      coverPath = fromKey === 'showcase' ? toPath : fromPath;
      targetValue = toKey === 'showcase' ? 0 : 1;
      const isReturning = targetValue === 0;
      baseDuration = isReturning ? VERTICAL_REVEAL_DURATION : VERTICAL_COVER_DURATION;
      easeCurve = isReturning ? RETURN_EASE : FORWARD_EASE;
      if (isReturning && !isSameActivePair) {
        delayMs = hasWarmShowcase ? VERTICAL_REVEAL_DELAY_MS : COLD_SHOWCASE_DELAY_MS;
      }
      coverScrollY = isReturning
        ? capturedScrollY
        : isSameActivePair
          ? prevMeta.coverScrollY
          : 0;
      if (toKey === 'showcase') {
        hasCompletedOpeningIntro = true;
        setShowcaseNavVisible(true);
      }
      setHasWarmShowcase(true);
    } else {
      axis = 'horizontal';
      horizontalMode = 'push';
      if (
        (fromKey === 'project' && toKey === 'home') ||
        (fromKey === 'home' && toKey === 'services') ||
        (fromKey === 'project' && toKey === 'services')
      ) {
        basePath = fromPath;
        coverPath = toPath;
        targetValue = 1;
      } else {
        basePath = toPath;
        coverPath = fromPath;
        targetValue = 0;
      }

      baseSlot = getSlotForKey(getRouteKey(basePath), currentProjSlot);
      coverSlot = getSlotForKey(getRouteKey(coverPath), currentProjSlot);

      const isPop = targetValue === 0;
      baseDuration = isPop ? HORIZONTAL_POP_DURATION : HORIZONTAL_PUSH_DURATION;
      easeCurve = isPop ? RETURN_EASE : FORWARD_EASE;
      if (isPop && !isSameActivePair) {
        delayMs = HORIZONTAL_POP_DELAY_MS;
      }

      if (isSameActivePair) {
        baseScrollY = prevMeta.baseScrollY;
        coverScrollY = prevMeta.coverScrollY;
      } else if (isPop) {
        coverScrollY = capturedScrollY;
      } else {
        baseScrollY = capturedScrollY;
      }
    }

    const deferHomeBelowFold =
      (toKey === 'home' && fromKey === 'showcase' && (!isSameActivePair || prevMeta.deferHomeBelowFold)) ||
      (fromKey === 'home' && toKey === 'showcase' && capturedScrollY < 100);

    const wasColdShowcase = toKey === 'showcase' && !hasWarmShowcase;

    cancelActiveTransition();

    if (isProjectToProject || !isSameActivePair) {
      progress.set(targetValue === 1 ? 0 : 1);
    }

    const nextState = {
      active: true,
      axis,
      horizontalMode,
      baseSlot,
      coverSlot,
      basePath,
      coverPath,
      baseScrollY,
      coverScrollY,
      deferHomeBelowFold
    };
    transitionMetaRef.current = nextState;
    setTransitionState(nextState);

    const settledSlot = targetValue === 0 ? baseSlot : coverSlot;
    const targetScrollRestore = targetValue === 0 ? baseScrollY : coverScrollY;

    let cancelled = false;
    let rafOne = null;
    let rafTwo = null;
    let delayTimer = null;
    let safetyTimer = null;
    let controls = null;

    const finalize = () => {
      if (cancelled) return;
      cancelled = true;
      if (safetyTimer !== null) clearTimeout(safetyTimer);
      cancelTransitionRef.current = null;
      if (settledSlot === 'project-a' || settledSlot === 'project-b') {
        activeProjectSlotRef.current = settledSlot;
        setActiveProjectSlot(settledSlot);
      }
      pendingSettlementScrollRef.current = hasHash
        ? { apply: false, y: 0 }
        : { apply: true, y: targetScrollRestore > 0 ? targetScrollRestore : 0 };
      transitionMetaRef.current = EMPTY_TRANSITION;
      setTransitionState(EMPTY_TRANSITION);
    };

    const launchTween = () => {
      if (cancelled) return;
      const currentVal = progress.get();
      const remaining = Math.abs(targetValue - currentVal);
      if (remaining < 0.002) {
        finalize();
        return;
      }

      const duration = Math.max(0.28, remaining * baseDuration);
      controls = animate(progress, targetValue, {
        duration,
        ease: easeCurve
      });
      controls.then(finalize);
      safetyTimer = setTimeout(finalize, Math.ceil((duration + 0.45) * 1000));
    };

    if (delayMs > 0 || wasColdShowcase) {
      delayTimer = setTimeout(() => {
        if (!cancelled) {
          rafOne = window.requestAnimationFrame(launchTween);
        }
      }, delayMs);
    } else if (isProjectToProject || !isSameActivePair) {
      rafOne = window.requestAnimationFrame(() => {
        if (cancelled) return;
        rafTwo = window.requestAnimationFrame(launchTween);
      });
    } else {
      rafOne = window.requestAnimationFrame(launchTween);
    }

    cancelTransitionRef.current = () => {
      cancelled = true;
      if (rafOne !== null) window.cancelAnimationFrame(rafOne);
      if (rafTwo !== null) window.cancelAnimationFrame(rafTwo);
      if (delayTimer !== null) clearTimeout(delayTimer);
      if (safetyTimer !== null) clearTimeout(safetyTimer);
      if (controls) controls.stop();
    };
  };

  const handleAppClickCapture = (e) => {
    if (
      e.defaultPrevented ||
      e.button !== 0 ||
      e.metaKey ||
      e.ctrlKey ||
      e.shiftKey ||
      e.altKey
    ) {
      return;
    }
    const anchor = e.target instanceof Element ? e.target.closest('a[href]') : null;
    if (!anchor) return;
    if (anchor.hasAttribute('download') || (anchor.target && anchor.target !== '_self')) return;

    let targetUrl;
    try {
      targetUrl = new URL(anchor.href, window.location.origin);
    } catch {
      return;
    }
    if (targetUrl.origin !== window.location.origin) return;
    if (targetUrl.pathname === location.pathname) return;

    const projectNavDir = anchor.dataset.projectNav || null;
    prepareRouteTransition(
      location.pathname,
      targetUrl.pathname,
      window.scrollY,
      Boolean(targetUrl.hash),
      projectNavDir
    );
  };

  const handleShowcaseIntroFinish = () => {
    hasCompletedOpeningIntro = true;
    setShowcaseNavVisible(true);
  };

  const handleShowcaseNavigate = (nextPath) => {
    prepareRouteTransition('/', nextPath, 0, false, null);
  };

  if (currentKey === 'unknown') {
    return <Navigate to="/" replace />;
  }

  const activeCoverX =
    transitionState.horizontalMode === 'project-prev'
      ? projectPrevCoverX
      : transitionState.horizontalMode === 'project-next'
        ? projectNextCoverX
        : horizontalCoverX;
  const activeBaseX =
    transitionState.horizontalMode === 'project-prev'
      ? projectPrevBaseX
      : transitionState.horizontalMode === 'project-next'
        ? projectNextBaseX
        : horizontalBaseX;
  const isIncomingFromLeft =
    isHorizontalTransition && transitionState.horizontalMode === 'project-prev';

  return (
    <div onClickCapture={handleAppClickCapture}>
      <ScrollManager isTransitioning={isTransitionActive} />
      <Navbar
        visible={!isShowcaseRoute || showcaseNavVisible}
        isCurtainTransition={isVerticalTransition}
      />

      {!isShowcaseRoute && !isTransitionActive && (
        <a
          href="https://wa.me/6282247250393?text=Halo%20Agus,%20saya%20melihat%20portfolio%20Anda%20dan%20tertarik%20untuk%20berdiskusi."
          className="whatsapp-float"
          target="_blank"
          rel="noopener noreferrer"
          aria-label={t('Chat with me on WhatsApp', 'Hubungi saya di WhatsApp')}
          onClick={() => playClickSFX()}
        >
          <i className="fab fa-whatsapp"></i>
          <span className="tooltip-text">{t('Chat Me', 'Chat Saya')}</span>
        </a>
      )}

      <div id="main-content" style={{ position: 'relative' }}>
        {keepShowcaseMounted && (
          <div
            aria-hidden={!isShowcaseVisible}
            inert={!isShowcaseVisible}
            style={{
              position: 'fixed',
              inset: 0,
              overflow: 'hidden',
              zIndex: isShowcaseVisible ? 1 : -1,
              visibility: isShowcaseVisible ? 'visible' : 'hidden',
              pointerEvents: isShowcaseRoute && !isTransitionActive ? 'auto' : 'none'
            }}
          >
            <ShowcaseGallery
              playOpeningIntro={!showcaseNavVisible}
              onIntroFinish={handleShowcaseIntroFinish}
              isInteractive={isShowcaseRoute && !isTransitionActive}
              suspended={!isShowcaseVisible}
              onBeforeNavigate={handleShowcaseNavigate}
            />
          </div>
        )}

        {isTransitionActive && (
          <MotionDiv
            aria-hidden="true"
            style={{
              position: 'fixed',
              inset: 0,
              zIndex: 15,
              pointerEvents: 'none',
              opacity: scrimOpacity,
              background: isDark ? 'rgba(0, 0, 0, 0.56)' : 'rgba(26, 26, 46, 0.22)'
            }}
          />
        )}

        {CONTENT_SLOTS.map((slotKey) => {
          const isCoverRole = isTransitionActive && transitionState.coverSlot === slotKey;
          const isBaseRole = isTransitionActive && transitionState.baseSlot === slotKey;
          const isIdleCurrent = !isTransitionActive && currentSlot === slotKey;

          if (!isCoverRole && !isBaseRole && !isIdleCurrent) {
            return null;
          }

          const slotPath = isCoverRole
            ? transitionState.coverPath
            : isBaseRole
              ? transitionState.basePath
              : location.pathname;

          const frozenScrollY = isCoverRole
            ? transitionState.coverScrollY
            : isBaseRole
              ? transitionState.baseScrollY
              : 0;
          const deferBelowFold =
            slotKey === 'home' && isTransitionActive && transitionState.deferHomeBelowFold;
          const isMovingSheet = isCoverRole || isBaseRole;

          const coverEdgeShadow = isHorizontalTransition
            ? isIncomingFromLeft
              ? isDark
                ? 'inset -1px 0 0 rgba(232, 230, 227, 0.14)'
                : 'inset -1px 0 0 rgba(26, 26, 46, 0.12)'
              : isDark
                ? 'inset 1px 0 0 rgba(232, 230, 227, 0.14)'
                : 'inset 1px 0 0 rgba(26, 26, 46, 0.12)'
            : isDark
              ? 'inset 0 1px 0 rgba(232, 230, 227, 0.14)'
              : 'inset 0 1px 0 rgba(26, 26, 46, 0.12)';

          const layerStyle = !isMovingSheet
            ? { position: 'relative', zIndex: 2, x: 0, y: 0 }
            : isCoverRole
              ? {
                  position: 'fixed',
                  inset: 0,
                  overflow: 'hidden',
                  zIndex: 25,
                  x: isHorizontalTransition ? activeCoverX : 0,
                  y: isVerticalTransition ? verticalCoverY : 0,
                  backgroundColor: 'var(--nb-bg)',
                  boxShadow: coverEdgeShadow,
                  pointerEvents: 'none',
                  willChange: 'transform'
                }
              : {
                  position: 'fixed',
                  inset: 0,
                  overflow: 'hidden',
                  zIndex: 1,
                  x: isHorizontalTransition ? activeBaseX : 0,
                  y: 0,
                  backgroundColor: 'var(--nb-bg)',
                  pointerEvents: 'none',
                  willChange: 'transform'
                };

          return (
            <MotionDiv
              key={slotKey}
              className={isMovingSheet ? 'curtain-sheet-freeze' : undefined}
              style={layerStyle}
            >
              <div
                style={
                  isMovingSheet && frozenScrollY > 0
                    ? { transform: `translateY(-${frozenScrollY}px)` }
                    : undefined
                }
              >
                {renderSlotContent(slotKey, slotPath, deferBelowFold)}
              </div>
            </MotionDiv>
          );
        })}
      </div>
    </div>
  );
};

function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}

export default App;
