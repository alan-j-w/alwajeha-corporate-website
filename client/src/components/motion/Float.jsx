import { motion } from "framer-motion";

export default function Float({ children, y = 10, duration = 4 }) {
    return (
        <motion.div
            animate={{ y: [0, -y, 0] }}
            transition={{ duration, repeat: Infinity, ease: "easeInOut" }}
            style={{ willChange: "transform" }}
        >
            {children}
        </motion.div>
    );
}
