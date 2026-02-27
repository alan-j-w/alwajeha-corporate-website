import { useState, useEffect, useMemo } from "react";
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

// Hero slider images
const HERO_IMAGES = [

    "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&q=80&w=2000",
    "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&q=80&w=2000",



];

/**
 * Maps service IDs to Lucide Icons
 */
const getServiceIcon = (iconType) => {
    const iconProps = "w-8 h-8 text-brand transition-colors duration-300 group-hover:text-white";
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

    // 1. Preload images to prevent flickering on transitions
    useEffect(() => {
        HERO_IMAGES.forEach((src) => {
            const img = new Image();
            img.src = src;
        });
    }, []);

    // 2. Auto-scroll logic (2 seconds for faster rotation)
    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentImageIndex((prev) => (prev + 1) % HERO_IMAGES.length);
        }, 2500);
        return () => clearInterval(interval);
    }, []);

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
            <section className="py-20 bg-transparent relative z-10">
                <Container>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {[
                            { label: t('home.stat_years'), value: "30", suffix: "+" },
                            { label: t('home.stat_regions'), value: "UAE", suffix: "" },
                            { label: t('home.stat_quality'), value: "100", suffix: "%" }
                        ].map((stat, i) => (
                            <FadeIn key={i} delay={i * 0.1}>
                                <HoverLift>
                                    <Card className="p-10 h-full flex flex-col items-center justify-center bg-slate-50 border-none shadow-sm hover:shadow-xl transition-all">
                                        <h3 className="text-5xl font-black text-slate-800 mb-2 tracking-tighter">
                                            {stat.value}<span className="text-brand">{stat.suffix}</span>
                                        </h3>
                                        <p className="text-slate-500 font-bold uppercase tracking-widest text-xs">{stat.label}</p>
                                    </Card>
                                </HoverLift>
                            </FadeIn>
                        ))}
                    </div>
                </Container>
            </section>

            {/* --- SERVICES GRID --- */}
            <section className="py-24 bg-transparent">
                <Container>
                    <SectionHeading title={t('home.sec_expertise_title')} subtitle={t('home.sec_expertise_subtitle')} centered />

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-16 max-w-6xl mx-auto">
                        {services.map((service, index) => (
                            <FadeIn key={service.id} delay={index * 0.1}>
                                <HoverLift className="h-full">
                                    <Card className="p-8 h-full bg-white border border-slate-200/60 shadow-sm group hover:border-brand/20 transition-all duration-300">
                                        <div className="w-16 h-16 rounded-2xl bg-brand/10 flex items-center justify-center mb-6 group-hover:bg-brand transition-colors duration-300">
                                            {getServiceIcon(service.iconType)}
                                        </div>
                                        <h3 className="text-2xl font-bold text-slate-900 mb-4 group-hover:text-brand transition-colors">
                                            {t(`home.services.${service.id}_title`)}
                                        </h3>
                                        <p className="text-slate-600 leading-relaxed font-light">
                                            {t(`home.services.${service.id}_desc`)}
                                        </p>
                                    </Card>
                                </HoverLift>
                            </FadeIn>
                        ))}
                    </div>

                    <div className="text-center mt-16">
                        <Button as={Link} to="/services" variant="outline" className="px-10 border-slate-300 text-slate-700 hover:bg-white shadow-sm">
                            {t('home.btn_all_services')}
                        </Button>
                    </div>
                </Container>
            </section>

            {/* --- PROJECTS PORTFOLIO --- */}
            <section className="py-28 bg-transparent">
                <Container>
                    <SectionHeading title={t('home.sec_projects_title')} subtitle={t('home.sec_projects_subtitle')} />

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-16">
                        {projects.slice(0, 8).map((project, index) => (
                            <FadeIn key={project.id} delay={index * 0.05}>
                                <Link to={`/projects/${project.id}`} className="block h-full">
                                    <HoverLift className="h-full">
                                        <Card className="group h-full overflow-hidden border-0 shadow-md hover:shadow-2xl transition-all duration-500 rounded-2xl bg-slate-50">
                                            <div className="aspect-video sm:aspect-square overflow-hidden relative">
                                                <div className="absolute inset-0 bg-slate-900/10 group-hover:bg-transparent transition-colors duration-500 z-10" />
                                                <img
                                                    src={project.image}
                                                    alt={project.title}
                                                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                                    loading="lazy"
                                                />
                                            </div>
                                            <div className="p-6">
                                                <h3 className="text-lg font-bold text-slate-800 leading-tight mb-3 group-hover:text-brand transition-colors line-clamp-2">
                                                    {project.title}
                                                </h3>
                                                <div className="text-sm text-slate-500 flex items-center font-medium">
                                                    <MapPin className="w-4 h-4 mr-1.5 text-brand" />
                                                    {project.location}
                                                </div>
                                            </div>
                                        </Card>
                                    </HoverLift>
                                </Link>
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
            <section className="py-24 bg-transparent">
                <Container>
                    <FadeIn>
                        <div className="bg-slate-900 rounded-[3rem] p-12 md:p-24 text-center text-white shadow-3xl relative overflow-hidden border border-white/5">
                            {/* Decorative Blur Orbs */}
                            <div className="absolute -top-24 -right-24 w-96 h-96 bg-brand/20 rounded-full blur-[100px] pointer-events-none" />
                            <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-brand-light/10 rounded-full blur-[100px] pointer-events-none" />

                            <div className="relative z-10">
                                <h2 className="text-4xl md:text-6xl font-extrabold mb-8 tracking-tight italic">
                                    {t('home.cta_title')}
                                </h2>
                                <p className="text-slate-300 text-lg md:text-xl mb-12 max-w-2xl mx-auto font-light leading-relaxed">
                                    {t('home.cta_desc')}
                                </p>
                                <Button as={Link} to="/contact" variant="primary" className="px-12 py-5 text-xl font-bold bg-brand hover:scale-105 transition-transform">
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