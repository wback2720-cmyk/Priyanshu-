import { useState } from 'react';
import { toggleAudio } from '../lib/audio';
import { Volume2, VolumeX } from 'lucide-react';

export function Footer() {
  const [isAudioPlaying, setIsAudioPlaying] = useState(false);

  const handleAudioToggle = () => {
    const playing = toggleAudio();
    setIsAudioPlaying(playing);
  };

  return (
    <footer className="w-full relative z-20 flex flex-col md:flex-row justify-between items-end px-12 py-10 border-t border-white/5">
      <div className="flex flex-col md:flex-row gap-8 text-[9px] uppercase tracking-widest opacity-40 mb-6 md:mb-0 md:items-center">
        <span>© {new Date().getFullYear()} Maison Eva</span>
        <a href="#" className="hover:opacity-100 transition-opacity">Sustainability Report</a>
        <a href="#" className="hover:opacity-100 transition-opacity">Privacy Policy</a>
        <button 
          onClick={handleAudioToggle} 
          className="flex items-center gap-2 hover:opacity-100 transition-all opacity-80 cursor-pointer w-fit"
          aria-label="Toggle ambient audio"
        >
          {isAudioPlaying ? <Volume2 size={12} className="text-eva-gold" /> : <VolumeX size={12} />}
          <span className={isAudioPlaying ? 'text-eva-gold' : ''}>Sensory Experience</span>
        </button>
      </div>
      
      <div className="flex items-center gap-6">
        <div className="flex -space-x-2">
          <div className="w-6 h-6 rounded-full bg-white/10 border border-white/20"></div>
          <div className="w-6 h-6 rounded-full bg-white/10 border border-white/20"></div>
          <div className="w-6 h-6 rounded-full bg-eva-gold border border-white/20"></div>
        </div>
        <span className="text-[10px] uppercase tracking-widest text-white/80">Available in 50ml / 100ml</span>
      </div>
    </footer>
  );
}
