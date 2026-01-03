'use client';

import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Bookmark, SlidersHorizontal } from 'lucide-react';
import { Topic } from '@/types/paper';
import { mockPapers } from '@/data/mockPapers';
import { TopicFilterBar } from '@/components/dashboard/TopicFilterBar';
import { PaperCard } from '@/components/dashboard/PaperCard';
import { SavedPapersView } from '@/components/dashboard/SavedPapersView';
import { AdvancedFilterSidebar } from '@/components/dashboard/AdvancedFilterSidebar';

export default function Home() {
  const [selectedTopics, setSelectedTopics] = useState<Topic[]>(['Data Science', 'Computer Science', 'Machine Learning', 'Biology', 'Chemistry']);
  const [bookmarkedPaperIds, setBookmarkedPaperIds] = useState<Set<string>>(new Set());
  const [showSavedPapers, setShowSavedPapers] = useState(false);
  const [showFilters, setShowFilters] = useState(false);
  const [filters, setFilters] = useState({
    minCitations: 0,
    dateRange: 'all',
    venueType: 'all'
  });

  const handleTopicToggle = (topic: Topic) => {
    setSelectedTopics(prev => 
      prev.includes(topic) 
        ? prev.filter(t => t !== topic)
        : [...prev, topic]
    );
  };

  const handleBookmarkToggle = (paperId: string) => {
    setBookmarkedPaperIds(prev => {
      const newSet = new Set(prev);
      if (newSet.has(paperId)) {
        newSet.delete(paperId);
      } else {
        newSet.add(paperId);
      }
      return newSet;
    });
  };

  const filteredPapers = useMemo(() => {
    return mockPapers
      .filter(paper => selectedTopics.length === 0 || selectedTopics.includes(paper.topic))
      .filter(paper => paper.citationCount >= filters.minCitations)
      .sort((a, b) => b.trendingVelocity - a.trendingVelocity);
  }, [selectedTopics, filters]);

  const savedPapers = useMemo(() => {
    return mockPapers.filter(paper => bookmarkedPaperIds.has(paper.id));
  }, [bookmarkedPaperIds]);

  return (
    <div className="min-h-screen relative overflow-hidden bg-gradient-to-br from-[#0A0E1A] via-[#0F1729] to-[#1A1F3A] animated-gradient noise-bg">
      {/* Grid Overlay */}
      <div className="absolute inset-0 opacity-10 pointer-events-none">
        <div className="absolute inset-0" style={{
          backgroundImage: `
            linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)
          `,
          backgroundSize: '50px 50px'
        }} />
      </div>

      {/* Header */}
      <motion.header 
        className="relative z-10 border-b border-white/10 backdrop-blur-md"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl md:text-4xl font-bold text-white font-['Space_Grotesk'] mb-1">
                TrendPaper
              </h1>
              <p className="text-sm text-[#E8EDF5]/70 font-['JetBrains_Mono']">
                Discover the hottest research across five key disciplines
              </p>
            </div>
            <div className="flex items-center gap-3">
              <motion.button
                onClick={() => setShowFilters(true)}
                className="p-3 rounded-lg bg-white/5 border border-white/10 text-[#E8EDF5] hover:border-[#00D9FF]/50 hover:bg-white/10 transition-all"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.98 }}
              >
                <SlidersHorizontal className="w-5 h-5" />
              </motion.button>
              <motion.button
                onClick={() => setShowSavedPapers(true)}
                className="relative p-3 rounded-lg bg-white/5 border border-white/10 text-[#E8EDF5] hover:border-[#00D9FF]/50 hover:bg-white/10 transition-all"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.98 }}
              >
                <Bookmark className="w-5 h-5" />
                {bookmarkedPaperIds.size > 0 && (
                  <motion.span 
                    className="absolute -top-1 -right-1 w-5 h-5 bg-[#B4FF39] text-[#0A0E1A] text-xs font-bold rounded-full flex items-center justify-center font-['JetBrains_Mono']"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: 'spring', stiffness: 500, damping: 15 }}
                  >
                    {bookmarkedPaperIds.size}
                  </motion.span>
                )}
              </motion.button>
            </div>
          </div>
        </div>
      </motion.header>

      {/* Main Content */}
      <main className="relative z-10 container mx-auto px-4 py-12">
        {/* Topic Filter Bar */}
        <div className="mb-12">
          <TopicFilterBar 
            selectedTopics={selectedTopics}
            onTopicToggle={handleTopicToggle}
          />
        </div>

        {/* Results Count */}
        <motion.div 
          className="mb-6 text-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          <p className="text-sm text-[#E8EDF5]/60 font-['JetBrains_Mono']">
            Showing <span className="text-[#00D9FF] font-bold">{filteredPapers.length}</span> trending papers
          </p>
        </motion.div>

        {/* Paper Grid */}
        <div className="grid md:grid-cols-2 gap-6 max-w-7xl mx-auto">
          {filteredPapers.map((paper, index) => (
            <PaperCard
              key={paper.id}
              paper={paper}
              index={index}
              isBookmarked={bookmarkedPaperIds.has(paper.id)}
              onBookmarkToggle={handleBookmarkToggle}
            />
          ))}
        </div>

        {filteredPapers.length === 0 && (
          <motion.div 
            className="text-center py-20"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3 }}
          >
            <p className="text-[#E8EDF5]/50 font-['JetBrains_Mono'] text-lg">
              No papers match your current filters
            </p>
          </motion.div>
        )}
      </main>

      {/* Saved Papers Sidebar */}
      <SavedPapersView
        isOpen={showSavedPapers}
        onClose={() => setShowSavedPapers(false)}
        savedPapers={savedPapers}
        onRemoveBookmark={handleBookmarkToggle}
      />

      {/* Advanced Filters Sidebar */}
      <AdvancedFilterSidebar
        isOpen={showFilters}
        onClose={() => setShowFilters(false)}
        filters={filters}
        onFilterChange={setFilters}
      />
    </div>
  );
}
