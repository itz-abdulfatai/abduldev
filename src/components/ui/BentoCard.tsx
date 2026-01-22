import { motion } from "framer-motion";
import type { BentoCardProps } from "../../types";

const BentoCard = ({ children, className = "", delay = 0 }: BentoCardProps) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ delay, duration: 0.5 }}
    className={`bg-white/5 backdrop-blur-lg border border-white/10 rounded-3xl p-8 hover:border-[#2962FF]/50 transition-colors duration-500 ${className}`}
  >
    {children}
  </motion.div>
);
export default BentoCard;
