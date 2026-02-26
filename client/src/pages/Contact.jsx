import Container from "../components/layout/Container";
import SectionHeading from "../components/ui/SectionHeading";
import Card from "../components/ui/Card";
import Button from "../components/ui/Button";
import FadeIn from "../components/motion/FadeIn";
import { contact } from "../data/contact";

export default function Contact() {
    return (
        <div className="pt-20 pb-24 relative z-10">
            <Container>
                <SectionHeading title="Contact Us" subtitle="Get In Touch" />

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mt-12">
                    <FadeIn delay={0.1}>
                        <div className="space-y-6">
                            <Card className="p-8 flex items-center space-x-6 border-l-4 border-l-brand">
                                <div className="w-16 h-16 bg-brand-light/30 rounded-2xl flex items-center justify-center text-brand flex-shrink-0">
                                    <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                                    </svg>
                                </div>
                                <div>
                                    <h4 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-1">Call Us</h4>
                                    <p className="text-xl font-bold text-slate-800">{contact.Tel}</p>
                                </div>
                            </Card>

                            <Card className="p-8 flex items-center space-x-6 border-l-4 border-l-brand">
                                <div className="w-16 h-16 bg-brand-light/30 rounded-2xl flex items-center justify-center text-brand flex-shrink-0">
                                    <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" />
                                    </svg>
                                </div>
                                <div>
                                    <h4 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-1">Fax</h4>
                                    <p className="text-xl font-bold text-slate-800">{contact.Fax}</p>
                                </div>
                            </Card>

                            <Card className="p-8 flex items-center space-x-6 border-l-4 border-l-brand">
                                <div className="w-16 h-16 bg-brand-light/30 rounded-2xl flex items-center justify-center text-brand flex-shrink-0">
                                    <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                                    </svg>
                                </div>
                                <div>
                                    <h4 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-1">Email Us</h4>
                                    <p className="text-xl font-bold text-slate-800">{contact.email}</p>
                                </div>
                            </Card>

                            <Card className="p-8 flex items-center space-x-6 border-l-4 border-l-brand">
                                <div className="w-16 h-16 bg-brand-light/30 rounded-2xl flex items-center justify-center text-brand flex-shrink-0">
                                    <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                                    </svg>
                                </div>
                                <div>
                                    <h4 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-1">Location</h4>
                                    <p className="text-xl font-bold text-slate-800">{contact.address}</p>
                                </div>
                            </Card>
                        </div>
                    </FadeIn>

                    <FadeIn delay={0.2}>
                        <Card className="p-8 md:p-12 h-full">
                            <h3 className="text-2xl font-bold text-slate-800 mb-8">Send a Message</h3>
                            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div className="space-y-2">
                                        <label className="text-sm font-medium text-slate-700">First Name</label>
                                        <input type="text" className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-brand focus:border-brand transition-shadow" placeholder="John" />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-sm font-medium text-slate-700">Last Name</label>
                                        <input type="text" className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-brand focus:border-brand transition-shadow" placeholder="Doe" />
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-slate-700">Email Address</label>
                                    <input type="email" className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-brand focus:border-brand transition-shadow" placeholder="john@example.com" />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-slate-700">Message</label>
                                    <textarea rows="5" className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-brand focus:border-brand transition-shadow" placeholder="How can we help you?"></textarea>
                                </div>
                                <Button variant="primary" className="w-full text-lg py-4">
                                    Send Message
                                </Button>
                            </form>
                        </Card>
                    </FadeIn>
                </div>

                {/* Placeholder for map */}
                <FadeIn delay={0.3}>
                    <div className="mt-16 bg-slate-200 w-full h-96 rounded-3xl flex items-center justify-center text-slate-500 border border-slate-300">
                        <div className="text-center">
                            <svg className="w-12 h-12 mx-auto mb-4 opacity-50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
                            </svg>
                            <span className="font-medium text-lg">Google Maps Placeholder</span><br />
                            <a href={contact.mapsLink} target="_blank" rel="noreferrer" className="text-brand hover:underline text-sm">Open Maps Link</a>
                        </div>
                    </div>
                </FadeIn>
            </Container>
        </div>
    );
}
