import { useState, useEffect, useCallback } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { Building2, Zap, Users, Hexagon, ShieldCheck, MapPin } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";

// Components
import Container from "../components/layout/Container";
import Button from "../components/ui/Button";
import Card from "../components/ui/Card";
import SectionHeading from "../components/ui/SectionHeading";
import FadeIn from "../components/motion/FadeIn";
import HoverLift from "../components/motion/HoverLift";
import Float from "../components/motion/Float";

// Data
import { services } from "../data/services";
import { projects } from "../data/projects";

// Hero slider images — curated UAE/construction photography
const HERO_IMAGES = [
    "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&q=80&w=2000",
    "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&q=80&w=2000",
    "https://images.unsplash.com/photo-1486325212027-8081e485255e?auto=format&fit=crop&q=80&w=2000",
    "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&q=80&w=2000",
    "https://images.unsplash.com/photo-1590593162201-f67611a18b87?auto=format&fit=crop&q=80&w=2000",
];

/**
 * Maps service IDs to Lucide Icons
 */
const getServiceIcon = (iconType) => {
    const iconProps = "w-7 h-7 text-white";
    switch (iconType) {
        case "cladding": return <Hexagon className={iconProps} />;
        case "facade": return <Building2 className={iconProps} />;
        case "electric": return <Zap className={iconProps} />;
        case "manpower": return <Users className={iconProps} />;
        default: return <ShieldCheck className={iconProps} />;
    }
};

