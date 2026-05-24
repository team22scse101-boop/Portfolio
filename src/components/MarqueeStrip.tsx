import React from 'react';
import { motion } from 'framer-motion';
import { useTheme } from '../contexts/ThemeContext';
import { IconType } from 'react-icons';
import {
  SiReact,
  SiJavascript,
  SiPython,
  SiHtml5,
  SiCss3,
  SiNodedotjs,
  SiMongodb,
  SiGit,
  SiTailwindcss,
  SiTypescript,
  SiFlask,
  SiMysql,
} from 'react-icons/si';

interface TechItem {
  name: string;
  icon: IconType;
  color: string;
}

const MarqueeStrip: React.FC = () => {
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  const techItems: TechItem[] = [
    { name: 'React', icon: SiReact, color: '#61DAFB' },
    { name: 'JavaScript', icon: SiJavascript, color: '#F7DF1E' },
    { name: 'Python', icon: SiPython, color: '#3776AB' },
    { name: 'Flask', icon: SiFlask, color: '#000000' },
    { name: 'Node.js', icon: SiNodedotjs, color: '#339933' },
    { name: 'TypeScript', icon: SiTypescript, color: '#3178C6' },
    { name: 'HTML5', icon: SiHtml5, color: '#E34F26' },
    { name: 'CSS3', icon: SiCss3, color: '#1572B6' },
    { name: 'MongoDB', icon: SiMongodb, color: '#47A248' },
    { name: 'MySQL', icon: SiMysql, color: '#4479A1' },
    { name: 'Git', icon: SiGit, color: '#F05032' },
    { name: 'Tailwind', icon: SiTailwindcss, color: '#06B6D4' },
  ];

  // Duplicate for seamless loop
  const items = [...techItems, ...techItems];

  return (
    <div className={`py-8 overflow-hidden relative ${isDark ? 'bg-gray-900/30' : 'bg-gray-100/50'}`}>
      {/* Gradient Fade Left */}
      <div
        className="absolute left-0 top-0 bottom-0 w-32 z-10 pointer-events-none"
        style={{
          background: isDark
            ? 'linear-gradient(to right, rgba(0,0,0,1), transparent)'
            : 'linear-gradient(to right, rgba(248,250,252,1), transparent)',
        }}
      />
      {/* Gradient Fade Right */}
      <div
        className="absolute right-0 top-0 bottom-0 w-32 z-10 pointer-events-none"
        style={{
          background: isDark
            ? 'linear-gradient(to left, rgba(0,0,0,1), transparent)'
            : 'linear-gradient(to left, rgba(248,250,252,1), transparent)',
        }}
      />

      {/* Row 1 - Left to Right */}
      <div className="mb-4">
        <motion.div
          className="flex gap-8 items-center"
          animate={{ x: [0, -50 * techItems.length] }}
          transition={{
            duration: 30,
            repeat: Infinity,
            ease: 'linear',
          }}
          style={{ width: 'max-content' }}
        >
          {items.map((tech, index) => (
              <div
                key={`row1-${index}`}
                className={`flex items-center gap-3 px-6 py-3 rounded-full border whitespace-nowrap transition-all duration-300 hover:scale-110 ${
                  isDark
                    ? 'bg-gray-800/60 border-gray-700/50 hover:border-gray-500'
                    : 'bg-white/80 border-gray-200 hover:border-gray-400 shadow-sm'
                }`}
              >
                {React.createElement(tech.icon as any, {
                  size: 20,
                  style: { color: tech.color },
                })}
                <span
                  className={`text-sm font-semibold ${
                    isDark ? 'text-gray-300' : 'text-gray-700'
                  }`}
                >
                  {tech.name}
                </span>
              </div>
          ))}
        </motion.div>
      </div>

      {/* Row 2 - Right to Left */}
      <div>
        <motion.div
          className="flex gap-8 items-center"
          animate={{ x: [-50 * techItems.length, 0] }}
          transition={{
            duration: 35,
            repeat: Infinity,
            ease: 'linear',
          }}
          style={{ width: 'max-content' }}
        >
          {[...items].reverse().map((tech, index) => (
              <div
                key={`row2-${index}`}
                className={`flex items-center gap-3 px-6 py-3 rounded-full border whitespace-nowrap transition-all duration-300 hover:scale-110 ${
                  isDark
                    ? 'bg-gray-800/60 border-gray-700/50 hover:border-gray-500'
                    : 'bg-white/80 border-gray-200 hover:border-gray-400 shadow-sm'
                }`}
              >
                {React.createElement(tech.icon as any, {
                  size: 20,
                  style: { color: tech.color },
                })}
                <span
                  className={`text-sm font-semibold ${
                    isDark ? 'text-gray-300' : 'text-gray-700'
                  }`}
                >
                  {tech.name}
                </span>
              </div>
          ))}
        </motion.div>
      </div>
    </div>
  );
};

export default MarqueeStrip;
