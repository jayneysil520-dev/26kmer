import React from 'react';
import WaveText from '../components/WaveText';
import Spotlight3D from '../components/Spotlight3D';
import Magnetic from '../components/Magnetic';

const workImages = [
    'https://picsum.photos/id/111/600/400',
    'https://picsum.photos/id/112/400/600',
    'https://picsum.photos/id/113/600/600',
    'https://picsum.photos/id/114/800/600',
    'https://picsum.photos/id/115/400/400',
];

const Work: React.FC = () => {
  return (
    <section className="min-h-screen w-full px-4 md:px-12 py-24 bg-[#050505]">
      <div className="mb-16">
        <WaveText 
            text="SELECTED WORKS" 
            className="text-5xl md:text-8xl font-bold tracking-tighter text-white"
        />
      </div>

      {/* Masonry/Grid Layout for Work Images */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[300px]">
        {workImages.map((img, idx) => (
          <div 
            key={idx}
            className={`relative group ${
                idx === 0 ? 'md:col-span-2' : 
                idx === 3 ? 'md:col-span-2 md:row-span-2' : ''
            }`}
          >
             <Magnetic strength={20}>
                 <Spotlight3D 
                    className="w-full h-full rounded-2xl bg-neutral-900" 
                    color="#ffffff" 
                    spotlightColor="rgba(255,255,255,0.2)"
                 >
                    <div className="w-full h-full overflow-hidden rounded-2xl relative">
                        <img 
                            src={img} 
                            alt="Work" 
                            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 filter grayscale group-hover:grayscale-0"
                        />
                        <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-300" />
                    </div>
                 </Spotlight3D>
             </Magnetic>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Work;