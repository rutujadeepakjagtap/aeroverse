import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plane } from 'lucide-react';

export default function IntroAnimation({ onComplete }: { onComplete: () => void }) {
  const [stage, setStage] = useState(0);

  useEffect(() => {
    // Stage 0: Initial plane flying in (2 seconds)
    const t1 = setTimeout(() => setStage(1), 2000);
    // Stage 1: Window expanding (1.5 seconds)
    const t2 = setTimeout(() => {
      setStage(2);
      setTimeout(onComplete, 500); // Give time for fade out
    }, 3500);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, [onComplete]);

  return (
    <AnimatePresence>
      {stage < 2 && (
        <motion.div
          key="intro"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5, ease: "easeInOut" }}
          className="fixed inset-0 z-[100] bg-slate-900 flex items-center justify-center overflow-hidden"
        >
          {/* Animated Sky Background */}
          <motion.div
            initial={{ scale: 1.2, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 3 }}
            className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1544644181-1484b3fdfc62?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center opacity-40 mix-blend-luminosity"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/80 to-transparent"></div>

          {/* The Flying Plane */}
          {stage === 0 && (
            <motion.div
              initial={{ scale: 0, y: 300, opacity: 0 }}
              animate={{ scale: [0, 1.5, 4], y: [300, 0, -200], opacity: [0, 1, 0] }}
              transition={{ duration: 2, ease: "easeIn" }}
              className="relative z-10 flex flex-col items-center"
            >
              <Plane className="w-48 h-48 text-blue-400 rotate-[-45deg]" />
              <motion.div 
                initial={{ opacity: 0 }} 
                animate={{ opacity: 1 }} 
                transition={{ delay: 0.5 }}
                className="mt-8 text-4xl font-bold tracking-widest text-white uppercase"
              >
                AeroVerse
              </motion.div>
            </motion.div>
          )}

          {/* The Window Opening Effect */}
          {stage === 1 && (
            <motion.div
              initial={{ 
                clipPath: "inset(40% 45% 40% 45% round 100px)" // Small airplane window shape
              }}
              animate={{ 
                clipPath: "inset(0% 0% 0% 0% round 0px)" // Expand to full screen
              }}
              transition={{ duration: 1.5, ease: [0.76, 0, 0.24, 1] }}
              className="absolute inset-0 bg-transparent shadow-[0_0_0_9999px_rgba(15,23,42,1)]"
            >
              {/* Inside the "window" before it expands, we could show the dashboard but it's tricky. 
                  By using this inverted shadow trick, the "shadow" is the wall of the plane, and the center is transparent, revealing the dashboard underneath.
                  Wait, to reveal the dashboard underneath, this component must be overlaid ON TOP of the dashboard.
                  If the center is transparent, you see the dashboard through the window! */}
            </motion.div>
          )}

          {/* Flash Effect on Window Expand */}
          {stage === 1 && (
             <motion.div
               initial={{ opacity: 0 }}
               animate={{ opacity: [0, 1, 0] }}
               transition={{ duration: 1, ease: "easeInOut" }}
               className="absolute inset-0 bg-white pointer-events-none"
             />
          )}

        </motion.div>
      )}
    </AnimatePresence>
  );
}
