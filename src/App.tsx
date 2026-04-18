/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Phone, 
  Mail, 
  MapPin, 
  Facebook, 
  Users, 
  History, 
  Calendar, 
  Target, 
  Menu, 
  X,
  ChevronDown,
  ChevronUp,
  Award,
  Heart,
  Image as ImageIcon,
  Globe
} from "lucide-react";
import { translations, Language } from "./translations";

// --- Components ---

const Navbar = ({ lang, setLang, t }: { lang: Language, setLang: (l: Language) => void, t: any }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [showLanguages, setShowLanguages] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: t.nav.home, href: "#home" },
    { name: t.nav.about, href: "#about" },
    { name: t.nav.governance, href: "#governance" },
    { name: t.nav.activities, href: "#activities" },
    { name: t.nav.contact, href: "#contact" },
  ];

  const languages: { code: Language; label: string; flag: string }[] = [
    { code: 'ar', label: 'العربية', flag: 'MA' },
    { code: 'fr', label: 'Français', flag: 'FR' },
    { code: 'en', label: 'English', flag: 'US' },
  ];

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? "bg-white shadow-lg py-2 border-b-2 border-primary" : "bg-transparent py-4 text-white"}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center p-1.5 shadow-sm border border-primary/10 overflow-hidden">
              <img 
                src="https://picsum.photos/seed/association-ferdaous/200/200" 
                alt="Logo" 
                className="w-full h-full object-contain"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className={`flex flex-col ${lang === 'ar' ? 'text-right' : 'text-left'}`}>
              <span className={`text-xl md:text-2xl font-bold tracking-tight leading-none ${scrolled ? "text-primary" : "text-white"}`}>
                {lang === 'ar' ? 'جمعية فردوس' : (lang === 'fr' ? 'Association Ferdaous' : 'Ferdaous Association')}
              </span>
              <span className={`text-[9px] md:text-[11px] font-bold ${scrolled ? "text-primary/70" : "text-white/80"} tracking-wide mt-1`}>
                {lang === 'ar' ? 'لمساندة مرضى السرطان تاونات' : (lang === 'fr' ? 'Soutien aux malades du cancer Taounate' : 'Cancer Patient Support Taounate')}
              </span>
            </div>
          </div>
          
          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            <div className="flex items-center gap-8">
              {navLinks.map((link) => (
                <a 
                  key={link.name} 
                  href={link.href}
                  className={`text-sm font-bold transition-all duration-300 hover:text-accent relative group ${scrolled ? "text-text-dark" : "text-white"}`}
                >
                  {link.name}
                  <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-accent transition-all group-hover:w-full"></span>
                </a>
              ))}
            </div>

            <div className="h-6 w-px bg-current opacity-20 mx-2"></div>

            {/* Language Switcher */}
            <div className="relative">
              <button 
                onClick={() => setShowLanguages(!showLanguages)}
                className={`flex items-center gap-2 px-3 py-1.5 rounded-lg border transition-all ${scrolled ? "border-gray-200 text-text-dark hover:bg-gray-50" : "border-white/20 text-white hover:bg-white/10"}`}
              >
                <Globe size={18} />
                <span className="text-sm font-bold uppercase">{lang}</span>
                <ChevronDown size={14} className={`transition-transform ${showLanguages ? "rotate-180" : ""}`} />
              </button>
              
              <AnimatePresence>
                {showLanguages && (
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className="absolute top-full mt-2 right-0 bg-white shadow-2xl rounded-xl border border-gray-100 py-2 min-w-[140px] z-50 overflow-hidden"
                  >
                    {languages.map((l) => (
                      <button
                        key={l.code}
                        onClick={() => {
                          setLang(l.code);
                          setShowLanguages(false);
                        }}
                        className={`w-full px-4 py-2 text-right flex items-center justify-between hover:bg-secondary/20 transition-colors ${lang === l.code ? "bg-secondary/30 text-primary font-bold" : "text-text-dark"}`}
                      >
                        <span className="text-sm">{l.label}</span>
                        <span className="text-xs opacity-50 font-mono">{l.code.toUpperCase()}</span>
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <a 
              href="#donate"
              className="px-8 py-2.5 bg-accent text-white font-bold rounded-full hover:scale-110 transition-all text-sm shadow-[0_4px_15px_rgba(251,146,60,0.4)]"
            >
              {t.nav.donate}
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center gap-4">
            <button 
              onClick={() => {
                const nextLang = lang === 'ar' ? 'fr' : (lang === 'fr' ? 'en' : 'ar');
                setLang(nextLang as Language);
              }}
              className={`p-2 rounded-lg border ${scrolled ? "border-gray-200 text-text-dark" : "border-white/20 text-white"}`}
            >
              <Globe size={20} />
            </button>
            <button onClick={() => setIsOpen(!isOpen)} className={scrolled ? "text-gray-700" : "text-white"}>
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-b border-gray-100 overflow-hidden"
          >
            <div className="px-4 pt-2 pb-6 space-y-2">
              {navLinks.map((link) => (
                <a 
                  key={link.name} 
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className={`block px-3 py-2 text-base font-medium text-gray-700 hover:text-primary hover:bg-gray-50 rounded-md ${lang === 'ar' ? 'text-right' : 'text-left'}`}
                >
                  {link.name}
                </a>
              ))}
              <div className="pt-4 border-t border-gray-100 grid grid-cols-3 gap-2">
                {languages.map(l => (
                  <button
                    key={l.code}
                    onClick={() => {
                      setLang(l.code);
                      setIsOpen(false);
                    }}
                    className={`py-2 rounded-lg text-sm font-bold border transition-all ${lang === l.code ? "bg-primary text-white border-primary" : "bg-gray-50 text-gray-500 border-gray-200"}`}
                  >
                    {l.label}
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const SectionHeading = ({ children, subtitle, light = false }: { children: React.ReactNode, subtitle?: string, light?: boolean }) => (
  <div className="text-center mb-12">
    <motion.h2 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className={`text-3xl md:text-5xl font-bold mb-4 tracking-tight ${light ? "text-white" : "text-primary"}`}
    >
      {children}
    </motion.h2>
    {subtitle && (
      <motion.p 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.1 }}
        className={`max-w-2xl mx-auto text-lg ${light ? "text-white/80" : "text-text-light"}`}
      >
        {subtitle}
      </motion.p>
    )}
    <motion.div 
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true }}
      className={`h-1.5 w-24 mx-auto mt-6 rounded-full ${light ? "bg-accent" : "bg-secondary"}`} 
    />
  </div>
);

interface ActivityCardProps {
  activity: any;
  t: any;
  key?: any;
}

const ActivityCard = ({ activity, t }: ActivityCardProps) => (
  <motion.div 
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    className="bg-white rounded-xl overflow-hidden shadow-sm border border-border-theme flex flex-col h-full"
  >
    <div className="relative h-48 overflow-hidden group">
      <img 
        src={activity.image || `https://picsum.photos/seed/${activity.name}/800/600`} 
        alt={activity.name}
        referrerPolicy="no-referrer"
        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
      />
      <div className="absolute top-4 right-4 bg-primary/90 text-white text-xs font-bold px-3 py-1 rounded-md shadow-sm">
        {activity.type}
      </div>
    </div>
    <div className="p-6 flex-grow flex flex-col">
      <div className={`flex items-center text-xs text-text-light mb-3 gap-4 ${t.dir === 'rtl' ? 'flex-row' : 'flex-row'}`}>
        <span className="flex items-center gap-1 font-semibold"><Calendar size={14} className="text-primary" /> {activity.date}</span>
        <span className="flex items-center gap-1 font-mono tracking-tighter"><ImageIcon size={14} className="text-primary" /> {activity.time || "10:00"}</span>
      </div>
      <h3 className="text-xl font-bold text-primary mb-3 border-b border-secondary pb-2">{activity.name}</h3>
      <p className="text-text-dark text-sm mb-4 line-clamp-3 leading-relaxed">{activity.goals}</p>
      
      <div className="mt-auto space-y-2">
        <div className="flex items-center gap-2 text-sm text-text-light">
          <span className="font-bold min-w-[80px]">{t.common.location}:</span>
          <span className="flex items-center gap-1">
            <MapPin size={14} className="text-primary shrink-0" /> {activity.location}
          </span>
        </div>
        <div className="flex items-center gap-2 text-sm text-text-light">
          <span className="font-bold min-w-[80px]">{t.common.target}:</span>
          <span className="text-primary font-bold">{activity.target}</span>
        </div>
      </div>
    </div>
    <div className="p-4 bg-secondary/30 mt-auto border-t border-border-theme">
      <button className="w-full py-2 bg-primary text-white font-bold rounded-lg hover:bg-primary/90 transition-all text-sm shadow-md">
        {t.common.moreInfo}
      </button>
    </div>
  </motion.div>
);

const MemberGroup = ({ title, members }: { title: string, members: string[] | any[] }) => {
  const [isExpanded, setIsExpanded] = useState(true);

  if (!members || members.length === 0) return null;

  return (
    <div className="mb-6 bg-white rounded-xl shadow-md border border-border-theme overflow-hidden">
      <button 
        onClick={() => setIsExpanded(!isExpanded)}
        className="w-full px-6 py-4 flex items-center justify-between bg-primary text-white hover:bg-primary/95 transition-colors"
      >
        <span className="font-bold text-lg">{title}</span>
        {isExpanded ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
      </button>
      <AnimatePresence>
        {isExpanded && (
          <motion.div 
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="px-6 py-4 bg-white"
          >
            {title.includes("الأعضاء المنتخبون") || title.includes("الأعضاء المؤسسون") ? (
              <div className="grid grid-cols-2 gap-4 mb-4">
                <div className="bg-secondary p-4 rounded-lg text-center shadow-sm">
                  <span className="block text-2xl font-bold text-primary">{title.includes("المؤسسون") ? "2020" : "2023"}</span>
                  <span className="text-xs text-text-light font-bold">تاريخ {title.includes("المؤسسون") ? "التأسيس" : "التجديد"}</span>
                </div>
                <div className="bg-secondary p-4 rounded-lg text-center shadow-sm">
                  <span className="block text-2xl font-bold text-primary">+{members.length}</span>
                  <span className="text-xs text-text-light font-bold">عضو نشط</span>
                </div>
              </div>
            ) : null}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {members.map((member, idx) => (
                <div key={idx} className="flex items-center gap-3 p-3 rounded-lg bg-secondary/20 border border-border-theme hover:bg-secondary/40 transition-colors">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary shadow-sm">
                    <Users size={18} />
                  </div>
                  <div>
                    <p className="font-bold text-text-dark text-sm">{typeof member === 'string' ? member : member.name}</p>
                    {member.role && <p className="text-[10px] text-text-light font-bold uppercase tracking-wider">{member.role}</p>}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default function App() {
  const [lang, setLang] = useState<Language>('ar');
  const t = translations[lang];

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = t.dir;
  }, [lang, t.dir]);

  const currentActivities = [
    {
      ar: { name: "حملة الكشف المبكر", type: "وقائي", target: "النساء فوق 40 سنة", location: "المركز الصحي تاونات", goals: "رفع مستوى الوعي بأهمية الكشف المبكر وتقليل معدلات الوفيات." },
      fr: { name: "Campagne de Dépistage", type: "Préventif", target: "Femmes > 40 ans", location: "Centre de Santé Taounate", goals: "Sensibiliser à l'importance du dépistage précoce." },
      en: { name: "Early Detection Campaign", type: "Preventive", target: "Women > 40 years", location: "Taounate Health Center", goals: "Raise awareness about the importance of early screening." },
      date: "2024-05-15",
      time: "09:00"
    },
    {
      ar: { name: "قافلة طبية تضامنية", type: "توعوي", target: "سكان المناطق الجبلية", location: "دوار احجر مطاحن", goals: "توفير فحوصات طبية وتوزيع الأدوية وتقديم الدعم النفسي." },
      fr: { name: "Caravane Médicale", type: "Social", target: "Habitants ruraux", location: "Douar Ahjar Matahen", goals: "Fournir des soins médicaux et un soutien psychologique." },
      en: { name: "Medical Caravan", type: "Social", target: "Rural residents", location: "Ahjar Matahen village", goals: "Provide medical checkups and psychological support." },
      date: "2024-06-10",
      time: "08:30"
    },
    {
      ar: { name: "ندوة حول سرطان الثدي", type: "تعليمي", target: "الشباب والطلبة", location: "قاعة الندوات بلدي", goals: "تثقيف المجتمع حول طرق الوقاية والعلاجات الحديثة." },
      fr: { name: "Séminaire Cancer du Sein", type: "Éducatif", target: "Étudiants", location: "Salle Municipale", goals: "Éduquer sur la prévention et les traitements modernes." },
      en: { name: "Breast Cancer Seminar", type: "Educational", target: "Students", location: "Municipal Hall", goals: "Educate the community on prevention and modern treatments." },
      date: "2024-10-20",
      time: "15:00"
    }
  ];

  const translatedActivities = currentActivities.map(act => ({
    ...act,
    ...(act as any)[lang]
  }));

  return (
    <div className={`min-h-screen font-sans overflow-x-hidden ${t.dir === 'rtl' ? 'font-tajawal' : ''}`} dir={t.dir} style={{ fontFamily: t.font }}>
      <Navbar lang={lang} setLang={setLang} t={t} />

      <section id="home" className="relative md:min-h-screen flex items-center justify-start overflow-hidden pt-32 pb-20">
        {/* Lavender-themed background */}
        <div className="absolute inset-0 z-0 text-white">
          <img 
            src="https://picsum.photos/seed/care-lavender/1920/1080" 
            alt="Taounate Region" 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className={`absolute inset-0 bg-gradient-to-t md:bg-gradient-to-l from-transparent via-primary/60 to-primary ${t.dir === 'ltr' ? 'md:bg-gradient-to-r' : ''}`} />
        </div>

        <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10 w-full">
          <motion.div 
            initial={{ opacity: 0, x: t.dir === 'rtl' ? 100 : -100 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1 }}
            className={`max-w-3xl text-white ${t.dir === 'rtl' ? 'text-right' : 'text-left'}`}
          >
            <div className="inline-flex items-center gap-4 bg-white/20 backdrop-blur-md px-6 py-2.5 rounded-full mb-10 border border-white/30">
              <div className="w-10 h-10 bg-white rounded-lg p-1.5 shadow-lg">
                 <img 
                  src="https://picsum.photos/seed/association-ferdaous/300/300" 
                  alt="Logo" 
                  className="w-full h-full object-contain"
                />
              </div>
              <span className="text-sm md:text-base font-bold text-accent tracking-widest">{t.hero.badge}</span>
            </div>
            
            <h1 className="text-5xl md:text-9xl font-bold mb-10 leading-[1] tracking-tighter">
              {t.hero.title} <br />
              <span className="text-accent">{t.hero.titleAccent}</span>
            </h1>
            
            <p className="text-xl md:text-3xl mb-14 font-medium leading-relaxed max-w-2xl text-white/90">
              {t.hero.description}
            </p>
            
            <div className={`flex flex-wrap gap-8 ${t.dir === 'rtl' ? 'flex-row' : 'flex-row'}`}>
              <a 
                href="#donate"
                className="px-14 py-5 bg-accent text-white font-bold rounded-2xl hover:bg-orange-600 hover:scale-105 transition-all shadow-[0_10px_40px_rgba(251,146,60,0.5)] text-center text-xl"
              >
                {t.hero.ctaPrimary}
              </a>
              <a 
                href="#about"
                className="px-14 py-5 bg-white/10 backdrop-blur-md border-2 border-white/40 text-white font-bold rounded-2xl hover:bg-white/20 transition-all text-center text-xl"
              >
                {t.hero.ctaSecondary}
              </a>
            </div>

            <div className={`mt-20 flex items-center gap-8 text-white/70 ${t.dir === 'rtl' ? 'flex-row' : 'flex-row'}`}>
              <div className={`flex -space-x-4 ${t.dir === 'rtl' ? 'space-x-reverse' : ''}`}>
                {[1,2,3,4,5].map(i => (
                  <div key={i} className="w-12 h-12 rounded-full border-2 border-white/50 bg-primary flex items-center justify-center text-xs font-bold shadow-lg overflow-hidden">
                    <img src={`https://picsum.photos/seed/person-${i}/100/100`} alt="Volunteer" className="w-full h-full object-cover" />
                  </div>
                ))}
              </div>
              <span className={`text-base font-bold ${t.dir === 'rtl' ? 'border-r-2 pr-6' : 'border-l-2 pl-6'} border-white/30`}>{t.hero.stats}</span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-32 px-4 bg-white relative">
        <div className="max-w-7xl mx-auto">
          <SectionHeading subtitle={t.about.subtitle}>
            {t.about.title}
          </SectionHeading>

          <div className="grid md:grid-cols-2 gap-20 items-center">
            <motion.div 
              initial={{ opacity: 0, x: t.dir === 'rtl' ? 50 : -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-10"
            >
              <div className={`flex items-start gap-6 group transition-transform ${t.dir === 'rtl' ? 'hover:translate-x-[-8px]' : 'hover:translate-x-[8px]'}`}>
                <div className="p-4 bg-secondary rounded-2xl text-primary mt-1 shadow-sm group-hover:bg-primary group-hover:text-white transition-colors shrink-0">
                  <History size={32} />
                </div>
                <div>
                  <h3 className="text-2xl font-bold mb-3 text-primary">{t.about.historyTitle}</h3>
                  <p className="text-text-dark text-lg leading-relaxed">{t.about.historyDesc}</p>
                </div>
              </div>

              <div className={`flex items-start gap-6 group transition-transform ${t.dir === 'rtl' ? 'hover:translate-x-[-8px]' : 'hover:translate-x-[8px]'}`}>
                <div className="p-4 bg-secondary rounded-2xl text-primary mt-1 shadow-sm group-hover:bg-primary group-hover:text-white transition-colors shrink-0">
                  <Target size={32} />
                </div>
                <div>
                  <h3 className="text-2xl font-bold mb-3 text-primary">{t.about.goalsTitle}</h3>
                  <ul className="text-text-dark text-lg list-disc list-inside space-y-3 font-medium">
                    <li>{t.about.goal1}</li>
                    <li>{t.about.goal2}</li>
                    <li>{t.about.goal3}</li>
                    <li>{t.about.goal4}</li>
                  </ul>
                </div>
              </div>

              <div className={`flex items-start gap-6 group transition-transform ${t.dir === 'rtl' ? 'hover:translate-x-[-8px]' : 'hover:translate-x-[8px]'}`}>
                <div className="p-4 bg-secondary rounded-2xl text-primary mt-1 shadow-sm group-hover:bg-primary group-hover:text-white transition-colors shrink-0">
                  <Award size={32} />
                </div>
                <div>
                  <h3 className="text-2xl font-bold mb-3 text-primary">{t.about.visionTitle}</h3>
                  <p className="text-text-dark text-lg leading-relaxed">{t.about.visionDesc}</p>
                </div>
              </div>
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl">
                <img 
                  src="https://picsum.photos/seed/taounat/800/600" 
                  alt="Taounat region" 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className={`absolute -bottom-8 ${t.dir === 'rtl' ? '-right-8' : '-left-8'} bg-secondary text-primary p-8 rounded-3xl shadow-xl hidden lg:block border border-primary/20`}>
                <Heart size={40} className="mb-4 text-accent" />
                <p className="text-2xl font-bold italic">"{t.about.quote}"</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Donation Section */}
      <section id="donate" className="py-24 px-4 bg-secondary/10 relative overflow-hidden">
        {/* Background Accents */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full -translate-y-1/2 translate-x-1/2" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-primary/5 rounded-full translate-y-1/2 -translate-x-1/2" />
        
        <div className="max-w-5xl mx-auto relative z-10">
          <SectionHeading subtitle={t.donate.subtitle}>
            {t.donate.title}
          </SectionHeading>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="bg-white p-8 rounded-3xl shadow-xl border border-primary/10"
            >
              <h3 className="text-2xl font-bold text-primary mb-6 border-b border-primary/20 pb-4">{t.donate.bankInfoTitle}</h3>
              <div className="space-y-6">
                <div className="p-4 bg-gray-50 rounded-xl border border-dashed border-primary/30">
                  <p className="text-sm text-text-light mb-1">{t.donate.orgNameLabel}</p>
                  <p className="text-xl font-bold text-text-dark">{t.donate.orgName}</p>
                </div>
                <div className="p-4 bg-gray-50 rounded-xl border border-dashed border-primary/30">
                  <p className="text-sm text-text-light mb-1">{t.donate.ribLabel}</p>
                  <p className="text-lg font-mono font-bold text-primary tracking-wider">0000 0000 0000 0000 0000 0000</p>
                </div>
                <div className="p-4 bg-gray-50 rounded-xl border border-dashed border-primary/30">
                  <p className="text-sm text-text-light mb-1">{t.donate.bankLabel}</p>
                  <p className="text-xl font-bold text-text-dark">{t.donate.bankName}</p>
                </div>
              </div>
              <p className="mt-6 text-sm text-text-light italic text-center">
                {t.donate.note}
              </p>
            </motion.div>

            <div className="space-y-6">
              <div className="bg-primary text-white p-8 rounded-3xl shadow-lg">
                <Heart className="w-12 h-12 text-accent mb-4 animate-pulse" />
                <h3 className="text-2xl font-bold mb-4">{t.donate.whyDonateTitle}</h3>
                <p className="leading-relaxed opacity-90">
                  {t.donate.whyDonateDesc}
                </p>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-white p-6 rounded-2xl shadow-md text-center border border-primary/5">
                  <span className="block text-3xl font-bold text-primary mb-1">100%</span>
                  <span className="text-xs text-text-light font-bold">{t.donate.stat1Label}</span>
                </div>
                <div className="bg-white p-6 rounded-2xl shadow-md text-center border border-primary/5">
                  <span className="block text-3xl font-bold text-secondary mb-1">+500</span>
                  <span className="text-xs text-text-light font-bold">{t.donate.stat2Label}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Governance Section */}
      <section id="governance" className="py-24 px-4 bg-gray-50">
        <div className="max-w-4xl mx-auto">
          <SectionHeading subtitle={t.nav.governanceSubtitle}>
            {t.nav.governance}
          </SectionHeading>

          <MemberGroup 
            title={lang === 'ar' ? "الأعضاء المؤسسون" : (lang === 'fr' ? "Membres Fondateurs" : "Founding Members")} 
            members={lang === 'ar' ? ["عضو مؤسس 1", "عضو مؤسس 2", "عضو مؤسس 3"] : ["Membre 1", "Membre 2", "Membre 3"]} 
          />
          <MemberGroup 
            title={lang === 'ar' ? "الأعضاء المنتخبون" : (lang === 'fr' ? "Membres Élus" : "Elected Members")} 
            members={[
              { name: lang === 'ar' ? "رئيس الجمعية" : (lang === 'fr' ? "Président" : "President"), role: "2023-2026" },
              { name: lang === 'ar' ? "الكاتب العام" : (lang === 'fr' ? "Secrétaire Général" : "General Secretary"), role: "2023-2026" },
              { name: lang === 'ar' ? "أمين المال" : (lang === 'fr' ? "Trésorier" : "Treasurer"), role: "2023-2026" }
            ]} 
          />
        </div>
      </section>

      {/* Activities Section */}
      <section id="activities" className="py-24 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <SectionHeading subtitle={t.nav.activitiesSubtitle}>
            {t.nav.activities}
          </SectionHeading>

          <div className="grid md:grid-cols-3 gap-8">
            {translatedActivities.map((activity, idx) => (
              <ActivityCard key={idx} activity={activity} t={t} />
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 px-4 bg-text-dark text-white">
        <div className="max-w-7xl mx-auto">
          <SectionHeading light subtitle={t.nav.contactSubtitle}>
            {t.nav.contact}
          </SectionHeading>

          <div className="grid lg:grid-cols-2 gap-16">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="space-y-8"
            >
              <div className="bg-primary/10 backdrop-blur-sm p-8 rounded-2xl border border-white/10 shadow-xl">
                <h3 className="text-2xl font-bold mb-6 border-b border-primary pb-2 text-accent">
                  {t.common.contactInfo}
                </h3>
                <div className="space-y-6">
                  <div className={`flex items-center gap-4 transition-transform ${t.dir === 'rtl' ? 'hover:translate-x-[-8px]' : 'hover:translate-x-[8px]'}`}>
                    <div className="w-12 h-12 bg-primary rounded-xl flex items-center justify-center text-accent shadow-lg border border-primary/20">
                      <Phone size={24} />
                    </div>
                    <div>
                      <p className="text-white/60 text-xs font-bold uppercase tracking-wider">{t.common.phone}</p>
                      <p className="text-xl font-bold">0660-727076</p>
                    </div>
                  </div>

                  <div className={`flex items-center gap-4 transition-transform ${t.dir === 'rtl' ? 'hover:translate-x-[-8px]' : 'hover:translate-x-[8px]'}`}>
                    <div className="w-12 h-12 bg-primary rounded-xl flex items-center justify-center text-accent shadow-lg border border-primary/20">
                      <Mail size={24} />
                    </div>
                    <div>
                      <p className="text-white/60 text-xs font-bold uppercase tracking-wider">{t.common.email}</p>
                      <p className="text-lg font-mono">assferdaouscancer20@gmail.com</p>
                    </div>
                  </div>

                  <div className={`flex items-center gap-4 transition-transform ${t.dir === 'rtl' ? 'hover:translate-x-[-8px]' : 'hover:translate-x-[8px]'}`}>
                    <div className="w-12 h-12 bg-primary rounded-xl flex items-center justify-center text-accent shadow-lg border border-primary/20">
                      <MapPin size={24} />
                    </div>
                    <div>
                      <p className="text-white/60 text-xs font-bold uppercase tracking-wider">{t.common.address}</p>
                      <p className="text-lg font-medium leading-relaxed">
                        {lang === 'ar' ? 'طريق الوحدة حي احجر مطاحن، مدينة تاونات، المغرب' : (lang === 'fr' ? 'Route Al Wahda, Taounate, Maroc' : 'Al Wahda Road, Taounate, Morocco')}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              <form className="bg-white p-8 md:p-12 rounded-2xl shadow-2xl text-text-dark border-t-8 border-primary">
                <h3 className="text-2xl font-bold mb-6 text-primary flex items-center gap-2">
                  <Mail className="text-accent" /> {t.common.writeUs}
                </h3>
                <div className="grid md:grid-cols-2 gap-6 mb-6">
                  <div>
                    <label className="block text-sm font-bold text-text-light mb-2">{t.common.name}</label>
                    <input type="text" className="w-full px-4 py-3 bg-secondary rounded-lg border border-border-theme focus:ring-2 focus:ring-primary outline-none transition-all" />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-text-light mb-2">{t.common.phone}</label>
                    <input type="tel" className="w-full px-4 py-3 bg-secondary rounded-lg border border-border-theme focus:ring-2 focus:ring-primary outline-none transition-all" />
                  </div>
                </div>
                <div className="mb-6">
                  <label className="block text-sm font-bold text-text-light mb-2">{t.common.message}</label>
                  <textarea rows={4} className="w-full px-4 py-3 bg-secondary rounded-lg border border-border-theme focus:ring-2 focus:ring-primary outline-none transition-all resize-none"></textarea>
                </div>
                <button type="submit" className="w-full py-4 bg-primary text-white font-bold rounded-lg hover:bg-primary/95 transition-all shadow-xl text-lg hover:-translate-y-1">
                  {t.common.send}
                </button>
              </form>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-4 bg-text-dark text-white border-t-2 border-primary">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
          <div className={`flex items-center gap-4 ${t.dir === 'rtl' ? 'flex-row' : 'flex-row-reverse'}`}>
            <div className={`text-right ${t.dir === 'ltr' ? 'text-left' : 'text-right'}`}>
              <span className="text-2xl font-bold tracking-tight block text-white">
                {lang === 'ar' ? 'جمعية فردوس' : 'Association Ferdaous'}
              </span>
              <span className="text-[10px] text-accent font-bold uppercase tracking-widest leading-none">
                {lang === 'ar' ? 'لمساندة مرضى السرطان - تاونات' : 'Cancer Support - Taounate'}
              </span>
            </div>
            <div className="w-12 h-12 bg-white rounded-lg flex items-center justify-center p-1 shadow-sm overflow-hidden">
               <img 
                src="https://picsum.photos/seed/association-ferdaous/200/200" 
                alt="Logo" 
                className="w-full h-full object-contain"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
          
          <p className="text-text-light text-sm max-w-sm text-center">
            {t.footer.rights}
          </p>

          <div className="flex gap-6 text-text-light">
            <a href="#" className="hover:text-accent transition-colors"><Facebook size={24} /></a>
            <a href="#" className="hover:text-accent transition-colors"><Mail size={24} /></a>
            <a href="#" className="hover:text-accent transition-colors"><Phone size={24} /></a>
          </div>
        </div>
      </footer>
    </div>
  );
}
