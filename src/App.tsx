import { useEffect, useRef, useState } from 'react'
import {
  Menu, X, Phone, MapPin, Check, ArrowRight, Star,
  ChevronRight, Layers, Shield, Clock, Heart, Image, Globe
} from 'lucide-react'
import { t } from './i18n/translations'
import { useI18n } from './i18n/I18nContext'

const phoneNumber = '6581219055'
const companyName = 'Mushan Craftworks & Renovation Sdn. Bhd.'
const factoryAddress = "Address: 27, Jalan Nusaria 7/5, Taman Nusantara, 81550 Gelang Patah, Johor Darul Ta'zim"
const googleDriveUrl = 'https://drive.google.com/drive/folders/1h-t-m57sTTy7gMWvDnN6KnVbVhbBQlb7'

const services = [
  {
    key: 'kitchen',
    image: '/images/service-kitchen.jpg',
  },
  {
    key: 'wardrobe',
    image: '/images/service-wardrobe.jpg',
  },
  {
    key: 'shoe',
    image: '/images/service-shoe.jpg',
  },
  {
    key: 'custom',
    image: '/images/service-custom.png',
  },
]

const whyChooseUs = [
  { key: 'direct', icon: <Star className="w-6 h-6" /> },
  { key: 'quality', icon: <Shield className="w-6 h-6" /> },
  { key: 'efficient', icon: <Clock className="w-6 h-6" /> },
  { key: 'service', icon: <Heart className="w-6 h-6" /> },
]

const galleryImages = [
  'images/gallery-1 copy copy.jpeg',
  '/images/gallery-2.jpeg',
  '/images/gallery-3.jpg',
  '/images/gallery-4.jpg',
  '/images/gallery-5.jpeg',
  '/images/gallery-6.jpeg',
]

const aboutImages = {
  topLeft: '/images/about-topleft.jpg',
  bottomLeft: '/images/about-bottomleft.jpg',
  topRight: '/images/about-topright.jpg',
  bottomRight: '/images/about-bottomright.jpg',
}

const highlights = ['highlight1', 'highlight2', 'highlight3', 'highlight4', 'highlight5']

function useIntersectionObserver(options?: IntersectionObserverInit) {
  const ref = useRef<HTMLDivElement>(null)
  const [isVisible, setIsVisible] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
          observer.unobserve(el)
        }
      },
      { threshold: 0.15, ...options }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [options])
  return { ref, isVisible }
}

