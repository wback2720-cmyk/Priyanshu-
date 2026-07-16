import { motion, useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';

export function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });

  const y1 = useTransform(scrollYProgress, [0, 1], [0, 300]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, 150]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section 
      ref={containerRef}
      className="relative min-h-[calc(100vh-104px)] w-full flex items-center justify-center overflow-hidden"
    >
      {/* Background Parallax Image */}
      <motion.div 
        style={{ y: y1, opacity }}
        className="absolute inset-0 z-0 opacity-40 mix-blend-overlay grayscale"
      >
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-eva-dark z-10" />
        <img 
          src="https://images.unsplash.com/photo-1595425970377-c9703bc48baf?q=80&w=3270&auto=format&fit=crop" 
          alt="Eva Perfume Glass Texture"
          className="w-full h-full object-cover object-center"
        />
      </motion.div>

      {/* Floating Elements */}
      <div className="absolute inset-0 z-10 bg-[url('https://images.unsplash.com/photo-1620916566398-39f1143ab7be?q=80&w=3387&auto=format&fit=crop')] bg-cover opacity-10 mix-blend-screen pointer-events-none" />

      {/* Floating Light Flare */}
      <motion.div 
        style={{ y: y1 }}
        className="absolute top-1/4 left-1/4 w-96 h-96 bg-eva-gold/20 rounded-full blur-[100px] pointer-events-none z-10"
      />
      <motion.div 
        style={{ y: y2 }}
        className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-[120px] pointer-events-none z-10"
      />

      {/* Hero Content */}
      <div className="relative z-20 flex flex-col items-center text-center px-4 max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5, ease: "easeOut" }}
          className="mb-6"
        >
          <span className="text-[10px] uppercase tracking-[0.5em] text-eva-gold font-semibold">The New Standard of Luxury</span>
        </motion.div>
        
        <motion.h1
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.5, delay: 0.2, ease: "easeOut" }}
          className="text-8xl md:text-[140px] font-serif leading-[0.9] text-white drop-shadow-2xl mb-12 tracking-wide"
        >
          EVA
        </motion.h1>

        <motion.div
          style={{ y: y2 }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.2 }}
          className="mt-4 absolute bottom-0"
        >
          <div className="w-[1px] h-32 bg-white/10 mx-auto" />
        </motion.div>
      </div>
    </section>
  );
}
