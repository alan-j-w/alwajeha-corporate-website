import Container from "../components/layout/Container";
import Card from "../components/ui/Card";
import FadeIn from "../components/motion/FadeIn";
import { projects } from "../data/projects";
import { MapPin } from "lucide-react";

export default function Projects() {
    return (
        <div className="pb-24 relative z-10">

            {/* ---- PAGE HERO BANNER ---- */}
            <section className="relative bg-slate-900 py-24 overflow-hidden">
                <div className="absolute -top-24 -right-24 w-96 h-96 bg-brand/20 rounded-full blur-[100px] pointer-events-none" />
                <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-brand-light/10 rounded-full blur-[100px] pointer-events-none" />

                <Container className="relative z-10">
                    <FadeIn>
                        <p className="text-brand font-semibold text-sm uppercase tracking-widest mb-3">Portfolio</p>
                        <h1 className="text-4xl md:text-6xl font-extrabold text-white tracking-tight mb-4">Our Projects</h1>
                        <p className="text-slate-300 text-lg max-w-xl font-light">
                            Landmark buildings and iconic facades crafted with precision across the UAE.
                        </p>
                    </FadeIn>
                </Container>
            </section>

            {/* ---- CONTENT ---- */}
            <Container className="mt-16">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {projects.map((project, index) => (
                        <FadeIn key={project.id} delay={index * 0.1}>
                            <Card className="group cursor-pointer h-full flex flex-col">
                                <div className="w-full h-64 overflow-hidden bg-slate-200">
                                    <img
                                        src={project.image}
                                        alt={project.title}
                                        className="w-full h-full object-cover transition-transform duration-700 ease-in-out group-hover:scale-105"
                                        loading="lazy"
                                    />
                                </div>
                                <div className="p-8 flex-grow">
                                    <h3 className="text-2xl font-bold text-slate-900 group-hover:text-brand transition-colors duration-300">{project.title}</h3>
                                    <div className="mt-4 flex items-center text-slate-600 font-medium">
                                        <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center mr-3 text-brand">
                                            <MapPin className="w-4 h-4" />
                                        </div>
                                        {project.location}
                                    </div>
                                </div>
                            </Card>
                        </FadeIn>
                    ))}
                </div>
            </Container>
        </div>
    );
}
