// Name: Muhimmul Ulya - Portfolio
// Theme: Brutalist Design System
// Date: May 2026
// Version: 1.1.0 (Mobile Optimized)

import React, { useState, useEffect, useRef, useMemo, useCallback, memo } from 'react';

// ==========================================
// TRANSLATIONS DATA
// ==========================================
const translations = {
  en: {
    nav: { about: 'ABOUT', skills: 'SKILLS', experience: 'EXPERIENCE', education: 'EDUCATION', projects: 'PROJECTS', contact: 'CONTACT' },
    hero: { tagline: 'Copywriter and social media specialist turning complex insights into clear, engaging content. Specializing in Web3, crypto analysis, and digital journalism.', viewWork: 'VIEW WORK ↓', contact: 'CONTACT →' },
    about: { title: 'ABOUT ME', desc1: 'Copywriter and social media specialist with over 2 years of experience managing platforms such as Instagram, TikTok, Telegram, X, and Facebook.', desc2: 'I specialize in cryptocurrency market analysis and global geopolitical trends. I also have a journalism background, writing for leading Indonesian online media covering business, investment, and entertainment.', locLabel: 'Location:', emailLabel: 'Email:', expLabel: 'Experience:', expValue: '2+ Years' },
    skills: { title: 'SKILLS & EXPERTISE' },
    experience: { title: 'PROFESSIONAL EXPERIENCE', items: [
        { id: 'exp1', company: '@Appss Telegram | Web 3', role: 'Social Media Manager & Business Development', year: '2025 - 2026', desc: 'Managed social media and business development for Telegram mini app @appss. Grew an Indonesian TikTok account and successfully established partnerships with more than 5 developers.' },
        { id: 'exp2', company: 'Viva.co.id & Pojoksatu.id', role: 'Journalist & Copywriter', year: '2024 - 2025', desc: 'Covered diverse topics including business, investment, and entertainment (film, music, and gaming). Authored widely-read articles turning complex topics into accessible content for massive audiences.' },
        { id: 'exp3', company: 'Nextage Power | Community', role: 'Digital Creative', year: '2024 - 2025', desc: 'Acted as a digital creative for a major Indonesian political community. Handled comprehensive planning, content creation, and strategy for Instagram.' }
    ]},
    education: { title: 'EDUCATION', items: [
        { id: 'edu1', company: 'SMK PGRI 2 Kediri', role: 'Senior High School', year: '2019 - 2022', desc: 'Focused on building foundational skills, discipline, and hands-on learning experiences during senior high school years.' },
        { id: 'edu2', company: 'SMPN 4 Kediri', role: 'Junior High School', year: '2016 - 2019', desc: 'Developed core academic knowledge, teamwork, and curiosity as a strong base for further education' }
    ]},
    projects: { title: 'SELECTED PROJECTS', viewBtn: 'READ MORE ↗', items: [
        { id: 'proj1', name: 'Business & Finance Journalism', desc: 'Authored in-depth investment guides and financial analysis for Pojoksatu.id. Topics ranged from mutual fund strategies to beginner investment safety tips.', tech: ['Copywriting', 'Financial Analysis', 'Journalism'] },
        { id: 'proj2', name: 'Tech & Entertainment Reporting', desc: 'Wrote engaging pieces for Viva.co.id and Pojoksatu.id covering the latest in gaming, blockbuster movies (Avatar, Demon Slayer), and pop culture.', tech: ['Content Strategy', 'Tech News', 'Pop Culture'] },
        { id: 'proj3', name: 'Web3 Community Growth', desc: 'Led the digital growth strategy for a Web3 Telegram mini app, successfully driving TikTok engagement and establishing developer partnerships.', tech: ['Web 3', 'Crypto', 'Social Media Management'] }
    ]},
    contact: { title: 'LET\'S WORK TOGETHER', desc: 'Open for freelance, part time and full-time roles. Let’s build something impactful together.', socialsLabel: 'FIND ME ON:', footer: 'built with love.' }
  },
  id: {
    nav: { about: 'TENTANG', skills: 'KEAHLIAN', experience: 'PENGALAMAN', education: 'PENDIDIKAN', projects: 'PROYEK', contact: 'KONTAK' },
    hero: { tagline: 'Copywriter dan spesialis media sosial yang mengubah wawasan kompleks menjadi konten yang jelas dan menarik. Spesialisasi di Web3, analisis kripto, dan jurnalisme digital.', viewWork: 'LIHAT KARYA ↓', contact: 'HUBUNGI SAYA →' },
    about: { title: 'TENTANG SAYA', desc1: 'Halo, saya Ulya dari Kediri. Sejak 2024, saya berkarier sebagai Content Writer dan jurnalis. Saya berpengalaman menulis artikel dengan berbagai topik, mulai dari bisnis, investasi, teknologi, hingga musik, film, dan game.', desc2: 'Karya saya telah dipublikasikan di media online terkemuka Indonesia seperti Viva.co.id, Kompasiana, dan Pojoksatu.id. Saya juga memiliki keahlian dalam manajemen komunitas Telegram dan analisis tren geopolitik.', locLabel: 'Lokasi:', emailLabel: 'Email:', expLabel: 'Pengalaman:', expValue: '2+ Tahun' },
    skills: { title: 'KEAHLIAN & FOKUS' },
    experience: { title: 'PENGALAMAN KERJA', items: [
        { id: 'exp1', company: '@Appss Telegram | Web 3', role: 'Social Media Manager & Business Development', year: '2025 - 2026', desc: 'Mengelola media sosial dan pengembangan bisnis untuk mini app Telegram @appss. Mengembangkan akun TikTok Indonesia hingga lebih dari 40K penayangan dan mengamankan > 5 kemitraan developer.' },
        { id: 'exp2', company: 'Viva.co.id & Pojoksatu.id', role: 'Journalist & Copywriter', year: '2024 - 2025', desc: 'Meliput berbagai topik termasuk bisnis, investasi, dan hiburan (film, musik, game). Menulis artikel yang banyak dibaca, menyederhanakan topik kompleks untuk audiens yang luas.' },
        { id: 'exp3', company: 'Nextage Power | Community', role: 'Digital Creative', year: '2024 - 2025', desc: 'Bertindak sebagai kreator digital untuk salah satu komunitas politik di Indonesia. Menangani perencanaan, pembuatan, dan pengunggahan konten strategis ke Instagram.' }
    ]},
    education: { title: 'RIWAYAT PENDIDIKAN', items: [
        { id: 'edu1', company: 'SMK PGRI 2 Kediri', role: 'Sekolah Menengah Kejuruan', year: '2019 - 2022', desc: 'Menyelesaikan pendidikan menengah atas kejuruan.' },
        { id: 'edu2', company: 'SMPN 4 Kediri', role: 'Sekolah Menengah Pertama', year: '2016 - 2019', desc: 'Menyelesaikan pendidikan menengah pertama.' }
    ]},
    projects: { title: 'PROYEK PILIHAN', viewBtn: 'BACA SELENGKAPNYA ↗', items: [
        { id: 'proj1', name: 'Business & Finance Journalism', desc: 'Menulis panduan investasi mendalam dan analisis keuangan untuk Pojoksatu.id. Topik berkisar dari strategi reksa dana hingga tips keamanan investasi pemula.', tech: ['Copywriting', 'Financial Analysis', 'Journalism'] },
        { id: 'proj2', name: 'Tech & Entertainment Reporting', desc: 'Menulis artikel menarik untuk Viva.co.id dan Pojoksatu.id yang meliput berita terbaru di dunia game, film blockbuster (Avatar, Demon Slayer), dan budaya pop.', tech: ['Content Strategy', 'Tech News', 'Pop Culture'] },
        { id: 'proj3', name: 'Web3 Community Growth', desc: 'Memimpin strategi pertumbuhan digital untuk Web3 Telegram mini app, sukses mendorong interaksi TikTok dan membangun kemitraan developer.', tech: ['Web 3', 'Crypto', 'Social Media Management'] }
    ]},
    contact: { title: 'MARI BEKERJA SAMA', desc: 'Tersedia untuk peluang freelance, peran penuh waktu, atau sekadar obrolan santai tentang kripto dan strategi konten.', socialsLabel: 'TEMUKAN SAYA DI:', footer: 'dibangun dengan kejujuran brutal.' }
  }
};

