'use client';

import { Paper } from '@/types/paper';
import { motion, AnimatePresence } from 'framer-motion';
import { Bookmark, ExternalLink, TrendingUp, ChevronDown, ChevronUp } from 'lucide-react';
import { useState } from 'react';
import { cn } from '@/lib/utils';
import { TrendingMetricSparkline } from './TrendingMetricSparkline';

interface PaperCardProps {
  paper: Paper;
  index: number;
  isBookmarked: boolean;
  onBookmarkToggle: (paperId: string) => void;
}

export function PaperCard({ paper, index, isBookmarked, onBookmarkToggle }: PaperCardProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      className={cn(
        "relative p-6 rounded-xl backdrop-blur-md transition-all duration-300",
        "bg-white/5 border border-white/10",
        isHovered && "shadow-[0_8px_32px_rgba(0,0,0,0.4)] border-[#00D9FF]/50"
      )}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.05, ease: 'easeOut' }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      whileHover={{ y: -4 }}
    >
      <div className="flex items-start justify-between gap-4 mb-4">
        <div className="flex-1">
          <a 
            href={paper.sourceUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group"
          >
            <h3 className="text-xl font-bold text-white mb-2 font-['Space_Grotesk'] hover:text-[#00D9FF] transition-colors line-clamp-2">
              {paper.title}
            </h3>
          </a>
          <p className="text-sm text-[#E8EDF5]/70 font-['JetBrains_Mono'] mb-2">
            {paper.authors.slice(0, 3).join(', ')}
            {paper.authors.length > 3 && ` +${paper.authors.length - 3} more`}
          </p>
          <div className="flex items-center gap-3 text-xs font-['JetBrains_Mono']">
            <span className="text-[#00D9FF]">{paper.venue}</span>
            <span className="text-[#E8EDF5]/50">•</span>
            <span className="text-[#E8EDF5]/70">{paper.citationCount.toLocaleString()} citations</span>
          </div>
        </div>
        
        <div className="flex items-center gap-2">
          <motion.button
            onClick={() => onBookmarkToggle(paper.id)}
            className={cn(
              "p-2 rounded-lg transition-colors",
              isBookmarked 
                ? "bg-[#00D9FF]/20 text-[#00D9FF]" 
                : "bg-white/5 text-[#E8EDF5]/50 hover:text-[#00D9FF] hover:bg-white/10"
            )}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            animate={isBookmarked ? { 
              scale: [1, 1.2, 1],
            } : {}}
            transition={{ duration: 0.3 }}
          >
            <Bookmark className={cn("w-5 h-5", isBookmarked && "fill-current")} />
          </motion.button>
          
          <a
            href={paper.sourceUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 rounded-lg bg-white/5 text-[#E8EDF5]/50 hover:text-[#00D9FF] hover:bg-white/10 transition-colors"
          >
            <ExternalLink className="w-5 h-5" />
          </a>
        </div>
      </div>

      <div className="mb-4">
        <div className="flex items-center gap-2 mb-2">
          <TrendingUp className="w-4 h-4 text-[#B4FF39]" />
          <span className="text-sm font-['Space_Grotesk'] font-medium text-[#B4FF39] uppercase tracking-wide">
            +{paper.trendingVelocity} citations (7d)
          </span>
        </div>
        <TrendingMetricSparkline data={paper.citationHistory} isHovered={isHovered} />
      </div>

      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="w-full flex items-center justify-between py-2 px-3 rounded-lg bg-white/5 hover:bg-white/10 transition-colors text-[#E8EDF5] font-['Space_Grotesk'] font-medium text-sm"
      >
        <span>Read Abstract</span>
        <motion.div
          animate={{ rotate: isExpanded ? 180 : 0 }}
          transition={{ duration: 0.3 }}
        >
          <ChevronDown className="w-4 h-4" />
        </motion.div>
      </button>

      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
            className="overflow-hidden"
          >
            <p className="mt-4 text-sm text-[#E8EDF5]/80 font-['JetBrains_Mono'] leading-relaxed">
              {paper.abstract}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
