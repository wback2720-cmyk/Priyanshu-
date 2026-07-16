import { motion } from 'motion/react';

const products = [
  {
    id: 1,
    name: 'Eva Noir',
    notes: 'Oud, Black Orchid, Patchouli',
    img: 'https://images.unsplash.com/photo-1582211594533-268f4f1edcb9?q=80&w=3387&auto=format&fit=crop',
  },
  {
    id: 2,
    name: 'Eva Lumina',
    notes: 'Bergamot, White Musk, Jasmine',
    img: 'https://images.unsplash.com/photo-1603569283847-aa295f0d016a?q=80&w=3386&auto=format&fit=crop',
  },
  {
    id: 3,
    name: 'Eva Rouge',
    notes: 'Saffron, Amberwood, Cedar',
    img: 'https://images.unsplash.com/photo-1629198688000-71f23e745b6e?q=80&w=3387&auto=format&fit=crop',
  }
];

export function Collection() {
  return (
    <section className="relative w-full py-32 z-30">
      <div className="max-w-7xl mx-auto px-12 text-center">
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="mb-16 flex flex-col items-center"
        >
          <span className="text-[10px] uppercase tracking-[0.5em] text-eva-gold font-semibold mb-6">The Collection</span>
          <h2 className="font-serif text-6xl text-white">
            Our <span className="italic font-light text-neutral-400">Signature</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {products.map((product, i) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.8, delay: i * 0.2 }}
              className="group cursor-pointer text-left flex flex-col items-center"
            >
              <div className="w-full h-[480px] overflow-hidden rounded-[40px] relative mb-8 border border-white/5 shadow-2xl">
                <div className="absolute inset-0 bg-black/40 group-hover:bg-black/10 transition-colors duration-500 z-10" />
                <img 
                  src={product.img} 
                  alt={product.name} 
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                />
              </div>
              <h3 className="font-serif text-2xl tracking-widest text-white mb-3 group-hover:text-eva-gold transition-colors duration-300 uppercase">{product.name}</h3>
              <p className="text-[9px] text-neutral-400 uppercase tracking-[0.3em]">{product.notes}</p>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
