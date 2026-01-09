import React, { useRef, useState } from 'react';
import { motion, useTransform, useMotionValue, useSpring, useScroll, useMotionTemplate } from 'framer-motion';

// --- DATA ---
const awardsData = [
    { id: 1, title: '秘鲁海报双年展', label: 'Biennial', color: '#FF5733', year: '2023' },
    { id: 2, title: '布加勒斯特图形日', label: 'Graphic Days', color: '#33FF57', year: '2023' },
    { id: 3, title: '洲际海报大赛银奖', label: 'Silver Award', color: '#3357FF', year: '2022' },
    { id: 4, title: '学生海报双年展', label: 'Biennial', color: '#FF33A8', year: '2022' },
    { id: 5, title: '香港当代设计奖铜奖', label: 'Bronze Award', color: '#FFD700', year: '2022' },
    { id: 6, title: '中英 BICC 创意大赛铜奖', label: 'Bronze Award', color: '#00CED1', year: '2021' },
    { id: 7, title: '"JAZZ NOT WAR"国际海报大赛', label: 'Finalist', color: '#FF4500', year: '2021' },
    { id: 8, title: '河南之星大赛入围*2', label: 'Finalist x2', color: '#9932CC', year: '2021' },
    { id: 9, title: '24节气全国展入围', label: 'Finalist', color: '#20B2AA', year: '2020' },
    { id: 10, title: '2022普里什蒂纳国际海报节', label: 'TOP 100', color: '#FF1493', year: '2022' },
];

// --- DEPTH CONFIG ---
const DEPTHS = {
    FLOOR: -300,
    PROPS: -290,
    MAIN: -50,
};

// --- COMPONENTS ---

// Glass Card (Adapted from Skills section)
const GlassAwardCard: React.FC<{ 
    item: any, 
    index: number, 
    style: any 
}> = ({ item, index, style }) => {
    const ref = useRef<HTMLDivElement>(null);
    const mouseX = useMotionValue(0);
    const mouseY = useMotionValue(0);

    const handleMouseMove = ({ clientX, clientY }: React.MouseEvent) => {
        if (!ref.current) return;
        const { left, top } = ref.current.getBoundingClientRect();
        mouseX.set(clientX - left);
        mouseY.set(clientY - top);
    };

    return (
        <motion.div
            ref={ref}
            onMouseMove={handleMouseMove}
            initial={{ opacity: 0, y: -500, rotateZ: Math.random() * 90 - 45 }}
            whileInView={{ opacity: 1, y: 0, rotateZ: style.rotate as number || 0 }}
            transition={{ delay: index * 0.08, duration: 1, type: "spring", stiffness: 60, damping: 12 }}
            whileHover={{ scale: 1.1, y: -20, rotateZ: 0, zIndex: 100 }}
            className="absolute w-[360px] h-[140px] rounded-[1.5rem] group cursor-pointer perspective-1000 will-change-transform"
            style={{ ...style, transformStyle: "preserve-3d" }}
        >
            {/* --- 3D THICKNESS LAYER --- */}
            <div 
                className="absolute inset-0 rounded-[1.5rem] bg-white/10 border border-white/20 pointer-events-none"
                style={{ 
                    transform: 'translateZ(-10px)',
                    boxShadow: '15px 15px 40px rgba(0,0,0,0.1)' 
                }}
            />
             <div 
                className="absolute inset-[-1px] rounded-[1.5rem] border border-white/20 pointer-events-none"
                style={{ transform: 'translateZ(-5px)' }}
            />

            {/* --- MAIN GLASS FACE --- */}
            <div className="absolute inset-0 rounded-[1.5rem] shadow-[0_10px_20px_-5px_rgba(0,0,0,0.05)]" style={{ transformStyle: 'preserve-3d' }}>
                
                {/* Spotlight Border */}
                <motion.div
                    className="absolute -inset-[2px] rounded-[1.5rem] z-0 opacity-0 group-hover:opacity-60 transition-opacity duration-300 pointer-events-none"
                    style={{
                        background: item.color,
                        maskImage: useMotionTemplate`radial-gradient(250px circle at ${mouseX}px ${mouseY}px, black, transparent)`,
                        WebkitMaskImage: useMotionTemplate`radial-gradient(250px circle at ${mouseX}px ${mouseY}px, black, transparent)`,
                    }}
                />
                
                {/* Glass Background */}
                <div className="absolute inset-0 bg-white/30 backdrop-blur-md border border-white/50 rounded-[1.5rem] z-10 overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-br from-white/40 to-transparent opacity-50 pointer-events-none" />
                    
                    {/* Content */}
                    <div className="relative z-20 p-5 flex flex-col justify-between h-full">
                        <div className="flex justify-between items-start">
                             <span className="px-2 py-1 rounded-md bg-white/40 border border-white/40 text-[10px] font-bold tracking-widest text-gray-600 backdrop-blur-sm">
                                {item.year}
                             </span>
                             <div className="w-2 h-2 rounded-full shadow-sm" style={{ backgroundColor: item.color }} />
                        </div>

                        <div>
                            <h3 className="text-xl font-albert-black text-black leading-tight line-clamp-2 mb-1">
                                {item.title}
                            </h3>
                            <p className="text-xs font-mono text-gray-500 uppercase tracking-wide">
                                {item.label}
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </motion.div>
    );
};

