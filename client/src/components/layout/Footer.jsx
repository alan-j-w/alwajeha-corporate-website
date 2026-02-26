import { Link } from "react-router-dom";
import Container from "./Container";
import { contact } from "../../data/contact";

export default function Footer() {
    return (
        <footer className="bg-slate-900 text-slate-300 py-12 mt-20 relative z-10">
            <Container>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    <div>
                        <h3 className="text-2xl font-bold text-white mb-4">Alwajeha<span className="text-brand">.</span></h3>
                        <p className="text-sm text-slate-400 max-w-xs leading-relaxed">
                            Technical contracting specialists in aluminium cladding and curtain wall solutions across the UAE and GCC.
                        </p>
                    </div>
                    <div>
                        <h4 className="text-lg font-semibold text-white mb-4">Quick Links</h4>
                        <ul className="space-y-2 text-sm">
                            <li><Link to="/about" className="hover:text-brand transition-colors">About Us</Link></li>
                            <li><Link to="/services" className="hover:text-brand transition-colors">Our Services</Link></li>
                            <li><Link to="/projects" className="hover:text-brand transition-colors">Projects</Link></li>
                            <li><Link to="/contact" className="hover:text-brand transition-colors">Contact</Link></li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="text-lg font-semibold text-white mb-4">Contact</h4>
                        <ul className="space-y-3 text-sm">
                            <li className="flex items-center space-x-2">
                                <span className="text-brand">Tel:</span>
                                <span>{contact.Tel}</span>
                            </li>
                            <li className="flex items-center space-x-2">
                                <span className="text-brand">Fax:</span>
                                <span>{contact.Fax}</span>
                            </li>
                            <li className="flex items-center space-x-2">
                                <span className="text-brand">Email:</span>
                                <span>{contact.email}</span>
                            </li>
                            <li className="flex items-center space-x-2">
                                <span className="text-brand">Address:</span>
                                <span>{contact.address}</span>
                            </li>
                        </ul>
                    </div>
                </div>
                <div className="border-t border-slate-800 mt-12 pt-8 text-sm text-center text-slate-500">
                    &copy; {new Date().getFullYear()} Alwajeha. All rights reserved.
                </div>
            </Container>
        </footer>
    );
}
