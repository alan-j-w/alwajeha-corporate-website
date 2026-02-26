import Container from "../components/layout/Container";
import SectionHeading from "../components/ui/SectionHeading";
import FadeIn from "../components/motion/FadeIn";
import Card from "../components/ui/Card";
import { company } from "../data/company";

export default function About() {
    return (
        <div className="pt-20 pb-24 relative z-10">
            <Container>
                <SectionHeading title="About Us" subtitle="Who We Are" />

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mt-12">
                    <FadeIn delay={0.1}>
                        <div className="space-y-8">
                            <div>
                                <h3 className="text-2xl font-bold text-slate-800 mb-4">Our Story</h3>
                                <p className="text-lg text-slate-600 leading-relaxed">
                                    {company.about}
                                </p>
                            </div>

                            <div className="bg-brand-light/30 p-8 rounded-2xl border border-brand/20">
                                <h3 className="text-xl font-bold text-brand-dark mb-3">Our Mission</h3>
                                <p className="text-slate-700 italic text-lg shadow-sm">
                                    "{company.mission}"
                                </p>
                            </div>
                        </div>
                    </FadeIn>

                    <FadeIn delay={0.2}>
                        <div className="space-y-10 mt-4 lg:mt-0">
                            <div>
                                <h3 className="text-2xl font-bold text-slate-800 mb-3">{company.years} Years of Experience</h3>
                                <p className="text-lg text-slate-600 leading-relaxed">
                                    With decades of proven excellence in the field, we have successfully delivered countless projects, establishing ourselves as a trusted leader in technical contracting.
                                </p>
                            </div>

                            <div>
                                <h3 className="text-2xl font-bold text-slate-800 mb-3">Regions</h3>
                                <p className="text-lg text-slate-600 leading-relaxed">
                                    We proudly serve clients across {company.regions.join(" and ")}, bringing our expertise to major infrastructural and commercial developments throughout the region.
                                </p>
                            </div>
                        </div>
                    </FadeIn>
                </div>
            </Container>
        </div>
    );
}