export default function Home() {
    const { t } = useTranslation();
    const [currentImageIndex, setCurrentImageIndex] = useState(0);
    const [autoPlay, setAutoPlay] = useState(true);

    // 1. Preload images to prevent flickering on transitions
    useEffect(() => {
        HERO_IMAGES.forEach((src) => {
            const img = new Image();
            img.src = src;
        });
    }, []);

    // 2. Auto-scroll logic — pauses temporarily on manual navigation
    useEffect(() => {
        if (!autoPlay) return;
        const interval = setInterval(() => {
            setCurrentImageIndex((prev) => (prev + 1) % HERO_IMAGES.length);
        }, 4000);
        return () => clearInterval(interval);
    }, [autoPlay]);

    // 3. Manual navigation — temporarily pauses auto-scroll for 6 seconds
    const goToSlide = useCallback((index) => {
        setCurrentImageIndex(index);
        setAutoPlay(false);
        const timer = setTimeout(() => setAutoPlay(true), 6000);
        return () => clearTimeout(timer);
    }, []);

    const prevSlide = useCallback(() => {
        goToSlide((currentImageIndex - 1 + HERO_IMAGES.length) % HERO_IMAGES.length);
    }, [currentImageIndex, goToSlide]);

    const nextSlide = useCallback(() => {
        goToSlide((currentImageIndex + 1) % HERO_IMAGES.length);
    }, [currentImageIndex, goToSlide]);

    return (
        <div className="pb-12 overflow-x-hidden">
            {/* --- HERO SECTION --- */}
            <section className="relative min-h-[90vh] flex items-center overflow-hidden bg-slate-900">
                <AnimatePresence mode="wait">
                    <motion.div
                        key={currentImageIndex}
                        initial={{ opacity: 0, scale: 1.1 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.8, ease: "easeInOut" }}
                        className="absolute inset-0 z-0 bg-cover bg-center"
                        style={{ backgroundImage: `url('${HERO_IMAGES[currentImageIndex]}')` }}
                    />
                </AnimatePresence>

                {/* Overlay with improved contrast */}
                <div className="absolute inset-0 z-10 bg-gradient-to-r from-slate-950/90 via-slate-900/60 to-transparent backdrop-blur-[2px]" />

                {/* Prev / Next arrow controls */}
                <button
                    onClick={prevSlide}
                    aria-label="Previous slide"
                    className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 z-30 w-10 h-10 md:w-12 md:h-12 rounded-full bg-white/10 hover:bg-white/25 border border-white/20 backdrop-blur-md flex items-center justify-center text-white transition-all duration-200 hover:scale-110"
                >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                    </svg>
                </button>
                <button
                    onClick={nextSlide}
                    aria-label="Next slide"
                    className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 z-30 w-10 h-10 md:w-12 md:h-12 rounded-full bg-white/10 hover:bg-white/25 border border-white/20 backdrop-blur-md flex items-center justify-center text-white transition-all duration-200 hover:scale-110"
                >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                </button>

                {/* Dot navigation */}
                <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-30 flex items-center gap-2">
                    {HERO_IMAGES.map((_, i) => (
                        <button
                            key={i}
                            onClick={() => goToSlide(i)}
                            aria-label={`Go to slide ${i + 1}`}
                            className={`transition-all duration-300 rounded-full ${i === currentImageIndex
                                ? 'w-8 h-2.5 bg-brand'
                                : 'w-2.5 h-2.5 bg-white/40 hover:bg-white/70'
                                }`}
                        />
                    ))}
                </div>

                <Container className="relative z-20 w-full pt-20">
                    <FadeIn>
                        <div className="flex mb-8">
                            <Float y={10} duration={4}>
                                <div className="w-16 h-16 bg-white/10 rounded-2xl flex items-center justify-center backdrop-blur-md border border-white/20 shadow-2xl">
                                    <Building2 className="w-8 h-8 text-brand-light" />
                                </div>
                            </Float>
                        </div>

                        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-white mb-6 max-w-4xl leading-[1.1]">
                            {t('home.hero_title')}
                        </h1>

                        <h2 className="mt-6 text-xl md:text-2xl text-slate-200 max-w-2xl mb-8 font-light leading-relaxed">
                            {t('home.hero_subtitle_1')}
                            <br />
                            <strong className="text-brand-light font-semibold">{t('home.hero_subtitle_2')}</strong>
                        </h2>

                        <div className="inline-flex items-center px-4 py-2 rounded-full bg-brand/20 backdrop-blur-md text-white font-medium text-sm mb-12 border border-brand/30">
                            <span className="relative flex h-3 w-3 mr-3">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-light opacity-75"></span>
                                <span className="relative inline-flex rounded-full h-3 w-3 bg-brand-light"></span>
                            </span>
                            {t('home.hero_badge')}
                        </div>

                        <div className="flex flex-col sm:flex-row gap-5">
                            <Button as={Link} to="/services" variant="primary" className="text-lg px-8 py-4 shadow-xl">
                                {t('home.btn_services')}
                            </Button>
                            <Button
                                as={Link}
                                to="/contact"
                                variant="outline"
                                className="text-lg px-8 py-4 bg-white/5 backdrop-blur-md text-white border-white/30 hover:bg-white/10 transition-all"
                            >
                                {t('home.btn_contact')}
                            </Button>
                        </div>
                    </FadeIn>
                </Container>
            </section>

            {/* --- TRUST BANNER --- */}
            <div className="bg-transparent border-b border-slate-200 py-6">
                <Container>
                    <div className="flex items-center justify-center gap-3 text-slate-600 font-medium">
                        <ShieldCheck className="w-6 h-6 text-brand shrink-0" />
                        <span className="text-sm md:text-base tracking-wide">{t('home.trust_text')}</span>
                    </div>
                </Container>
            </div>

            {/* --- STATISTICS --- */}
            <section className="py-12 bg-transparent relative z-10">
                <Container>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {[
                            { label: t('home.stat_years'), value: "30", suffix: "+", desc: "Years of proven excellence" },
                            { label: t('home.stat_regions'), value: "UAE", suffix: "", desc: "Operations across the Emirates" },
                            { label: t('home.stat_quality'), value: "100", suffix: "%", desc: "Commitment to quality" }
                        ].map((stat, i) => (
                            <FadeIn key={i} delay={i * 0.1}>
                                <Card className="p-6 h-full flex flex-col items-center text-center overflow-visible">
                                    <p className="text-6xl font-black tracking-tighter text-slate-900 leading-none">
                                        {stat.value}<span className="text-brand">{stat.suffix}</span>
                                    </p>
                                    <p className="mt-3 text-xs font-bold uppercase tracking-widest text-brand">{stat.label}</p>
                                    <p className="mt-2 text-sm text-slate-500 font-light">{stat.desc}</p>
                                </Card>
                            </FadeIn>
                        ))}
                    </div>
                </Container>
            </section>

            {/* --- SERVICES GRID --- */}
            <section className="py-14 bg-transparent">
                <Container>
                    <SectionHeading title={t('home.sec_expertise_title')} subtitle={t('home.sec_expertise_subtitle')} centered />

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-10 max-w-6xl mx-auto">
                        {services.map((service, index) => (
                            <FadeIn key={service.id} delay={index * 0.1}>
                                <Card className="p-6 h-full group">
                                    {/* Icon badge */}
                                    <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-brand-dark to-brand flex items-center justify-center mb-5 shadow-md shadow-brand/30">
                                        {getServiceIcon(service.iconType)}
                                    </div>
                                    <h3 className="text-xl font-bold text-slate-900 mb-2 group-hover:text-brand-dark transition-colors duration-200">
                                        {t(`home.services.${service.id}_title`)}
                                    </h3>
                                    <p className="text-slate-500 leading-relaxed text-sm font-light">
                                        {t(`home.services.${service.id}_desc`)}
                                    </p>
                                </Card>
                            </FadeIn>
                        ))}
                    </div>

                    <div className="text-center mt-10">
                        <Button as={Link} to="/services" variant="outline" className="px-10 border-slate-300 text-slate-700 hover:bg-white shadow-sm">
                            {t('home.btn_all_services')}
                        </Button>
                    </div>
                </Container>
            </section>

            {/* --- PROJECTS PORTFOLIO --- */}
            <section className="py-14 bg-transparent">
                <Container>
                    <SectionHeading title={t('home.sec_projects_title')} subtitle={t('home.sec_projects_subtitle')} />

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-10">
                        {projects.slice(0, 8).map((project, index) => (
                            <FadeIn key={project.id} delay={index * 0.05}>
                                <Card className="group h-full overflow-hidden" accent={false}>
                                    {/* Image */}
                                    <div className="aspect-video sm:aspect-square overflow-hidden relative">
                                        <img
                                            src={project.image}
                                            alt={project.title}
                                            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                            loading="lazy"
                                        />
                                        {/* Gradient overlay on hover */}
                                        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-400" />
                                    </div>
                                    {/* Info strip */}
                                    <div className="p-5 border-t border-slate-100">
                                        <h3 className="text-base font-bold text-slate-800 leading-snug mb-2 line-clamp-2 group-hover:text-brand-dark transition-colors">
                                            {project.title}
                                        </h3>
                                        <div className="flex items-center text-xs text-slate-400 font-medium">
                                            <MapPin className="w-3.5 h-3.5 mr-1.5 text-brand flex-shrink-0" />
                                            {project.location}
                                        </div>
                                    </div>
                                </Card>
                            </FadeIn>
                        ))}
                    </div>

                    <div className="text-center mt-16">
                        <Button as={Link} to="/projects" variant="primary" className="px-10">
                            {t('home.btn_all_projects')}
                        </Button>
                    </div>
                </Container>
            </section>

            {/* --- CALL TO ACTION --- */}
            <section className="py-14 bg-transparent">
                <Container>
                    <FadeIn>
                        <div className="bg-slate-900 rounded-[3rem] p-10 md:p-16 text-center text-white relative overflow-hidden border border-white/5">
                            <div className="absolute -top-24 -right-24 w-96 h-96 bg-brand/20 rounded-full blur-[100px] pointer-events-none" />
                            <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-brand-light/10 rounded-full blur-[100px] pointer-events-none" />
                            <div className="relative z-10">
                                <h2 className="text-4xl md:text-5xl font-extrabold mb-5 tracking-tight italic">
                                    {t('home.cta_title')}
                                </h2>
                                <p className="text-slate-300 text-lg mb-8 max-w-2xl mx-auto font-light leading-relaxed">
                                    {t('home.cta_desc')}
                                </p>
                                <Button as={Link} to="/contact" variant="primary" className="px-12 py-4 text-xl font-bold bg-brand hover:scale-105 transition-transform">
                                    {t('home.btn_cta')}
                                </Button>
                            </div>
                        </div>
                    </FadeIn>
                </Container>
            </section>
        </div>
    );
}