const UNTRANSLATED = {
  name: 'MUHIMMUL ULYA',
  title: 'CONTENT WRITER & SOCIAL MEDIA SPECIALIST',
  email: 'muhimmululya@gmail.com',
  phone: '+62 856-4967-0649',
  location: 'Kediri, Indonesia',
  socials: [
    { name: 'Telegram', link: 't.me/ilyabtr' },
    { name: 'Instagram/TikTok', link: '@itsmeilyaa' }
  ],
  skills: [
    'Copywriting', 'Content Strategy', 'Social Media Management',
    'Web 3 & Crypto', 'Cryptocurrency Analysis', 'Geopolitical Analysis',
    'Journalism', 'Graphic Design', 'Business Development', 'Telegram Mini Apps'
  ]
};

// ==========================================
// CSS STYLES (BRUTALIST SYSTEM - MOBILE OPTIMIZED)
// ==========================================
const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Space+Mono:wght@400;700&family=IBM+Plex+Mono:wght@400;500&display=swap');

  :root {
    --black: #000000;
    --white: #FFFFFF;
    --yellow: #FFE500;
    --red: #FF2D00;
    --gray-light: #F0F0F0;
    --gray-mid: #888888;
    
    --font-head: 'Space Mono', monospace;
    --font-body: 'IBM Plex Mono', monospace;
    
    --border-thick: 3px solid var(--black);
    --shadow-solid: 5px 5px 0 var(--black);
    --shadow-heavy: 8px 8px 0 var(--black);
  }

  * { box-sizing: border-box; margin: 0; padding: 0; }
  html { scroll-behavior: smooth; }
  body {
    font-family: var(--font-body); color: var(--black);
    background-color: var(--white); line-height: 1.6;
    overflow-x: hidden; cursor: default;
  }
  ::selection { background: var(--yellow); color: var(--black); }

  /* UTILITIES */
  .container { max-width: 1200px; margin: 0 auto; padding: 0 24px; }

  .section { 
    padding-top: 100px; 
    padding-bottom: 100px; 
    border-bottom: var(--border-thick); 
  }

  .title-brutal {
    font-family: var(--font-head); font-size: clamp(1.8rem, 5vw, 4rem);
    font-weight: 700; text-transform: uppercase; margin-bottom: 40px;
    letter-spacing: -1px; display: inline-block;
    background: var(--black); color: var(--white); padding: 4px 16px;
  }

  .btn {
    font-family: var(--font-head); font-size: 1rem; font-weight: 700;
    background: var(--white); color: var(--black); border: var(--border-thick);
    padding: 12px 24px; cursor: pointer; text-transform: uppercase;
    text-decoration: none; display: inline-flex; align-items: center; justify-content: center;
    box-shadow: var(--shadow-solid); transition: transform 0.1s ease, box-shadow 0.1s ease;
  }
  .btn:hover { transform: translate(3px, 3px); box-shadow: 2px 2px 0 var(--black); background: var(--yellow); }

  /* TRANSITIONS */
  .fade-wrapper { transition: opacity 0.15s ease; }
  .fade-out { opacity: 0; }
  .fade-in { opacity: 1; }

  /* SCROLL REVEAL */
  .reveal { opacity: 0; transform: translateY(40px); transition: opacity 0.6s ease, transform 0.6s ease; will-change: transform, opacity; }
  .reveal.visible { opacity: 1; transform: translateY(0); }

  /* NAVBAR */
  .navbar {
    position: fixed; top: 0; left: 0; width: 100%; height: 70px;
    background: var(--white); border-bottom: var(--border-thick);
    z-index: 100; display: flex; align-items: center;
  }
  .nav-container { display: flex; justify-content: space-between; align-items: center; width: 100%; }
  .nav-logo { font-family: var(--font-head); font-weight: 700; font-size: 1.2rem; text-decoration: none; color: var(--black); background: var(--yellow); padding: 4px 8px; border: 2px solid var(--black); }
  .nav-links { display: flex; gap: 24px; list-style: none; }
  .nav-links a { text-decoration: none; color: var(--black); font-family: var(--font-head); font-weight: 700; font-size: 0.9rem; }
  .nav-links a:hover { background: var(--black); color: var(--yellow); }
  
  .lang-toggle { display: flex; border: var(--border-thick); }
  .lang-btn { border: none; background: var(--white); font-family: var(--font-head); font-weight: 700; padding: 4px 12px; cursor: pointer; outline: none; }
  .lang-btn.active { background: var(--black); color: var(--yellow); }

  /* HERO */
  .hero {
    min-height: 100vh; padding-top: 100px; display: flex; flex-direction: column;
    justify-content: center; position: relative; border-bottom: var(--border-thick); overflow: hidden;
  }
  .hero-name { font-family: var(--font-head); font-size: clamp(40px, 9vw, 130px); font-weight: 700; line-height: 1; letter-spacing: -2px; margin-bottom: 24px; position: relative; display: inline-block; word-break: break-word; }
  .hero-role { font-family: var(--font-head); font-weight: 700; background: var(--yellow); border: var(--border-thick); padding: 8px 16px; display: inline-block; font-size: clamp(0.9rem, 2vw, 1.5rem); margin-bottom: 24px; box-shadow: 4px 4px 0 var(--black); }
  .hero-desc { max-width: 600px; font-size: clamp(1rem, 2vw, 1.1rem); margin-bottom: 40px; }
  .hero-btns { display: flex; gap: 16px; flex-wrap: wrap; }

  /* GLITCH */
  @keyframes glitch {
    0%, 100% { transform: translate(0); clip-path: none; }
    20% { transform: translate(-3px, 1px); clip-path: inset(30% 0 50% 0); color: var(--red); }
    40% { transform: translate(3px, -1px); clip-path: inset(60% 0 10% 0); }
    60% { transform: translate(-2px, 2px); clip-path: inset(10% 0 70% 0); color: var(--yellow); }
    80% { transform: translate(2px, -2px); clip-path: none; }
  }
  .glitch-active { animation: glitch 0.6s cubic-bezier(0.25, 0.46, 0.45, 0.94) both; }

  /* CURSOR FOLLOWER */
  .cursor-follower {
    position: fixed; top: 0; left: 0; width: 40px; height: 40px;
    border: 3px solid var(--black); background: rgba(255, 229, 0, 0.3);
    border-radius: 50%; pointer-events: none; z-index: 9999;
    will-change: transform, opacity; mix-blend-mode: multiply; transition: opacity 0.2s ease;
  }

  /* MARQUEE */
  .marquee-container { width: 100%; border-top: var(--border-thick); background: var(--black); color: var(--yellow); padding: 12px 0; overflow: hidden; display: flex; white-space: nowrap; position: absolute; bottom: 0; left: 0; }
  .marquee-content { display: flex; animation: marquee 20s linear infinite; font-family: var(--font-head); font-weight: 700; font-size: 1.2rem; }
  .marquee-content:hover { animation-play-state: paused; }
  .marquee-item { margin: 0 24px; }
  @keyframes marquee { 0% { transform: translateX(0); } 100% { transform: translateX(-50%); } }

  /* ABOUT */
  .about-grid { display: grid; grid-template-columns: 300px 1fr; gap: 60px; align-items: start; }
  .about-photo { width: 100%; border: var(--border-thick); box-shadow: var(--shadow-heavy); background: var(--yellow); display: flex; align-items: center; justify-content: center; overflow: hidden; }
  .about-photo img { width: 100%; height: auto; display: block; object-fit: cover;}
  .about-text p { font-size: 1.1rem; margin-bottom: 24px; }
  .about-data { display: grid; grid-template-columns: auto 1fr; gap: 12px 24px; margin-top: 40px; font-family: var(--font-head); border-top: 2px solid var(--black); padding-top: 24px; word-break: break-word; }
  .data-label { font-weight: 700; }

  /* SKILLS */
  .skills-container { display: flex; flex-wrap: wrap; gap: 12px; }
  .skill-tag { border: var(--border-thick); padding: 10px 20px; font-family: var(--font-head); font-weight: 700; font-size: 1rem; box-shadow: 4px 4px 0 var(--black); transition: background 0.2s, color 0.2s, transform 0.4s ease, opacity 0.4s ease; opacity: 0; transform: translateY(20px); }
  .skill-tag.visible { opacity: 1; transform: translateY(0); }
  .skill-tag:hover { background: var(--black); color: var(--white); }

  /* EXPERIENCE & TIMELINE */
  .timeline { position: relative; padding-left: 32px; }
  .timeline-line { position: absolute; top: 0; left: 0; width: 4px; height: 100%; background: var(--black); transform-origin: top; transform: scaleY(0); transition: transform 1.2s ease-in-out; }
  .timeline.visible .timeline-line { transform: scaleY(1); }
  .timeline-item { position: relative; margin-bottom: 40px; border: var(--border-thick); padding: 24px; background: var(--white); box-shadow: var(--shadow-solid); transition: background 0.3s ease; }
  .timeline-item:hover { background: var(--yellow); }
  .timeline-dot { position: absolute; left: -40px; top: 24px; width: 16px; height: 16px; background: var(--white); border: 3px solid var(--black); border-radius: 50%; z-index: 2; }
  .timeline-year { font-family: var(--font-head); font-weight: 700; background: var(--black); color: var(--white); display: inline-block; padding: 4px 8px; margin-bottom: 12px; font-size: 0.9rem;}
  .timeline-role { font-family: var(--font-head); font-size: clamp(1.2rem, 3vw, 1.5rem); font-weight: 700; margin-bottom: 8px; line-height: 1.2; }
  .timeline-company { font-weight: 500; margin-bottom: 16px; text-transform: uppercase; font-size: 0.95rem; }

  /* PROJECTS */
  .projects-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(280px, 1fr)); gap: 32px; contain: layout; }
  .project-card { border: var(--border-thick); background: var(--white); padding: 24px; box-shadow: var(--shadow-heavy); display: flex; flex-direction: column; transform-style: preserve-3d; transition: transform 0.15s ease-out; will-change: transform; }
  .project-name { font-family: var(--font-head); font-size: 1.4rem; font-weight: 700; margin-bottom: 16px; border-bottom: 2px solid var(--black); padding-bottom: 16px; line-height: 1.2;}
  .project-desc { flex-grow: 1; margin-bottom: 24px; }
  .project-tech { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 24px; }
  .tech-tag { font-size: 0.8rem; font-family: var(--font-head); background: var(--gray-light); border: 1px solid var(--black); padding: 4px 8px; }

  /* CONTACT */
  .contact-section { background: var(--black); color: var(--white); padding: 100px 0; }
  .contact-section .title-brutal { background: var(--yellow); color: var(--black); }
  .contact-email { font-family: var(--font-head); font-size: clamp(1.5rem, 5vw, 4rem); color: var(--white); text-decoration: none; display: inline-block; margin: 30px 0; border-bottom: 4px solid var(--yellow); transition: color 0.2s; word-break: break-all; }
  .contact-email:hover { color: var(--yellow); }
  .social-links { display: flex; gap: 16px; margin-top: 24px; flex-wrap: wrap; }
  .social-links a { color: var(--white); font-family: var(--font-head); font-size: 1rem; text-decoration: none; border: 2px solid var(--white); padding: 8px 16px; transition: background 0.2s, color 0.2s; text-align: center; }
  .social-links a:hover { background: var(--yellow); color: var(--black); border-color: var(--yellow); }

  /* FOOTER */
  .footer { border-top: var(--border-thick); padding: 24px 0; text-align: center; font-family: var(--font-head); font-weight: 700; background: var(--white); font-size: 0.9rem; }

  /* MOBILE MENU */
  .mobile-menu-btn { display: none; font-family: var(--font-head); font-weight: 700; background: var(--black); color: var(--white); border: 2px solid var(--black); padding: 6px 12px; cursor: pointer; box-shadow: 3px 3px 0 var(--yellow); }
  .mobile-menu-btn:active { transform: translate(2px, 2px); box-shadow: 1px 1px 0 var(--yellow); }
  .mobile-nav { display: none; flex-direction: column; background: var(--white); position: absolute; top: 70px; left: 0; width: 100%; border-bottom: var(--border-thick); padding: 24px; gap: 16px; z-index: 99; box-shadow: 0 10px 0 var(--black); }
  .mobile-nav.open { display: flex; animation: slideDown 0.2s ease-out forwards; }
  .mobile-nav a { font-family: var(--font-head); font-weight: 700; color: var(--black); text-decoration: none; font-size: 1.2rem; border-bottom: 2px solid var(--black); padding-bottom: 8px; }
  
  @keyframes slideDown { from { opacity: 0; transform: translateY(-10px); } to { opacity: 1; transform: translateY(0); } }

  /* RESPONSIVE OPTIMIZATION */
  @media (max-width: 768px) {
    /* Gunakan satuan vw (viewport width) atau px yang lebih besar agar lebih lega di HP */
    .container { padding: 0 24px; } 
    .section { padding-top: 60px; padding-bottom: 60px; }
    .nav-links { display: none; }
    .mobile-menu-btn { display: block; }
    
    .hero { padding-top: 80px; }
    .hero-btns { flex-direction: column; width: 100%; }
    .hero-btns .btn { width: 100%; }

    .about-grid { grid-template-columns: 1fr; gap: 32px; }
    .about-photo { max-width: 280px; margin: 0 auto; }
    /* Memberikan jarak ekstra pada list data About */
    .about-data { grid-template-columns: 1fr; gap: 8px; margin-top: 32px; padding-top: 16px; }
    .data-label { margin-top: 12px; }

    .cursor-follower { display: none; }
    
    .timeline { padding-left: 20px; }
    .timeline-dot { left: -26px; width: 12px; height: 12px; top: 26px; } 
    .timeline-item { padding: 16px; }
    
    .projects-grid { grid-template-columns: 1fr; }
    .project-card { padding: 20px; }
    
    .contact-section { padding: 60px 0; }
    .social-links { flex-direction: column; }
    .social-links a { width: 100%; }
  }
