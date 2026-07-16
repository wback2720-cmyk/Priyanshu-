import { motion } from 'motion/react';

export function Essence() {
  return (
    <section className="relative w-full py-32 px-12 z-30">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-20 items-center">
        
        {/* Text Side */}
        <div className="order-2 md:order-1 flex flex-col justify-center pb-10 md:pb-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1 }}
            className="mb-6"
          >
            <span className="text-[10px] uppercase tracking-[0.5em] text-eva-gold font-semibold">A Symphony of Senses</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1 }}
            className="text-6xl md:text-8xl font-serif leading-[0.9] mb-8"
          >
            Midnight <br/>
            <span className="italic font-light ml-8 text-neutral-400">Jasmine</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1, delay: 0.2 }}
            className="text-sm text-neutral-400 max-w-sm leading-relaxed mb-10"
          >
            Crafted for the bold and the elegant, Eva is a timeless fusion of midnight jasmine, smoky vanilla, and liquid gold amber. Every drop tells a story of allure and mystery.
          </motion.p>

          <motion.button
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.4 }}
            className="group flex items-center gap-4 w-fit cursor-pointer"
          >
            <div className="px-8 py-4 bg-white text-black text-xs uppercase tracking-widest font-bold rounded-full hover:bg-neutral-200 transition-colors">
              Discover the Notes
            </div>
            <div className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center group-hover:border-white/40 transition-colors">
              <span className="text-xl font-light">→</span>
            </div>
          </motion.button>
        </div>

        {/* Image Side */}
        <div className="order-1 md:order-2 relative h-[500px] w-full flex justify-center items-center">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, ease: "easeOut" }}
            className="absolute inset-0 w-full h-full"
          >
            <img 
              src="https://images.unsplash.com/photo-1594833214959-1e353243a759?q=80&w=2672&auto=format&fit=crop" 
              alt="Essence"
              className="w-full h-full object-cover rounded-[40px] opacity-80"
            />
          </motion.div>
          
          {/* Overlapping small accent image */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: -20 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.4 }}
            className="absolute -bottom-10 -left-10 w-48 h-64 border border-white/10 p-2 bg-gradient-to-b from-white/10 to-transparent backdrop-blur-xl rounded-[20px] hidden md:block"
          >
             <img 
              src="https://images.unsplash.com/photo-1615397323136-1e3d64c1bb62?q=80&w=3270&auto=format&fit=crop" 
              alt="Details"
              className="w-full h-full object-cover rounded-[16px]"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
