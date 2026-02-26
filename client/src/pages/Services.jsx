import Container from "../components/layout/Container";
import SectionHeading from "../components/ui/SectionHeading";
import Card from "../components/ui/Card";
import FadeIn from "../components/motion/FadeIn";
import { services } from "../data/services";

export default function Services() {
    return (
        <div className="pt-20 pb-24 relative z-10">
            <Container>
                <SectionHeading title="Our Services" subtitle="What We Provide" />

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12">
                    {services.map((service, index) => (
                        <FadeIn key={service.id} delay={index * 0.1}>
                            <Card className="p-10 border-t-4 border-t-brand h-full transition-all group hover:shadow-lg">
                                <div className="w-14 h-14 bg-brand-light/40 rounded-xl flex items-center justify-center mb-6 text-brand">
                                    <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                                    </svg>
                                </div>
                                <h3 className="text-3xl font-bold text-slate-800 mb-4">{service.title}</h3>
                                <p className="text-lg text-slate-600 mb-8">{service.description}</p>
                                <h4 className="font-semibold text-slate-900 mb-4 uppercase tracking-wider text-sm">Specialties</h4>
                                <ul className="space-y-3">
                                    {service.subItems?.map((item, i) => (
                                        <li key={i} className="flex items-start text-slate-700">
                                            <svg className="w-6 h-6 text-brand mr-3 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                                            </svg>
                                            <span className="text-lg">{item}</span>
                                        </li>
                                    ))}
                                </ul>
                            </Card>
                        </FadeIn>
                    ))}
                </div>
            </Container>
        </div>
    );
}
