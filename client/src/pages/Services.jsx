import Container from "../components/layout/Container";
import Card from "../components/ui/Card";
import FadeIn from "../components/motion/FadeIn";
import { services } from "../data/services";
import { Building2, Zap, Users, Hexagon, ShieldCheck } from "lucide-react";

const getServiceIcon = (iconType) => {
    const cls = "w-7 h-7 text-white";
    switch (iconType) {
        case "cladding": return <Hexagon className={cls} />;
        case "facade": return <Building2 className={cls} />;
        case "electric": return <Zap className={cls} />;
        case "manpower": return <Users className={cls} />;
        default: return <ShieldCheck className={cls} />;
    }
};

export default function Services() {
    return (
        <div className="pb-24 relative z-10">

            {/* ---- PAGE HERO BANNER ---- */}
            <section className="relative bg-slate-900 py-14 overflow-hidden">
                <div className="absolute -top-24 -right-24 w-96 h-96 bg-brand/20 rounded-full blur-[100px] pointer-events-none" />
                <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-brand-light/10 rounded-full blur-[100px] pointer-events-none" />

                <Container className="relative z-10">
                    <FadeIn>
                        <p className="text-brand font-semibold text-sm uppercase tracking-widest mb-3">What We Provide</p>
                        <h1 className="text-4xl md:text-6xl font-extrabold text-white tracking-tight mb-4">Our Services</h1>
                        <p className="text-slate-300 text-lg max-w-xl font-light">
                            From aluminium cladding to electrical AMC — precision engineering tailored to every project.
                        </p>
                    </FadeIn>
                </Container>
            </section>

            {/* ---- CONTENT ---- */}
            <Container className="mt-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {services.map((service, index) => (
                        <FadeIn key={service.id} delay={index * 0.1}>
                            <Card className="p-8 h-full group">
                                {/* Gradient icon badge */}
                                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-brand-dark to-brand flex items-center justify-center mb-6 shadow-md shadow-brand/30">
                                    {getServiceIcon(service.iconType)}
                                </div>
                                <h3 className="text-2xl font-bold text-slate-900 mb-3 group-hover:text-brand-dark transition-colors duration-200">
                                    {service.title}
                                </h3>
                                <p className="text-slate-500 leading-relaxed text-sm font-light mb-6">
                                    {service.description}
                                </p>
                                {service.subItems?.length > 0 && (
                                    <>
                                        <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-3">Specialties</p>
                                        <ul className="space-y-2">
                                            {service.subItems.map((item, i) => (
                                                <li key={i} className="flex items-center gap-2 text-sm text-slate-600">
                                                    <span className="w-1.5 h-1.5 rounded-full bg-brand flex-shrink-0" />
                                                    {item}
                                                </li>
                                            ))}
                                        </ul>
                                    </>
                                )}
                            </Card>
                        </FadeIn>
                    ))}
                </div>
            </Container>
        </div>
    );
}
