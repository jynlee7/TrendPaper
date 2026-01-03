'use client';

import { Paper } from '@/types/paper';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ExternalLink, Trash2 } from 'lucide-react';
import { cn } from '@/lib/utils';

interface SavedPapersViewProps {
  isOpen: boolean;
  onClose: () => void;
  savedPapers: Paper[];
  onRemoveBookmark: (paperId: string) => void;
}

export function SavedPapersView({ isOpen, onClose, savedPapers, onRemoveBookmark }: SavedPapersViewProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />
          
          <motion.div
            className="fixed right-0 top-0 bottom-0 w-full md:w-[500px] bg-[#0A0E1A]/95 backdrop-blur-xl border-l border-white/10 z-50 overflow-y-auto"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
          >
            <div className="sticky top-0 bg-[#0A0E1A]/95 backdrop-blur-xl border-b border-white/10 p-6 z-10">
              <div className="flex items-center justify-between">
                <h2 className="text-2xl font-bold text-white font-['Space_Grotesk']">
                  Saved Papers
                </h2>
                <button
                  onClick={onClose}
                  className="p-2 rounded-lg bg-white/5 hover:bg-white/10 text-[#E8EDF5] transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <p className="text-sm text-[#E8EDF5]/60 font-['JetBrains_Mono'] mt-2">
                {savedPapers.length} {savedPapers.length === 1 ? 'paper' : 'papers'} saved
              </p>
            </div>

            <div className="p-6 space-y-4">
              {savedPapers.length === 0 ? (
                <div className="text-center py-12">
                  <p className="text-[#E8EDF5]/50 font-['JetBrains_Mono']">
                    No saved papers yet
                  </p>
                </div>
              ) : (
                savedPapers.map((paper, index) => (
                  <motion.div
                    key={paper.id}
                    className="p-4 rounded-lg bg-white/5 border border-white/10 hover:border-[#00D9FF]/50 transition-all"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3, delay: index * 0.05 }}
                  >
                    <div className="flex items-start justify-between gap-3 mb-2">
                      <h3 className="text-sm font-bold text-white font-['Space_Grotesk'] line-clamp-2 flex-1">
                        {paper.title}
                      </h3>
                      <div className="flex items-center gap-1">
                        <a
                          href={paper.sourceUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-1.5 rounded bg-white/5 hover:bg-white/10 text-[#E8EDF5]/70 hover:text-[#00D9FF] transition-colors"
                        >
                          <ExternalLink className="w-4 h-4" />
                        </a>
                        <motion.button
                          onClick={() => onRemoveBookmark(paper.id)}
                          className="p-1.5 rounded bg-white/5 hover:bg-red-500/20 text-[#E8EDF5]/70 hover:text-red-400 transition-colors"
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.9 }}
                        >
                          <Trash2 className="w-4 h-4" />
                        </motion.button>
                      </div>
                    </div>
                    <p className="text-xs text-[#E8EDF5]/60 font-['JetBrains_Mono'] mb-2">
                      {paper.authors.slice(0, 2).join(', ')}
                      {paper.authors.length > 2 && ` +${paper.authors.length - 2}`}
                    </p>
                    <div className="flex items-center gap-2 text-xs font-['JetBrains_Mono']">
                      <span className="px-2 py-1 rounded bg-[#00D9FF]/10 text-[#00D9FF]">
                        {paper.topic}
                      </span>
                      <span className="text-[#E8EDF5]/50">{paper.citationCount.toLocaleString()} citations</span>
                    </div>
                  </motion.div>
                ))
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
