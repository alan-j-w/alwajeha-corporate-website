import FadeIn from "../motion/FadeIn";

export default function SectionHeading({ title, subtitle, centered = false }) {
    return (
        <FadeIn>
            <div className={`mb-12 ${centered ? "text-center" : ""}`}>
                {subtitle && (
                    <span className="text-brand font-semibold tracking-wider uppercase text-sm mb-2 block">
                        {subtitle}
                    </span>
                )}
                <h2 className="text-3xl md:text-4xl font-bold text-slate-900">
                    {title}
                </h2>
                <div className={`h-1 w-20 bg-brand mt-4 rounded-full ${centered ? "mx-auto" : ""}`} />
            </div>
        </FadeIn>
    );
}
