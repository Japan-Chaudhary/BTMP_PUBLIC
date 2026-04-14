"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import {
  Bus,
  Users,
  Clock,
  ArrowRight,
  Star,
  Menu,
  X,
  ChevronRight,
} from "lucide-react";
import GuestBookingSection from "@/components/landing/GuestBookingSection";

interface LandingPageProps {
  initialSection?: string;
}

export default function LandingPage({ initialSection }: LandingPageProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeFeature, setActiveFeature] = useState(0);
  const [visibleSections, setVisibleSections] = useState<Set<string>>(
    new Set(),
  );
  const [currentTestimonial, setCurrentTestimonial] = useState(0);
  const [counters, setCounters] = useState({
    fleets: 0,
    passengers: 0,
    uptime: 0,
  });
  const [liveTargets, setLiveTargets] = useState({ fleets: 20, passengers: 800 });
  const [hasAnimated, setHasAnimated] = useState(false);

  const sectionRefs = useRef<{ [key: string]: HTMLElement | null }>({});

  // Use the initialSection prop if needed for future functionality
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const sectionParam = initialSection;

  // Define data arrays before using them in useEffect
  const features = [
    {
      icon: <Users className="w-8 h-8" />,
      title: "Student Management",
      description:
        "Comprehensive database with registration and pass management for all students.",
      gradient: "from-blue-500 to-cyan-500",
    },
    {
      icon: <Clock className="w-8 h-8" />,
      title: "Smart Scheduling",
      description:
        "Intelligent route planning and schedule optimization for maximum efficiency.",
      gradient: "from-green-500 to-emerald-500",
    },
  ];

  const testimonials = [
    {
      name: "Japan Chaudhary",
      role: "Student, Backend Developer",
      content:
        "This system has transformed how we manage our campus transportation. Students love the digital passes!",
      rating: 5,
      avatar: "JC",
      gradient: "from-purple-500 to-pink-500",
    },
    {
      name: "Zils Patel",
      role: "Student, AI Enthusiast",
      content:
        "From engineering standpoint, the system significantly enhances campus transportation. Its intelligent design and data-driven insights enable faster, more efficient daily commuting.",
      rating: 5,
      avatar: "ZP",
      gradient: "from-green-500 to-emerald-500",
    },
    {
      name: "Marvin Patel",
      role: "Student, Frontend Developer",
      content:
        "Student satisfaction has never been higher. The system is intuitive, reliable, and powerful.",
      rating: 5,
      avatar: "MP",
      gradient: "from-blue-500 to-cyan-500",
    },
  ];

  // Handle scroll effect for navbar
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);

      // Check which sections are visible
      Object.entries(sectionRefs.current).forEach(([key, ref]) => {
        if (ref) {
          const rect = ref.getBoundingClientRect();
          const isVisible =
            rect.top < window.innerHeight * 0.75 && rect.bottom > 0;

          if (isVisible) {
            setVisibleSections((prev) => new Set(prev).add(key));
          }
        }
      });
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll(); // Check initial state

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Fetch live stats from DB
  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await fetch("/api/admin/stats/public");
        const json = await res.json();
        if (json.success && json.data) {
          setLiveTargets({
            fleets: json.data.activeBuses || 20,
            passengers: json.data.totalStudents || 800,
          });
        }
      } catch { /* use defaults */ }
    };
    fetchStats();
  }, []);

  // Auto-rotate features
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveFeature((prev) => (prev + 1) % features.length);
    }, 4000);
    return () => clearInterval(interval);
  }, [features.length]);

  // Auto-rotate testimonials
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [testimonials.length]);

  // Animated counters
  useEffect(() => {
    if (!visibleSections.has("hero") || hasAnimated) return;

    const animateCounter = (
      target: number,
      key: "fleets" | "passengers" | "uptime",
      duration: number,
    ) => {
      const start = 0;
      const increment = target / (duration / 16);
      let current = start;

      const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
          current = target;
          clearInterval(timer);
        }

        setCounters((prev) => ({
          ...prev,
          [key]: Math.floor(current),
        }));
      }, 16);
    };

    // Use setTimeout to avoid synchronous setState in effect
    const timeoutId = setTimeout(() => {
      animateCounter(liveTargets.fleets, "fleets", 2000);
      animateCounter(liveTargets.passengers, "passengers", 2000);
      animateCounter(99, "uptime", 2000);
      setHasAnimated(true);
    }, 0);

    return () => clearTimeout(timeoutId);
  }, [visibleSections, hasAnimated, liveTargets]);

  const stats = [
    { number: counters.fleets, label: "Active Fleets", suffix: "+" },
    { number: counters.passengers, label: "Daily Passengers", suffix: "+" },
  ];

  const keyBenefits = [
    { label: "Time Saved", value: "45%" },
    { label: "Cost Reduction", value: "20%" },
    { label: "Student Satisfaction", value: "98%" },
  ];

  return (
    <div className="min-h-screen bg-linear-to-b from-slate-900 to-slate-800 text-slate-200 relative overflow-x-hidden">
      {/* Navigation */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled
          ? "bg-slate-900/95 backdrop-blur-lg border-b border-purple-500/20 shadow-lg"
          : "bg-transparent"
        }`}>
        <div className="max-w-7xl mx-auto px-8 flex items-center justify-between h-20">
          <Link href="/" className="flex items-center gap-3 text-decoration-none transition-transform duration-200 hover:scale-105">
            <div className="w-10 h-10 bg-linear-to-br from-purple-600 to-blue-500 rounded-xl flex items-center justify-center text-white transition-all duration-300 hover:shadow-lg hover:shadow-purple-500/60 hover:rotate-3">
              <Bus className="w-6 h-6" />
            </div>
            <span className="text-2xl font-extrabold bg-linear-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
              BusTrack Pro
            </span>
          </Link>

          <div className="hidden md:flex gap-8 items-center">
            <a href="#features" className="text-slate-300 no-underline text-sm hover:text-white transition-colors">Features</a>
            <a href="#benefits" className="text-slate-300 no-underline text-sm hover:text-white transition-colors">Benefits</a>
            <a href="#testimonials" className="text-slate-300 no-underline text-sm hover:text-white transition-colors">Testimonials</a>
            <a href="#book-now" className="text-slate-300 no-underline text-sm hover:text-white transition-colors">Book Now</a>
            <a href="#Routes" className="text-slate-300 no-underline text-sm hover:text-white transition-colors">Routes</a>
          </div>

          <div className="hidden md:flex items-center gap-4">
            <Link href="/login" className="text-slate-300 no-underline text-sm hover:text-white transition-colors">
              Sign In
            </Link>
            <Link href="/register" className="inline-flex items-center gap-2 px-6 py-3 bg-linear-to-r from-purple-600 to-blue-600 text-white no-underline rounded-xl font-medium transition-all duration-300 hover:shadow-lg hover:shadow-purple-500/40 hover:scale-105">
              Get Started
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <button
            className="md:hidden text-slate-300 hover:text-white transition-colors"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden bg-slate-900/95 backdrop-blur-lg border-t border-purple-500/20">
            <div className="px-8 py-4 space-y-3">
              <a href="#features" onClick={() => setMobileMenuOpen(false)} className="block text-slate-300 no-underline text-sm hover:text-white transition-colors py-2">
                Features
              </a>
              <a href="#benefits" onClick={() => setMobileMenuOpen(false)} className="block text-slate-300 no-underline text-sm hover:text-white transition-colors py-2">
                Benefits
              </a>
              <a href="#testimonials" onClick={() => setMobileMenuOpen(false)} className="block text-slate-300 no-underline text-sm hover:text-white transition-colors py-2">
                Testimonials
              </a>
              <a href="#book-now" onClick={() => setMobileMenuOpen(false)} className="block text-slate-300 no-underline text-sm hover:text-white transition-colors py-2">
                Book Now
              </a>
              <a href="#Routes" onClick={() => setMobileMenuOpen(false)} className="block text-slate-300 no-underline text-sm hover:text-white transition-colors py-2">
                Routes
              </a>
              <Link href="/register" className="inline-flex items-center justify-center gap-2 w-full px-6 py-3 bg-linear-to-r from-purple-600 to-blue-600 text-white no-underline rounded-xl font-medium transition-all duration-300 hover:shadow-lg hover:shadow-purple-500/40 hover:scale-105 mt-4">
                Get Started
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section
        className="pt-32 pb-20 px-8"
        ref={(el) => {
          sectionRefs.current["hero"] = el;
        }}
      >
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <div className="inline-block px-4 py-2 bg-purple-500/20 border border-purple-500/30 rounded-full text-purple-300 text-sm font-medium">
              The Future of Campus Transportation
            </div>
            <h1 className="text-5xl md:text-6xl font-bold leading-tight">
              <span className="bg-linear-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
                Revolutionize Your
              </span>
              <br />
              Campus Transport
            </h1>
            <p className="text-lg text-slate-400 leading-relaxed">
              Empowering Ganpat University with a next-generation campus
              transportation system combining digital passes and intelligent
              analytics to deliver safer, smarter, and more efficient mobility.
            </p>
          </div>

          <div className="space-y-8">
            <div className="grid grid-cols-2 gap-6">
              {stats.map((stat, index) => (
                <div
                  key={index}
                  className={`bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-2xl p-6 text-center transition-all duration-700 ${visibleSections.has("hero")
                      ? "opacity-100 transform translate-y-0"
                      : "opacity-0 transform translate-y-4"
                    }`}
                  style={{ animationDelay: `${index * 0.15}s` }}
                >
                  <div className="text-4xl font-bold bg-linear-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
                    {stat.number}
                    {stat.suffix}
                  </div>
                  <div className="text-sm text-slate-400 mt-2">{stat.label}</div>
                </div>
              ))}
            </div>

            <div className="relative flex justify-center">
              <div className="relative">
                <div className="absolute inset-0 bg-purple-500/20 rounded-full blur-xl animate-pulse"></div>
                <div className="absolute inset-0 bg-blue-500/20 rounded-full blur-xl animate-pulse" style={{ animationDelay: '0.5s' }}></div>
                <div className="absolute inset-0 bg-purple-500/20 rounded-full blur-xl animate-pulse" style={{ animationDelay: '1s' }}></div>
                <div className="relative w-32 h-32 bg-linear-to-br from-purple-600 to-blue-600 rounded-full flex items-center justify-center shadow-2xl shadow-purple-500/40">
                  <Bus className="w-16 h-16 text-white" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section
        id="benefits"
        className="py-20 px-8 bg-slate-800/50"
        ref={(el) => {
          sectionRefs.current["benefits"] = el;
        }}
      >
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4 bg-linear-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
              Measurable Results
            </h2>
            <p className="text-lg text-slate-400">
              See the impact on your campus transportation
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {keyBenefits.map((benefit, index) => (
              <div
                key={index}
                className={`bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-2xl p-8 text-center transition-all duration-700 ${visibleSections.has("benefits")
                    ? "opacity-100 transform translate-y-0"
                    : "opacity-0 transform translate-y-4"
                  }`}
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="text-5xl font-bold bg-linear-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent mb-4">
                  {benefit.value}
                </div>
                <div className="text-slate-300 font-medium mb-4">{benefit.label}</div>
                <div className="w-full bg-slate-700 rounded-full h-2 overflow-hidden">
                  <div
                    className="h-full bg-linear-to-r from-purple-600 to-blue-600 rounded-full transition-all duration-1000 ease-out"
                    style={{
                      width: visibleSections.has("benefits") ? benefit.value : "0%",
                      transitionDelay: `${index * 0.1}s`,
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
        className="py-20 px-8"
        ref={(el) => {
          sectionRefs.current["features"] = el;
        }}
      >
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4 bg-linear-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
              Powerful Features
            </h2>
            <p className="text-lg text-slate-400">
              Everything you need to manage campus transportation efficiently
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className={`bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-2xl p-8 transition-all duration-700 cursor-pointer ${visibleSections.has("features")
                    ? "opacity-100 transform translate-y-0"
                    : "opacity-0 transform translate-y-4"
                  } ${activeFeature === index ? "border-purple-500/50 shadow-lg shadow-purple-500/20 transform scale-105" : ""
                  }`}
                style={{ animationDelay: `${index * 0.1}s` }}
                onMouseEnter={() => setActiveFeature(index)}
              >
                <div className={`w-16 h-16 bg-linear-to-br ${feature.gradient} rounded-xl flex items-center justify-center text-white mb-6`}>
                  {feature.icon}
                </div>
                <h3 className="text-2xl font-bold text-white mb-4">{feature.title}</h3>
                <p className="text-slate-400 mb-6 leading-relaxed">
                  {feature.description}
                </p>
                <button className="flex items-center gap-2 text-purple-400 hover:text-purple-300 transition-colors font-medium">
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
        className="py-20 px-8 bg-slate-800/50"
        ref={(el) => {
          sectionRefs.current["testimonials"] = el;
        }}
      >
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4 bg-linear-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
              Loved by Students
            </h2>
            <p className="text-lg text-slate-400">
              See what our users have to say
            </p>
          </div>

          {/* Featured Testimonial */}
          <div className="max-w-4xl mx-auto">
            <div className={`bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-3xl p-10 text-center transition-all duration-700 ${visibleSections.has("testimonials")
                ? "opacity-100 transform translate-y-0"
                : "opacity-0 transform translate-y-4"
              }`}>
              <div className="flex justify-center items-center mb-8 gap-2">
                <span className="text-6xl text-purple-400">&quot;</span>
                {[...Array(testimonials[currentTestimonial].rating)].map(
                  (_, i) => (
                    <Star
                      key={i}
                      className="w-6 h-6 text-yellow-400 fill-current"
                    />
                  ),
                )}
              </div>
              <p className="text-xl text-slate-300 leading-relaxed mb-8 italic">
                {testimonials[currentTestimonial].content}
              </p>
              <div className="flex items-center justify-center gap-4">
                <div className={`w-16 h-16 bg-linear-to-br ${testimonials[currentTestimonial].gradient} rounded-full flex items-center justify-center text-white font-bold text-xl`}>
                  {testimonials[currentTestimonial].avatar}
                </div>
                <div className="text-left">
                  <div className="text-white font-semibold text-lg">
                    {testimonials[currentTestimonial].name}
                  </div>
                  <div className="text-slate-400">
                    {testimonials[currentTestimonial].role}
                  </div>
                </div>
              </div>
            </div>

            {/* Testimonial Navigation */}
            <div className="flex justify-center gap-2 mt-8">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  className={`w-3 h-3 rounded-full transition-all duration-300 ${currentTestimonial === index
                      ? "bg-purple-500 w-8"
                      : "bg-slate-600 hover:bg-slate-500"
                    }`}
                  onClick={() => setCurrentTestimonial(index)}
                  aria-label={`View testimonial ${index + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Guest Booking Section */}
      <GuestBookingSection />

      {/* Routes Section */}
      <section id="Routes" className="py-20 px-8">
        <div className="max-w-4xl mx-auto text-center">
          <div className="w-24 h-24 bg-linear-to-br from-purple-600 to-blue-600 rounded-3xl flex items-center justify-center mx-auto mb-8 shadow-2xl shadow-purple-500/40">
            <Bus className="w-12 h-12 text-white" />
          </div>
          <h2 className="text-4xl font-bold mb-4 bg-linear-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
            Ready to Transform Your Campus Transport?
          </h2>
          <p className="text-xl text-slate-400 mb-8">What are u waiting for ?</p>
          <div className="flex justify-center">
            <Link
              href="./Routes"
              className="inline-flex items-center gap-3 px-8 py-4 bg-linear-to-r from-purple-600 to-blue-600 text-white no-underline rounded-xl font-medium text-lg transition-all duration-300 hover:shadow-lg hover:shadow-purple-500/40 hover:scale-105"
            >
              Get Your Routes Now
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 border-t border-slate-800 py-16 px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8 mb-12">
            <div className="space-y-4">
              <Link href="/" className="flex items-center gap-3 text-decoration-none">
                <div className="w-10 h-10 bg-linear-to-br from-purple-600 to-blue-500 rounded-xl flex items-center justify-center text-white">
                  <Bus className="w-6 h-6" />
                </div>
                <span className="text-2xl font-extrabold bg-linear-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
                  BusTrack Pro
                </span>
              </Link>
              <p className="text-slate-400 leading-relaxed">
                The complete bus fleet management solution for Ganpat
                University.
              </p>
            </div>

            <div className="space-y-4">
              <h4 className="text-white font-semibold">Product</h4>
              <div className="space-y-2">
                <a href="#features" className="block text-slate-400 no-underline hover:text-white transition-colors">
                  Features
                </a>
                <a href="#testimonials" className="block text-slate-400 no-underline hover:text-white transition-colors">
                  Testimonials
                </a>
              </div>
            </div>

            <div className="space-y-4">
              <h4 className="text-white font-semibold">Company</h4>
              <div className="space-y-2">
                <a href="#" className="block text-slate-400 no-underline hover:text-white transition-colors">
                  About Us
                </a>
                <a href="#contact" className="block text-slate-400 no-underline hover:text-white transition-colors">
                  Contact
                </a>
              </div>
            </div>

            <div className="space-y-4">
              <h4 className="text-white font-semibold">Legal</h4>
              <div className="space-y-2">
                <a href="#" className="block text-slate-400 no-underline hover:text-white transition-colors">
                  Privacy Policy
                </a>
                <a href="#" className="block text-slate-400 no-underline hover:text-white transition-colors">
                  Terms of Service
                </a>
                <a href="#" className="block text-slate-400 no-underline hover:text-white transition-colors">
                  Cookie Policy
                </a>
                <a href="#" className="block text-slate-400 no-underline hover:text-white transition-colors">
                  Security
                </a>
              </div>
            </div>
          </div>

          <div className="border-t border-slate-800 pt-8 text-center">
            <p className="text-slate-400">
              &copy; {new Date().getFullYear()} BusTrack Pro. All rights
              reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