const FloorMarquee: React.FC<{ direction: 'left' | 'right', text: string, className?: string, rotate?: number, style?: React.CSSProperties }> = ({ direction, text, className, rotate = 0, style }) => {
    return (
        <div 
            className="absolute left-[-20%] w-[140%] pointer-events-auto overflow-visible flex"
            style={{ 
                transform: `translateZ(${DEPTHS.PROPS - 10}px) rotate(${rotate}deg)`, 
                zIndex: 0,
                ...style,
            }}
        >
            <motion.div
                className={`flex whitespace-nowrap ${className}`}
                initial={{ x: direction === 'left' ? '0%' : '-50%' }}
                animate={{ x: direction === 'left' ? '-50%' : '0%' }}
                transition={{ duration: 50, repeat: Infinity, ease: "linear" }}
            >
                {[...Array(6)].map((_, i) => (
                    <span key={i} className="mx-4 transition-colors duration-300">
                        {text} <span className="mx-4 opacity-30">•</span>
                    </span>
                ))}
            </motion.div>
        </div>
    );
};

const Awards: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
      target: containerRef,
      offset: ["start start", "end end"]
  });
  const floorY = useTransform(scrollYProgress, [0, 1], ["0%", "-30%"]);

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const mouseXSpring = useSpring(x, { stiffness: 40, damping: 20 });
  const mouseYSpring = useSpring(y, { stiffness: 40, damping: 20 });

  const handleMouseMove = (e: React.MouseEvent) => {
      const { clientX, clientY } = e;
      const w = window.innerWidth;
      const h = window.innerHeight;
      x.set(clientX / w - 0.5);
      y.set(clientY / h - 0.5);
  };

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["35deg", "25deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-5deg", "5deg"]);
  const translateX = useTransform(mouseXSpring, [-0.5, 0.5], ["-2%", "2%"]);

  // Two-Column "Messy" Layout Configuration
  // MOVED UP significantly (negative values or low percentages) to close the gap
  const cardLayouts = [
      { top: '-8%', left: '12%', rotate: -5 },   // Left 1
      { top: '0%',  left: '60%', rotate: 8 },    // Right 1
      { top: '12%', left: '8%',  rotate: 6 },    // Left 2
      { top: '18%', left: '65%', rotate: -4 },   // Right 2
      { top: '28%', left: '18%', rotate: -8 },   // Left 3
      { top: '35%', left: '55%', rotate: 10 },   // Right 3
      { top: '45%', left: '5%',  rotate: -5 },   // Left 4
      { top: '52%', left: '62%', rotate: 7 },    // Right 4
      { top: '65%', left: '22%', rotate: 3 },    // Left 5
      { top: '72%', left: '58%', rotate: -6 },   // Right 5
  ];

  return (
    <section 
        ref={containerRef}
        className="relative w-full bg-white overflow-hidden" 
        onMouseMove={handleMouseMove}
        // Reduced height to tighten the gap (was 180vh)
        style={{ height: '150vh' }}
    >
      <motion.div 
         className="sticky top-0 w-full h-screen overflow-hidden flex items-center justify-center will-change-transform"
      >
        <div className="absolute inset-0 flex items-center justify-center perspective-2000">
            <motion.div
                className="relative w-full max-w-[1600px] will-change-transform"
                style={{
                    rotateX,
                    rotateY,
                    x: translateX,
                    y: floorY,
                    aspectRatio: '16/9',
                    transformStyle: "preserve-3d",
                }}
            >
                {/* Floor */}
                <div className="absolute inset-[-50%] bg-white transform-preserve-3d" style={{ transform: `translateZ(${DEPTHS.FLOOR}px)` }} />
                
                {/* Marquee Title - Moved UP significantly */}
                <FloorMarquee 
                    direction="left" 
                    text="AWARDS" 
                    rotate={-5} 
                    className="text-[160px] font-albert-black text-gray-100 leading-none" 
                    style={{ top: '-20%' }}
                />

                {/* Awards Cards "Thrown on the floor" */}
                <div 
                    className="absolute w-full h-full pointer-events-none"
                    style={{
                        zIndex: 20,
                        transformStyle: "preserve-3d",
                        transform: `translateZ(${DEPTHS.MAIN}px) rotateX(-5deg)`,
                    }}
                >
                    {awardsData.map((item, idx) => (
                        <div key={item.id} className="pointer-events-auto">
                            <GlassAwardCard 
                                item={item} 
                                index={idx}
                                style={cardLayouts[idx]}
                            />
                        </div>
                    ))}
                </div>

            </motion.div>
        </div>
      </motion.div>
    </section>
  );
};

export default Awards;