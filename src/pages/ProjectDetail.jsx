import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';

const MotionDiv = motion.div;
import { projectsData, getProjectBySlug, getLocalizedProject } from '../data/projectsData';
import { useTheme } from '../context/ThemeContext';
import { useAudio } from '../context/AudioContext';
import { useLanguage } from '../context/LanguageContext';
import { shouldSkipMotion } from '../utils/seoRuntime';

const ProjectDetail = ({ slugOverride }) => {
  const { slug: paramSlug } = useParams();
  const slug = (slugOverride || paramSlug || '').replace(/\/+$/, '');
  const { isDark } = useTheme();
  const { playClickSFX } = useAudio();
  const { lang, t } = useLanguage();
  const skipMotion = shouldSkipMotion(useReducedMotion());

  const currentIndex = projectsData.findIndex((item) => item.slug === slug);
  const rawProject = currentIndex >= 0 ? projectsData[currentIndex] : getProjectBySlug(slug);
  const project = getLocalizedProject(rawProject, lang);

  if (!project) {
    return (
      <main
        className="section-padding"
        style={{ minHeight: '80vh', paddingTop: '130px', backgroundColor: 'var(--nb-bg)' }}
      >
        <div className="container text-center">
          <h1 className="display-5 fw-bold text-nb-dark mb-3">
            {t('Project Not Found', 'Project Tidak Ditemukan')}
          </h1>
          <p className="text-nb-muted mb-4">
            {t(
              'The project detail page you are looking for is unavailable or has been moved.',
              'Halaman detail project yang Anda cari tidak tersedia atau telah dipindahkan.'
            )}
          </p>
          <Link to="/" className="btn btn-accent fw-bold" onClick={() => playClickSFX()}>
            {t('Back to Showcase', 'Kembali ke Showcase')}
          </Link>
        </div>
      </main>
    );
  }

  const prevProject = getLocalizedProject(
    projectsData[(currentIndex - 1 + projectsData.length) % projectsData.length],
    lang
  );
  const nextProject = getLocalizedProject(
    projectsData[(currentIndex + 1) % projectsData.length],
    lang
  );

  const surfaceBg = isDark ? '#121212' : '#ffffff';
  const borderHairline = isDark ? 'rgba(255,255,255,0.12)' : 'rgba(17,17,17,0.14)';
  const subtleBorder = isDark ? 'rgba(255,255,255,0.1)' : 'rgba(17,17,17,0.11)';
  const cardShadow = 'none';

  return (
    <main
      style={{
        minHeight: '100vh',
        paddingTop: '108px',
        paddingBottom: '96px',
        backgroundColor: 'var(--nb-bg)'
      }}
    >
      <div key={slug} className="container" style={{ maxWidth: '1060px' }}>
        {/* Back Breadcrumb Row */}
        <MotionDiv
          initial={skipMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: skipMotion ? 0 : 0.35 }}
          className="d-flex flex-wrap align-items-center justify-content-between gap-3 mb-4"
        >
        </MotionDiv>

        {/* Project Hero Header */}
        <MotionDiv
          initial={skipMotion ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: skipMotion ? 0 : 0.45 }}
          className="mb-4 mb-md-5"
        >
          <div className="d-flex flex-wrap align-items-center gap-2 mb-3">
            <span
              style={{
                background: 'transparent',
                color: 'var(--nb-dark)',
                border: `1px solid ${borderHairline}`,
                borderRadius: '2px',
                padding: '3px 10px',
                fontSize: '0.7rem',
                fontWeight: 500,
                letterSpacing: '0.1em',
                textTransform: 'uppercase'
              }}
            >
              {project.category}
            </span>
            <span
              style={{
                color: 'var(--nb-text-muted)',
                fontSize: '0.84rem',
                fontWeight: 600
              }}
            >
              {project.year} · {project.role}
            </span>
          </div>

          <div className="d-flex flex-column flex-lg-row align-items-lg-end justify-content-between gap-3">
            <div>
              <h1
                className="fw-bold text-nb-dark mb-2"
                style={{
                  fontSize: 'clamp(1.85rem, 4vw, 2.85rem)',
                  letterSpacing: '-0.03em'
                }}
              >
                {project.title}
              </h1>
              <p
                className="text-nb-muted mb-0"
                style={{ maxWidth: '720px', fontSize: '1.05rem', lineHeight: 1.65 }}
              >
                {project.shortDesc}
              </p>
            </div>

            {project.link ? (
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => playClickSFX()}
                className="btn btn-accent px-4 py-2 flex-shrink-0"
                style={{ borderRadius: '2px' }}
              >
                {t('Visit Website', 'Kunjungi Website')}{' '}
                <i className="fas fa-arrow-up-right-from-square ms-2" />
              </a>
            ) : (
              <span
                className="px-3 py-2 flex-shrink-0"
                style={{
                  background: 'transparent',
                  color: 'var(--nb-text-muted)',
                  border: `1px solid ${subtleBorder}`,
                  borderRadius: '2px',
                  fontSize: '0.78rem',
                  letterSpacing: '0.06em',
                  textTransform: 'uppercase'
                }}
              >
                <i className="fas fa-lock me-2" aria-hidden="true" />
                {t('Internal Institutional System', 'Sistem Internal Institusi')}
              </span>
            )}
          </div>
        </MotionDiv>

        {/* Full Website Preview Frame */}
        <MotionDiv
          initial={skipMotion ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: skipMotion ? 0 : 0.5, delay: skipMotion ? 0 : 0.08 }}
          className="mb-5 overflow-hidden"
          style={{
            background: surfaceBg,
            border: `1px solid ${borderHairline}`,
            boxShadow: cardShadow,
            borderRadius: '3px'
          }}
        >
          <img
            src={project.image}
            alt={`${project.title} — ${project.category} full website preview by DHIVA`}
            fetchPriority="high"
            decoding="async"
            style={{ width: '100%', height: 'auto', display: 'block' }}
          />
        </MotionDiv>

        {/* Description & Highlights Grid */}
        <MotionDiv
          initial={skipMotion ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: skipMotion ? 0 : 0.45, delay: skipMotion ? 0 : 0.14 }}
          className="row g-4 mb-5"
        >
          <div className="col-lg-7">
            <div
              className="p-4 h-100"
              style={{
                background: surfaceBg,
                border: `1px solid ${subtleBorder}`,
                borderRadius: '3px'
              }}
            >
              <h2 className="h5 fw-bold text-nb-dark mb-3">
                {t('About the Project', 'Tentang Project')}
              </h2>
              <p
                className="text-nb-muted mb-4"
                style={{ lineHeight: 1.75, fontSize: '0.98rem' }}
              >
                {project.fullDesc}
              </p>

              <h3 className="h6 fw-bold text-nb-dark mb-3">
                {t('Key Highlights & Features', 'Highlight & Fitur Utama')}
              </h3>
              <ul className="list-unstyled mb-0 d-flex flex-column gap-2">
                {project.highlights.map((item) => (
                  <li
                    key={item}
                    className="d-flex align-items-start gap-2 text-nb-dark"
                    style={{ fontSize: '0.94rem', lineHeight: 1.55 }}
                  >
                    <i
                      className="fas fa-check text-accent mt-1"
                      style={{ fontSize: '0.82rem', flexShrink: 0 }}
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="col-lg-5">
            <div
              className="p-4 h-100 d-flex flex-column justify-content-between gap-4"
              style={{
                background: surfaceBg,
                border: `1px solid ${subtleBorder}`,
                borderRadius: '3px'
              }}
            >
              <div>
                <h2 className="h5 fw-bold text-nb-dark mb-3">
                  {t('Tech Stack', 'Teknologi yang Digunakan')}
                </h2>
                <div className="d-flex flex-wrap gap-2 mb-4">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      style={{
                        background: 'transparent',
                        color: 'var(--nb-dark)',
                        border: `1px solid ${subtleBorder}`,
                        borderRadius: '2px',
                        padding: '4px 10px',
                        fontSize: '0.78rem',
                        fontWeight: 500
                      }}
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div
                  className="pt-3"
                  style={{ borderTop: `1px solid ${subtleBorder}` }}
                >
                  <div className="d-flex justify-content-between py-1">
                    <span className="text-nb-muted small">{t('Category', 'Kategori')}</span>
                    <span className="text-nb-dark small fw-semibold">{project.category}</span>
                  </div>
                  <div className="d-flex justify-content-between py-1">
                    <span className="text-nb-muted small">{t('Role', 'Peran')}</span>
                    <span className="text-nb-dark small fw-semibold">{project.role}</span>
                  </div>
                  <div className="d-flex justify-content-between py-1">
                    <span className="text-nb-muted small">{t('Year', 'Tahun')}</span>
                    <span className="text-nb-dark small fw-semibold">{project.year}</span>
                  </div>
                </div>
              </div>

              <Link
                to="/home#contact"
                onClick={() => playClickSFX()}
                className="btn btn-outline-accent w-100 py-2"
                style={{ borderRadius: '2px' }}
              >
                {t('Discuss a Similar Project', 'Diskusi Project Serupa')}{' '}
                <i className="fas fa-paper-plane ms-2" />
              </Link>
            </div>
          </div>
        </MotionDiv>

        {/* Next / Previous Project Switcher */}
        <div
          className="pt-4 d-flex flex-column flex-sm-row justify-content-between gap-3"
          style={{ borderTop: `1px solid ${subtleBorder}` }}
        >
          <Link
            to={`/project/${prevProject.slug}`}
            data-project-nav="prev"
            onClick={() => playClickSFX()}
            className="text-decoration-none p-3 flex-grow-1"
            style={{
              background: surfaceBg,
              border: `1px solid ${subtleBorder}`,
              borderRadius: '3px'
            }}
          >
            <div className="text-nb-muted small mb-1">
              <i className="fas fa-arrow-left me-2" />
              {t('Previous Project', 'Project Sebelumnya')}
            </div>
            <div className="fw-bold text-nb-dark">{prevProject.title}</div>
          </Link>

          <Link
            to={`/project/${nextProject.slug}`}
            data-project-nav="next"
            onClick={() => playClickSFX()}
            className="text-decoration-none p-3 flex-grow-1 text-sm-end"
            style={{
              background: surfaceBg,
              border: `1px solid ${subtleBorder}`,
              borderRadius: '3px'
            }}
          >
            <div className="text-nb-muted small mb-1">
              {t('Next Project', 'Project Berikutnya')}
              <i className="fas fa-arrow-right ms-2" />
            </div>
            <div className="fw-bold text-nb-dark">{nextProject.title}</div>
          </Link>
        </div>
      </div>
    </main>
  );
};

export default ProjectDetail;
