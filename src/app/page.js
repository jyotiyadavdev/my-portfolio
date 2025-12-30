"use client";

import React, { useState, useEffect } from 'react';
import { Github, Linkedin, Mail, Phone, MapPin, Code, Server, Database, ChevronDown, Menu, X, ExternalLink } from 'lucide-react';

const Portfolio = () => {
  const [activeSection, setActiveSection] = useState('home');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const skills = {
    frontend: ['React.js', 'Next.js', 'JavaScript', 'HTML', 'Bootstrap', 'jQuery', 'Ajax'],
    backend: ['Laravel', 'PHP', 'Node.js', 'REST APIs', 'JWT', 'OAuth'],
    database: ['MySQL', 'PostgreSQL', 'MongoDB'],
    tools: ['Git', 'GitHub', 'WordPress', 'Stripe', 'Payment Gateways', 'MVC', 'Agile']
  };

  const projects = [
    {
      title: 'JDP - Electricals Management',
      tech: 'Next.js, JavaScript, REST APIs',
      description: 'Role-based web application for electricals domain with secure access control and business logic implementation.',
      highlights: ['Role-based access control', 'API integration', 'Protected routes', 'Authentication flow']
    },
    {
      title: 'Scanfluence',
      tech: 'WordPress, WooCommerce, REST APIs',
      description: 'Centralized platform for discount coupons and gift cards, bridging Shopify and WooCommerce ecosystems.',
      highlights: ['Custom WordPress plugin', 'Coupon validation logic', 'Secure API sync', 'Checkout integration']
    },
    {
      title: 'DTF Automation Platform',
      tech: 'Laravel, Python, Shopify',
      description: 'Automated gang sheet generation with Shopify integration and real-time image processing.',
      highlights: ['Shopify integration', 'Image processing', 'Real-time previews', 'Automation workflows']
    },
    {
      title: 'Petcare',
      tech: 'Laravel, Stripe, MySQL',
      description: 'Comprehensive pet care management system with order processing and inventory tracking.',
      highlights: ['Stripe payment integration', 'Database optimization', 'Order management', 'Inventory system']
    },
    {
      title: 'Go4Junk',
      tech: 'Laravel, Push Notifications',
      description: 'Junk removal management system with admin dashboard and dispatcher assignment features.',
      highlights: ['Admin dashboard', 'Dispatcher assignment', 'Push notifications', 'Real-time updates']
    }
  ];

  const experience = [
    {
      company: 'Base2Brand Infotech Pvt',
      role: 'Full Stack Developer',
      period: '05/2025 - Present',
      location: 'Mohali, Punjab',
      achievements: [
        'Developed full stack applications using React.js and Next.js with SEO optimization',
        'Built secure RESTful APIs using Node.js and Laravel',
        'Managed databases across MySQL, PostgreSQL, and MongoDB',
        'Implemented authentication and role-based access control'
      ]
    },
    {
      company: 'Shine Dezign Infonet Pvt Ltd',
      role: 'Laravel Developer',
      period: '04/2023 - 04/2025',
      location: 'Mohali, Punjab',
      achievements: [
        'Improved application performance by 30% through optimization',
        'Built and integrated RESTful APIs and payment gateways',
        'Designed optimized MySQL database schemas',
        'Implemented security best practices and middleware'
      ]
    }
  ];

  const scrollToSection = (sectionId) => {
    setActiveSection(sectionId);
    setIsMenuOpen(false);
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-gray-100">
      {/* Navigation */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-slate-900/95 backdrop-blur-sm shadow-lg' : 'bg-transparent'}`}>
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="text-xl font-bold bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
              JY
            </div>
            
            {/* Desktop Menu */}
            <div className="hidden md:flex space-x-8">
              {['home', 'about', 'skills', 'experience', 'projects', 'contact'].map((section) => (
                <button
                  key={section}
                  onClick={() => scrollToSection(section)}
                  className={`capitalize transition-colors ${activeSection === section ? 'text-cyan-400' : 'text-gray-300 hover:text-cyan-400'}`}
                >
                  {section}
                </button>
              ))}
            </div>

            {/* Mobile Menu Button */}
            <button className="md:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
              {isMenuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-slate-900 border-t border-slate-700">
            <div className="px-2 pt-2 pb-3 space-y-1">
              {['home', 'about', 'skills', 'experience', 'projects', 'contact'].map((section) => (
                <button
                  key={section}
                  onClick={() => scrollToSection(section)}
                  className="block w-full text-left px-3 py-2 capitalize text-gray-300 hover:text-cyan-400 hover:bg-slate-800 rounded"
                >
                  {section}
                </button>
              ))}
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section id="home" className="min-h-screen flex items-center justify-center px-4 pt-16">
        <div className="max-w-4xl mx-auto text-center">
          <div className="mb-8 animate-fade-in">
            <h1 className="text-5xl md:text-7xl font-bold mb-4 bg-gradient-to-r from-blue-400 via-cyan-400 to-teal-400 bg-clip-text text-transparent">
              Jyoti Yadav
            </h1>
            <p className="text-xl md:text-2xl text-gray-300 mb-6">
              Full Stack Developer | Laravel Specialist
            </p>
            <p className="text-lg text-gray-400 max-w-2xl mx-auto mb-8">
              3+ years crafting scalable web applications with Laravel, React, and Next.js. 
              Passionate about clean code and exceptional user experiences.
            </p>
          </div>
          
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            <a href="mailto:yadav230798jyoti@gmail.com" className="flex items-center gap-2 px-6 py-3 bg-cyan-600 hover:bg-cyan-700 rounded-lg transition-colors">
              <Mail size={20} />
              Get in Touch
            </a>
            <a href="https://www.linkedin.com/in/jyoti-yadav-a0071816b" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 px-6 py-3 bg-slate-700 hover:bg-slate-600 rounded-lg transition-colors">
              <Linkedin size={20} />
              LinkedIn
            </a>
          </div>

          <div className="animate-bounce">
            <ChevronDown size={32} className="mx-auto text-cyan-400" />
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold mb-8 text-center">About Me</h2>
          <div className="bg-slate-800/50 backdrop-blur rounded-xl p-8 border border-slate-700">
            <p className="text-gray-300 text-lg leading-relaxed mb-6">
              Results-driven Full Stack and Laravel Developer with 3+ years of experience designing and delivering 
              scalable, secure, and high-performance web applications. Expert in Laravel, PHP, MySQL, and modern 
              JavaScript frameworks, with proven strength in backend architecture, API integration, and database optimization.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="flex items-start gap-3">
                <MapPin className="text-cyan-400 mt-1" size={20} />
                <div>
                  <p className="font-semibold">Location</p>
                  <p className="text-gray-400">Mohali, Punjab</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Phone className="text-cyan-400 mt-1" size={20} />
                <div>
                  <p className="font-semibold">Phone</p>
                  <p className="text-gray-400">8219121882</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Mail className="text-cyan-400 mt-1" size={20} />
                <div>
                  <p className="font-semibold">Email</p>
                  <p className="text-gray-400 break-all">yadav230798jyoti@gmail.com</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-20 px-4 bg-slate-800/30">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold mb-12 text-center">Technical Skills</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-slate-800/50 backdrop-blur rounded-xl p-6 border border-slate-700 hover:border-cyan-500 transition-colors">
              <div className="flex items-center gap-3 mb-4">
                <Code className="text-cyan-400" size={24} />
                <h3 className="text-xl font-semibold">Frontend</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {skills.frontend.map((skill) => (
                  <span key={skill} className="px-3 py-1 bg-slate-700 rounded-full text-sm">
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            <div className="bg-slate-800/50 backdrop-blur rounded-xl p-6 border border-slate-700 hover:border-cyan-500 transition-colors">
              <div className="flex items-center gap-3 mb-4">
                <Server className="text-cyan-400" size={24} />
                <h3 className="text-xl font-semibold">Backend</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {skills.backend.map((skill) => (
                  <span key={skill} className="px-3 py-1 bg-slate-700 rounded-full text-sm">
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            <div className="bg-slate-800/50 backdrop-blur rounded-xl p-6 border border-slate-700 hover:border-cyan-500 transition-colors">
              <div className="flex items-center gap-3 mb-4">
                <Database className="text-cyan-400" size={24} />
                <h3 className="text-xl font-semibold">Database</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {skills.database.map((skill) => (
                  <span key={skill} className="px-3 py-1 bg-slate-700 rounded-full text-sm">
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            <div className="bg-slate-800/50 backdrop-blur rounded-xl p-6 border border-slate-700 hover:border-cyan-500 transition-colors">
              <div className="flex items-center gap-3 mb-4">
                <Github className="text-cyan-400" size={24} />
                <h3 className="text-xl font-semibold">Tools</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {skills.tools.map((skill) => (
                  <span key={skill} className="px-3 py-1 bg-slate-700 rounded-full text-sm">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold mb-12 text-center">Work Experience</h2>
          <div className="space-y-8">
            {experience.map((job, index) => (
              <div key={index} className="bg-slate-800/50 backdrop-blur rounded-xl p-6 border border-slate-700 hover:border-cyan-500 transition-all">
                <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-4">
                  <div>
                    <h3 className="text-2xl font-semibold text-cyan-400">{job.role}</h3>
                    <p className="text-xl text-gray-300">{job.company}</p>
                    <p className="text-gray-400">{job.location}</p>
                  </div>
                  <span className="text-gray-400 mt-2 md:mt-0">{job.period}</span>
                </div>
                <ul className="space-y-2">
                  {job.achievements.map((achievement, i) => (
                    <li key={i} className="flex items-start gap-2 text-gray-300">
                      <span className="text-cyan-400 mt-1">▹</span>
                      <span>{achievement}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-20 px-4 bg-slate-800/30">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold mb-12 text-center">Featured Projects</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project, index) => (
              <div key={index} className="bg-slate-800/50 backdrop-blur rounded-xl p-6 border border-slate-700 hover:border-cyan-500 transition-all hover:transform hover:scale-105">
                <h3 className="text-xl font-semibold mb-2 text-cyan-400">{project.title}</h3>
                <p className="text-sm text-gray-400 mb-3">{project.tech}</p>
                <p className="text-gray-300 mb-4">{project.description}</p>
                <div className="space-y-1">
                  {project.highlights.map((highlight, i) => (
                    <div key={i} className="flex items-start gap-2 text-sm text-gray-400">
                      <span className="text-cyan-400">•</span>
                      <span>{highlight}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-8">Let's Work Together</h2>
          <p className="text-xl text-gray-300 mb-12">
            I'm always interested in hearing about new projects and opportunities.
          </p>
          <div className="flex flex-wrap justify-center gap-6">
            <a href="mailto:yadav230798jyoti@gmail.com" className="flex items-center gap-2 px-8 py-4 bg-cyan-600 hover:bg-cyan-700 rounded-lg transition-colors text-lg">
              <Mail size={24} />
              Email Me
            </a>
            <a href="https://www.linkedin.com/in/jyoti-yadav-a0071816b" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 px-8 py-4 bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors text-lg">
              <Linkedin size={24} />
              LinkedIn
            </a>
            <a href="tel:8219121882" className="flex items-center gap-2 px-8 py-4 bg-slate-700 hover:bg-slate-600 rounded-lg transition-colors text-lg">
              <Phone size={24} />
              Call Me
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 border-t border-slate-800 py-8 px-4">
        <div className="max-w-6xl mx-auto text-center text-gray-400">
          <p>© 2025 Jyoti Yadav. Built with React & Tailwind CSS.</p>
        </div>
      </footer>
    </div>
  );
};

export default Portfolio;