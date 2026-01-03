'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { X, Calendar, TrendingUp, Building2 } from 'lucide-react';

interface FilterState {
  minCitations: number;
  dateRange: string;
  venueType: string;
}

interface AdvancedFilterSidebarProps {
  isOpen: boolean;
  onClose: () => void;
  filters: FilterState;
  onFilterChange: (filters: FilterState) => void;
}

const dateRangeOptions = [
  { value: 'all', label: 'All Time' },
  { value: '7d', label: 'Last 7 Days' },
  { value: '30d', label: 'Last 30 Days' },
  { value: '90d', label: 'Last 90 Days' },
  { value: '1y', label: 'Last Year' }
];

const venueTypeOptions = [
  { value: 'all', label: 'All Venues' },
  { value: 'conference', label: 'Conferences' },
  { value: 'journal', label: 'Journals' },
  { value: 'preprint', label: 'Preprints' }
];

export function AdvancedFilterSidebar({ isOpen, onClose, filters, onFilterChange }: AdvancedFilterSidebarProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            className="fixed inset-0 bg-black/40 backdrop-blur-sm z-30"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />
          
          <motion.div
            className="fixed left-0 top-0 bottom-0 w-full md:w-[350px] bg-[#0A0E1A]/95 backdrop-blur-xl border-r border-white/10 z-40 overflow-y-auto"
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
          >
            <div className="sticky top-0 bg-[#0A0E1A]/95 backdrop-blur-xl border-b border-white/10 p-6 z-10">
              <div className="flex items-center justify-between mb-2">
                <h2 className="text-xl font-bold text-white font-['Space_Grotesk']">
                  Advanced Filters
                </h2>
                <button
                  onClick={onClose}
                  className="p-2 rounded-lg bg-white/5 hover:bg-white/10 text-[#E8EDF5] transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <p className="text-xs text-[#E8EDF5]/60 font-['JetBrains_Mono']">
                Refine your search results
              </p>
            </div>

            <div className="p-6 space-y-6">
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <TrendingUp className="w-4 h-4 text-[#00D9FF]" />
                  <label className="text-sm font-['Space_Grotesk'] font-medium text-white uppercase tracking-wide">
                    Min Citations
                  </label>
                </div>
                <input
                  type="range"
                  min="0"
                  max="10000"
                  step="100"
                  value={filters.minCitations}
                  onChange={(e) => onFilterChange({ ...filters, minCitations: parseInt(e.target.value) })}
                  className="w-full h-2 bg-white/10 rounded-lg appearance-none cursor-pointer accent-[#00D9FF]"
                />
                <div className="mt-2 text-center">
                  <span className="text-lg font-['JetBrains_Mono'] text-[#00D9FF]">
                    {filters.minCitations.toLocaleString()}+
                  </span>
                </div>
              </div>

              <div>
                <div className="flex items-center gap-2 mb-3">
                  <Calendar className="w-4 h-4 text-[#00D9FF]" />
                  <label className="text-sm font-['Space_Grotesk'] font-medium text-white uppercase tracking-wide">
                    Date Range
                  </label>
                </div>
                <div className="space-y-2">
                  {dateRangeOptions.map((option) => (
                    <button
                      key={option.value}
                      onClick={() => onFilterChange({ ...filters, dateRange: option.value })}
                      className={`w-full p-3 rounded-lg font-['JetBrains_Mono'] text-sm text-left transition-all ${
                        filters.dateRange === option.value
                          ? 'bg-[#00D9FF]/10 border border-[#00D9FF] text-[#00D9FF]'
                          : 'bg-white/5 border border-white/10 text-[#E8EDF5] hover:border-[#00D9FF]/50'
                      }`}
                    >
                      {option.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <div className="flex items-center gap-2 mb-3">
                  <Building2 className="w-4 h-4 text-[#00D9FF]" />
                  <label className="text-sm font-['Space_Grotesk'] font-medium text-white uppercase tracking-wide">
                    Venue Type
                  </label>
                </div>
                <div className="space-y-2">
                  {venueTypeOptions.map((option) => (
                    <button
                      key={option.value}
                      onClick={() => onFilterChange({ ...filters, venueType: option.value })}
                      className={`w-full p-3 rounded-lg font-['JetBrains_Mono'] text-sm text-left transition-all ${
                        filters.venueType === option.value
                          ? 'bg-[#00D9FF]/10 border border-[#00D9FF] text-[#00D9FF]'
                          : 'bg-white/5 border border-white/10 text-[#E8EDF5] hover:border-[#00D9FF]/50'
                      }`}
                    >
                      {option.label}
                    </button>
                  ))}
                </div>
              </div>

              <button
                onClick={() => onFilterChange({ minCitations: 0, dateRange: 'all', venueType: 'all' })}
                className="w-full p-3 rounded-lg bg-white/5 border border-white/10 text-[#E8EDF5] font-['Space_Grotesk'] font-medium hover:bg-white/10 transition-colors"
              >
                Reset Filters
              </button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