`;

// ==========================================
// REUSABLE COMPONENTS (Memoized)
// ==========================================

const SkillTag = memo(({ skill, index }) => {
  const ref = useRef(null);
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setTimeout(() => {
          if (ref.current) ref.current.classList.add('visible');
        }, index * 60);
        observer.disconnect();
      }
    }, { threshold: 0.1 });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [index]);

  return <div ref={ref} className="skill-tag">{skill}</div>;
});

const ProjectCard = memo(({ project, viewBtnText }) => {
  const cardRef = useRef(null);
  const tiltRaf = useRef(null);

  const handleMouseMove = useCallback((e) => {
    // Disable 3D tilt on mobile for better performance & UX
    if (window.matchMedia("(max-width: 768px)").matches) return;
    if (!cardRef.current || tiltRaf.current) return;
    
    tiltRaf.current = requestAnimationFrame(() => {
      const rect = cardRef.current.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      cardRef.current.style.transform = `perspective(600px) rotateX(${-y * 8}deg) rotateY(${x * 8}deg)`;
      tiltRaf.current = null;
    });
  }, []);

  const handleMouseLeave = useCallback(() => {
    if (cardRef.current) {
      cardRef.current.style.transform = 'perspective(600px) rotateX(0deg) rotateY(0deg)';
      cardRef.current.style.transition = 'transform 0.3s ease';
      setTimeout(() => {
        if (cardRef.current) cardRef.current.style.transition = 'transform 0.15s ease-out';
      }, 300);
    }
  }, []);

  return (
    <div 
      ref={cardRef} 
      className="project-card reveal"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <div className="project-name">{project.name}</div>
      <div className="project-desc">{project.desc}</div>
      <div className="project-tech">
        {project.tech.map((t, i) => <span key={i} className="tech-tag">{t}</span>)}
      </div>
      <a href="#contact" className="btn" style={{textAlign: 'center'}}>{viewBtnText}</a>
    </div>
  );
});

const ExperienceItem = memo(({ item }) => (
  <div className="timeline-item reveal">
    <div className="timeline-dot"></div>
    <div className="timeline-year">{item.year}</div>
    <div className="timeline-role">{item.role}</div>
    <div className="timeline-company">{item.company}</div>
    <div className="timeline-desc">{item.desc}</div>
  </div>
));

// ==========================================
// MAIN APP COMPONENT
// ==========================================
export default function PortfolioApp() {
  const [lang, setLang] = useState('en');
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const cursorRef = useRef(null);

  const t = useMemo(() => translations[lang], [lang]);

  const handleLangToggle = useCallback((newLang) => {
    if (newLang === lang) return;
    setIsTransitioning(true);
    setTimeout(() => {
      setLang(newLang);
      setIsTransitioning(false);
    }, 150);
  }, [lang]);

  useEffect(() => {
    if (window.matchMedia("(max-width: 768px)").matches) return;

    let currentX = 0, currentY = 0, targetX = 0, targetY = 0;
    let rafId;

    const onMouseMove = (e) => { targetX = e.clientX; targetY = e.clientY; };
    const onMouseLeave = () => { if (cursorRef.current) cursorRef.current.style.opacity = '0'; };
    const onMouseEnter = () => { if (cursorRef.current) cursorRef.current.style.opacity = '1'; };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    document.addEventListener('mouseleave', onMouseLeave);
    document.addEventListener('mouseenter', onMouseEnter);

    const animate = () => {
      currentX += (targetX - currentX) * 0.12;
      currentY += (targetY - currentY) * 0.12;
      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate(${currentX - 20}px, ${currentY - 20}px)`;
      }
      rafId = requestAnimationFrame(animate);
    };
    animate();

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseleave', onMouseLeave);
      document.removeEventListener('mouseenter', onMouseEnter);
      cancelAnimationFrame(rafId);
    };
  }, []);

  useEffect(() => {
    const glitchInterval = setInterval(() => {
      const el = document.getElementById('hero-name');
      if (el) {
        el.classList.add('glitch-active');
        setTimeout(() => el.classList.remove('glitch-active'), 600);
      }
    }, 4000);
    return () => clearInterval(glitchInterval);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });

    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
    
    const timelineObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if(entry.isIntersecting) {
          entry.target.classList.add('visible');
          timelineObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.2 });
    
    document.querySelectorAll('.timeline').forEach(timeline => {
      if(timeline) timelineObserver.observe(timeline);
    });

    return () => { observer.disconnect(); timelineObserver.disconnect(); };
  }, []);

  const marqueeItems = [...UNTRANSLATED.skills, ...UNTRANSLATED.skills];

  return (
    <>
      <style>{styles}</style>
      
      <div ref={cursorRef} className="cursor-follower"></div>

      {/* NAVBAR */}
      <nav className="navbar">
        <div className="container nav-container fade-wrapper" style={{opacity: isTransitioning ? 0 : 1}}>
          <a href="#" className="nav-logo">ULYA_</a>
          
          <ul className="nav-links">
            <li><a href="#about">{t.nav.about}</a></li>
            <li><a href="#skills">{t.nav.skills}</a></li>
            <li><a href="#experience">{t.nav.experience}</a></li>
            <li><a href="#education">{t.nav.education}</a></li>
            <li><a href="#projects">{t.nav.projects}</a></li>
            <li><a href="#contact">{t.nav.contact}</a></li>
          </ul>

          <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
            <div className="lang-toggle">
              <button className={`lang-btn ${lang === 'en' ? 'active' : ''}`} onClick={() => handleLangToggle('en')}>EN</button>
              <button className={`lang-btn ${lang === 'id' ? 'active' : ''}`} onClick={() => handleLangToggle('id')}>ID</button>
            </div>
            
            <button className="mobile-menu-btn" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
              {isMobileMenuOpen ? 'CLOSE' : 'MENU'}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Nav */}
        <div className={`mobile-nav ${isMobileMenuOpen ? 'open' : ''}`}>
          <a href="#about" onClick={() => setIsMobileMenuOpen(false)}>{t.nav.about}</a>
          <a href="#skills" onClick={() => setIsMobileMenuOpen(false)}>{t.nav.skills}</a>
          <a href="#experience" onClick={() => setIsMobileMenuOpen(false)}>{t.nav.experience}</a>
          <a href="#education" onClick={() => setIsMobileMenuOpen(false)}>{t.nav.education}</a>
          <a href="#projects" onClick={() => setIsMobileMenuOpen(false)}>{t.nav.projects}</a>
          <a href="#contact" onClick={() => setIsMobileMenuOpen(false)}>{t.nav.contact}</a>
        </div>
      </nav>

      <main className={`fade-wrapper ${isTransitioning ? 'fade-out' : 'fade-in'}`}>
        
        {/* HERO */}
        <section className="hero">
          <div className="container">
            <h1 id="hero-name" className="hero-name">{UNTRANSLATED.name}</h1>
            <br />
            <div className="hero-role">{UNTRANSLATED.title}</div>
            <p className="hero-desc">{t.hero.tagline}</p>
            <div className="hero-btns">
              <a href="#projects" className="btn">{t.hero.viewWork}</a>
              <a href="#contact" className="btn">{t.hero.contact}</a>
            </div>
          </div>
          
          <div className="marquee-container">
            <div className="marquee-content">
              {marqueeItems.map((skill, i) => (
                <span key={i} className="marquee-item">{skill} ★</span>
              ))}
            </div>
          </div>
        </section>

        {/* ABOUT ME */}
        <section id="about" className="section container">
          <h2 className="title-brutal reveal">{t.about.title}</h2>
          <div className="about-grid">
            <div className="about-photo reveal">
              <img src="/profile.jpg" alt="Foto Muhimmul Ulya" />
            </div>
            <div className="about-text reveal">
              <p>{t.about.desc1}</p>
              <p>{t.about.desc2}</p>
              
              <div className="about-data">
                <div className="data-label">{t.about.locLabel}</div>
                <div>{UNTRANSLATED.location}</div>
                
                <div className="data-label">{t.about.emailLabel}</div>
                <div>{UNTRANSLATED.email}</div>
                
                <div className="data-label">{t.about.expLabel}</div>
                <div>{t.about.expValue}</div>
              </div>
            </div>
          </div>
        </section>

        {/* SKILLS */}
        <section id="skills" className="section container">
          <h2 className="title-brutal reveal">{t.skills.title}</h2>
          <div className="skills-container">
            {UNTRANSLATED.skills.map((skill, index) => (
              <SkillTag key={index} skill={skill} index={index} />
            ))}
          </div>
        </section>

        {/* EXPERIENCE */}
        <section id="experience" className="section container">
          <h2 className="title-brutal reveal">{t.experience.title}</h2>
          <div className="timeline">
            <div className="timeline-line"></div>
            {t.experience.items.map((item) => (
              <ExperienceItem key={item.id} item={item} />
            ))}
          </div>
        </section>

        {/* EDUCATION */}
        <section id="education" className="section container">
          <h2 className="title-brutal reveal">{t.education.title}</h2>
          <div className="timeline">
            <div className="timeline-line"></div>
            {t.education.items.map((item) => (
              <ExperienceItem key={item.id} item={item} />
            ))}
          </div>
        </section>

        {/* PROJECTS */}
        <section id="projects" className="section container">
          <h2 className="title-brutal reveal">{t.projects.title}</h2>
          <div className="projects-grid">
            {t.projects.items.map((project) => (
              <ProjectCard key={project.id} project={project} viewBtnText={t.projects.viewBtn} />
            ))}
          </div>
        </section>

        {/* CONTACT */}
        <section id="contact" className="contact-section">
          <div className="container reveal">
            <h2 className="title-brutal">{t.contact.title}</h2>
            <p style={{fontSize: '1.1rem', maxWidth: '600px'}}>{t.contact.desc}</p>
            
            <a href={`mailto:${UNTRANSLATED.email}`} className="contact-email">
              {UNTRANSLATED.email}
            </a>

            <div>
              <div style={{fontFamily: 'var(--font-head)', fontWeight: 700, marginBottom: '8px'}}>
                {t.contact.socialsLabel}
              </div>
              <div className="social-links">
                {UNTRANSLATED.socials.map((s, i) => (
                  <a key={i} href={`https://${s.link}`} target="_blank" rel="noopener noreferrer">
                    {s.name}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </section>

      </main>

      {/* FOOTER */}
      <footer className="footer fade-wrapper" style={{opacity: isTransitioning ? 0 : 1}}>
        <div className="container">
          {UNTRANSLATED.name} © {new Date().getFullYear()} | {t.contact.footer}
        </div>
      </footer>
    </>
  );
}