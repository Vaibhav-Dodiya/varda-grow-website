import { useState } from 'react';
import { 
  Menu, 
  X, 
  ShoppingBag, 
  ArrowRight, 
  Check, 
  MessageSquare, 
  ShieldCheck, 
  Sparkles, 
  Heart, 
  HelpCircle, 
  Star, 
  Send, 
  Leaf, 
  MapPin, 
  Award,
  ChevronDown,
  Clock,
  Sparkle
} from 'lucide-react';
import heroProductImg from './assets/hero_product.png';

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeGalleryTab, setActiveGalleryTab] = useState('pack'); // 'pack', 'details', 'soil'
  
  // Plant Clinic Form State
  const [clinicName, setClinicName] = useState('');
  const [clinicPhone, setClinicPhone] = useState('');
  const [clinicPlantType, setClinicPlantType] = useState('Indoor Foliage');
  const [clinicProblem, setClinicProblem] = useState('');
  
  // FAQ Accordion State
  const [openFaq, setOpenFaq] = useState(null);

  // Smooth scroll helper
  const scrollToSection = (id) => {
    setIsMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Plant Clinic Form Submit
  const handleClinicSubmit = (e) => {
    e.preventDefault();
    if (!clinicName || !clinicPhone || !clinicProblem) {
      alert('Please fill in all the fields so we can help your plant!');
      return;
    }
    
    // Format the WhatsApp Message
    const message = `🌱 *Varda Grow - Plant Clinic Request* 🌱\n\n` +
      `👤 *Name:* ${clinicName}\n` +
      `📞 *WhatsApp:* ${clinicPhone}\n` +
      `🪴 *Plant Type:* ${clinicPlantType}\n` +
      `⚠️ *Problem Description:* ${clinicProblem}\n\n` +
      `Please mix a custom remedy using Neem Khali, Sarso Khali, and aged manure!`;
      
    const encodedMessage = encodeURIComponent(message);
    // Redirect to Founder's WhatsApp (Indore Only / Betma Head Office)
    const whatsappUrl = `https://wa.me/919876543210?text=${encodedMessage}`;
    window.open(whatsappUrl, '_blank');
  };

  const toggleFaq = (index) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  const faqs = [
    {
      q: "Does it smell?",
      a: "Absolutely not! Unlike raw cow dung, our premium manure undergoes a scientific 3-year decomposition and aging process. This completely breaks down organic matter, eliminating all odor and leaving a rich, earthy forest-soil fragrance."
    },
    {
      q: "Is it safe for delicate indoor plants?",
      a: "Yes, it is 100% safe. Because Varda Grow is fully cured and aged for 3 years, the fermentation process is complete. It is 'cool' manure, meaning it won't generate heat in the soil and will never burn your delicate plant roots."
    },
    {
      q: "How often should I apply Varda Grow to my plants?",
      a: "For general maintenance, we recommend adding 2-3 tablespoons (approx. 50g) to a medium-sized pot once every 21-30 days. Gently aerate the topsoil, mix the manure in, and water immediately."
    },
    {
      q: "What makes Varda Grow different from regular nursery manure?",
      a: "Most nursery manure is aged for only 3-6 months, containing high weed seeds, active pathogens, and root-burning ammonia. Varda Grow is aged for a full 3 years, weed-screened, nitrogen-boosted, and handmade in small batches on our family farm in Betma, Indore."
    }
  ];

  return (
    <div className="min-h-screen bg-[#F5F0E6] text-[#3E2723] font-sans antialiased selection:bg-[#274E13]/20 selection:text-[#274E13]">
      
      {/* Top Banner (Earthy promo) */}
      <div className="bg-[#274E13] text-[#F5F0E6] text-xs py-2 px-4 text-center font-medium tracking-wide flex items-center justify-center gap-2">
        <Sparkle size={12} className="text-[#F5F0E6] animate-pulse" />
        <span>Indore Pride: Cured for 36 months on our farm in Betma. Zero Odor guaranteed!</span>
      </div>

      {/* NAVBAR */}
      <nav className="sticky top-0 z-50 backdrop-blur-md bg-[#F5F0E6]/90 border-b border-[#E5DFD3] transition-all duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <div className="flex-shrink-0 flex items-center cursor-pointer" onClick={() => window.scrollTo({top: 0, behavior: 'smooth'})}>
              <span className="font-serif-title text-2xl md:text-3xl font-bold tracking-tight text-[#274E13]">
                वरदा <span className="font-light text-[#3E2723]/60">|</span> Varda Grow
              </span>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-8">
              <button onClick={() => scrollToSection('shop')} className="text-sm font-semibold hover:text-[#274E13] transition-colors cursor-pointer">Shop</button>
              <button onClick={() => scrollToSection('why-choose')} className="text-sm font-semibold hover:text-[#274E13] transition-colors cursor-pointer">Why Varda</button>
              <button onClick={() => scrollToSection('clinic')} className="text-sm font-semibold hover:text-[#274E13] transition-colors cursor-pointer">Plant Clinic</button>
              <button onClick={() => scrollToSection('faq')} className="text-sm font-semibold hover:text-[#274E13] transition-colors cursor-pointer">FAQ</button>
              
              <button 
                onClick={() => scrollToSection('shop')}
                className="bg-[#274E13] hover:bg-[#1b360d] text-[#F5F0E6] px-5 py-2.5 rounded-full text-sm font-semibold tracking-wide shadow-md hover:shadow-lg transition-all duration-300 cursor-pointer flex items-center gap-1.5"
              >
                <ShoppingBag size={16} />
                <span>Shop 1KG</span>
              </button>
            </div>

            {/* Mobile menu button */}
            <div className="md:hidden flex items-center">
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="inline-flex items-center justify-center p-2 rounded-md text-[#3E2723] hover:text-[#274E13] focus:outline-none cursor-pointer"
                aria-expanded="false"
              >
                {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu (Animated slide down) */}
        <div className={`md:hidden bg-[#F5F0E6] border-b border-[#E5DFD3] transition-all duration-300 overflow-hidden ${isMenuOpen ? 'max-h-80 opacity-100' : 'max-h-0 opacity-0'}`}>
          <div className="px-2 pt-2 pb-4 space-y-1 sm:px-3">
            <button onClick={() => scrollToSection('shop')} className="block w-full text-left px-3 py-2 text-base font-medium hover:bg-[#ECE6D9] rounded-md">Shop</button>
            <button onClick={() => scrollToSection('why-choose')} className="block w-full text-left px-3 py-2 text-base font-medium hover:bg-[#ECE6D9] rounded-md">Why Varda</button>
            <button onClick={() => scrollToSection('clinic')} className="block w-full text-left px-3 py-2 text-base font-medium hover:bg-[#ECE6D9] rounded-md">Plant Clinic</button>
            <button onClick={() => scrollToSection('faq')} className="block w-full text-left px-3 py-2 text-base font-medium hover:bg-[#ECE6D9] rounded-md">FAQ</button>
            <div className="pt-2 px-3">
              <button 
                onClick={() => scrollToSection('shop')}
                className="w-full bg-[#274E13] hover:bg-[#1b360d] text-[#F5F0E6] py-3 rounded-xl font-semibold shadow-md flex items-center justify-center gap-2"
              >
                <ShoppingBag size={18} />
                <span>Buy Now - ₹249</span>
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* HERO SECTION */}
      <header className="relative py-12 md:py-24 overflow-hidden">
        {/* Abstract farm curves overlay */}
        <div className="absolute top-0 right-0 -z-10 w-96 h-96 rounded-full bg-[#274E13]/5 blur-3xl pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 -z-10 w-96 h-96 rounded-full bg-[#3E2723]/5 blur-3xl pointer-events-none"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            
            {/* Left Column: Premium Mockup Image */}
            <div className="order-2 lg:order-1 flex flex-col items-center animate-fade-in-up">
              <div className="relative group max-w-md w-full">
                {/* Premium glowing background behind image */}
                <div className="absolute -inset-1.5 bg-gradient-to-tr from-[#274E13] to-[#F5F0E6] rounded-2xl blur opacity-25 group-hover:opacity-45 transition duration-1000 group-hover:duration-200"></div>
                
                <div className="relative overflow-hidden rounded-2xl bg-white border border-[#E5DFD3] shadow-2xl p-4 transition-transform duration-500 hover:scale-[1.02]">
                  <img 
                    src={heroProductImg} 
                    alt="Varda Grow Kraft standup pouch standing next to a healthy, green money plant" 
                    className="w-full h-auto object-cover rounded-xl"
                  />
                  
                  {/* Organic Badge floating on image */}
                  <span className="absolute top-8 left-8 bg-[#274E13] text-[#F5F0E6] text-xs font-bold tracking-wider uppercase px-3 py-1.5 rounded-full shadow-md flex items-center gap-1">
                    <Leaf size={12} className="fill-current" />
                    <span>3-Year Cured</span>
                  </span>
                </div>
              </div>
              
              {/* Micro-testimonial snippet */}
              <div className="mt-6 flex items-center gap-3 bg-white/50 backdrop-blur-sm border border-[#E5DFD3] rounded-full py-2 px-4 shadow-sm">
                <div className="flex text-amber-500">
                  {[...Array(5)].map((_, i) => <Star key={i} size={14} className="fill-current" />)}
                </div>
                <span className="text-xs font-medium text-body-gray">"My rubber plant exploded with 4 new leaves in 2 weeks!" – Ritu K., Indore</span>
              </div>
            </div>

            {/* Right Column: Copy & Actions */}
            <div className="order-1 lg:order-2 space-y-8 text-center lg:text-left animate-fade-in-up animation-delay-100">
              <div className="space-y-4">
                <div className="inline-flex items-center gap-1.5 bg-[#274E13]/10 text-[#274E13] px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider">
                  <Award size={14} />
                  <span>100% Pure Farm-to-Pot</span>
                </div>
                
                <h1 className="font-serif-title text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight text-[#3E2723]">
                  Premium Desi Manure.<br />
                  <span className="text-[#274E13] italic font-normal">Zero Smell.</span><br />
                  Explosive Growth.
                </h1>
                
                <p className="text-lg md:text-xl text-body-gray max-w-xl mx-auto lg:mx-0 leading-relaxed font-light">
                  3-year aged organic plant food, direct from our family farm in Betma. Double-composted for indoor house plants and kitchen gardens.
                </p>
              </div>

              {/* Core Features Horizontal Row */}
              <div className="grid grid-cols-3 gap-2 sm:gap-4 max-w-md mx-auto lg:mx-0">
                <div className="bg-white/60 border border-[#E5DFD3] rounded-xl p-3 text-center shadow-sm">
                  <Clock size={20} className="mx-auto text-[#274E13] mb-1.5" />
                  <span className="block text-xs font-bold">36 Months Cured</span>
                </div>
                <div className="bg-white/60 border border-[#E5DFD3] rounded-xl p-3 text-center shadow-sm">
                  <Leaf size={20} className="mx-auto text-[#274E13] mb-1.5" />
                  <span className="block text-xs font-bold">Odor Free</span>
                </div>
                <div className="bg-white/60 border border-[#E5DFD3] rounded-xl p-3 text-center shadow-sm">
                  <ShieldCheck size={20} className="mx-auto text-[#274E13] mb-1.5" />
                  <span className="block text-xs font-bold">Weed Screened</span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
                <a 
                  href="https://www.amazon.in" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto bg-[#274E13] hover:bg-[#1b360d] text-[#F5F0E6] py-4 px-8 rounded-xl font-bold shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-0.5 flex items-center justify-center gap-2 group text-center cursor-pointer"
                >
                  <ShoppingBag size={20} />
                  <span>Buy on Amazon</span>
                  <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                </a>
                
                <a 
                  href="https://wa.me/919876543210?text=Hi!%20I'd%20like%20to%20order%20Varda%20Grow%20organic%20manure%20directly."
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto border-2 border-[#274E13] text-[#274E13] hover:bg-[#274E13] hover:text-[#F5F0E6] py-4 px-8 rounded-xl font-bold transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer"
                >
                  <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                    <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.724-1.455L0 24zm6.59-4.846c1.6.95 3.18 1.449 4.825 1.451 5.436 0 9.86-4.37 9.864-9.799.002-2.63-1.023-5.101-2.885-6.965C16.528 2.016 14.062.99 11.457.99c-5.43 0-9.853 4.37-9.858 9.8.001 1.95.507 3.82 1.48 5.512L1.93 21.625l5.52-1.442z" />
                  </svg>
                  <span>Order Direct (WhatsApp)</span>
                </a>
              </div>

              {/* Security/Trust Footer */}
              <div className="flex items-center justify-center lg:justify-start gap-6 text-xs text-body-gray/80 font-medium">
                <span className="flex items-center gap-1">✓ Secure Checkout</span>
                <span className="flex items-center gap-1">✓ Farm Direct</span>
                <span className="flex items-center gap-1">✓ Hand-Packed in Betma</span>
              </div>
            </div>

          </div>
        </div>
      </header>

      {/* PRODUCT SHOP ZONE */}
      <section id="shop" className="py-20 bg-white border-y border-[#E5DFD3]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <span className="text-[#274E13] font-bold text-xs uppercase tracking-widest block">Direct to Consumer</span>
            <h2 className="font-serif-title text-3xl md:text-4xl lg:text-5xl font-bold">Bring Home the Secret of Lush Greenery</h2>
            <div className="h-1 w-20 bg-[#274E13] mx-auto rounded"></div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            
            {/* Left Column: Interactive Image Gallery */}
            <div className="lg:col-span-6 space-y-6">
              <div className="relative border border-[#E5DFD3] rounded-2xl p-4 bg-[#F5F0E6]/30 shadow-md">
                
                {/* Simulated Tabbed Views for Details */}
                {activeGalleryTab === 'pack' && (
                  <img 
                    src={heroProductImg} 
                    alt="Varda Grow 1KG Kraft Pouch Pack" 
                    className="w-full h-auto object-cover rounded-xl animate-fade-in-up duration-300"
                  />
                )}
                {activeGalleryTab === 'details' && (
                  <div className="relative rounded-xl overflow-hidden animate-fade-in-up duration-300">
                    <img 
                      src={heroProductImg} 
                      alt="Varda Grow Nutrient Breakdown Zoom" 
                      className="w-full h-auto object-cover scale-150 translate-y-8 rounded-xl blur-[0.5px]"
                    />
                    <div className="absolute inset-0 bg-[#274E13]/80 flex flex-col justify-center p-8 text-[#F5F0E6] space-y-3">
                      <h4 className="font-serif-title text-xl font-bold">Perfect NPK Ratio</h4>
                      <p className="text-sm leading-relaxed">Naturally rich in Plant-Available Nitrogen (2.4%), Phosphorus (1.8%), Potash (2.1%), plus Trace Minerals from Neem and Mustard Cake infusions.</p>
                      <div className="grid grid-cols-3 gap-2 pt-3 border-t border-[#F5F0E6]/20 text-center">
                        <div>
                          <span className="block text-lg font-bold">Nitrogen</span>
                          <span className="text-[10px] uppercase opacity-75">Growth</span>
                        </div>
                        <div>
                          <span className="block text-lg font-bold">Phos</span>
                          <span className="text-[10px] uppercase opacity-75">Roots</span>
                        </div>
                        <div>
                          <span className="block text-lg font-bold">Potash</span>
                          <span className="text-[10px] uppercase opacity-75">Blooms</span>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
                {activeGalleryTab === 'soil' && (
                  <div className="relative rounded-xl overflow-hidden animate-fade-in-up duration-300">
                    <img 
                      src={heroProductImg} 
                      alt="Organic Manure Soil Texture Closeup" 
                      className="w-full h-auto object-cover scale-[2] translate-y-12 rounded-xl blur-[1.5px]"
                    />
                    <div className="absolute inset-0 bg-[#3E2723]/90 flex flex-col justify-center p-8 text-[#F5F0E6] space-y-3">
                      <h4 className="font-serif-title text-xl font-bold">Fully Decomposed Structure</h4>
                      <p className="text-sm leading-relaxed">It looks and feels like premium dark chocolate crumbles. Fine screened, earthy smelling, holds 3x its weight in water, and provides long-term microbial health.</p>
                      <ul className="text-xs space-y-1 text-[#F5F0E6]/90">
                        <li>• Moisture retention up to 60%</li>
                        <li>• Packed with beneficial mycorrhizae</li>
                        <li>• Aerated texture prevents root-rot</li>
                      </ul>
                    </div>
                  </div>
                )}

                {/* Floating Discount Badge */}
                <div className="absolute top-8 right-8 bg-amber-600 text-[#F5F0E6] text-xs font-bold px-3 py-1.5 rounded-full shadow-md">
                  SAVE 37%
                </div>
              </div>

              {/* Gallery Controls */}
              <div className="grid grid-cols-3 gap-4">
                <button 
                  onClick={() => setActiveGalleryTab('pack')}
                  className={`border-2 rounded-xl p-2.5 transition-all text-xs font-bold cursor-pointer ${activeGalleryTab === 'pack' ? 'border-[#274E13] bg-[#274E13]/5' : 'border-[#E5DFD3] hover:border-[#274E13]/50'}`}
                >
                  <span className="block text-center text-[#274E13] font-serif-title">Front View</span>
                  <span className="block text-[10px] text-body-gray text-center font-normal">Kraft Pack</span>
                </button>
                <button 
                  onClick={() => setActiveGalleryTab('details')}
                  className={`border-2 rounded-xl p-2.5 transition-all text-xs font-bold cursor-pointer ${activeGalleryTab === 'details' ? 'border-[#274E13] bg-[#274E13]/5' : 'border-[#E5DFD3] hover:border-[#274E13]/50'}`}
                >
                  <span className="block text-center text-[#274E13] font-serif-title">Nutrients</span>
                  <span className="block text-[10px] text-body-gray text-center font-normal">Analysis Breakdown</span>
                </button>
                <button 
                  onClick={() => setActiveGalleryTab('soil')}
                  className={`border-2 rounded-xl p-2.5 transition-all text-xs font-bold cursor-pointer ${activeGalleryTab === 'soil' ? 'border-[#274E13] bg-[#274E13]/5' : 'border-[#E5DFD3] hover:border-[#274E13]/50'}`}
                >
                  <span className="block text-center text-[#274E13] font-serif-title">Texture</span>
                  <span className="block text-[10px] text-body-gray text-center font-normal">Soil Closeup</span>
                </button>
              </div>
            </div>

            {/* Right Column: Buying Options & Details */}
            <div className="lg:col-span-6 space-y-6">
              
              {/* Product Info */}
              <div className="space-y-2.5">
                <div className="flex items-center gap-2">
                  <div className="flex text-amber-500">
                    {[...Array(5)].map((_, i) => <Star key={i} size={16} className="fill-current" />)}
                  </div>
                  <span className="text-sm font-semibold text-[#274E13]">(184 Happy Gardeners)</span>
                </div>
                <h3 className="font-serif-title text-3xl font-bold text-[#3E2723]">Varda Grow Premium aged Manure (1KG)</h3>
                <p className="text-[#274E13] text-sm font-semibold">Indore Special Organic Formula</p>
              </div>

              {/* Price & Stock */}
              <div className="flex items-baseline gap-4 py-2 border-y border-[#E5DFD3]">
                <span className="text-3xl font-extrabold text-[#3E2723]">₹249</span>
                <span className="text-lg text-body-gray/60 line-through">₹399</span>
                <span className="bg-[#274E13]/10 text-[#274E13] text-xs font-bold px-2 py-1 rounded">Tax Included</span>
                <span className="ml-auto text-xs font-semibold text-emerald-600 flex items-center gap-1 animate-pulse">
                  <span className="h-2 w-2 rounded-full bg-emerald-600"></span>
                  In Stock (Betma Farm)
                </span>
              </div>

              {/* Bullet Points with checkmarks */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 py-2 text-sm">
                <div className="flex items-start gap-2">
                  <div className="mt-0.5 bg-[#274E13]/10 text-[#274E13] p-0.5 rounded-full">
                    <Check size={14} />
                  </div>
                  <div>
                    <strong className="block font-bold">100% Odorless Formula</strong>
                    <span className="text-xs text-body-gray">Indoor apartment and balcony friendly.</span>
                  </div>
                </div>
                
                <div className="flex items-start gap-2">
                  <div className="mt-0.5 bg-[#274E13]/10 text-[#274E13] p-0.5 rounded-full">
                    <Check size={14} />
                  </div>
                  <div>
                    <strong className="block font-bold">Zero Weed Seeds</strong>
                    <span className="text-xs text-body-gray">High-temp composting kills weed sprouts.</span>
                  </div>
                </div>

                <div className="flex items-start gap-2">
                  <div className="mt-0.5 bg-[#274E13]/10 text-[#274E13] p-0.5 rounded-full">
                    <Check size={14} />
                  </div>
                  <div>
                    <strong className="block font-bold">Rich in Nitrogen & Carbon</strong>
                    <span className="text-xs text-body-gray">Promotes lush green, vibrant foliage.</span>
                  </div>
                </div>

                <div className="flex items-start gap-2">
                  <div className="mt-0.5 bg-[#274E13]/10 text-[#274E13] p-0.5 rounded-full">
                    <Check size={14} />
                  </div>
                  <div>
                    <strong className="block font-bold">Cool Root Protection</strong>
                    <span className="text-xs text-body-gray">Pre-fermented. Will not burn delicate roots.</span>
                  </div>
                </div>
              </div>

              {/* Buying Buttons (Large and high conversion) */}
              <div className="space-y-4 pt-4">
                <a 
                  href="https://www.amazon.in" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="w-full bg-[#274E13] hover:bg-[#1b360d] text-[#F5F0E6] py-4 px-8 rounded-xl font-bold shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-0.5 flex items-center justify-center gap-2 cursor-pointer text-base"
                >
                  <ShoppingBag size={20} className="fill-current" />
                  <span>Buy Securely on Amazon</span>
                </a>
                
                <a 
                  href="https://wa.me/919876543210?text=Hi!%20I'd%20like%20to%20order%20the%201KG%20Varda%20Grow%20Manure%20directly.%20I%20am%20located%20in%20Indore."
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="w-full border-2 border-[#274E13] text-[#274E13] hover:bg-[#274E13] hover:text-[#F5F0E6] py-4 px-8 rounded-xl font-bold transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer text-base"
                >
                  <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                    <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.724-1.455L0 24zm6.59-4.846c1.6.95 3.18 1.449 4.825 1.451 5.436 0 9.86-4.37 9.864-9.799.002-2.63-1.023-5.101-2.885-6.965C16.528 2.016 14.062.99 11.457.99c-5.43 0-9.853 4.37-9.858 9.8.001 1.95.507 3.82 1.48 5.512L1.93 21.625l5.52-1.442z" />
                  </svg>
                  <span>Order via WhatsApp (Indore Only)</span>
                </a>
              </div>

              {/* Trust badge */}
              <div className="bg-[#274E13]/5 border border-[#274E13]/25 rounded-xl p-4 text-center text-xs text-body-gray font-medium flex items-center justify-center gap-3">
                <span className="text-xl">🌳</span>
                <span><strong>Pure & Organic:</strong> 100% natural plant food, direct from our family farm in Betma, Indore.</span>
              </div>

            </div>

          </div>
        </div>
      </section>

      {/* WHY CHOOSE VARDA GROW */}
      <section id="why-choose" className="py-20 bg-[#F5F0E6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <span className="text-[#274E13] font-bold text-xs uppercase tracking-widest block">Crafted with Care</span>
            <h2 className="font-serif-title text-3xl md:text-4xl lg:text-5xl font-bold">Why Varda Grow Stands Apart</h2>
            <div className="h-1 w-20 bg-[#274E13] mx-auto rounded"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            
            {/* Card 1 */}
            <div className="bg-white border border-[#E5DFD3] rounded-2xl p-8 shadow-sm hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 group">
              <div className="h-12 w-12 rounded-xl bg-[#274E13]/10 text-[#274E13] flex items-center justify-center mb-6 group-hover:bg-[#274E13] group-hover:text-[#F5F0E6] transition-colors duration-300">
                <Clock size={24} />
              </div>
              <h3 className="font-serif-title text-xl font-bold mb-3">3-Year Cured Manure</h3>
              <p className="text-sm text-body-gray leading-relaxed font-light">
                Slow-composted for 36 months to ensure complete decomposition. This breaks down ammonia, concentrates active humic acids, and locks in vital nutrients.
              </p>
            </div>

            {/* Card 2 */}
            <div className="bg-white border border-[#E5DFD3] rounded-2xl p-8 shadow-sm hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 group">
              <div className="h-12 w-12 rounded-xl bg-[#274E13]/10 text-[#274E13] flex items-center justify-center mb-6 group-hover:bg-[#274E13] group-hover:text-[#F5F0E6] transition-colors duration-300">
                <Leaf size={24} />
              </div>
              <h3 className="font-serif-title text-xl font-bold mb-3">Zero Smell Formula</h3>
              <p className="text-sm text-body-gray leading-relaxed font-light">
                Perfect for indoor plant shelves, balconies, and bedrooms. Curing removes raw odors, replacing them with a refreshing earthy forest floor fragrance.
              </p>
            </div>

            {/* Card 3 */}
            <div className="bg-white border border-[#E5DFD3] rounded-2xl p-8 shadow-sm hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 group">
              <div className="h-12 w-12 rounded-xl bg-[#274E13]/10 text-[#274E13] flex items-center justify-center mb-6 group-hover:bg-[#274E13] group-hover:text-[#F5F0E6] transition-colors duration-300">
                <ShieldCheck size={24} />
              </div>
              <h3 className="font-serif-title text-xl font-bold mb-3">Indoor Plant Safe</h3>
              <p className="text-sm text-body-gray leading-relaxed font-light">
                Formulated to protect tender houseplants. Free from the chemical burns of urea and raw compost, providing a gentle slow-release feed.
              </p>
            </div>

            {/* Card 4 */}
            <div className="bg-white border border-[#E5DFD3] rounded-2xl p-8 shadow-sm hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 group">
              <div className="h-12 w-12 rounded-xl bg-[#274E13]/10 text-[#274E13] flex items-center justify-center mb-6 group-hover:bg-[#274E13] group-hover:text-[#F5F0E6] transition-colors duration-300">
                <Sparkles size={24} />
              </div>
              <h3 className="font-serif-title text-xl font-bold mb-3">Natural Nutrient Rich</h3>
              <p className="text-sm text-body-gray leading-relaxed font-light">
                Infused with organic Neem Khali and Mustard Cake, providing natural pest-resistance and boosting nitrogen-rich cell multiplication.
              </p>
            </div>

            {/* Card 5 */}
            <div className="bg-white border border-[#E5DFD3] rounded-2xl p-8 shadow-sm hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 group">
              <div className="h-12 w-12 rounded-xl bg-[#274E13]/10 text-[#274E13] flex items-center justify-center mb-6 group-hover:bg-[#274E13] group-hover:text-[#F5F0E6] transition-colors duration-300">
                <Heart size={24} />
              </div>
              <h3 className="font-serif-title text-xl font-bold mb-3">No Harmful Chemicals</h3>
              <p className="text-sm text-body-gray leading-relaxed font-light">
                Pure organic compost from native cows. Free from chemical extenders, heavy metals, synthetic colors, or harmful preservatives.
              </p>
            </div>

            {/* Card 6 */}
            <div className="bg-white border border-[#E5DFD3] rounded-2xl p-8 shadow-sm hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 group">
              <div className="h-12 w-12 rounded-xl bg-[#274E13]/10 text-[#274E13] flex items-center justify-center mb-6 group-hover:bg-[#274E13] group-hover:text-[#F5F0E6] transition-colors duration-300">
                <MapPin size={24} />
              </div>
              <h3 className="font-serif-title text-xl font-bold mb-3">Made in Rural India</h3>
              <p className="text-sm text-body-gray leading-relaxed font-light">
                Packed and sourced in our hometown Betma, Indore. We hire local farmers, ensuring fair wages and a sustainable rural economy.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* THE PLANT CLINIC */}
      <section id="clinic" className="py-20 bg-kraft-darker relative overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute top-10 left-10 text-[#274E13]/5 select-none pointer-events-none text-9xl font-serif">वरदा</div>
        
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          
          <div className="text-center max-w-3xl mx-auto mb-12 space-y-4">
            <span className="text-[#274E13] font-bold text-xs uppercase tracking-widest block">Custom Plant Care</span>
            <h2 className="font-serif-title text-3xl md:text-4xl font-bold">Tailor-Made Nutrition for Your Plants</h2>
            <p className="text-sm md:text-base text-body-gray max-w-lg mx-auto">
              Tell us what's wrong, and we'll mix the perfect remedy using Neem Khali, Sarso Khali, and aged manure.
            </p>
            <div className="h-1 w-20 bg-[#274E13] mx-auto rounded"></div>
          </div>

          {/* Form Card */}
          <div className="bg-white border border-[#E5DFD3] rounded-2xl shadow-xl p-8 md:p-12">
            <form onSubmit={handleClinicSubmit} className="space-y-6">
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Name */}
                <div className="space-y-2">
                  <label htmlFor="name" className="block text-sm font-bold text-[#3E2723]">Your Name</label>
                  <input 
                    type="text" 
                    id="name" 
                    value={clinicName} 
                    onChange={(e) => setClinicName(e.target.value)}
                    placeholder="Enter your name" 
                    className="w-full px-4 py-3 bg-[#F5F0E6]/30 border border-[#E5DFD3] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#274E13] focus:border-transparent transition text-sm"
                    required
                  />
                </div>
                
                {/* WhatsApp Number */}
                <div className="space-y-2">
                  <label htmlFor="whatsapp" className="block text-sm font-bold text-[#3E2723]">WhatsApp Number</label>
                  <input 
                    type="tel" 
                    id="whatsapp" 
                    value={clinicPhone} 
                    onChange={(e) => setClinicPhone(e.target.value)}
                    placeholder="e.g. 9876543210" 
                    className="w-full px-4 py-3 bg-[#F5F0E6]/30 border border-[#E5DFD3] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#274E13] focus:border-transparent transition text-sm"
                    required
                  />
                </div>
              </div>

              {/* Plant Type Dropdown */}
              <div className="space-y-2">
                <label htmlFor="plant-type" className="block text-sm font-bold text-[#3E2723]">Which Plant Needs Help?</label>
                <select 
                  id="plant-type" 
                  value={clinicPlantType} 
                  onChange={(e) => setClinicPlantType(e.target.value)}
                  className="w-full px-4 py-3 bg-[#F5F0E6]/30 border border-[#E5DFD3] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#274E13] focus:border-transparent transition text-sm"
                >
                  <option value="Indoor Foliage">Indoor Foliage (Monsteras, Snake Plants, Rubber Trees)</option>
                  <option value="Flowering Plants">Flowering Plants (Roses, Hibiscus, Mogra)</option>
                  <option value="Succulents & Cacti">Succulents & Cacti</option>
                  <option value="Veggies & Herbs">Kitchen Garden (Chillies, Tomatoes, Coriander)</option>
                  <option value="Money Plant">Money Plant / Golden Pothos</option>
                  <option value="Other">Other / Not Sure</option>
                </select>
              </div>

              {/* Problem Description */}
              <div className="space-y-2">
                <label htmlFor="problem" className="block text-sm font-bold text-[#3E2723]">Describe the Problem</label>
                <textarea 
                  id="problem" 
                  rows="4" 
                  value={clinicProblem} 
                  onChange={(e) => setClinicProblem(e.target.value)}
                  placeholder="Tell us what you see. Are the leaves turning yellow? Tips burning? Slow growth? Drooping?"
                  className="w-full px-4 py-3 bg-[#F5F0E6]/30 border border-[#E5DFD3] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#274E13] focus:border-transparent transition text-sm resize-none"
                  required
                ></textarea>
              </div>

              {/* Submit Button */}
              <button 
                type="submit" 
                className="w-full bg-[#274E13] hover:bg-[#1b360d] text-[#F5F0E6] py-4 rounded-xl font-bold shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer text-base"
              >
                <Send size={18} />
                <span>Send to Founder</span>
              </button>

              <p className="text-center text-xs text-body-gray/80 font-medium pt-2">
                ⚡ Submit redirects to WhatsApp to finalize your custom organic soil prescription with our farm doctors.
              </p>

            </form>
          </div>

        </div>
      </section>



      {/* FAQ ACCORDION */}
      <section id="faq" className="py-20 bg-[#F5F0E6] border-t border-[#E5DFD3]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center mb-16 space-y-4">
            <span className="text-[#274E13] font-bold text-xs uppercase tracking-widest block">Clear Answers</span>
            <h2 className="font-serif-title text-3xl md:text-4xl font-bold">Frequently Asked Questions</h2>
            <div className="h-1 w-20 bg-[#274E13] mx-auto rounded"></div>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div 
                key={index}
                className="bg-white border border-[#E5DFD3] rounded-xl overflow-hidden shadow-sm transition-all duration-300"
              >
                <button
                  onClick={() => toggleFaq(index)}
                  className="w-full px-6 py-5 flex items-center justify-between text-left font-bold text-[#3E2723] hover:text-[#274E13] transition-colors focus:outline-none cursor-pointer"
                >
                  <span className="text-sm md:text-base flex items-center gap-2">
                    <HelpCircle size={18} className="text-[#274E13]" />
                    {faq.q}
                  </span>
                  <ChevronDown 
                    size={18} 
                    className={`transform transition-transform duration-300 ${openFaq === index ? 'rotate-185 text-[#274E13]' : 'text-body-gray/40'}`} 
                  />
                </button>

                <div 
                  className={`transition-all duration-300 overflow-hidden ${openFaq === index ? 'max-h-60 border-t border-[#E5DFD3]/50' : 'max-h-0'}`}
                >
                  <div className="p-6 text-sm text-body-gray leading-relaxed font-light bg-[#F5F0E6]/10">
                    {faq.a}
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-[#274E13] text-[#F5F0E6] border-t border-[#1b360d]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 pb-12 border-b border-[#F5F0E6]/15">
            
            {/* Left Column: Brand & Logo */}
            <div className="md:col-span-5 space-y-4">
              <span className="font-serif-title text-2xl md:text-3xl font-bold tracking-tight text-[#F5F0E6] block">
                वरदा | Varda Grow
              </span>
              <p className="text-xs text-[#F5F0E6]/75 leading-relaxed text-justify max-w-sm">
                Varda Grow is an Indore-based startup providing premium organic cow manure. Direct from our family farm in Betma, aged for 3 years, odorless, weed-free, and nitrogen-rich plant food. We formulate specialty batches and tailored remedies for delicate indoor house plants and urban container gardens.
              </p>
            </div>

            {/* Middle Column: Quick Links */}
            <div className="md:col-span-3 space-y-4">
              <h4 className="text-sm font-bold uppercase tracking-wider text-[#F5F0E6]/60">Quick Links</h4>
              <ul className="space-y-2 text-xs font-semibold">
                <li><button onClick={() => scrollToSection('shop')} className="hover:text-white transition-colors cursor-pointer">Shop 1KG Pack</button></li>
                <li><button onClick={() => scrollToSection('why-choose')} className="hover:text-white transition-colors cursor-pointer">Why Choose Us</button></li>
                <li><button onClick={() => scrollToSection('clinic')} className="hover:text-white transition-colors cursor-pointer">Plant Clinic Consultation</button></li>
              </ul>
            </div>

            {/* Right Column: Contact Details */}
            <div className="md:col-span-4 space-y-4">
              <h4 className="text-sm font-bold uppercase tracking-wider text-[#F5F0E6]/60">Head Office & Farm</h4>
              <ul className="space-y-2.5 text-xs text-[#F5F0E6]/85">
                <li className="flex items-start gap-2">
                  <MapPin size={16} className="mt-0.5 text-[#F5F0E6]/70 flex-shrink-0" />
                  <span>Varda Grow Farm, Indore-Depalpur Road, Betma, Indore, Madhya Pradesh - 453001</span>
                </li>
                <li className="flex items-center gap-2">
                  <MessageSquare size={16} className="text-[#F5F0E6]/70 flex-shrink-0" />
                  <span>Support: contact@vardagrow.com</span>
                </li>
                <li className="flex items-center gap-2">
                  <svg className="w-4 h-4 fill-current text-[#F5F0E6]/70 flex-shrink-0" viewBox="0 0 24 24">
                    <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.724-1.455L0 24zm6.59-4.846c1.6.95 3.18 1.449 4.825 1.451 5.436 0 9.86-4.37 9.864-9.799.002-2.63-1.023-5.101-2.885-6.965C16.528 2.016 14.062.99 11.457.99c-5.43 0-9.853 4.37-9.858 9.8.001 1.95.507 3.82 1.48 5.512L1.93 21.625l5.52-1.442z" />
                  </svg>
                  <span>WhatsApp order line: +91 98765 43210</span>
                </li>
              </ul>
            </div>

          </div>

          {/* Bottom Copyright */}
          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[10px] text-[#F5F0E6]/50">
            <span>Copyright &copy; 2026 Varda Grow, Betma, Indore. All Rights Reserved.</span>
            <div className="flex gap-4">
              <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
              <a href="#" className="hover:text-white transition-colors">Sitemap</a>
            </div>
          </div>

        </div>
      </footer>

    </div>
  );
}

export default App;
