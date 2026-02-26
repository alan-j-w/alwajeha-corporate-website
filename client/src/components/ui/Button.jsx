import { motion } from "framer-motion";
import { Link } from "react-router-dom";

export default function Button({ children, className = "", variant = "primary", as: Component, to, ...props }) {
    const baseClasses = "inline-flex items-center justify-center px-6 py-3 rounded-full font-medium transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2";

    const variants = {
        primary: "bg-brand text-white hover:bg-brand-dark focus:ring-brand shadow-md hover:shadow-lg",
        outline: "border-2 border-brand text-brand hover:bg-brand-light focus:ring-brand",
        secondary: "bg-white text-slate-800 hover:bg-slate-50 shadow text-brand-dark focus:ring-slate-200"
    };

    const finalClasses = `${baseClasses} ${variants[variant]} ${className}`;

    if (Component === Link || to) {
        const MotionLink = motion.create ? motion.create(Link) : motion(Link);
        return (
            <MotionLink
                to={to}
                whileHover={{ y: -2, scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className={finalClasses}
                {...props}
            >
                {children}
            </MotionLink>
        );
    }

    return (
        <motion.button
            whileHover={{ y: -2, scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className={finalClasses}
            {...props}
        >
            {children}
        </motion.button>
    );
}
