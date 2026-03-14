import { motion } from 'framer-motion';
import './CoverSlide.css';

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12 } },
};

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
};

export default function CoverSlide({ data, isActive }) {
  return (
    <motion.div
      className="cover-slide"
      variants={container}
      initial="hidden"
      animate={isActive ? 'show' : 'hidden'}
    >
      <motion.p className="cover-book-title" variants={fadeUp}>
        {data.bookTitle}
      </motion.p>

      <motion.h1 className="cover-title" variants={fadeUp}>
        {data.title}
      </motion.h1>

      <motion.p className="cover-subtitle" variants={fadeUp}>
        {data.subtitle}
      </motion.p>

      <motion.p className="cover-desc" variants={fadeUp}>
        {data.description}
      </motion.p>

      <motion.div className="faafo-grid" variants={fadeUp}>
        {data.faafo.map((item) => (
          <motion.div key={item.letter + item.word} className="faafo-card" variants={fadeUp}>
            <span className="faafo-letter">{item.letter}</span>
            <span className="faafo-word">{item.word}</span>
            <span className="faafo-zh">{item.zh}</span>
          </motion.div>
        ))}
      </motion.div>

      <motion.p className="cover-hint" variants={fadeUp}>
        ← 滑動或按方向鍵開始 →
      </motion.p>
    </motion.div>
  );
}
