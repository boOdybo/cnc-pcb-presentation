import { motion } from 'framer-motion';
import { Construction } from 'lucide-react';

interface PlaceholderSlideProps {
  slideIndex: number;
  sectionId: string;
  title: string;
  presenter: string;
  category: string;
}

export default function PlaceholderSlide({ title, presenter, category }: PlaceholderSlideProps) {

  return (
    <div className="slide-viewport">
      <div className="bg-grid" />
      <div className="slide-content items-center justify-center">
        <motion.div
          className="flex flex-col items-center gap-6 p-10 rounded-2xl max-w-lg text-center"
          style={{ background: 'var(--bg-glass)', border: '2px dashed var(--border)' }}
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          <motion.div
            className="w-20 h-20 rounded-2xl flex items-center justify-center"
            style={{ background: 'var(--accent-glow)', color: 'var(--accent)' }}
            animate={{ rotate: [0, 5, -5, 0] }}
            transition={{ duration: 3, repeat: Infinity }}
          >
            <Construction size={40} />
          </motion.div>
          <div>
            <h3 className="text-2xl font-bold mb-2" style={{ color: 'var(--text-primary)' }}>
              {title} — قيد الإنشاء
            </h3>
            <p className="text-sm" style={{ color: 'var(--text-muted)' }}>
              المقدّم: <span style={{ color: 'var(--accent)' }}>{presenter}</span> — القسم: {category}
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
