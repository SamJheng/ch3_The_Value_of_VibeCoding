import { motion } from 'framer-motion';
import './SummarySlide.css';

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
};

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
};

export default function SummarySlide({ data, isActive }) {
  return (
    <motion.div
      className="summary-slide"
      variants={container}
      initial="hidden"
      animate={isActive ? 'show' : 'hidden'}
    >
      <motion.h2 className="summary-title" variants={fadeUp}>
        {data.section} · {data.title}
      </motion.h2>

      <div className="summary-grid">
        {data.points.map((point, i) => (
          <motion.div key={i} className="summary-card" variants={fadeUp}>
            <span className="summary-card-icon">{point.icon}</span>
            <p className="summary-card-label">{point.label}</p>
            <p className="summary-card-text">{point.text}</p>
          </motion.div>
        ))}
      </div>

      <motion.div className="reflection-box" variants={fadeUp}>
        <p className="reflection-label">📝 個人反思</p>
        <p className="reflection-text">{data.reflection}</p>
      </motion.div>
    </motion.div>
  );
}
