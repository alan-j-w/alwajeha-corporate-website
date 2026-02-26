import HoverLift from "../motion/HoverLift";

export default function Card({ children, className = "" }) {
    return (
        <HoverLift>
            <div className={`bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden ${className}`}>
                {children}
            </div>
        </HoverLift>
    );
}