function AnimatedSection({ children, className = '', delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  const { ref, isVisible } = useIntersectionObserver()
  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: isVisible ? 1 : 0,
        transform: isVisible ? 'translateY(0)' : 'translateY(30px)',
        transition: `opacity 0.8s ease-out ${delay}s, transform 0.8s ease-out ${delay}s`,
      }}
    >
      {children}
    </div>
  )
}

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { lang, toggle } = useI18n()

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navLinks = [
    { label: t(lang, 'nav_home'), href: '#hero' },
    { label: t(lang, 'nav_about'), href: '#about' },
    { label: t(lang, 'nav_services'), href: '#services' },
    { label: t(lang, 'nav_locations'), href: '#locations' },
    { label: t(lang, 'nav_gallery'), href: '#gallery' },
    { label: t(lang, 'nav_contact'), href: '#contact' },
  ]

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-white/95 backdrop-blur-md shadow-sm' : 'bg-transparent'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          <a href="#hero" className="flex items-center gap-2.5 group">
            <div className="flex flex-col leading-none">
              <span className="text-[21px] md:text-[23px] font-extrabold tracking-tight" style={{ color: '#c4772a' }}>Mushan</span>
              <span className={`text-[11.5px] md:text-[12.5px] font-medium tracking-wide transition-colors ${scrolled ? 'text-gray-500' : 'text-white/80'}`}>Craftworks &amp; Renovation Sdn. Bhd.</span>
            </div>
          </a>

          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a key={link.href} href={link.href} className={`text-sm font-medium transition-colors hover:text-accent-500 ${scrolled ? 'text-gray-700' : 'text-white/90'}`}>
                {link.label}
              </a>
            ))}
            <button
              onClick={toggle}
              className={`text-sm font-medium transition-colors flex items-center gap-1.5 px-2 py-1 rounded-lg border ${
                scrolled ? 'text-gray-700 border-gray-300 hover:border-brand-400 hover:text-brand-600' : 'text-white/90 border-white/30 hover:border-white/60'
              }`}
            >
              <Globe className="w-3.5 h-3.5" />
              {lang === 'zh' ? 'EN' : '中文'}
            </button>
            <a
              href={`https://wa.me/${phoneNumber}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-brand-500 hover:bg-brand-600 text-white text-sm font-medium rounded-full transition-colors shadow-lg"
            >
              <Phone className="w-4 h-4" />
              {t(lang, 'nav_whatsapp')}
            </a>
          </div>

          <div className="flex items-center gap-3 md:hidden">
            <button
              onClick={toggle}
              className={`text-sm font-medium transition-colors flex items-center gap-1 px-2 py-1 rounded-lg border ${
                scrolled ? 'text-gray-700 border-gray-300' : 'text-white/90 border-white/30'
              }`}
            >
              <Globe className="w-3.5 h-3.5" />
              {lang === 'zh' ? 'EN' : '中文'}
            </button>
            <button className="p-2" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">
              {menuOpen ? (
                <X className={`w-6 h-6 ${scrolled ? 'text-gray-900' : 'text-white'}`} />
              ) : (
                <Menu className={`w-6 h-6 ${scrolled ? 'text-gray-900' : 'text-white'}`} />
              )}
            </button>
          </div>
        </div>
      </div>

      {menuOpen && (
        <div className="md:hidden bg-white shadow-lg border-t">
          <div className="px-4 py-4 space-y-2">
            {navLinks.map((link) => (
              <a key={link.href} href={link.href} className="block px-4 py-3 text-gray-700 font-medium rounded-lg hover:bg-gray-50" onClick={() => setMenuOpen(false)}>
                {link.label}
              </a>
            ))}
            <a
              href={`https://wa.me/${phoneNumber}`}
              target="_blank"
              rel="noopener noreferrer"
              className="block mx-4 my-2 px-4 py-3 bg-brand-500 text-white font-medium rounded-lg text-center"
              onClick={() => setMenuOpen(false)}
            >
              <Phone className="w-4 h-4 inline mr-2" />
              {t(lang, 'nav_whatsapp_contact')}
            </a>
          </div>
        </div>
      )}
    </nav>
  )
}

