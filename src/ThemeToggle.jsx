import React from 'react';
import { motion } from 'motion/react';
import { Sun, Moon } from 'lucide-react';
import { useTheme } from './ThemeContext.jsx';

export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === 'dark';

  return (
    <button
      onClick={toggleTheme}
      className="theme-toggle-btn"
      aria-label={`Switch to ${isDark ? 'light' : 'dark'} mode`}
      title={`Switch to ${isDark ? 'light' : 'dark'} mode`}
    >
      <motion.div
        className="theme-toggle-track"
        animate={{
          backgroundColor: isDark ? '#334155' : '#e2e8f0',
        }}
        transition={{ duration: 0.4, ease: 'easeInOut' }}
      >
        {/* Sun icon (left side) */}
        <motion.div
          className="theme-toggle-icon theme-toggle-sun"
          animate={{ opacity: isDark ? 0.3 : 1, scale: isDark ? 0.8 : 1 }}
          transition={{ duration: 0.3 }}
        >
          <Sun size={12} />
        </motion.div>

        {/* Moon icon (right side) */}
        <motion.div
          className="theme-toggle-icon theme-toggle-moon"
          animate={{ opacity: isDark ? 1 : 0.3, scale: isDark ? 1 : 0.8 }}
          transition={{ duration: 0.3 }}
        >
          <Moon size={12} />
        </motion.div>

        {/* Sliding knob */}
        <motion.div
          className="theme-toggle-knob"
          animate={{ x: isDark ? 24 : 0 }}
          transition={{ type: 'spring', stiffness: 500, damping: 30 }}
        >
          <motion.div
            animate={{ rotate: isDark ? 360 : 0 }}
            transition={{ duration: 0.5 }}
          >
            {isDark ? <Moon size={14} className="text-indigo-300" /> : <Sun size={14} className="text-amber-500" />}
          </motion.div>
        </motion.div>
      </motion.div>
    </button>
  );
}
