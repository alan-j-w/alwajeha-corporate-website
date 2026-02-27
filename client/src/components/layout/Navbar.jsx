import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import Container from "./Container";
import logoImg from "../../assets/logo1.png";

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const location = useLocation();
    const { t, i18n } = useTranslation();

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 20);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const isHome = location.pathname === '/';
    const isTransparent = isHome && !scrolled;

    const navLinks = [
        { name: t('nav.home'), path: "/" },
        { name: t('nav.about'), path: "/about" },
        { name: t('nav.services'), path: "/services" },
        { name: t('nav.projects'), path: "/projects" },
        { name: t('nav.contact'), path: "/contact" },
    ];

    const toggleLanguage = () => {
        const newLang = i18n.language === 'en' ? 'ar' : 'en';
        i18n.changeLanguage(newLang);
    };

    useEffect(() => {
        document.documentElement.dir = i18n.language === 'ar' ? 'rtl' : 'ltr';
        document.documentElement.lang = i18n.language;
    }, [i18n.language]);

    return (
        <nav className={`${isHome ? 'fixed w-full' : 'sticky'} top-0 z-50 transition-all duration-300 ${isTransparent ? 'bg-transparent py-2' : 'bg-white/90 backdrop-blur-md border-b border-slate-200 shadow-sm'}`}>
            <Container>
                <div className="flex justify-between items-center h-20">
                    <Link to="/" className={`flex items-center gap-2 text-2xl font-bold transition-colors ${isTransparent ? 'text-white' : 'text-slate-800'}`}>
                        <img src={logoImg} alt="Al Wajeha Group Logo" className="h-10 w-auto object-contain bg-white/10 rounded" />
                        Al Wajeha Group<span className="text-brand"></span>
                    </Link>

                    {/* Desktop Menu */}
                    <div className="hidden md:flex space-x-8 items-center">
                        {navLinks.map((link) => {
                            const isActive = location.pathname === link.path;
                            return (
                                <Link
                                    key={link.name}
                                    to={link.path}
                                    className={`relative font-medium text-sm transition-colors ${isActive
                                        ? (isTransparent ? "text-white font-bold" : "text-brand")
                                        : (isTransparent ? "text-white/80 hover:text-white" : "text-slate-600 hover:text-brand")
                                        }`}
                                >
                                    {link.name}
                                    {isActive && (
                                        <motion.div
                                            layoutId="navbar-underline"
                                            className="absolute left-0 right-0 -bottom-1 h-[2px] bg-brand rounded-full"
                                        />
                                    )}
                                </Link>
                            );
                        })}
                        <button
                            onClick={toggleLanguage}
                            className={`text-sm font-medium transition-colors ${isTransparent ? 'text-white/80 hover:text-white' : 'text-slate-600 hover:text-brand'}`}
                        >
                            {t('nav.switch_lang')}
                        </button>
                    </div>

                    {/* Mobile Menu Button */}
                    <div className="md:hidden flex items-center">
                        <button
                            onClick={() => setIsOpen(!isOpen)}
                            className={`focus:outline-none transition-colors ${isTransparent ? 'text-white' : 'text-slate-600 hover:text-brand'}`}
                        >
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                {isOpen ? (
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                ) : (
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                                )}
                            </svg>
                        </button>
                    </div>
                </div>
            </Container>

            {/* Mobile Menu */}
            {isOpen && (
                <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    className="md:hidden bg-white border-b border-slate-200"
                >
                    <div className="px-4 pt-2 pb-4 space-y-1">
                        {navLinks.map((link) => (
                            <Link
                                key={link.name}
                                to={link.path}
                                onClick={() => setIsOpen(false)}
                                className="block px-3 py-2 rounded-md text-base font-medium text-slate-700 hover:text-brand hover:bg-slate-50 transition-colors"
                            >
                                {link.name}
                            </Link>
                        ))}
                        <button
                            onClick={() => {
                                toggleLanguage();
                                setIsOpen(false);
                            }}
                            className="block w-full text-start px-3 py-2 rounded-md text-base font-medium text-slate-700 hover:text-brand hover:bg-slate-50 transition-colors"
                        >
                            {t('nav.switch_lang')}
                        </button>
                    </div>
                </motion.div>
            )}
        </nav>
    );
}
