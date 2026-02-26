import Container from "../components/layout/Container";
import SectionHeading from "../components/ui/SectionHeading";
import Card from "../components/ui/Card";
import FadeIn from "../components/motion/FadeIn";
import { projects } from "../data/projects";

export default function Projects() {
    return (
        <div className="pt-20 pb-24 relative z-10">
            <Container>
                <SectionHeading title="Our Projects" subtitle="Featured Masterpieces" />

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
                    {projects.map((project, index) => (
                        <FadeIn key={project.id} delay={index * 0.1}>
                            <Card className="group cursor-pointer h-full flex flex-col">
                                <div className="w-full h-64 overflow-hidden bg-slate-200">
                                    <img
                                        src={project.image}
                                        alt={project.title}
                                        className="w-full h-full object-cover transition-transform duration-700 ease-in-out group-hover:scale-105"
                                    />
                                </div>
                                <div className="p-8 flex-grow">
                                    <h3 className="text-2xl font-bold text-slate-900 group-hover:text-brand transition-colors duration-300">{project.title}</h3>
                                    <div className="mt-4 flex items-center text-slate-600 font-medium">
                                        <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center mr-3 text-brand">
                                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                                            </svg>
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
