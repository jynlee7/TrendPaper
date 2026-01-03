'use client';

import { motion } from 'framer-motion';

interface TrendingMetricSparklineProps {
  data: number[];
  isHovered: boolean;
}

export function TrendingMetricSparkline({ data, isHovered }: TrendingMetricSparklineProps) {
  const max = Math.max(...data);
  const min = Math.min(...data);
  const range = max - min;
  
  const points = data.map((value, index) => {
    const x = (index / (data.length - 1)) * 100;
    const y = 100 - ((value - min) / range) * 100;
    return `${x},${y}`;
  }).join(' ');

  return (
    <div className="w-full h-12 relative">
      <svg
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        className="w-full h-full"
      >
        <defs>
          <linearGradient id="sparkline-gradient" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#B4FF39" stopOpacity="0.3" />
            <stop offset="100%" stopColor="#B4FF39" stopOpacity="0" />
          </linearGradient>
        </defs>
        
        <motion.path
          d={`M 0,100 L ${points} L 100,100 Z`}
          fill="url(#sparkline-gradient)"
          initial={{ opacity: 0 }}
          animate={{ opacity: isHovered ? 0.5 : 0.3 }}
          transition={{ duration: 0.3 }}
        />
        
        <motion.polyline
          points={points}
          fill="none"
          stroke="#B4FF39"
          strokeWidth="2"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: isHovered ? 1 : 0.8 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
        />
        
        {data.map((value, index) => {
          const x = (index / (data.length - 1)) * 100;
          const y = 100 - ((value - min) / range) * 100;
          return (
            <motion.circle
              key={index}
              cx={x}
              cy={y}
              r={isHovered ? 2 : 1.5}
              fill="#B4FF39"
              initial={{ scale: 0 }}
              animate={{ scale: isHovered ? 1.2 : 1 }}
              transition={{ duration: 0.3, delay: index * 0.05 }}
            />
          );
        })}
      </svg>
    </div>
  );
}
