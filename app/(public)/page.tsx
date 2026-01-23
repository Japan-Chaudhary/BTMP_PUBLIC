'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { 
  Bus, 
  MapPin, 
  Users, 
  Clock, 
  TrendingUp, 
  Shield, 
  Zap, 
  ArrowRight, 
  Check, 
  Star, 
  Menu, 
  X 
} from 'lucide-react';
import './landing.css';

export default function LandingPage() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeFeature, setActiveFeature] = useState(0);

  // Handle scroll effect for navbar
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Auto-rotate features
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveFeature((prev) => (prev + 1) % 3);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  const features = [
    {
      icon: <MapPin className="w-8 h-8" />,
      title: 'Find buses',
      description: 'Need A bus for pickup, come out and find here 😉 ',
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: 'Student Management',
      description: 'Comprehensive database with registration and pass management',
    },
    // {
    //   icon: <Clock className="w-8 h-8" />,
    //   title: 'Route Optimization',
    //   description: 'Efficient route planning that saves time and operational costs',
    // },
    // {
    //   icon: <TrendingUp className="w-8 h-8" />,
    //   title: 'Analytics Dashboard',
    //   description: 'Deep insights into fleet performance and utilization',
    // },
    {
      icon: <Shield className="w-8 h-8" />,
      title: 'Safety Compliance',
      description: 'Automated safety checks and compliance monitoring',
    },
    {
      icon: <Zap className="w-8 h-8" />,
      title: 'Instant Alerts',
      description: 'Real-time notifications for schedules and updates',
    },
  ];

  const stats = [
    { number: '20+', label: 'Active Fleets' },
    { number: '800+', label: 'Daily Passengers' },
    { number: '99.9%', label: 'Uptime' },
    // { number: '35%', label: 'Cost Reduction' },
  ];

  const pricingPlans = [
    {
      name: 'Student',
      price: 'According to routes',
      description: 'For university students',
      features: [
        'Digital bus pass',
        'Schedule access',
        'Route information',
        'Payment history',
        'Mobile access',
      ],
    },
    // {
    //   name: 'University',
    //   price: 'Contact',
    //   description: 'For educational institutions',
    //   features: [
    //     'Unlimited students',
    //     'Fleet management',
    //     'Analytics dashboard',
    //     'Priority support',
    //     'Custom integrations',
    //     'White-label solution',
    //   ],
    //   popular: true,
    // },
    // {
    //   name: 'Enterprise',
    //   price: 'Custom',
    //   description: 'For large organizations',
    //   features: [
    //     'All University features',
    //     'Multi-campus support',
    //     'Advanced analytics',
    //     '24/7 dedicated support',
    //     'API access',
    //     'On-premise deployment',
    //   ],
    // },
  ];

  const testimonials = [
    {
      name: 'Japan Chaudhary',
      role: 'Student , Backend dev',
      content: 'This system has transformed how we manage our campus transportation. Students love the digital passes!',
      rating: 5,
    },
    {
      name: 'Marvin Patel',
      role: 'Student , Frontend dev',
      content: 'The analytics dashboard gives us incredible insights. We reduced operational costs by 35% in just three months.',
      rating: 5,
    },
    {
      name: 'Zils Patel',
      role: 'Student , AI (only) user',
      content: 'Student satisfaction has never been higher. The system is intuitive, reliable, and powerful.',
      rating: 5,
    },
  ];

  return (
    <div className="landing-page">
      {/* Navigation */}
      <nav className={`landing-nav ${scrolled ? 'landing-nav-scrolled' : ''}`}>
        <div className="landing-container landing-nav-inner">
          <Link href="/" className="landing-logo">
            <div className="landing-logo-box">
              <Bus className="w-6 h-6" />
            </div>
            <span className="landing-logo-text">Capstone Project</span>
          </Link>

          <div className="landing-nav-links">
            <a href="#features">Features</a>
            <a href="#pricing">Pricing</a>
            <a href="#testimonials">Testimonials</a>
            {/* <a href="#contact">Contact</a> */}
          </div>

          <div className="landing-nav-actions">
            <Link href="/login" className="landing-btn-text">
              Sign In
            </Link>
            <Link href="/register" className="landing-btn-primary">
              Get Started
            </Link>
          </div>

          <button
            className="landing-mobile-menu-btn"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {mobileMenuOpen && (
          <div className="landing-mobile-menu">
            <a href="#features" onClick={() => setMobileMenuOpen(false)}>
              Features
            </a>
            <a href="#pricing" onClick={() => setMobileMenuOpen(false)}>
              Pricing
            </a>
            <a href="#testimonials" onClick={() => setMobileMenuOpen(false)}>
              Testimonials
            </a>
            {/* <a href="#contact" onClick={() => setMobileMenuOpen(false)}>
              Contact
            </a> */}
            <Link href="/register" className="landing-btn-primary w-full mt-4">
              Get Started
            </Link>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="landing-hero">
        <div className="landing-container landing-hero-grid">
          <div className="landing-hero-left">
            <div className="landing-hero-badge">
              🚀 The Future of Campus Transportation
            </div>
            <h1 className="landing-hero-title">
              <span className="landing-text-gradient">Revolutionize Your</span>
              <br />
              Campus Transport
            </h1>
            <p className="landing-hero-subtitle">
              Complete bus transportation solution with digital passes, route optimization, and intelligent analytics for universities
            </p>
            {/* <div className="landing-hero-actions">
              <Link href="/register" className="landing-btn-primary landing-btn-lg">
                Start Free Trial <ArrowRight className="w-5 h-5" />
              </Link>
              <Link href="#features" className="landing-btn-outline landing-btn-lg">
                Learn More
              </Link>
            </div> */}
          </div>

          <div className="landing-hero-right">
            <div className="landing-stats-container">
              <div className="landing-stats-grid">
                {stats.map((stat, index) => (
                  <div
                    key={index}
                    className="landing-stat-card"
                    style={{ animationDelay: `${index * 0.15}s` }}
                  >
                    <div className="landing-stat-number">{stat.number}</div>
                    <div className="landing-stat-label">{stat.label}</div>
                  </div>
                ))}
              </div>

              <div className="landing-hero-visual">
                <div className="landing-pulse-container">
                  <div className="landing-pulse-ring"></div>
                  <div className="landing-pulse-ring landing-pulse-delay-1"></div>
                  <div className="landing-pulse-ring landing-pulse-delay-2"></div>
                  <Bus className="landing-hero-bus-icon" />
                </div>
                {/* <div className="landing-visual-label">Real-Time Fleet Monitoring</div> */}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="landing-features-section">
        <div className="landing-container">
          <div className="landing-section-header">
            <h2 className="landing-section-title">Powerful Features</h2>
            <p className="landing-section-subtitle">
              Everything you need to manage campus transportation efficiently
            </p>
          </div>

          <div className="landing-features-grid">
            {features.map((feature, index) => (
              <div
                key={index}
                className="landing-feature-card"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="landing-feature-icon">{feature.icon}</div>
                <h3 className="landing-feature-title">{feature.title}</h3>
                <p className="landing-feature-description">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="landing-testimonials-section">
        <div className="landing-container">
          <div className="landing-section-header">
            <h2 className="landing-section-title">Trusted by Universities</h2>
            <p className="landing-section-subtitle">
              See what our customers have to say
            </p>
          </div>

          <div className="landing-testimonials-grid">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className="landing-testimonial-card"
                style={{ animationDelay: `${index * 0.15}s` }}
              >
                <div className="landing-testimonial-stars">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-current text-yellow-400" />
                  ))}
                </div>
                <p className="landing-testimonial-content">"{testimonial.content}"</p>
                <div className="landing-testimonial-author">
                  <div className="landing-author-name">{testimonial.name}</div>
                  <div className="landing-author-role">{testimonial.role}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="landing-pricing-section">
        <div className="landing-container">
          <div className="landing-section-header">
            <h2 className="landing-section-title">Simple, Transparent Pricing</h2>
            <p className="landing-section-subtitle">
              Choose the perfect plan for your institution
            </p>
          </div>

          <div className="landing-pricing-grid">
            {pricingPlans.map((plan, index) => (
              <div
                key={index}
                className={`landing-pricing-card ${plan.popular ? 'landing-pricing-popular' : ''}`}
              >
                {/* {plan.popular && (
                  <div className="landing-popular-badge">Most Popular</div>
                )} */}
                <h3 className="landing-pricing-name">{plan.name}</h3>
                <p className="landing-pricing-description">{plan.description}</p>
                <div className="landing-pricing-price">
                  <span className="landing-price-amount">{plan.price}</span>
                  {plan.price !== 'Free' && plan.price !== 'Contact' && plan.price !== 'Custom' && (
                    <span className="landing-price-period">/Per Semester</span>
                  )}
                </div>
                <ul className="landing-pricing-features">
                  {plan.features.map((feature, idx) => (
                    <li key={idx} className="landing-pricing-feature">
                      <Check className="w-5 h-5 text-green-500" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
                <Link
                  href={plan.price === 'Free' ? '/register' : '#contact'}
                  className={`landing-pricing-btn ${plan.popular ? 'landing-btn-primary' : 'landing-btn-outline'}`}
                >
                  {plan.price === 'Free' ? 'Get Started' : 'Contact Sales'}
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section id="contact" className="landing-cta-section">
        <div className="landing-container landing-cta-content">
          <h2 className="landing-cta-title">Ready to Transform Your Campus Transport?</h2>
          <p className="landing-cta-subtitle">
            What are u waiting for 
          </p>
          <div className="landing-cta-actions">
            <Link href="/register" className="landing-btn-primary landing-btn-lg">
              Join Today
            </Link>
            {/* <Link href="#contact" className="landing-btn-outline-white landing-btn-lg">
              Contact
            </Link> */}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="landing-footer">
        <div className="landing-container landing-footer-content">
          <div className="landing-footer-grid">
            <div className="landing-footer-col">
              <Link href="/" className="landing-logo">
                <div className="landing-logo-box">
                  <Bus className="w-6 h-6" />
                </div>
                <span className="landing-logo-text">Capstone Project</span>
              </Link>
              <p className="landing-footer-description">
                The complete bus fleet management solution for modern universities and educational institutions.
              </p>
            </div>

            <div className="landing-footer-col">
              <h4 className="landing-footer-heading">Product</h4>
              <a href="#features" className="landing-footer-link">Features</a>
              <a href="#pricing" className="landing-footer-link">Pricing</a>
              {/* <a href="#" className="landing-footer-link">API</a>
              <a href="#" className="landing-footer-link">Documentation</a> */}
            </div>

            <div className="landing-footer-col">
              <h4 className="landing-footer-heading">Company</h4>
              <a href="#" className="landing-footer-link">About Us</a>
              <a href="#" className="landing-footer-link">Careers</a>
              <a href="#" className="landing-footer-link">Blog</a>
              <a href="#contact" className="landing-footer-link">Contact</a>
            </div>

            <div className="landing-footer-col">
              <h4 className="landing-footer-heading">Legal</h4>
              <a href="#" className="landing-footer-link">Privacy Policy</a>
              <a href="#" className="landing-footer-link">Terms of Service</a>
              <a href="#" className="landing-footer-link">Cookie Policy</a>
            </div>
          </div>

          <div className="landing-footer-bottom">
            <p>&copy; 2026 Capstone Project. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}