import { motion } from "framer-motion";

export default function HoverLift({ children }) {
    return (
        <motion.div
            whileHover={{ y: -6, scale: 1.02 }}
            whileTap={{ scale: 0.99 }}
            transition={{ type: "spring", stiffness: 260, damping: 18 }}
            style={{ willChange: "transform" }}
        >
            {children}
        </motion.div>
    );
}
