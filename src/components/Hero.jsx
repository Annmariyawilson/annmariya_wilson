import React from 'react';
import { MapPin, Mail, Download, Clock } from 'lucide-react';
import { GitHubIcon, LinkedInIcon } from './Icons';
import { personalInfo } from '../data/portfolioData';

const Hero = () => {
  return (
    <section className="hero-section editorial-hero" id="hero">
      <div className="container">
        
        <div className="editorial-layout">
          <div className="editorial-content">
            <h1 className="editorial-title">
              Full&nbsp;Stack <br />
              <span className="serif-italic-accent">Developer.</span>
            </h1>

            <p className="editorial-subtitle">
              I'm <strong>{personalInfo.name}</strong>, a Full Stack &amp; AI Application Developer with <strong>3 years of experience</strong> building scalable web applications, SaaS platforms, and AI-powered digital experiences.
            </p>

            <div className="hero-availability-row">
              <span className="hero-meta-pill">
                <MapPin size={14} /> {personalInfo.location}
              </span>
              <span className="hero-meta-pill">
                <Clock size={14} /> {personalInfo.visaStatus} &bull; {personalInfo.availability}
              </span>
            </div>

            <div className="editorial-tech-list">
              React &nbsp;&mdash;&nbsp; Next.js &nbsp;&mdash;&nbsp; Angular &nbsp;&mdash;&nbsp; Node.js &nbsp;&mdash;&nbsp; Express &nbsp;&mdash;&nbsp; MongoDB &nbsp;&mdash;&nbsp; PostgreSQL &nbsp;&mdash;&nbsp; Supabase &nbsp;&mdash;&nbsp; LLMs &amp; RAG
            </div>

            <div className="editorial-actions">
              <a href="/assets/hero/Annmariya-Wilson-Resume.pdf" download="Annmariya-Wilson-Resume.pdf" className="btn btn-sage">
                <Download size={18} /> Download
              </a>

              <div className="editorial-social-links">
                <a href={personalInfo.github} target="_blank" rel="noreferrer" className="hero-social-btn" aria-label="GitHub">
                  <GitHubIcon size={20} />
                </a>
                <a href={personalInfo.linkedin} target="_blank" rel="noreferrer" className="hero-social-btn" aria-label="LinkedIn">
                  <LinkedInIcon size={20} />
                </a>
                <a href={`mailto:${personalInfo.email}`} className="hero-social-btn" aria-label="Email">
                  <Mail size={20} />
                </a>
              </div>
            </div>
          </div>
          
          <div className="editorial-image-container">
            <div className="hero-image-wrapper">
              <div className="hero-animated-bg-shape shape-1"></div>
              <div className="hero-animated-bg-shape shape-2"></div>
              <div className="dots-pattern top-left"></div>
              <img src="/assets/hero/annmariya-wilsom-profile-img.png" alt="Annmariya Wilson" className="hero-profile-image" fetchpriority="high" decoding="sync" />
              <div className="corner-accent top-left"></div>
              <div className="corner-accent bottom-right"></div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default Hero;
