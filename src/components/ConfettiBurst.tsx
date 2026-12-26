import React from 'react';

export const ConfettiBurst: React.FC<{ active: boolean }> = ({ active }) => {
  if (!active) return null;

  const particles = [
    { color: 'bg-rose-500', tx: '-60px', ty: '-50px' },
    { color: 'bg-amber-400', tx: '60px', ty: '-55px' },
    { color: 'bg-emerald-400', tx: '-40px', ty: '-80px' },
    { color: 'bg-violet-500', tx: '45px', ty: '-85px' },
    { color: 'bg-cyan-400', tx: '0px', ty: '-95px' },
    { color: 'bg-pink-500', tx: '-75px', ty: '-20px' },
    { color: 'bg-blue-500', tx: '75px', ty: '-25px' },
  ];

  return (
    <div className="fixed inset-0 pointer-events-none z-50 flex items-center justify-center no-print">
      {particles.map((p, i) => (
        <span
          key={i}
          style={{ ['--tx' as string]: p.tx, ['--ty' as string]: p.ty }}
          className={`absolute w-3.5 h-3.5 rounded-sm border-2 border-[#0F172A] ${p.color} animate-confetti-burst`}
        />
      ))}
    </div>
  );
};
