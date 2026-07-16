import { motion } from 'motion/react';
import { Hero } from './components/Hero';
import { Essence } from './components/Essence';
import { Collection } from './components/Collection';
import { Footer } from './components/Footer';
import { Background3D } from './components/Background3D';

function Navbar() {
  return (
    <motion.nav 
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 1, delay: 0.5, ease: "easeOut" }}
      className="relative z-50 flex justify-between items-center px-12 py-8 mix-blend-difference"
    >
      <div className="text-2xl font-serif tracking-[0.4em] uppercase text-white">EVA</div>
      <div className="hidden md:flex gap-12 text-[10px] uppercase tracking-[0.2em] opacity-60 font-medium text-white">
        <a href="#" className="hover:opacity-100 hover:text-eva-gold transition-colors">Fragrances</a>
        <a href="#" className="hover:opacity-100 hover:text-eva-gold transition-colors">The Story</a>
        <a href="#" className="hover:opacity-100 hover:text-eva-gold transition-colors">Boutiques</a>
      </div>
      <div className="w-10 h-10 border border-white/20 rounded-full flex items-center justify-center cursor-pointer hover:bg-white/10 transition-colors">
        <div className="w-4 h-[1px] bg-white"></div>
      </div>
    </motion.nav>
  );
}

export default function App() {
  return (
    <main className="w-full min-h-screen bg-eva-dark text-eva-text font-sans flex flex-col relative selection:bg-eva-gold selection:text-black">
      {/* 3D WebGL Background */}
      <Background3D />
      
      {/* Background Atmospheric Elements globally */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
        <div className="absolute top-[-10%] right-[-5%] w-[600px] h-[600px] bg-gradient-to-br from-[#2a1b15] to-transparent rounded-full blur-[120px] opacity-40"></div>
        <div className="absolute bottom-[-10%] left-[-5%] w-[500px] h-[500px] bg-gradient-to-tr from-[#1a1a2e] to-transparent rounded-full blur-[100px] opacity-30"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1px] h-full bg-white/10"></div>
      </div>

      <div className="relative z-10 flex flex-col w-full">
        <Navbar />
        <Hero />
        <Essence />
        <Collection />
        <Footer />
      </div>
    </main>
  );
}
