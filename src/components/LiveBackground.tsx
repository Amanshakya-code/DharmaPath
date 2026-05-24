import { motion } from 'motion/react';

export default function LiveBackground() {
  return (
    <div className="fixed inset-0 z-[-1] overflow-hidden bg-[#FDFBF7]">
      {/* Animated Gradient Orbs */}
      <motion.div
        animate={{
          scale: [1, 1.2, 1],
          x: [0, 50, 0],
          y: [0, 30, 0],
        }}
        transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-[-10%] left-[-10%] w-[60vw] h-[60vw] rounded-full bg-orange-200/40 blur-3xl"
      />
      <motion.div
        animate={{
          scale: [1, 1.5, 1],
          x: [0, -40, 0],
          y: [0, 60, 0],
        }}
        transition={{ duration: 20, repeat: Infinity, ease: "easeInOut", delay: 2 }}
        className="absolute bottom-[-10%] right-[-10%] w-[70vw] h-[70vw] rounded-full bg-amber-200/30 blur-3xl"
      />
      
      {/* Subtle Mandala SVG */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 150, repeat: Infinity, ease: "linear" }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[150vw] h-[150vw] max-w-[800px] max-h-[800px] opacity-[0.03] pointer-events-none text-orange-900"
      >
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <circle cx="50" cy="50" r="45" fill="none" stroke="currentColor" strokeWidth="0.2" />
          <circle cx="50" cy="50" r="35" fill="none" stroke="currentColor" strokeWidth="0.2" />
          <circle cx="50" cy="50" r="25" fill="none" stroke="currentColor" strokeWidth="0.2" />
          {Array.from({length: 24}).map((_, i) => (
            <line key={i} x1="50" y1="5" x2="50" y2="95" stroke="currentColor" strokeWidth="0.1" transform={`rotate(${i * 15} 50 50)`} />
          ))}
          {Array.from({length: 12}).map((_, i) => (
            <circle key={`c-${i}`} cx="50" cy="15" r="5" fill="none" stroke="currentColor" strokeWidth="0.1" transform={`rotate(${i * 30} 50 50)`} />
          ))}
        </svg>
      </motion.div>
    </div>
  );
}
