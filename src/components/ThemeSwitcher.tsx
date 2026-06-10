import { useTheme } from '../core/ThemeProvider';
import { THEMES } from '../core/types';
import { Palette } from 'lucide-react';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function ThemeSwitcher() {
  const { theme, setTheme } = useTheme();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="fixed top-4 left-4 z-[1001]">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-10 h-10 rounded-xl flex items-center justify-center transition-all hover:scale-110"
        style={{
          background: 'var(--bg-glass)',
          color: 'var(--accent)',
          border: '1px solid var(--border)',
          backdropFilter: 'blur(10px)',
        }}
        title="تغيير السمة (T)"
      >
        <Palette size={18} />
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="absolute top-12 left-0 p-2 rounded-xl flex flex-col gap-2"
            style={{
              background: 'var(--bg-glass)',
              border: '1px solid var(--border)',
              backdropFilter: 'blur(10px)',
            }}
            initial={{ opacity: 0, y: -10, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.9 }}
            transition={{ duration: 0.2 }}
          >
            {THEMES.map((t) => (
              <button
                key={t.name}
                onClick={() => { setTheme(t.name); setIsOpen(false); }}
                className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-semibold transition-all whitespace-nowrap ${theme === t.name ? 'ring-2' : ''}`}
                style={{
                  color: theme === t.name ? 'var(--accent)' : 'var(--text-muted)',
                  background: theme === t.name ? 'var(--accent-glow)' : 'transparent',
                  outline: theme === t.name ? '2px solid var(--accent)' : 'none',
                  outlineOffset: '1px',
                }}
              >
                <span
                  className="w-5 h-5 rounded-full border-2 flex-shrink-0"
                  style={{
                    background: t.color,
                    borderColor: theme === t.name ? 'var(--accent)' : 'var(--border)',
                  }}
                />
                {t.label}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