function Hero() {
  const { lang } = useI18n()

  return (
    <section id="hero" className="relative min-h-screen flex items-center overflow-hidden">
      <div className="absolute inset-0">
        <img
          src="/images/hero.jpg"
          alt="Modern kitchen"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/60" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 md:py-0">
        <div className="max-w-2xl animate-fade-up">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full text-white/90 text-sm font-medium mb-6">
            <MapPin className="w-4 h-4" />
            {t(lang, 'hero_tagline')}
          </div>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-white leading-tight mb-6">
            {t(lang, 'hero_title_line1')}
            <br />
            <span className="text-brand-300">{t(lang, 'hero_title_line2')}</span>
          </h1>
          <p className="text-lg md:text-xl text-white/80 mb-8 max-w-lg leading-relaxed">
            {t(lang, 'hero_desc')}
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <a
              href={`https://wa.me/${phoneNumber}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-brand-500 hover:bg-brand-600 text-white font-semibold rounded-xl transition-all shadow-lg hover:shadow-xl hover:-translate-y-0.5"
            >
              <Phone className="w-5 h-5" />
              {t(lang, 'hero_cta_whatsapp')}
            </a>
            <a
              href="#services"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white/10 hover:bg-white/20 text-white font-semibold rounded-xl transition-all backdrop-blur-sm border border-white/20"
            >
              {t(lang, 'hero_cta_services')}
              <ArrowRight className="w-5 h-5" />
            </a>
          </div>
          <div className="mt-12 grid grid-cols-2 gap-6 max-w-md">
            {[
              { number: t(lang, 'hero_stat1'), label: t(lang, 'hero_stat1_label') },
              { number: t(lang, 'hero_stat2'), label: t(lang, 'hero_stat2_label') },
            ].map((stat) => (
              <div key={stat.label} className="text-white">
                <div className="text-2xl md:text-3xl font-bold text-brand-300">{stat.number}</div>
                <div className="text-sm text-white/60">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function About() {
  const { lang } = useI18n()

  return (
    <section id="about" className="py-20 md:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12 lg:gap-16 items-center">
          <AnimatedSection>
            <div className="space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-brand-50 text-brand-700 text-sm font-medium rounded-full">
                <Layers className="w-4 h-4" />
                {t(lang, 'about_badge')}
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 leading-tight">
                {t(lang, 'about_title_line1')}
                <br />
                <span className="text-brand-600">{t(lang, 'about_title_line2')}</span>
              </h2>
              <p className="text-gray-600 leading-relaxed text-lg">
                {t(lang, 'about_para1')}
              </p>
              <p className="text-gray-600 leading-relaxed">
                {t(lang, 'about_para2')}
              </p>
              <div className="space-y-3 pt-2">
                {highlights.map((key) => (
                  <div key={key} className="flex items-center gap-3 text-gray-700">
                    <div className="w-5 h-5 rounded-full bg-brand-100 flex items-center justify-center flex-shrink-0">
                      <Check className="w-3 h-3 text-brand-600" />
                    </div>
                    <span>{t(lang, `about_${key}`)}</span>
                  </div>
                ))}
              </div>
            </div>
          </AnimatedSection>

          <AnimatedSection delay={0.2}>
            <div className="relative">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-4">
                  <img src={aboutImages.topLeft} alt="Kitchen" className="w-full h-56 object-cover rounded-2xl shadow-lg" />
                  <img src={aboutImages.bottomLeft} alt="Living" className="w-full h-48 object-cover rounded-2xl shadow-lg" />
                </div>
                <div className="space-y-4 pt-8">
                  <img src={aboutImages.topRight} alt="Modern" className="w-full h-48 object-cover rounded-2xl shadow-lg" />
                  <img src={aboutImages.bottomRight} alt="Wardrobe" className="w-full h-56 object-cover rounded-2xl shadow-lg" />
                </div>
              </div>
              <div className="absolute -bottom-6 -right-6 bg-brand-500 text-white rounded-2xl p-5 shadow-xl hidden md:block">
                <div className="text-2xl font-bold">8+</div>
                <div className="text-sm text-white/80">{t(lang, 'about_stat_years')}</div>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  )
}

function Services() {
  const { lang } = useI18n()

  return (
    <section id="services" className="py-20 md:py-28 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-brand-50 text-brand-700 text-sm font-medium rounded-full mb-4">
            <Layers className="w-4 h-4" />
            {t(lang, 'services_badge')}
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            {t(lang, 'services_title')}
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto text-lg">
            {t(lang, 'services_subtitle')}
          </p>
        </AnimatedSection>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, i) => (
            <AnimatedSection key={service.key} delay={i * 0.1}>
              <div className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                <div className="relative h-48 overflow-hidden">
                  <img src={service.image} alt={t(lang, `service_${service.key}`)} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                  <div className="absolute top-4 left-4 w-10 h-10 bg-white/90 backdrop-blur-sm rounded-xl flex items-center justify-center text-brand-600">
                    <Layers className="w-8 h-8" />
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">{t(lang, `service_${service.key}`)}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{t(lang, `service_${service.key}_desc`)}</p>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  )
}

function Locations() {
  const { lang } = useI18n()

  return (
    <section id="locations" className="py-20 md:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-accent-50 text-accent-700 text-sm font-medium rounded-full mb-4">
            <MapPin className="w-4 h-4" />
            {t(lang, 'locations_badge')}
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            {t(lang, 'locations_title')}
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto text-lg">
            {t(lang, 'locations_subtitle')}
          </p>
        </AnimatedSection>

        <div className="grid md:grid-cols-2 gap-8">
          <AnimatedSection delay={0.1}>
            <div className="relative overflow-hidden rounded-2xl shadow-lg group">
              <img src="/images/location-sg.jpg" alt="Singapore" className="w-full h-72 object-cover transition-transform duration-700 group-hover:scale-105" />
              <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                <div className="text-center text-white">
                  <div className="text-3xl font-bold mb-2">{t(lang, 'location_sg')}</div>
                  <div className="text-white/80">{t(lang, 'location_sg_en')}</div>
                  <div className="mt-3 text-sm text-white/70">{t(lang, 'location_sg_desc')}</div>
                </div>
              </div>
            </div>
          </AnimatedSection>

          <AnimatedSection delay={0.2}>
            <div className="relative overflow-hidden rounded-2xl shadow-lg group">
              <img src="/images/location-jb.jpg" alt="Johor Bahru" className="w-full h-72 object-cover transition-transform duration-700 group-hover:scale-105" />
              <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                <div className="text-center text-white">
                  <div className="text-3xl font-bold mb-2">{t(lang, 'location_jb')}</div>
                  <div className="text-white/80">{t(lang, 'location_jb_en')}</div>
                  <div className="mt-3 text-sm text-white/70">{t(lang, 'location_jb_desc')}</div>
                </div>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  )
}

function WhyChoose() {
  const { lang } = useI18n()

  return (
    <section className="py-20 md:py-28 bg-brand-900 relative overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-20 w-72 h-72 bg-brand-300 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-accent-400 rounded-full blur-3xl" />
      </div>
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-brand-800 text-brand-300 text-sm font-medium rounded-full mb-4">
            <Star className="w-4 h-4" />
            {t(lang, 'whychoose_badge')}
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            {t(lang, 'whychoose_title')}
          </h2>
          <p className="text-white/60 max-w-2xl mx-auto text-lg">
            {t(lang, 'whychoose_subtitle')}
          </p>
        </AnimatedSection>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {whyChooseUs.map((item, i) => (
            <AnimatedSection key={item.key} delay={i * 0.1}>
              <div className="bg-brand-800/50 backdrop-blur-sm border border-brand-700/30 rounded-2xl p-6 hover:bg-brand-800/70 transition-all duration-300 hover:-translate-y-1 group">
                <div className="w-12 h-12 bg-brand-700/50 rounded-xl flex items-center justify-center text-brand-300 mb-4 group-hover:bg-brand-600/50 transition-colors">
                  {item.icon}
                </div>
                <h3 className="text-lg font-semibold text-white mb-2">{t(lang, `why_${item.key}`)}</h3>
                <p className="text-white/60 text-sm leading-relaxed">{t(lang, `why_${item.key}_desc`)}</p>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  )
}

function Gallery() {
  const { lang } = useI18n()

  return (
    <section id="gallery" className="py-20 md:py-28 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-brand-50 text-brand-700 text-sm font-medium rounded-full mb-4">
            <Image className="w-4 h-4" />
            {t(lang, 'gallery_badge')}
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            {t(lang, 'gallery_title')}
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto text-lg">
            {t(lang, 'gallery_subtitle')}
          </p>
        </AnimatedSection>

        <AnimatedSection className="text-center mb-10">
          <a href={googleDriveUrl} target="_blank" rel="noopener noreferrer"
            className="inline-flex items-center gap-3 px-7 py-3.5 bg-white border-2 border-gray-200 hover:border-brand-400 hover:bg-brand-50 text-gray-800 hover:text-brand-700 font-semibold rounded-xl transition-all shadow-md hover:shadow-lg hover:-translate-y-0.5 text-base group"
          >
            <svg className="w-5 h-5 flex-shrink-0" viewBox="0 0 87.3 78" xmlns="http://www.w3.org/2000/svg">
              <path d="m6.6 66.85 3.85 6.65c.8 1.4 1.95 2.5 3.3 3.3l13.75-23.8h-27.5c0 1.55.4 3.1 1.2 4.5z" fill="#0066da"/>
              <path d="m43.65 25-13.75-23.8c-1.35.8-2.5 1.9-3.3 3.3l-25.4 44a9.06 9.06 0 0 0 -1.2 4.5h27.5z" fill="#00ac47"/>
              <path d="m73.55 76.8c1.35-.8 2.5-1.9 3.3-3.3l1.6-2.75 7.65-13.25c.8-1.4 1.2-2.95 1.2-4.5h-27.502l5.852 11.5z" fill="#ea4335"/>
              <path d="m43.65 25 13.75-23.8c-1.35-.8-2.9-1.2-4.5-1.2h-18.5c-1.6 0-3.15.45-4.5 1.2z" fill="#00832d"/>
              <path d="m59.8 53h-32.3l-13.75 23.8c1.35.8 2.9 1.2 4.5 1.2h50.8c1.6 0 3.15-.45 4.5-1.2z" fill="#2684fc"/>
              <path d="m73.4 26.5-12.7-22c-.8-1.4-1.95-2.5-3.3-3.3l-13.75 23.8 16.15 28h27.45c0-1.55-.4-3.1-1.2-4.5z" fill="#ffba00"/>
            </svg>
            {t(lang, 'gallery_cta')}
            <ChevronRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
          </a>
          <p className="text-gray-400 text-sm mt-3">{t(lang, 'gallery_hint')}</p>
        </AnimatedSection>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {galleryImages.map((img, i) => (
            <AnimatedSection key={i} delay={i * 0.05} className={i === 0 ? 'md:col-span-2 md:row-span-2' : ''}>
              <div className="relative overflow-hidden rounded-2xl group h-full">
                <img src={img} alt={`Gallery ${i + 1}`} className={`w-full object-cover transition-transform duration-500 group-hover:scale-105 ${i === 0 ? 'h-full min-h-64 md:min-h-full' : 'h-48 md:h-56'}`} />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors duration-300" />
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  )
}

function Contact() {
  const { lang } = useI18n()

  const steps = [
    { step: '01', title: 'contact_step1', desc: 'contact_step1_desc' },
    { step: '02', title: 'contact_step2', desc: 'contact_step2_desc' },
    { step: '03', title: 'contact_step3', desc: 'contact_step3_desc' },
    { step: '04', title: 'contact_step4', desc: 'contact_step4_desc' },
  ]

  return (
    <section id="contact" className="py-20 md:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12 lg:gap-16 items-center">
          <AnimatedSection>
            <div className="space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-accent-50 text-accent-700 text-sm font-medium rounded-full">
                <Phone className="w-4 h-4" />
                {t(lang, 'contact_badge')}
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 leading-tight">
                {t(lang, 'contact_title_line1')}
                <br />
                <span className="text-brand-600">{t(lang, 'contact_title_line2')}</span>
              </h2>
              <p className="text-gray-600 leading-relaxed text-lg">
                {t(lang, 'contact_para')}
              </p>

              <div className="space-y-4 pt-2">
                <div className="flex items-start gap-4 p-4 bg-gray-50 rounded-xl">
                  <div className="w-10 h-10 bg-brand-100 rounded-lg flex items-center justify-center text-brand-600 flex-shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="font-semibold text-gray-900">{t(lang, 'contact_factory_address')}</div>
                    <div className="text-gray-600 text-sm">{t(lang, 'contact_factory_sg')}</div>
                    <div className="text-gray-600 text-sm">{t(lang, 'contact_factory_jb')}</div>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-4 bg-gray-50 rounded-xl">
                  <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center text-green-600 flex-shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="font-semibold text-gray-900">{t(lang, 'contact_whatsapp')}</div>
                    <div className="text-gray-600 text-sm">{t(lang, 'contact_whatsapp_num')}</div>
                    <div className="text-gray-500 text-xs">{t(lang, 'contact_whatsapp_time')}</div>
                  </div>
                </div>
              </div>

              <a
                href={`https://wa.me/${phoneNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 px-8 py-4 bg-green-500 hover:bg-green-600 text-white font-semibold rounded-xl transition-all shadow-lg hover:shadow-xl hover:-translate-y-0.5 text-lg w-full sm:w-auto justify-center"
              >
                <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
                {t(lang, 'contact_cta')}
              </a>
            </div>
          </AnimatedSection>

          <AnimatedSection delay={0.2}>
            <div className="relative bg-gray-50 rounded-2xl p-8 shadow-lg">
              <div className="space-y-6">
                <div className="text-center">
                  <div className="w-16 h-16 bg-brand-100 rounded-full flex items-center justify-center mx-auto mb-4 text-brand-600">
                    <Phone className="w-8 h-8" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900">{t(lang, 'contact_process_title')}</h3>
                </div>

                <div className="space-y-4">
                  {steps.map((item) => (
                    <div key={item.step} className="flex items-start gap-4">
                      <div className="w-10 h-10 bg-brand-500 rounded-lg flex items-center justify-center text-white font-bold text-sm flex-shrink-0">
                        {item.step}
                      </div>
                      <div>
                        <div className="font-semibold text-gray-900">{t(lang, item.title)}</div>
                        <div className="text-gray-500 text-sm">{t(lang, item.desc)}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  )
}

function Footer() {
  const { lang } = useI18n()

  const navLinks = [
    { label: t(lang, 'nav_home'), href: '#hero' },
    { label: t(lang, 'nav_about'), href: '#about' },
    { label: t(lang, 'nav_services'), href: '#services' },
    { label: t(lang, 'nav_locations'), href: '#locations' },
    { label: t(lang, 'nav_gallery'), href: '#gallery' },
    { label: t(lang, 'nav_contact'), href: '#contact' },
  ]

  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          <div>
            <div className="flex flex-col leading-none mb-3">
              <span className="text-xl font-extrabold text-brand-500">Mushan</span>
              <span className="text-[11px] font-medium text-white/80">Craftworks &amp; Renovation Sdn. Bhd.</span>
            </div>
            <p className="text-white/60 text-sm leading-relaxed">{t(lang, 'footer_desc')}</p>
          </div>

          <div>
            <div className="font-semibold mb-3">{t(lang, 'footer_quick_links')}</div>
            <div className="space-y-2">
              {navLinks.map((link) => (
                <a key={link.href} href={link.href} className="block text-white/60 hover:text-white text-sm transition-colors">{link.label}</a>
              ))}
            </div>
          </div>

          <div>
            <div className="font-semibold mb-3">{t(lang, 'footer_contact')}</div>
            <div className="space-y-2 text-sm text-white/60">
              <div>{factoryAddress}</div>
              <div>WhatsApp: +65 8121 9055</div>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="text-white/40 text-sm">
            {t(lang, 'footer_copyright').replace('{year}', new Date().getFullYear().toString())}
          </div>
          <div className="text-white/40 text-sm">
            {t(lang, 'footer_tagline')}
          </div>
        </div>
      </div>
    </footer>
  )
}

function WhatsAppButton() {
  return (
    <a
      href={`https://wa.me/${phoneNumber}`}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-40 w-14 h-14 bg-green-500 hover:bg-green-600 text-white rounded-full shadow-lg hover:shadow-xl flex items-center justify-center transition-all hover:scale-110"
      aria-label="WhatsApp"
    >
      <svg className="w-7 h-7" viewBox="0 0 24 24" fill="currentColor">
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
      </svg>
    </a>
  )
}

export default function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <Hero />
      <About />
      <Services />
      <Locations />
      <WhyChoose />
      <Gallery />
      <Contact />
      <Footer />
      <WhatsAppButton />
    </div>
  )
}
