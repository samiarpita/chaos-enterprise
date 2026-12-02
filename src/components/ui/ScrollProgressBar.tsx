import { motion, useScroll, useSpring } from 'motion/react';
import { PAGE_THEMES, type PageThemeKey } from '../../lib/pageThemes';

/** Sleek glowing top scroll progress bar matched to the active page theme. */
export function ScrollProgressBar({ themeKey }: { themeKey: PageThemeKey }) {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 26,
    restDelta: 0.001,
  });

  const theme = PAGE_THEMES[themeKey];

  return (
    <motion.div
      aria-hidden="true"
      className="fixed left-0 right-0 top-0 z-50 h-[3px] origin-left pointer-events-none"
      style={{
        scaleX,
        background: `linear-gradient(90deg, ${theme.accentHex}, ${theme.secondaryHex})`,
        boxShadow: `0 0 14px ${theme.accentHex}`,
      }}
    />
  );
}
