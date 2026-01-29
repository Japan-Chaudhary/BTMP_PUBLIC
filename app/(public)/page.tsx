'use client';

import { useState, useEffect, useRef } from 'react';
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
  X,
  ChevronRight,
  Play,
  Sparkles
} from 'lucide-react';
import './landing.css';

export default function LandingPage() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeFeature, setActiveFeature] = useState(0);
  const [visibleSections, setVisibleSections] = useState<Set<string>>(new Set());
  const [currentTestimonial, setCurrentTestimonial] = useState(0);
  const [counters, setCounters] = useState({
    fleets: 0,
    passengers: 0,
    uptime: 0
  });
  const [hasAnimated, setHasAnimated] = useState(false);

  const sectionRefs = useRef<{ [key: string]: HTMLElement | null }>({});

  // Handle scroll effect for navbar
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
      
      // Check which sections are visible
      Object.entries(sectionRefs.current).forEach(([key, ref]) => {
        if (ref) {
          const rect = ref.getBoundingClientRect();
          const isVisible = rect.top < window.innerHeight * 0.75 && rect.bottom > 0;
          
          if (isVisible) {
            setVisibleSections(prev => new Set(prev).add(key));
          }
        }
      });
    };
    
    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Check initial state
    
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Auto-rotate features
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveFeature((prev) => (prev + 1) % features.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  // Auto-rotate testimonials
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  // Animated counters
  useEffect(() => {
    if (visibleSections.has('hero') && !hasAnimated) {
      setHasAnimated(true);
      
      const animateCounter = (target: number, key: 'fleets' | 'passengers' | 'uptime', duration: number) => {
        const start = 0;
        const increment = target / (duration / 16);
        let current = start;
        
        const timer = setInterval(() => {
          current += increment;
          if (current >= target) {
            current = target;
            clearInterval(timer);
          }
          
          setCounters(prev => ({
            ...prev,
            [key]: Math.floor(current)
          }));
        }, 16);
      };

      animateCounter(20, 'fleets', 2000);
      animateCounter(800, 'passengers', 2000);
      animateCounter(99, 'uptime', 2000);
    }
  }, [visibleSections, hasAnimated]);

  const features = [
    {
      icon: <MapPin className="w-8 h-8" />,
      title: 'Real-Time Tracking',
      description: 'Track your bus in real-time with GPS precision. Never miss your ride again.',
      gradient: 'from-purple-500 to-pink-500'
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: 'Student Management',
      description: 'Comprehensive database with registration and pass management for all students.',
      gradient: 'from-blue-500 to-cyan-500'
    },
    {
      icon: <Clock className="w-8 h-8" />,
      title: 'Smart Scheduling',
      description: 'Intelligent route planning and schedule optimization for maximum efficiency.',
      gradient: 'from-green-500 to-emerald-500'
    },
    {
      icon: <TrendingUp className="w-8 h-8" />,
      title: 'Analytics Dashboard',
      description: 'Deep insights into fleet performance, utilization, and operational metrics.',
      gradient: 'from-orange-500 to-red-500'
    },
    {
      icon: <Shield className="w-8 h-8" />,
      title: 'Safety First',
      description: 'Automated safety checks, compliance monitoring, and emergency protocols.',
      gradient: 'from-indigo-500 to-purple-500'
    },
    {
      icon: <Zap className="w-8 h-8" />,
      title: 'Instant Notifications',
      description: 'Real-time alerts for schedules, delays, and important updates via push notifications.',
      gradient: 'from-yellow-500 to-orange-500'
    },
  ];

  const stats = [
    { number: counters.fleets, label: 'Active Fleets', suffix: '+' },
    { number: counters.passengers, label: 'Daily Passengers', suffix: '+' },
    { number: counters.uptime, label: 'Uptime', suffix: '.9%' },
  ];

  const pricingPlans = [
    {
      name: 'Student',
      price: 'Varies',
      description: 'Perfect for individual students',
      features: [
        'Digital bus pass',
        'Real-time tracking',
        'Schedule notifications',
        'Route information',
        'Payment history',
        'Mobile app access',
      ],
      popular: false,
      badge: 'Most Affordable'
    },
    {
      name: 'University',
      price: 'Custom',
      description: 'For educational institutions',
      features: [
        'Unlimited students',
        'Complete fleet management',
        'Advanced analytics',
        'Priority support',
        'Custom integrations',
        'White-label solution',
        'Multi-campus support',
        'API access',
      ],
      popular: true,
      badge: 'Most Popular'
    },
    {
      name: 'Enterprise',
      price: 'Contact',
      description: 'For large organizations',
      features: [
        'All University features',
        'Dedicated account manager',
        '24/7 premium support',
        'Custom development',
        'On-premise deployment',
        'SLA guarantees',
        'Advanced security',
        'Training & onboarding',
      ],
      popular: false,
      badge: 'Enterprise'
    },
  ];

  const testimonials = [
    {
      name: 'Japan Chaudhary',
      role: 'Student, Backend Developer',
      content: 'This system has completely transformed how we manage campus transportation. The real-time tracking is a game-changer!',
      rating: 5,
      avatar: 'JC',
      gradient: 'from-purple-500 to-pink-500'
    },
    {
      name: 'Zils Patel',
      role: 'Student, AI Enthusiast',
      content: 'From an AI and engineering standpoint, the system significantly enhances campus transportation. Its intelligent design and data-driven insights enable faster, more efficient daily commuting.',
      rating: 5,
      avatar: 'ZP',
      gradient: 'from-green-500 to-emerald-500'
    },
    {
      name: 'Marvin Patel',
      role: 'Student, Frontend Developer',
      content: 'The analytics dashboard is incredible. We can see everything at a glance and make data-driven decisions instantly.',
      rating: 5,
      avatar: 'MP',
      gradient: 'from-blue-500 to-cyan-500'      

    },
  ];

  const keyBenefits = [
    { label: 'Time Saved', value: '45%' },
    { label: 'Cost Reduction', value: '35%' },
    { label: 'Student Satisfaction', value: '98%' },
    { label: 'Operational Efficiency', value: '60%' },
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
            <span className="landing-logo-text">BusTrack Pro</span>
          </Link>

          <div className="landing-nav-links">
            <a href="#features">Features</a>
            <a href="#benefits">Benefits</a>
            <a href="#pricing">Pricing</a>
            <a href="#testimonials">Testimonials</a>
          </div>

          <div className="landing-nav-actions">
            <Link href="/login" className="landing-btn-text">
              Sign In
            </Link>
            <Link href="/register" className="landing-btn-primary">
              Get Started
              <ArrowRight className="w-4 h-4" />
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
            <a href="#features" onClick={() => setMobileMenuOpen(false)}>Features</a>
            <a href="#benefits" onClick={() => setMobileMenuOpen(false)}>Benefits</a>
            <a href="#pricing" onClick={() => setMobileMenuOpen(false)}>Pricing</a>
            <a href="#testimonials" onClick={() => setMobileMenuOpen(false)}>Testimonials</a>
            <Link href="/register" className="landing-btn-primary w-full mt-4">
              Get Started
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section 
        className="landing-hero" 
        ref={(el) => { sectionRefs.current['hero'] = el }}
      >
        <div className="landing-container landing-hero-grid">
          <div className="landing-hero-left">
            <div className="landing-hero-badge">
              <Sparkles className="w-4 h-4 inline mr-2" />
              The Future of Campus Transportation
            </div>
            <h1 className="landing-hero-title">
              <span className="landing-text-gradient">Revolutionize Your</span>
              <br />
              Campus Transport
            </h1>
            <p className="landing-hero-subtitle">
              Complete bus transportation solution with digital passes, GPS tracking, 
              and intelligent analytics designed specifically for universities
            </p>
            <div className="landing-hero-actions">
              <Link href="/register" className="landing-btn-primary landing-btn-lg">
                Start Free Trial
                <ArrowRight className="w-5 h-5" />
              </Link>
              <button className="landing-btn-outline landing-btn-lg">
                <Play className="w-5 h-5" />
                Watch Demo
              </button>
            </div>

            {/* Trust Indicators */}
            <div className="landing-trust-indicators">
              <div className="landing-trust-item">
                <Check className="w-5 h-5 text-green-500" />
                <span>No credit card required</span>
              </div>
              <div className="landing-trust-item">
                <Check className="w-5 h-5 text-green-500" />
                <span>14-day free trial</span>
              </div>
              <div className="landing-trust-item">
                <Check className="w-5 h-5 text-green-500" />
                <span>Cancel anytime</span>
              </div>
            </div>
          </div>

          <div className="landing-hero-right">
            <div className="landing-stats-container">
              <div className="landing-stats-grid">
                {stats.map((stat, index) => (
                  <div
                    key={index}
                    className={`landing-stat-card ${visibleSections.has('hero') ? 'visible' : ''}`}
                    style={{ animationDelay: `${index * 0.15}s` }}
                  >
                    <div className="landing-stat-number">
                      {stat.number}{stat.suffix}
                    </div>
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
                <div className="landing-visual-label">Real-Time Fleet Monitoring</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section 
        id="benefits" 
        className="landing-benefits-section"
        ref={(el) => { sectionRefs.current['benefits'] = el }}
      >
        <div className="landing-container">
          <div className="landing-section-header">
            <h2 className="landing-section-title">Measurable Results</h2>
            <p className="landing-section-subtitle">
              See the impact on your campus transportation
            </p>
          </div>

          <div className="landing-benefits-grid">
            {keyBenefits.map((benefit, index) => (
              <div
                key={index}
                className={`landing-benefit-card ${visibleSections.has('benefits') ? 'visible' : ''}`}
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="landing-benefit-value">{benefit.value}</div>
                <div className="landing-benefit-label">{benefit.label}</div>
                <div className="landing-benefit-bar">
                  <div 
                    className="landing-benefit-bar-fill"
                    style={{ 
                      width: visibleSections.has('benefits') ? benefit.value : '0%',
                      transitionDelay: `${index * 0.1}s`
                    }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section 
        id="features" 
        className="landing-features-section"
        ref={(el) => { sectionRefs.current['features'] = el }}
      >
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
                className={`landing-feature-card ${visibleSections.has('features') ? 'visible' : ''} ${
                  activeFeature === index ? 'active' : ''
                }`}
                style={{ animationDelay: `${index * 0.1}s` }}
                onMouseEnter={() => setActiveFeature(index)}
              >
                <div className={`landing-feature-icon bg-gradient-to-br ${feature.gradient}`}>
                  {feature.icon}
                </div>
                <h3 className="landing-feature-title">{feature.title}</h3>
                <p className="landing-feature-description">{feature.description}</p>
                <button className="landing-feature-learn-more">
                  Learn more
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section 
        id="testimonials" 
        className="landing-testimonials-section"
        ref={(el) => { sectionRefs.current['testimonials'] = el }}
      >
        <div className="landing-container">
          <div className="landing-section-header">
            <h2 className="landing-section-title">Loved by Students & Staff</h2>
            <p className="landing-section-subtitle">
              See what our users have to say
            </p>
          </div>

          {/* Featured Testimonial */}
          <div className="landing-featured-testimonial">
            <div 
              className={`landing-testimonial-card-large ${visibleSections.has('testimonials') ? 'visible' : ''}`}
            >
              <div className="landing-testimonial-quote-icon">"</div>
              <div className="landing-testimonial-stars">
                {[...Array(testimonials[currentTestimonial].rating)].map((_, i) => (
                  <Star key={i} className="w-6 h-6 fill-current text-yellow-400" />
                ))}
              </div>
              <p className="landing-testimonial-content-large">
                {testimonials[currentTestimonial].content}
              </p>
              <div className="landing-testimonial-author-large">
                <div className={`landing-author-avatar bg-gradient-to-br ${testimonials[currentTestimonial].gradient}`}>
                  {testimonials[currentTestimonial].avatar}
                </div>
                <div>
                  <div className="landing-author-name">{testimonials[currentTestimonial].name}</div>
                  <div className="landing-author-role">{testimonials[currentTestimonial].role}</div>
                </div>
              </div>
            </div>

            {/* Testimonial Navigation */}
            <div className="landing-testimonial-nav">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  className={`landing-testimonial-dot ${currentTestimonial === index ? 'active' : ''}`}
                  onClick={() => setCurrentTestimonial(index)}
                  aria-label={`View testimonial ${index + 1}`}
                />
              ))}
            </div>
          </div>

          {/* All Testimonials Grid */}
          <div className="landing-testimonials-grid">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className={`landing-testimonial-card ${visibleSections.has('testimonials') ? 'visible' : ''}`}
                style={{ animationDelay: `${index * 0.15}s` }}
              >
                <div className="landing-testimonial-stars">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-current text-yellow-400" />
                  ))}
                </div>
                <p className="landing-testimonial-content">"{testimonial.content}"</p>
                <div className="landing-testimonial-author">
                  <div className={`landing-author-avatar-small bg-gradient-to-br ${testimonial.gradient}`}>
                    {testimonial.avatar}
                  </div>
                  <div>
                    <div className="landing-author-name">{testimonial.name}</div>
                    <div className="landing-author-role">{testimonial.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section 
        id="pricing" 
        className="landing-pricing-section"
        ref={(el) => { sectionRefs.current['pricing'] = el }}
      >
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
                className={`landing-pricing-card ${plan.popular ? 'landing-pricing-popular' : ''} ${
                  visibleSections.has('pricing') ? 'visible' : ''
                }`}
                style={{ animationDelay: `${index * 0.15}s` }}
              >
                {plan.badge && (
                  <div className="landing-plan-badge">{plan.badge}</div>
                )}
                <h3 className="landing-pricing-name">{plan.name}</h3>
                <p className="landing-pricing-description">{plan.description}</p>
                <div className="landing-pricing-price">
                  <span className="landing-price-amount">{plan.price}</span>
                  {plan.name === 'Student' && (
                    <span className="landing-price-period">/semester</span>
                  )}
                </div>
                <ul className="landing-pricing-features">
                  {plan.features.map((feature, idx) => (
                    <li key={idx} className="landing-pricing-feature">
                      <Check className="w-5 h-5 text-green-500 flex-shrink-0" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
                <Link
                  href={plan.name === 'Student' ? '/register' : '#contact'}
                  className={`landing-pricing-btn ${
                    plan.popular ? 'landing-btn-primary' : 'landing-btn-outline'
                  }`}
                >
                  {plan.name === 'Student' ? 'Get Started' : 'Contact Sales'}
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section id="contact" className="landing-cta-section">
        <div className="landing-container landing-cta-content">
          <div className="landing-cta-icon">
            <Bus className="w-16 h-16" />
          </div>
          <h2 className="landing-cta-title">Ready to Transform Your Campus Transport?</h2>
          <p className="landing-cta-subtitle">
            Join hundreds of institutions already using BusTrack Pro
          </p>
          <div className="landing-cta-actions">
            <Link href="/register" className="landing-btn-primary landing-btn-lg">
              Start Free Trial
              <ArrowRight className="w-5 h-5" />
            </Link>
            <button className="landing-btn-outline-white landing-btn-lg">
              Schedule Demo
              <Play className="w-5 h-5" />
            </button>
          </div>
          <p className="landing-cta-note">
            No credit card required • 14-day free trial • Cancel anytime
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="landing-footer">
        <div className="landing-container landing-footer-content">
          <div className="landing-footer-grid">
            <div className="landing-footer-col">
              <Link href="/" className="landing-logo mb-4">
                <div className="landing-logo-box">
                  <Bus className="w-6 h-6" />
                </div>
                <span className="landing-logo-text">BusTrack Pro</span>
              </Link>
              <p className="landing-footer-description">
                The complete bus fleet management solution for modern universities 
                and educational institutions worldwide.
              </p>
            </div>

            <div className="landing-footer-col">
              <h4 className="landing-footer-heading">Product</h4>
              <a href="#features" className="landing-footer-link">Features</a>
              <a href="#pricing" className="landing-footer-link">Pricing</a>
              <a href="#testimonials" className="landing-footer-link">Testimonials</a>
              <a href="#" className="landing-footer-link">API Documentation</a>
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
              <a href="#" className="landing-footer-link">Security</a>
            </div>
          </div>

          <div className="landing-footer-bottom">
            <p>&copy; 2026 BusTrack Pro. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}