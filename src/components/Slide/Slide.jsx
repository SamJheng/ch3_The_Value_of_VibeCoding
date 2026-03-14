import { motion } from 'framer-motion';
import './Slide.css';

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
};

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
};

export default function Slide({ data, isActive }) {
  const accentColor = data.color || '#4ECDC4';

  return (
    <motion.div
      className="slide"
      variants={container}
      initial="hidden"
      animate={isActive ? 'show' : 'hidden'}
    >
      <div className="slide-header">
        <motion.span className="slide-icon" variants={fadeUp}>
          {data.icon}
        </motion.span>
        <div>
          <motion.p
            className="slide-section"
            variants={fadeUp}
            style={{ color: accentColor }}
          >
            {data.section} · {data.subtitle}
          </motion.p>
          <motion.h2 className="slide-title" variants={fadeUp}>
            {data.title}
          </motion.h2>
        </div>
      </div>

      <motion.ul className="slide-points" variants={fadeUp}>
        {data.keyPoints.map((point, i) => (
          <motion.li key={i} variants={fadeUp}>
            <span
              className="bullet"
              style={{ background: accentColor }}
            />
            <span>{point}</span>
          </motion.li>
        ))}
      </motion.ul>

      {data.insight && (
        <motion.div
          className="slide-insight"
          variants={fadeUp}
          style={{ borderLeftColor: accentColor }}
        >
          <p className="insight-label" style={{ color: accentColor }}>
            💡 心得
          </p>
          <p>{data.insight}</p>
        </motion.div>
      )}

      {data.quote && (
        <motion.blockquote
          className="slide-quote"
          variants={fadeUp}
          style={{ borderLeftColor: accentColor }}
        >
          「{data.quote}」
        </motion.blockquote>
      )}
    </motion.div>
  );
}
