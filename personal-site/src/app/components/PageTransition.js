"use client";

import { motion } from "framer-motion";

export default function PageTransition({ children }) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{
                opacity: { duration: 0.22 },
                y: { duration: 0.42, ease: [0.4, 0, 0.2, 1] },
            }}
        >
            {children}
        </motion.div>
    );
}
