import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Phone, 
  ShieldCheck, 
  ChevronRight, 
  ArrowRight, 
  CheckCircle2, 
  Menu, 
  X,
  MessageCircle,
  Calculator as CalcIcon,
  TrendingUp,
  Zap,
  Building2,
  UserCircle2,
  Star,
  ChevronDown
} from 'lucide-react';
import { cn } from './lib/utils';

// --- Components ---

const Header = ({ onApply }: { onApply: () => void }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={cn(
      "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
      isScrolled ? "bg-white shadow-md py-3" : "bg-transparent py-5"
    )}>
      <div className="container mx-auto px-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
            <ShieldCheck className="text-white w-6 h-6" />
          </div>
          <span className="text-2xl font-bold text-primary tracking-tight">Avetara</span>
        </div>

        <nav className="hidden md:flex items-center gap-8">
          {['Services', 'Calculators', 'About Us', 'Learn'].map((item) => (
            <a key={item} href={`#${item.toLowerCase()}`} className="text-slate-600 hover:text-primary font-medium transition-colors">
              {item}
            </a>
          ))}
          <button 
            onClick={onApply}
            className="bg-accent hover:bg-emerald-600 text-white px-6 py-2.5 rounded-full font-semibold transition-all shadow-lg hover:shadow-emerald-200"
          >
            Apply Now
          </button>
        </nav>

        <button className="md:hidden text-primary" onClick={() => setIsMobileMenuOpen(true)}>
          <Menu className="w-8 h-8" />
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            className="fixed inset-0 bg-white z-[60] p-6 flex flex-col"
          >
            <div className="flex justify-between items-center mb-12">
              <span className="text-2xl font-bold text-primary">Avetara</span>
              <button onClick={() => setIsMobileMenuOpen(false)}><X className="w-8 h-8 text-primary" /></button>
            </div>
            <div className="flex flex-col gap-6 text-xl font-medium">
              {['Services', 'Calculators', 'About Us', 'Learn'].map((item) => (
                <a key={item} href={`#${item.toLowerCase()}`} onClick={() => setIsMobileMenuOpen(false)} className="text-slate-800 border-b border-slate-100 pb-2">
                  {item}
                </a>
              ))}
              <button 
                onClick={() => { onApply(); setIsMobileMenuOpen(false); }}
                className="bg-accent text-white py-4 rounded-xl font-bold mt-4"
              >
                Check Eligibility
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

const Hero = ({ onApply }: { onApply: () => void }) => {
  return (
    <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden bg-slate-soft">
      <div className="container mx-auto px-4 relative z-10">
        <div className="flex flex-col md:flex-row items-center gap-12">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex-1 text-center md:text-left"
          >
            <h1 className="text-4xl md:text-6xl font-bold text-primary leading-tight mb-6">
              Achieve Your Goals with India’s Most <span className="text-accent">Trusted</span> Loan Partner.
            </h1>
            <p className="text-lg md:text-xl text-slate-600 mb-10 max-w-xl">
              Fast, secure, and transparent loans for salaried professionals and growing businesses. Money in your account in 24 hours.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
              <button 
                onClick={onApply}
                className="bg-accent hover:bg-emerald-600 text-white px-8 py-4 rounded-full font-bold text-lg transition-all shadow-xl hover:shadow-emerald-200 flex items-center justify-center gap-2"
              >
                Check Eligibility (Takes 2 Mins) <ChevronRight className="w-5 h-5" />
              </button>
              <button className="border-2 border-primary text-primary hover:bg-primary hover:text-white px-8 py-4 rounded-full font-bold text-lg transition-all">
                Explore Loans
              </button>
            </div>
            <div className="mt-8 flex items-center justify-center md:justify-start gap-2 text-slate-500 font-medium">
              <ShieldCheck className="w-5 h-5 text-accent" />
              <span>🔒 Bank-level security | RBI-Registered NBFC Partner</span>
            </div>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="flex-1 relative"
          >
            <div className="relative rounded-3xl overflow-hidden shadow-2xl">
              <img 
                src="https://picsum.photos/seed/finance-india/800/600" 
                alt="Happy Professional" 
                className="w-full h-auto"
                referrerPolicy="no-referrer"
              />
              <div className="absolute bottom-6 left-6 right-6 glass-card p-4 rounded-2xl flex items-center gap-4">
                <div className="w-12 h-12 bg-accent rounded-full flex items-center justify-center text-white">
                  <Zap className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-sm font-bold text-primary">Instant Approval</p>
                  <p className="text-xs text-slate-600">Average time: 12 minutes</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
      
      {/* Decorative background elements */}
      <div className="absolute top-0 right-0 w-1/3 h-1/2 bg-accent/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
      <div className="absolute bottom-0 left-0 w-1/4 h-1/3 bg-primary/5 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2"></div>
    </section>
  );
};

const TrustBar = () => {
  const stats = [
    { label: "Happy Customers", value: "1,00,000+" },
    { label: "Disbursed", value: "₹500 Cr+" },
    { label: "Average Rating", value: "4.8/5" },
    { label: "Certified", value: "ISO 27001" }
  ];

  return (
    <div className="bg-slate-100 border-y border-slate-200 py-4 overflow-hidden">
      <div className="flex whitespace-nowrap animate-marquee">
        {[...Array(2)].map((_, i) => (
          <div key={i} className="flex gap-12 md:gap-24 items-center px-12">
            {stats.map((stat, idx) => (
              <div key={idx} className="flex items-center gap-3">
                <span className="text-primary font-bold text-xl">{stat.value}</span>
                <span className="text-slate-500 text-sm font-medium uppercase tracking-wider">{stat.label}</span>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
};

const Services = () => {
  const services = [
    {
      title: "Personal Loan",
      limit: "Up to ₹5 Lakhs",
      desc: "For salaried individuals with minimal documentation.",
      icon: <UserCircle2 className="w-8 h-8" />,
      color: "bg-blue-50 text-blue-600"
    },
    {
      title: "Business Loan",
      limit: "Up to ₹20 Lakhs",
      desc: "Collateral-free funding for growing MSMEs.",
      icon: <Building2 className="w-8 h-8" />,
      color: "bg-emerald-50 text-emerald-600"
    },
    {
      title: "Instant Loan",
      limit: "Up to ₹50,000",
      desc: "Emergency funds in your account within 2 hours.",
      icon: <Zap className="w-8 h-8" />,
      color: "bg-amber-50 text-amber-600"
    },
    {
      title: "Credit Solutions",
      limit: "Credit Builder",
      desc: "Improve your CIBIL score with our guided solutions.",
      icon: <TrendingUp className="w-8 h-8" />,
      color: "bg-purple-50 text-purple-600"
    }
  ];

  return (
    <section id="services" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">Our Loan Solutions</h2>
          <p className="text-slate-600 max-w-2xl mx-auto">Tailored financial products designed to meet your specific needs with speed and transparency.</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, idx) => (
            <motion.div 
              key={idx}
              whileHover={{ y: -10 }}
              className="p-8 rounded-2xl bg-white border border-slate-100 shadow-xl shadow-slate-200/50 flex flex-col h-full"
            >
              <div className={cn("w-16 h-16 rounded-xl flex items-center justify-center mb-6", service.color)}>
                {service.icon}
              </div>
              <h3 className="text-xl font-bold text-primary mb-2">{service.title}</h3>
              <p className="text-accent font-bold mb-4">{service.limit}</p>
              <p className="text-slate-600 mb-8 flex-grow">{service.desc}</p>
              <button className="text-primary font-bold flex items-center gap-2 hover:gap-3 transition-all">
                Learn More <ArrowRight className="w-4 h-4" />
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const EMICalculator = () => {
  const [amount, setAmount] = useState(100000);
  const [tenure, setTenure] = useState(12);
  const rate = 10.49;

  const calculateEMI = () => {
    const r = rate / 12 / 100;
    const n = tenure;
    const emi = (amount * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
    return Math.round(emi);
  };

  return (
    <section id="calculators" className="py-20 bg-slate-soft">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto bg-primary rounded-3xl overflow-hidden shadow-2xl flex flex-col md:flex-row">
          <div className="p-8 md:p-12 flex-1">
            <h2 className="text-3xl font-bold text-white mb-8">EMI Calculator</h2>
            
            <div className="space-y-10">
              <div>
                <div className="flex justify-between mb-4">
                  <label className="text-slate-300 font-medium">Loan Amount</label>
                  <span className="text-white font-bold text-xl">₹{amount.toLocaleString()}</span>
                </div>
                <input 
                  type="range" 
                  min="10000" 
                  max="1000000" 
                  step="10000"
                  value={amount}
                  onChange={(e) => setAmount(Number(e.target.value))}
                  className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-accent"
                />
              </div>

              <div>
                <div className="flex justify-between mb-4">
                  <label className="text-slate-300 font-medium">Tenure (Months)</label>
                  <span className="text-white font-bold text-xl">{tenure} Months</span>
                </div>
                <input 
                  type="range" 
                  min="3" 
                  max="60" 
                  step="3"
                  value={tenure}
                  onChange={(e) => setTenure(Number(e.target.value))}
                  className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-accent"
                />
              </div>

              <div className="flex justify-between items-center p-4 bg-slate-800/50 rounded-xl border border-slate-700">
                <span className="text-slate-300">Interest Rate</span>
                <span className="text-accent font-bold">{rate}% p.a.</span>
              </div>
            </div>
          </div>

          <div className="bg-slate-900 p-8 md:p-12 md:w-80 flex flex-col justify-center items-center text-center">
            <p className="text-slate-400 text-sm uppercase tracking-widest mb-2">Your Monthly EMI</p>
            <h3 className="text-5xl font-bold text-white mb-8">₹{calculateEMI().toLocaleString()}</h3>
            <button className="w-full bg-accent hover:bg-emerald-600 text-white py-4 rounded-xl font-bold transition-all shadow-lg shadow-accent/20">
              Apply for this Amount
            </button>
            <p className="text-slate-500 text-xs mt-6">
              *Indicative values. Final rates depend on credit profile.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

const Testimonials = () => {
  const reviews = [
    {
      name: "Rajesh K.",
      role: "Small Business Owner",
      text: "Avetara helped me restock my inventory before Diwali. The process was completely online, and I got the money the same day!",
      image: "https://picsum.photos/seed/user1/100/100"
    },
    {
      name: "Priya S.",
      role: "Software Engineer",
      text: "Needed a personal loan for my sister's wedding. Compared many apps, but Avetara had the lowest interest and fastest approval.",
      image: "https://picsum.photos/seed/user2/100/100"
    },
    {
      name: "Amit M.",
      role: "Retailer",
      text: "Zero paperwork is not just a marketing slogan here. It actually works via DigiLocker. Highly recommended for MSMEs.",
      image: "https://picsum.photos/seed/user3/100/100"
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-primary text-center mb-16">What Our Customers Say</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((review, idx) => (
            <div key={idx} className="p-8 rounded-2xl bg-slate-soft border border-slate-100 relative">
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />)}
              </div>
              <p className="text-slate-700 italic mb-8">"{review.text}"</p>
              <div className="flex items-center gap-4">
                <img src={review.image} alt={review.name} className="w-12 h-12 rounded-full" referrerPolicy="no-referrer" />
                <div>
                  <h4 className="font-bold text-primary">{review.name}</h4>
                  <p className="text-slate-500 text-sm">{review.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const FAQ = () => {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  const faqs = [
    {
      q: "What is the minimum salary required?",
      a: "For salaried professionals, a minimum monthly take-home salary of ₹15,000 is required."
    },
    {
      q: "What CIBIL score is needed for approval?",
      a: "We generally look for a CIBIL score of 650 or above, but we also consider other factors for first-time borrowers."
    },
    {
      q: "Are there any pre-closure charges?",
      a: "No, Avetara offers zero pre-closure charges after the first 3 EMIs are paid."
    },
    {
      q: "How long does the disbursement take?",
      a: "Once approved and e-signed, the funds are usually transferred to your bank account within 2 to 24 hours."
    }
  ];

  return (
    <section className="py-20 bg-slate-soft">
      <div className="container mx-auto px-4 max-w-3xl">
        <h2 className="text-3xl font-bold text-primary text-center mb-12">Frequently Asked Questions</h2>
        <div className="space-y-4">
          {faqs.map((faq, idx) => (
            <div key={idx} className="bg-white rounded-xl border border-slate-200 overflow-hidden">
              <button 
                onClick={() => setOpenIdx(openIdx === idx ? null : idx)}
                className="w-full p-6 flex items-center justify-between text-left font-bold text-primary"
              >
                {faq.q}
                <ChevronDown className={cn("w-5 h-5 transition-transform", openIdx === idx && "rotate-180")} />
              </button>
              <AnimatePresence>
                {openIdx === idx && (
                  <motion.div 
                    initial={{ height: 0 }}
                    animate={{ height: 'auto' }}
                    exit={{ height: 0 }}
                    className="overflow-hidden"
                  >
                    <div className="p-6 pt-0 text-slate-600 border-t border-slate-50">
                      {faq.a}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-primary text-white pt-20 pb-10">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center gap-2 mb-6">
              <ShieldCheck className="text-accent w-8 h-8" />
              <span className="text-2xl font-bold tracking-tight">Avetara</span>
            </div>
            <p className="text-slate-400 mb-6">
              India's most trusted digital lending platform. Fast, secure, and 100% transparent.
            </p>
            <div className="flex gap-4">
              {/* Social icons would go here */}
            </div>
          </div>
          
          <div>
            <h4 className="font-bold text-lg mb-6">Quick Links</h4>
            <ul className="space-y-4 text-slate-400">
              <li><a href="#" className="hover:text-accent transition-colors">Personal Loans</a></li>
              <li><a href="#" className="hover:text-accent transition-colors">Business Loans</a></li>
              <li><a href="#" className="hover:text-accent transition-colors">EMI Calculator</a></li>
              <li><a href="#" className="hover:text-accent transition-colors">Check Eligibility</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-6">Support</h4>
            <ul className="space-y-4 text-slate-400">
              <li><a href="#" className="hover:text-accent transition-colors">Help Center</a></li>
              <li><a href="#" className="hover:text-accent transition-colors">Grievance Redressal</a></li>
              <li><a href="#" className="hover:text-accent transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-accent transition-colors">Terms & Conditions</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-6">Contact Us</h4>
            <ul className="space-y-4 text-slate-400">
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-accent" />
                <span>1800-123-4567</span>
              </li>
              <li className="flex items-center gap-3">
                <MessageCircle className="w-5 h-5 text-accent" />
                <span>WhatsApp: +91 98765 43210</span>
              </li>
              <li className="text-sm">
                123, Fintech Hub, BKC, Mumbai, Maharashtra - 400051
              </li>
            </ul>
          </div>
        </div>
        
        <div className="pt-10 border-t border-slate-800 text-center">
          <p className="text-slate-500 text-xs leading-relaxed max-w-4xl mx-auto">
            Avetara is a digital lending platform. Loans are disbursed by our RBI-registered NBFC partners. 
            All loans are subject to credit approval and documentation. Interest rates range from 10.49% to 36% p.a. 
            Repayment tenure from 3 to 60 months. Processing fees up to 3% may apply.
          </p>
          <p className="text-slate-600 text-sm mt-8">
            © 2026 Avetara Finance. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

// --- Main App ---

export default function App() {
  const [showApplication, setShowApplication] = useState(false);

  return (
    <div className="min-h-screen">
      <Header onApply={() => setShowApplication(true)} />
      
      <main>
        <Hero onApply={() => setShowApplication(true)} />
        <TrustBar />
        
        <Services />
        
        <section className="py-20 bg-slate-soft overflow-hidden">
          <div className="container mx-auto px-4">
            <div className="flex flex-col md:flex-row items-center gap-16">
              <div className="flex-1 order-2 md:order-1">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-4">
                    <div className="bg-white p-6 rounded-2xl shadow-lg border border-slate-100">
                      <Zap className="text-accent w-10 h-10 mb-4" />
                      <h4 className="font-bold text-primary">Fast Approval</h4>
                      <p className="text-sm text-slate-500">AI-driven instant underwriting.</p>
                    </div>
                    <div className="bg-white p-6 rounded-2xl shadow-lg border border-slate-100">
                      <CheckCircle2 className="text-accent w-10 h-10 mb-4" />
                      <h4 className="font-bold text-primary">Zero Paperwork</h4>
                      <p className="text-sm text-slate-500">100% digital KYC via DigiLocker.</p>
                    </div>
                  </div>
                  <div className="space-y-4 mt-8">
                    <div className="bg-white p-6 rounded-2xl shadow-lg border border-slate-100">
                      <TrendingUp className="text-accent w-10 h-10 mb-4" />
                      <h4 className="font-bold text-primary">Low Rates</h4>
                      <p className="text-sm text-slate-500">Starting at just 10.49% p.a.</p>
                    </div>
                    <div className="bg-white p-6 rounded-2xl shadow-lg border border-slate-100">
                      <ShieldCheck className="text-accent w-10 h-10 mb-4" />
                      <h4 className="font-bold text-primary">No Hidden Fees</h4>
                      <p className="text-sm text-slate-500">Complete transparency.</p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="flex-1 order-1 md:order-2">
                <h2 className="text-3xl md:text-4xl font-bold text-primary mb-6">Why Choose Avetara?</h2>
                <p className="text-slate-600 mb-8">We've reimagined the lending experience for the modern Indian borrower. No more bank visits, no more endless paperwork.</p>
                <ul className="space-y-4">
                  {[
                    "Instant eligibility check in 2 minutes",
                    "Funds disbursed within 24 hours of approval",
                    "Flexible repayment options up to 60 months",
                    "Secure data handling with bank-grade encryption"
                  ].map((item, i) => (
                    <li key={i} className="flex items-center gap-3 text-slate-700 font-medium">
                      <div className="w-6 h-6 rounded-full bg-accent/10 flex items-center justify-center text-accent">
                        <CheckCircle2 className="w-4 h-4" />
                      </div>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section className="py-20 bg-white">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl md:text-4xl font-bold text-primary text-center mb-16">How It Works</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12 relative">
              <div className="hidden md:block absolute top-1/2 left-0 right-0 h-0.5 bg-slate-100 -translate-y-1/2 z-0"></div>
              {[
                { step: "1", title: "Apply Online", desc: "Fill a 2-minute secure form with basic details." },
                { step: "2", title: "Instant Approval", desc: "Verify identity via Aadhaar/PAN instantly." },
                { step: "3", title: "Get Funds", desc: "Money transferred directly to your bank account." }
              ].map((item, i) => (
                <div key={i} className="relative z-10 text-center">
                  <div className="w-16 h-16 bg-accent text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-6 shadow-xl shadow-accent/20">
                    {item.step}
                  </div>
                  <h3 className="text-xl font-bold text-primary mb-3">{item.title}</h3>
                  <p className="text-slate-600">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <EMICalculator />
        <Testimonials />
        
        <section className="py-20">
          <div className="container mx-auto px-4">
            <div className="bg-accent rounded-3xl p-8 md:p-16 text-center text-white shadow-2xl shadow-accent/30 relative overflow-hidden">
              <div className="relative z-10">
                <h2 className="text-3xl md:text-5xl font-bold mb-6">Need funds urgently? Let's get you approved today.</h2>
                <p className="text-emerald-50 text-lg mb-10 max-w-2xl mx-auto opacity-90">Join over 1,00,000+ Indians who have achieved their dreams with Avetara.</p>
                <button 
                  onClick={() => setShowApplication(true)}
                  className="bg-white text-accent hover:bg-slate-50 px-10 py-5 rounded-full font-bold text-xl transition-all shadow-xl"
                >
                  Start My Application
                </button>
              </div>
              {/* Decorative circles */}
              <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2"></div>
              <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/10 rounded-full translate-y-1/2 -translate-x-1/2"></div>
            </div>
          </div>
        </section>

        <FAQ />
      </main>

      <Footer />

      {/* Sticky Mobile Bar */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 p-4 bg-white/80 backdrop-blur-md border-t border-slate-200 z-40">
        <button 
          onClick={() => setShowApplication(true)}
          className="w-full bg-accent text-white py-4 rounded-xl font-bold text-lg shadow-lg shadow-accent/20"
        >
          Apply Now
        </button>
      </div>

      {/* WhatsApp Floating Button */}
      <a 
        href="https://wa.me/919876543210" 
        target="_blank" 
        rel="noopener noreferrer"
        className="fixed bottom-24 md:bottom-8 right-6 w-14 h-14 bg-[#25D366] text-white rounded-full flex items-center justify-center shadow-2xl z-40 hover:scale-110 transition-transform"
      >
        <MessageCircle className="w-8 h-8" />
      </a>

      {/* Application Modal */}
      <AnimatePresence>
        {showApplication && (
          <ApplicationModal onClose={() => setShowApplication(false)} />
        )}
      </AnimatePresence>
    </div>
  );
}

// --- Application Funnel ---

const ApplicationModal = ({ onClose }: { onClose: () => void }) => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    mobile: '',
    otp: '',
    pan: '',
    email: '',
    amount: 100000,
    employment: 'Salaried',
    income: '₹30k+'
  });

  const nextStep = () => setStep(s => s + 1);

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-primary/60 backdrop-blur-sm"
      />
      
      <motion.div 
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.9, y: 20 }}
        className="relative w-full max-w-lg bg-white rounded-3xl shadow-2xl overflow-hidden"
      >
        <div className="p-4 bg-slate-50 border-b border-slate-100 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-accent animate-pulse" />
            <span className="text-xs font-bold text-slate-500 uppercase tracking-widest">Step {step} of 3</span>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-slate-200 rounded-full transition-colors">
            <X className="w-5 h-5 text-slate-400" />
          </button>
        </div>

        <div className="p-8">
          {step === 1 && (
            <div className="space-y-6">
              <div className="text-center">
                <h3 className="text-2xl font-bold text-primary mb-2">Welcome to Avetara</h3>
                <p className="text-slate-500">Enter your mobile number to get started</p>
              </div>
              <div className="space-y-4">
                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 font-bold">+91</span>
                  <input 
                    type="tel" 
                    placeholder="Enter 10-digit mobile number"
                    className="w-full pl-14 pr-4 py-4 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-accent focus:border-transparent outline-none transition-all font-bold text-lg"
                    value={formData.mobile}
                    onChange={(e) => setFormData({...formData, mobile: e.target.value.replace(/\D/g, '').slice(0, 10)})}
                  />
                </div>
                <button 
                  disabled={formData.mobile.length !== 10}
                  onClick={nextStep}
                  className="w-full bg-accent disabled:opacity-50 disabled:cursor-not-allowed text-white py-4 rounded-xl font-bold text-lg shadow-lg shadow-accent/20 transition-all active:scale-95"
                >
                  Send OTP
                </button>
                <p className="text-center text-xs text-slate-400">
                  By continuing, you agree to our Terms & Privacy Policy.
                </p>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-6">
              <div className="text-center">
                <h3 className="text-2xl font-bold text-primary mb-2">Verify Identity</h3>
                <p className="text-slate-500">We've sent an OTP to +91 {formData.mobile}</p>
              </div>
              <div className="space-y-4">
                <input 
                  type="text" 
                  placeholder="Enter 6-digit OTP"
                  className="w-full px-4 py-4 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-accent focus:border-transparent outline-none text-center font-bold text-2xl tracking-[0.5em]"
                  maxLength={6}
                />
                <div className="grid grid-cols-1 gap-4">
                  <input 
                    type="text" 
                    placeholder="PAN Card Number"
                    className="w-full px-4 py-4 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-accent focus:border-transparent outline-none font-bold uppercase"
                    value={formData.pan}
                    onChange={(e) => setFormData({...formData, pan: e.target.value.toUpperCase().slice(0, 10)})}
                  />
                  <input 
                    type="email" 
                    placeholder="Email Address"
                    className="w-full px-4 py-4 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-accent focus:border-transparent outline-none font-medium"
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                  />
                </div>
                <button 
                  onClick={nextStep}
                  className="w-full bg-accent text-white py-4 rounded-xl font-bold text-lg shadow-lg shadow-accent/20 transition-all"
                >
                  Verify & Continue
                </button>
                <div className="flex items-center justify-center gap-2 text-xs text-slate-400">
                  <ShieldCheck className="w-4 h-4 text-accent" />
                  <span>Checking your rate will NOT impact your credit score.</span>
                </div>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-6">
              <div className="text-center">
                <h3 className="text-2xl font-bold text-primary mb-2">Loan Details</h3>
                <p className="text-slate-500">Almost there! Tell us what you need.</p>
              </div>
              <div className="space-y-6">
                <div>
                  <div className="flex justify-between mb-2">
                    <label className="text-sm font-bold text-slate-500">Loan Amount</label>
                    <span className="text-primary font-bold">₹{formData.amount.toLocaleString()}</span>
                  </div>
                  <input 
                    type="range" 
                    min="10000" 
                    max="500000" 
                    step="5000"
                    value={formData.amount}
                    onChange={(e) => setFormData({...formData, amount: Number(e.target.value)})}
                    className="w-full h-2 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-accent"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-bold text-slate-400 uppercase mb-2 block">Employment</label>
                    <select 
                      className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl font-medium outline-none focus:ring-2 focus:ring-accent"
                      value={formData.employment}
                      onChange={(e) => setFormData({...formData, employment: e.target.value})}
                    >
                      <option>Salaried</option>
                      <option>Self-Employed</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-xs font-bold text-slate-400 uppercase mb-2 block">Monthly Income</label>
                    <select 
                      className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl font-medium outline-none focus:ring-2 focus:ring-accent"
                      value={formData.income}
                      onChange={(e) => setFormData({...formData, income: e.target.value})}
                    >
                      <option>₹15k-₹30k</option>
                      <option>₹30k-₹50k</option>
                      <option>₹50k+</option>
                    </select>
                  </div>
                </div>

                <button 
                  onClick={() => {
                    alert("Application Submitted! Our team will contact you shortly.");
                    onClose();
                  }}
                  className="w-full bg-accent text-white py-4 rounded-xl font-bold text-lg shadow-lg shadow-accent/20 transition-all"
                >
                  Get My Loan Offer
                </button>
                
                <div className="p-4 bg-emerald-50 rounded-xl border border-emerald-100 flex items-center gap-3">
                  <div className="w-10 h-10 bg-accent rounded-full flex items-center justify-center text-white shrink-0">
                    <TrendingUp className="w-5 h-5" />
                  </div>
                  <p className="text-xs text-emerald-800 font-medium">
                    Based on your profile, you have a <span className="font-bold">High Probability</span> of approval.
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Progress Bar */}
        <div className="h-1.5 bg-slate-100 w-full">
          <motion.div 
            initial={{ width: 0 }}
            animate={{ width: `${(step / 3) * 100}%` }}
            className="h-full bg-accent"
          />
        </div>
      </motion.div>
    </div>
  );
};
