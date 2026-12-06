import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Sparkles, ExternalLink, ChevronLeft, ChevronRight, Award, X } from 'lucide-react';
import { education, certifications, badgesAndCertificates } from '../data/portfolioData';
import SectionHeader from './SectionHeader';

const getCardStep = () => (typeof window !== 'undefined' && window.innerWidth <= 767 ? 184 : 230);

const Education = () => {
  const carouselRef = useRef(null);
  const isPausedRef = useRef(false);
  const pauseUntilRef = useRef(0);
  const manualRemainingRef = useRef(0);
  const activeCredentialRef = useRef(null);
  const activeIndexRef = useRef(0);
  const [activeCredential, setActiveCredential] = useState(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const totalItems = badgesAndCertificates?.length || 0;
  const carouselItems = totalItems > 0
    ? [...badgesAndCertificates, ...badgesAndCertificates]
    : [];

  useEffect(() => {
    activeCredentialRef.current = activeCredential;
  }, [activeCredential]);

  const syncActiveIndex = (scrollLeft) => {
    if (totalItems <= 0) return;
    const step = getCardStep();
    const idx = Math.round(scrollLeft / step) % totalItems;
    const normalized = idx < 0 ? idx + totalItems : idx;
    if (normalized !== activeIndexRef.current) {
      activeIndexRef.current = normalized;
      setActiveIndex(normalized);
    }
  };

  useEffect(() => {
    const track = carouselRef.current;
    if (!track || totalItems <= 1) return;

    const prefersReducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    let rafId;
    let lastTime = performance.now();
    let carry = 0;
    const speedPxPerSec = 42;

    const step = (now) => {
      const dt = Math.min((now - lastTime) / 1000, 0.1);
      lastTime = now;

      const halfWidth = track.scrollWidth / 2;

      if (halfWidth > 0) {
        if (Math.abs(manualRemainingRef.current) > 0.5) {
          const move = manualRemainingRef.current * Math.min(1, dt * 14);
          manualRemainingRef.current -= move;
          let nextLeft = track.scrollLeft + move;
          if (nextLeft < 0) nextLeft += halfWidth;
          if (nextLeft >= halfWidth) nextLeft -= halfWidth;
          track.scrollLeft = nextLeft;
          syncActiveIndex(nextLeft);
        } else {
          manualRemainingRef.current = 0;
          if (
            !prefersReducedMotion &&
            !isPausedRef.current &&
            !activeCredentialRef.current &&
            now >= pauseUntilRef.current
          ) {
            carry += speedPxPerSec * dt;
            if (carry >= 1) {
              const px = Math.floor(carry);
              carry -= px;
              let nextLeft = track.scrollLeft + px;
              if (nextLeft >= halfWidth) nextLeft -= halfWidth;
              track.scrollLeft = nextLeft;
              syncActiveIndex(nextLeft);
            }
          }
        }
      }

      rafId = window.requestAnimationFrame(step);
    };

    rafId = window.requestAnimationFrame(step);
    return () => window.cancelAnimationFrame(rafId);
  }, [totalItems]);

  const scrollByDelta = (delta) => {
    const track = carouselRef.current;
    if (!track) return;

    pauseUntilRef.current = performance.now() + 1400;

    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
      const halfWidth = track.scrollWidth / 2;
      if (halfWidth > 0) {
        let nextLeft = track.scrollLeft + delta;
        if (nextLeft < 0) nextLeft += halfWidth;
        if (nextLeft >= halfWidth) nextLeft -= halfWidth;
        track.scrollLeft = nextLeft;
        syncActiveIndex(nextLeft);
      }
      return;
    }

    manualRemainingRef.current += delta;
  };

  const scrollCarousel = (direction) => {
    const step = getCardStep();
    scrollByDelta(direction === 'next' ? step : -step);
  };

  const jumpToSlide = (targetIndex) => {
    const track = carouselRef.current;
    if (!track || totalItems <= 0) return;
    const step = getCardStep();
    const halfWidth = track.scrollWidth / 2;
    const currentPos = halfWidth > 0 ? track.scrollLeft % halfWidth : track.scrollLeft;
    const targetPos = targetIndex * step;
    let delta = targetPos - currentPos;
    if (halfWidth > 0 && Math.abs(delta) > halfWidth / 2) {
      delta += delta > 0 ? -halfWidth : halfWidth;
    }
    scrollByDelta(delta);
  };

  return (
    <>
      <section className="section" id="education">
        <div className="container">
          <SectionHeader 
            title="Education" 
            subtitle="My academic foundation that supports my development career."
            alignment="left"
            tag="Academic Background"
            Icon={Sparkles}
            className="fade-up"
          />

          <div className="fade-up" style={{ maxWidth: '800px', margin: '0' }}>
            {education.map((edu, idx) => (
              <div key={idx} style={{ 
                marginBottom: idx !== education.length - 1 ? '3rem' : 0, 
                position: 'relative',
                paddingLeft: '2rem',
                borderLeft: '2px solid var(--accent-primary)'
              }}>
                <div style={{
                  position: 'absolute',
                  left: '-6px',
                  top: '8px',
                  width: '10px',
                  height: '10px',
                  borderRadius: '50%',
                  background: 'var(--accent-primary)'
                }} />
                <h4 style={{ fontSize: '1.6rem', color: 'var(--text-primary)', marginBottom: '0.5rem', fontFamily: 'var(--font-serif)', lineHeight: '1.3' }}>{edu.degree}</h4>
                <div style={{ color: 'var(--text-primary)', fontWeight: '500', marginBottom: '0.5rem', fontSize: '1.1rem' }}>{edu.institution}</div>
                <div style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '1.5rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>{edu.period} • {edu.location}</div>
                <p style={{ color: 'var(--text-secondary)', fontSize: '1.05rem', lineHeight: '1.7' }}>{edu.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {badgesAndCertificates && badgesAndCertificates.length > 0 && (
        <section className="section" id="badges-certificates" style={{ paddingTop: 0 }}>
          <div className="container">
            <div className="badges-carousel-header fade-up">
              <div className="badges-title-group">
                <Award size={20} color="var(--accent-primary)" />
                <h3 className="badges-section-heading">Badges &amp; Certificates</h3>
              </div>

              <div
                className="badges-nav-controls"
                onMouseEnter={() => { isPausedRef.current = true; }}
                onMouseLeave={() => { isPausedRef.current = false; }}
              >
                <button
                  type="button"
                  className="carousel-nav-btn"
                  onClick={() => scrollCarousel('prev')}
                  aria-label="Previous badges and certificates"
                >
                  <ChevronLeft size={18} />
                </button>
                <button
                  type="button"
                  className="carousel-nav-btn"
                  onClick={() => scrollCarousel('next')}
                  aria-label="Next badges and certificates"
                >
                  <ChevronRight size={18} />
                </button>
              </div>
            </div>

            <div className="badges-carousel-viewport fade-up">
              <div
                className="badges-carousel-track"
                ref={carouselRef}
                onMouseEnter={() => { isPausedRef.current = true; }}
                onMouseLeave={() => { isPausedRef.current = false; }}
                onTouchStart={() => { isPausedRef.current = true; }}
                onTouchEnd={() => {
                  isPausedRef.current = false;
                  pauseUntilRef.current = performance.now() + 1400;
                }}
                onScroll={(e) => syncActiveIndex(e.currentTarget.scrollLeft)}
              >
                {carouselItems.map((item, idx) => (
                  <article
                    key={`${item.id}-${idx}`}
                    className="badge-cert-card"
                    onClick={() => setActiveCredential(item)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setActiveCredential(item);
                      }
                    }}
                  >
                    <div className="badge-cert-img-wrap">
                      <img
                        src={item.image}
                        alt={item.title}
                        className="badge-cert-img"
                        loading="lazy"
                      />
                    </div>
                    <div className="badge-cert-body">
                      <span className="badge-cert-type">
                        {item.type}{item.year ? ` • ${item.year}` : ''}
                      </span>
                      <h4 className="badge-cert-title">{item.title}</h4>
                      <p className="badge-cert-issuer">{item.issuer}</p>
                    </div>
                  </article>
                ))}
              </div>
            </div>

            {totalItems > 1 && (
              <div className="badges-carousel-dots" role="tablist" aria-label="Badges and certificates pagination">
                {badgesAndCertificates.map((item, idx) => (
                  <button
                    key={item.id}
                    type="button"
                    className={`badges-carousel-dot ${activeIndex === idx ? 'active' : ''}`}
                    onClick={() => jumpToSlide(idx)}
                    aria-label={`View ${item.title}`}
                    aria-selected={activeIndex === idx}
                  />
                ))}
              </div>
            )}
          </div>
        </section>
      )}

      {certifications && certifications.length > 0 && (
        <section className="section" id="certifications" style={{ paddingTop: 0 }}>
          <div className="container">
            <SectionHeader 
              title="Certifications" 
              subtitle="Professional certifications and continuous learning."
              alignment="right"
              tag="Professional Growth"
              Icon={Sparkles}
              className="fade-up"
            />

            <div className="fade-up" style={{ maxWidth: '1000px', margin: '0' }}>
              {certifications.map((cert, idx) => (
                <div key={idx} className="cert-grid">
                  
                  {/* Left Side: Institute Meta & Actions */}
                  <div>
                    <div style={{ color: 'var(--text-primary)', fontWeight: '600', fontSize: '1.1rem', marginBottom: '0.3rem' }}>{cert.issuer}</div>
                    <div style={{ color: 'var(--text-muted)', fontSize: '0.85rem', marginBottom: '1.5rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>{cert.period} | {cert.location}</div>
                    
                    {cert.link && (
                      <a href={cert.link} target="_blank" rel="noreferrer" style={{ 
                        display: 'inline-flex', 
                        alignItems: 'center', 
                        gap: '0.5rem', 
                        padding: '0.6rem 1.2rem', 
                        fontSize: '0.75rem', 
                        fontWeight: '600', 
                        textTransform: 'uppercase', 
                        letterSpacing: '0.1em', 
                        color: 'var(--text-primary)', 
                        border: '1px solid var(--text-primary)', 
                        textDecoration: 'none',
                        borderRadius: '4px'
                      }} className="cert-btn-hover">
                        VIEW CERTIFICATE <ExternalLink size={14} />
                      </a>
                    )}
                  </div>

                  {/* Right Side: Course Details */}
                  <div>
                    <h4 style={{ fontSize: '1.6rem', color: 'var(--text-primary)', marginBottom: '0.8rem', fontFamily: 'var(--font-serif)', lineHeight: '1.3' }}>{cert.title}</h4>
                    <p style={{ color: 'var(--text-secondary)', fontSize: '1.05rem', lineHeight: '1.7', margin: 0 }}>{cert.description}</p>
                  </div>

                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {activeCredential && createPortal(
        <div
          className="modal-backdrop open"
          onClick={() => setActiveCredential(null)}
          role="dialog"
          aria-modal="true"
        >
          <div
            className="badge-modal-wrapper"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="modal-close"
              onClick={() => setActiveCredential(null)}
              aria-label="Close credential preview"
            >
              <X size={20} />
            </button>
            <div className="badge-modal-img-wrap">
              <img
                src={activeCredential.image}
                alt={activeCredential.title}
                className="badge-modal-img"
              />
            </div>
            <div className="badge-modal-meta">
              <span className="badge-cert-type">
                {activeCredential.type}{activeCredential.year ? ` • ${activeCredential.year}` : ''}
              </span>
              <h4 className="badge-modal-title">{activeCredential.title}</h4>
              <p className="badge-modal-issuer">{activeCredential.issuer}</p>
            </div>
          </div>
        </div>,
        document.body
      )}
    </>
  );
};

export default Education;
