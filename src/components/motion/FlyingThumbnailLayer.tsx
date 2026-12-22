import { AnimatePresence, motion } from 'motion/react';
import { ACCENT_HEX } from '../../content/site';
import { useStore } from '../../hooks/useStore';
import { MOTION_EASE } from '../../styles/motion';

export function FlyingThumbnailLayer() {
  const { flyingItems } = useStore();

  return (
    <div className="pointer-events-none fixed inset-0 z-[90]" aria-hidden="true">
      <AnimatePresence>
        {flyingItems.map((item) => (
          <motion.div
            key={item.id}
            initial={{
              x: item.startX - 16,
              y: item.startY - 16,
              scale: 1,
              opacity: 1,
            }}
            animate={{
              x: item.endX - 16,
              y: item.endY - 16,
              scale: 0.35,
              opacity: 0.25,
            }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.58, ease: MOTION_EASE }}
            className="fixed left-0 top-0 h-8 w-8 rounded-lg flex items-center justify-center border border-white/80"
            style={{ backgroundColor: ACCENT_HEX[item.accent] }}
          >
            <span className="h-2.5 w-2.5 rounded-full bg-espresso/60" />
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
