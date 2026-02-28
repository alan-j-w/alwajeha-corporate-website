import HoverLift from "../motion/HoverLift";

export default function Card({ children, className = "", accent = true }) {
    return (
        <HoverLift>
            <div className={`relative bg-white rounded-2xl border border-slate-100 shadow-md overflow-hidden transition-shadow duration-300 hover:shadow-xl hover:border-brand/20 ${className}`}>
                {/* Top gradient accent bar */}
                {accent && (
                    <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-brand-dark via-brand to-brand-light" />
                )}
                {children}
            </div>
        </HoverLift>
    );
}
