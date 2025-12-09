'use client';

import React, { useState, useEffect, MouseEvent } from 'react';

type ProjectType = 'client' | 'collaboration' | 'self' | 'academic';

interface Project {
  title: string;
  description: string;
  tech: string[];
  image: string;
  link: string;
  icon: string;
}

interface Service {
  icon: string;
  title: string;
  description: string;
}

interface ContactItem {
  icon: string;
  text: string;
  brand?: boolean;
}

const Portfolio: React.FC = () => {
  const [activeTab, setActiveTab] = useState<ProjectType>('client');
  const [isScrolled, setIsScrolled] = useState<boolean>(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const smoothScrollTo = (e: MouseEvent<HTMLAnchorElement>, targetId: string): void => {
    e.preventDefault();
    const element = document.querySelector(targetId);
    if (element) {
      element.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }
  };

  const projects: Record<ProjectType, Project[]> = {
    client: [
      {
        title: "Wash Max Laundry Order System",
        description: "An online system for scheduling laundry pickups, selecting services, and tracking orders. Includes user login, order history, and admin dashboard.",
        tech: ["HTML", "CSS", "JavaScript", "PHP", "MySQL"],
        image: "/images/washmax.jpg",
        link: "#",
        icon: "fas fa-soap"
      },
      {
        title: "Tara-Vels Travel Landing Page",
        description: "A responsive landing page for a travel agency, featuring destination highlights, customer testimonials, and an inquiry form designed to boost engagement.",
        tech: ["HTML", "CSS", "JavaScript"],
        image: "/images/taravels.jpg",
        link: "#",
        icon: "fas fa-plane"
      },
      {
        title: "Geto Web Gadget Ordering System",
        description: "A simple e-commerce platform for browsing gadgets, adding items to cart, and placing orders. Includes admin features for managing products and orders.",
        tech: ["Bootstrap", "JavaScript", "React.js", "MySQL"],
        image: "/images/geto.jpg",
        link: "#",
        icon: "fas fa-mobile-alt"
      }
    ],
    collaboration: [],
    self: [],
    academic: []
  };

  const services: Service[] = [
    { icon: "fas fa-code", title: "Custom Website Development", description: "I build modern, responsive websites for businesses and portfolios." },
    { icon: "fas fa-wrench", title: "Website Maintenance", description: "Ensure your website stays fast, secure, and fully functional." },
    { icon: "fas fa-chart-line", title: "SEO Optimization", description: "Boost visibility with SEO-friendly structure and performance." },
    { icon: "fas fa-shopping-cart", title: "E-commerce Solutions", description: "Developing online stores with seamless checkout experiences." },
    { icon: "fas fa-pen-nib", title: "Portfolio Design", description: "Showcase your work with stunning, interactive portfolios." },
    { icon: "fas fa-bullhorn", title: "Landing Page Creation", description: "High-converting landing pages for your marketing campaigns." }
  ];

  const techStack: string[] = [
    "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg",
    "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg",
    "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg",
    "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg",
    "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg",
    "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/bootstrap/bootstrap-original.svg",
    "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/php/php-original.svg",
    "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg"
  ];

  const contactItems: ContactItem[] = [
    { icon: 'phone', text: '+63-910-420-1060' },
    { icon: 'envelope', text: 'jameskarlbasallote@gmail.com' },
    { icon: 'whatsapp', text: '+63-950-502-7743', brand: true }
  ];

  const tabLabels: Record<ProjectType, string> = {
    client: 'Client Project',
    collaboration: 'Collaboration',
    self: 'Self-Initiated',
    academic: 'Academic'
  };

  return (
    <div className="min-h-screen bg-white">
      <style jsx global>{`
        @import url('https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/css/all.min.css');
        
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }

        body {
          font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
          scroll-behavior: smooth;
        }

        .hero-section {
          background-image: url('https://img.freepik.com/premium-photo/overhead-shot-workspace-with-laptop_67155-6458.jpg');
          background-size: cover;
          background-position: center;
          position: relative;
          min-height: 100vh;
        }

        .hero-overlay {
          position: absolute;
          inset: 0;
          background-color: rgba(22, 43, 43, 0.85);
        }

        .nav {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          z-index: 1000;
          transition: all 0.3s ease;
        }

        .nav-glass {
          background: rgba(255, 255, 255, 0.15);
          backdrop-filter: blur(15px);
          padding: 0.4rem 2rem;
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .logo {
          font-size: 2rem;
          font-weight: bold;
          color: #2dd4bf;
          text-decoration: none;
        }

        .nav-links {
          display: flex;
          gap: 2rem;
          list-style: none;
        }

        .nav-link {
          color: #0ba188;
          text-decoration: none;
          padding: 8px 16px;
          border-radius: 50px;
          transition: all 0.3s ease;
        }

        .nav-link:hover {
          color: #00fff2;
          text-shadow: 0 0 5px #00fff2, 0 0 10px #00fff2;
        }

        .contact-btn {
          border: 1px solid #037e6a;
          padding: 0.5rem 1rem;
          border-radius: 50px;
        }

        .contact-btn:hover {
          background-color: rgba(45, 212, 191, 0.1);
        }

        .typing {
          color: #0ba188;
          font-size: 1.8rem;
          font-weight: 600;
          white-space: nowrap;
          overflow: hidden;
          border-right: 3px solid #0ba188;
          width: fit-content;
          animation: typing 4s steps(24) infinite, blink 0.6s step-end infinite;
        }

        @keyframes typing {
          0%, 100% { width: 0; }
          40%, 60% { width: 24ch; }
        }

        @keyframes blink {
          50% { border-color: transparent; }
        }

        @keyframes pulse {
          0%, 100% { opacity: 0.4; filter: blur(25px); }
          50% { opacity: 0.8; filter: blur(35px); }
        }

        .profile-glow {
          position: absolute;
          inset: 2px;
          background-color: #0ba188;
          border-radius: 50%;
          filter: blur(25px);
          opacity: 0.3;
          animation: pulse 3s ease-in-out infinite;
        }

        .profile-photo {
          position: relative;
          width: 420px;
          height: 420px;
          border-radius: 50%;
          border: 35px solid #037e6a;
          overflow: hidden;
          box-shadow: 0 20px 60px rgba(0, 0, 0, 0.5);
          background-color: #1a2d2d;
        }

        .profile-photo img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .gradient-bg-1 {
          background: linear-gradient(180deg, #142424 2%, #ffffff 52%, #101e21 95%);
        }

        .gradient-bg-2 {
          background: linear-gradient(180deg, #101e21 14%, #ffffff 100%);
        }

        .gradient-bg-3 {
          background: linear-gradient(180deg, #000000 0%, #023F30 45%, #000000 91%);
        }

        .tab-active {
          background: #0a7373 !important;
          color: #fff !important;
          box-shadow: 0 4px 15px rgba(10, 115, 115, 0.3);
        }

        .project-img img {
          filter: blur(6px);
          transition: filter 0.5s ease;
        }

        .project-card:hover .project-img img {
          filter: blur(0);
        }

        .project-card {
          transition: all 0.4s ease;
          position: relative;
        }

        .project-card:hover {
          transform: translateY(-12px) scale(1.02);
          box-shadow: 0 20px 40px rgba(0, 0, 0, 0.4) !important;
        }

        .project-icon {
          position: absolute;
          top: 1rem;
          right: 1rem;
          width: 50px;
          height: 50px;
          background: #037e6a;
          border-radius: 10px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          font-size: 1.5rem;
          z-index: 2;
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
        }

        .view-button {
          position: absolute;
          top: 1rem;
          left: 1rem;
          background: #0ba188;
          color: white;
          border: none;
          padding: 0.5rem 1.2rem;
          border-radius: 4px;
          font-weight: 600;
          font-size: 0.9rem;
          cursor: pointer;
          transition: all 0.3s ease;
          z-index: 2;
          display: flex;
          align-items: center;
          gap: 0.5rem;
          box-shadow: 0 4px 8px rgba(0, 0, 0, 0.3);
        }

        .view-button:hover {
          background: #00fff2;
          color: #142424;
          transform: translateY(-2px);
          box-shadow: 0 6px 15px rgba(0, 255, 242, 0.4);
        }

        .service-card {
          background: rgba(255, 255, 255, 0.15);
          backdrop-filter: blur(15px);
          border: 2px solid #ffffff;
          transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
          position: relative;
          text-align: center;
          padding: 2rem 1.5rem;
          border-radius: 12px;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          min-height: 220px;
        }

        .service-card:hover {
          transform: translateY(-12px) scale(1.05);
          box-shadow: 0 15px 35px rgba(255, 255, 255, 0.3);
          border-color: #0ba188;
        }

        .service-icon {
          width: 70px;
          height: 70px;
          border-radius: 50%;
          background: #037e6a;
          display: flex;
          align-items: center;
          justify-content: center;
          margin: 0 auto 1rem;
          color: white;
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
          font-size: 1.8rem;
        }

        .tech-grid img {
          transition: all 0.3s ease;
        }

        .tech-grid img:hover {
          transform: scale(1.15) rotate(5deg);
          box-shadow: 0 8px 16px rgba(10, 115, 115, 0.3);
        }

        .social-link {
          transition: all 0.3s ease;
        }

        .social-link:hover {
          transform: scale(1.2) rotate(5deg);
          box-shadow: 0 5px 15px rgba(10, 115, 115, 0.4);
        }

        .footer-icon {
          transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
        }

        .footer-icon:hover {
          transform: translateY(-8px) scale(1.1) rotate(10deg);
          box-shadow: 0 10px 25px rgba(11, 161, 136, 0.5);
        }

        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }

        @media (max-width: 768px) {
          .nav-links { display: none; }
          .profile-photo { width: 300px; height: 300px; }
        }
      `}</style>

      {/* Navigation */}
      <nav className="nav">
        <div className="nav-glass">
          <a href="#" className="logo" onClick={(e) => smoothScrollTo(e, '#home')}>JamesDev</a>
          <ul className="nav-links">
            <li><a href="#home" className="nav-link" onClick={(e) => smoothScrollTo(e, '#home')}>HOME</a></li>
            <li><a href="#about" className="nav-link" onClick={(e) => smoothScrollTo(e, '#about')}>ABOUT ME</a></li>
            <li><a href="#portfolio" className="nav-link" onClick={(e) => smoothScrollTo(e, '#portfolio')}>PORTFOLIO</a></li>
            <li><a href="#services" className="nav-link" onClick={(e) => smoothScrollTo(e, '#services')}>SERVICES</a></li>
            <li><a href="#contact" className="nav-link contact-btn" onClick={(e) => smoothScrollTo(e, '#contact')}>CONTACT ME</a></li>
          </ul>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="hero-section">
        <div className="hero-overlay"></div>
        <div style={{ position: 'relative', zIndex: 10, minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '6rem 2rem 2rem' }}>
          <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '3rem', alignItems: 'center' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              <h1 style={{ fontSize: '3.5rem', fontWeight: 'bold', lineHeight: 1.2, color: '#e8f2f2' }}>
                Hi, I'm James Karl Franca
              </h1>
              <h2 className="typing">Freelance Web Developer</h2>
              <p style={{ fontSize: '1.125rem', color: '#a3b8b8', maxWidth: '550px', lineHeight: 1.8, textAlign: 'justify' }}>
                Creative freelance web developer who loves turning cool ideas into real, working websites. Clean code, solid design, and smooth user experiences - that's what I'm about.
              </p>
              <div style={{ display: 'flex', gap: '1rem', paddingTop: '1rem', flexWrap: 'wrap' }}>
                <a href="#contact" onClick={(e) => smoothScrollTo(e, '#contact')} style={{ padding: '0.75rem 2rem', borderRadius: '0.375rem', fontSize: '1rem', fontWeight: 600, textDecoration: 'none', backgroundColor: '#037e6a', color: '#0f2e2e', transition: 'all 0.3s ease', cursor: 'pointer' }}>
                  Reach Out
                </a>
                <a href="#portfolio" onClick={(e) => smoothScrollTo(e, '#portfolio')} style={{ padding: '0.75rem 2rem', borderRadius: '0.375rem', fontSize: '1rem', fontWeight: 600, textDecoration: 'none', backgroundColor: 'transparent', color: '#e8f2f2', border: '1px solid rgba(232, 242, 242, 0.2)', transition: 'all 0.3s ease', cursor: 'pointer' }}>
                  View More
                </a>
              </div>
            </div>
            <div style={{ display: 'flex', justifyContent: 'center' }}>
              <div style={{ position: 'relative', width: '420px', height: '420px' }}>
                <div className="profile-glow"></div>
                <div className="profile-photo">
                  <img src="/images/Profile.png" alt="Profile" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="gradient-bg-1" style={{ padding: '5rem 2rem' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '4rem', alignItems: 'center' }}>
          <div style={{ display: 'flex', justifyContent: 'center' }}>
            <img 
              src="/images/Aboutprofile.png" 
              alt="James Karl Franca"
              style={{ width: '100%', maxWidth: '400px', aspectRatio: '3/4', objectFit: 'cover', borderRadius: '12px', filter: 'grayscale(100%)', boxShadow: '0 10px 25px rgba(0, 0, 0, 0.4)' }}
            />
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            <h2 style={{ fontSize: '2.5rem', fontWeight: 'bold', lineHeight: 1.3 }}>I'm a Freelance Web Developer based in Philippines</h2>
            <p style={{ color: '#374151', lineHeight: 1.8, textAlign: 'justify' }}>
              I love helping businesses bring their ideas to life online – whether it's building a brand-new site, improving an existing one, or optimizing for better performance. I'm especially interested in combining technical skills with creative design to build meaningful digital experiences.
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <div><strong>Name:</strong> James Karl Franca</div>
              <div style={{ color: '#0a7373', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <i className="fas fa-location-dot"></i>
                <span>Camarinesur, Philippines</span>
              </div>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <span style={{ fontWeight: 600 }}>Follow me on:</span>
              <div style={{ display: 'flex', gap: '0.75rem' }}>
                {/* LinkedIn */}
                <a 
                  href="https://www.linkedin.com/in/YOUR-USERNAME" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="social-link" 
                  style={{ 
                    width: '40px', 
                    height: '40px', 
                    background: 'rgba(10, 115, 115, 0.1)', 
                    borderRadius: '50%', 
                    display: 'flex', 
                    alignItems: 'center', 
                    justifyContent: 'center', 
                    color: '#0a7373', 
                    textDecoration: 'none' 
                  }}
                >
                  <i className="fab fa-linkedin-in"></i>
                </a>
                
                {/* Facebook */}
                <a 
                  href="https://www.facebook.com/james.karl.franca" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="social-link" 
                  style={{ 
                    width: '40px', 
                    height: '40px', 
                    background: 'rgba(10, 115, 115, 0.1)', 
                    borderRadius: '50%', 
                    display: 'flex', 
                    alignItems: 'center', 
                    justifyContent: 'center', 
                    color: '#0a7373', 
                    textDecoration: 'none' 
                  }}
                >
                  <i className="fab fa-facebook-f"></i>
                </a>
                
                {/* Instagram */}
                <a 
                  href="https://www.instagram.com/karlitomorin" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="social-link" 
                  style={{ 
                    width: '40px', 
                    height: '40px', 
                    background: 'rgba(10, 115, 115, 0.1)', 
                    borderRadius: '50%', 
                    display: 'flex', 
                    alignItems: 'center', 
                    justifyContent: 'center', 
                    color: '#0a7373', 
                    textDecoration: 'none' 
                  }}
                >
                  <i className="fab fa-instagram"></i>
                </a>
                
                {/* GitHub (optional) */}
                <a 
                  href="https://github.com/Satuski-karzu" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="social-link" 
                  style={{ 
                    width: '40px', 
                    height: '40px', 
                    background: 'rgba(10, 115, 115, 0.1)', 
                    borderRadius: '50%', 
                    display: 'flex', 
                    alignItems: 'center', 
                    justifyContent: 'center', 
                    color: '#0a7373', 
                    textDecoration: 'none' 
                  }}
                >
                  <i className="fab fa-github"></i>
                </a>
              </div>
            </div>
            <div style={{ paddingTop: '1.5rem' }}>
              <h3 style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#0a7373', marginBottom: '1rem' }}>Tech Stack</h3>
              <div className="tech-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '0.75rem', maxWidth: '400px' }}>
                {techStack.map((src, i) => (
                  <img key={i} src={src} alt="Tech" style={{ width: '70px', height: '70px', padding: '10px', background: 'rgba(55, 65, 81, 0.5)', borderRadius: '8px' }} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Portfolio Section */}
      <section id="portfolio" className="gradient-bg-2" style={{ padding: '5rem 2rem' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '3rem' }}>
            <div style={{ display: 'flex', gap: '1rem', backgroundColor: '#d9d9d9', padding: '0.75rem', borderRadius: '999px', boxShadow: '0 4px 15px rgba(0, 0, 0, 0.2)', flexWrap: 'wrap' }}>
              {(Object.keys(tabLabels) as ProjectType[]).map((tab) => (
                <button 
                  key={tab}
                  onClick={() => setActiveTab(tab)} 
                  style={{ padding: '0.6rem 1.8rem', borderRadius: '30px', fontWeight: 600, border: 'none', cursor: 'pointer', transition: 'all 0.3s ease' }}
                  className={activeTab === tab ? 'tab-active' : ''}
                >
                  {tabLabels[tab]}
                </button>
              ))}
            </div>
          </div>

          <div style={{ minHeight: '400px' }}>
            {projects[activeTab].length > 0 ? (
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
                {projects[activeTab].map((project, i) => (
                  <div key={i} className="project-card" style={{ backgroundColor: '#037e6a', borderRadius: '12px', overflow: 'hidden', boxShadow: '0 4px 12px rgba(0, 0, 0, 0.25)', position: 'relative' }}>
                    <div className="project-img" style={{ height: '180px', overflow: 'hidden', position: 'relative' }}>
                      <img src={project.image} alt={project.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                      <button className="view-button" onClick={() => window.open(project.link, '_blank')}>
                        <i className="fas fa-external-link-alt"></i> View
                      </button>
                      <div className="project-icon">
                        <i className={project.icon}></i>
                      </div>
                    </div>
                    <div style={{ padding: '1.5rem', color: 'white' }}>
                      <h3 style={{ textAlign: 'center', fontSize: '1.25rem', fontWeight: 600, marginBottom: '1rem' }}>{project.title}</h3>
                      <p style={{ fontSize: '0.9rem', textAlign: 'justify', marginBottom: '1rem' }}>{project.description}</p>
                      <h4 style={{ fontSize: '0.95rem', fontWeight: 600, marginBottom: '0.5rem' }}>Tech Stack:</h4>
                      <ul style={{ listStyle: 'disc', paddingLeft: '2rem', fontSize: '0.9rem' }}>
                        {project.tech.map((tech, j) => (
                          <li key={j}>{tech}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p style={{ textAlign: 'center', padding: '4rem 2rem', color: '#9ca3af', fontStyle: 'italic' }}>No {tabLabels[activeTab]} projects yet.</p>
            )}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="gradient-bg-3" style={{ padding: '6rem 2rem' }}>
        <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem' }}>
            {services.map((service, i) => (
              <div 
                key={i} 
                className="service-card"
                style={{ color: 'white' }}
              >
                <div className="service-icon">
                  <i className={service.icon}></i>
                </div>
                <h3 style={{ fontSize: '1rem', fontWeight: 600, marginBottom: '0.5rem', textAlign: 'center' }}>{service.title}</h3>
                <p style={{ color: 'white', fontSize: '0.875rem', textAlign: 'center' }}>
                  {service.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" style={{ background: 'black', padding: '5rem 2rem' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '5rem', alignItems: 'center' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            <div style={{ backgroundColor: '#007f67', color: 'white', padding: '12px 25px', display: 'inline-block', fontWeight: 'bold', letterSpacing: '1px', borderRadius: '4px', width: 'fit-content' }}>
              REACH ME OUT
            </div>
            <p style={{ fontSize: '1.15rem', lineHeight: 1.6, color: 'white', maxWidth: '400px', textAlign: 'justify' }}>
              Feel free to <strong>contact me</strong> with<br />
              any inquires or questions!
            </p>
            <p style={{ fontStyle: 'italic', color: '#0ba188' }}>"Got a project in mind? Let's make it happen."</p>
          </div>
          <div style={{ position: 'relative' }}>
            <div style={{ position: 'absolute', top: '25px', right: '-20px', width: '100%', height: '350px', backgroundColor: '#d9d9d9', zIndex: 0 }}></div>
            <div style={{ position: 'relative', zIndex: 1, backgroundColor: 'white', padding: '2.5rem 3rem', boxShadow: '0 6px 20px rgba(0, 0, 0, 0.2)' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                  <input type="text" placeholder="First Name" style={{ width: '100%', padding: '12px', border: 'none', backgroundColor: '#d9d9d9', fontSize: '1rem', borderRadius: '4px' }} />
                  <input type="text" placeholder="Last Name" style={{ width: '100%', padding: '12px', border: 'none', backgroundColor: '#d9d9d9', fontSize: '1rem', borderRadius: '4px' }} />
                </div>
                <input type="email" placeholder="Email" style={{ width: '100%', padding: '12px', border: 'none', backgroundColor: '#d9d9d9', fontSize: '1rem', borderRadius: '4px' }} />
                <textarea placeholder="Your message..." rows={5 as number} style={{ width: '100%', padding: '12px', border: 'none', backgroundColor: '#d9d9d9', fontSize: '1rem', borderRadius: '4px', resize: 'none', fontFamily: 'inherit' }}></textarea>
                <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                  <button onClick={() => alert('Message sent!')} style={{ padding: '10px 24px', border: 'none', backgroundColor: '#007f67', color: 'white', fontWeight: 600, cursor: 'pointer', borderRadius: '4px' }}>
                    Send
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer style={{ backgroundColor: '#007f67', padding: '3rem 2rem 2rem' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'flex', justifyContent: 'center', gap: '6rem', flexWrap: 'wrap' }}>
          {contactItems.map((item, i) => (
            <div key={i} style={{ textAlign: 'center' }}>
              <div className="footer-icon" style={{ width: '70px', height: '70px', backgroundColor: '#d9d9d9', color: 'black', display: 'flex', justifyContent: 'center', alignItems: 'center', borderRadius: '50%', fontSize: '24px', margin: '-70px auto 1rem', boxShadow: '0 4px 10px rgba(0, 0, 0, 0.15)', cursor: 'pointer' }}>
                <i className={`fa${item.brand ? 'b' : 's'} fa-${item.icon}`}></i>
              </div>
              <p style={{ margin: 0, fontWeight: 600, fontSize: '0.9rem', color: 'white' }}>{item.text}</p>
            </div>
          ))}
        </div>
      </footer>
    </div>
  );
};

export default Portfolio;