'use client';

import { Topic } from '@/types/paper';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

interface TopicFilterBarProps {
  selectedTopics: Topic[];
  onTopicToggle: (topic: Topic) => void;
}

const topics: Topic[] = ['Data Science', 'Computer Science', 'Machine Learning', 'Biology', 'Chemistry'];

export function TopicFilterBar({ selectedTopics, onTopicToggle }: TopicFilterBarProps) {
  return (
    <motion.div 
      className="flex justify-center items-center gap-3 flex-wrap"
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: 'easeOut' }}
    >
      {topics.map((topic, index) => {
        const isActive = selectedTopics.includes(topic);
        return (
          <motion.button
            key={topic}
            onClick={() => onTopicToggle(topic)}
            className={cn(
              "px-6 py-3 rounded-full font-['Space_Grotesk'] font-medium text-sm uppercase tracking-wider transition-all duration-300",
              "border backdrop-blur-md",
              isActive
                ? "bg-[#00D9FF]/10 border-[#00D9FF] text-[#00D9FF] shadow-[0_0_20px_rgba(0,217,255,0.3)]"
                : "bg-white/5 border-white/10 text-[#E8EDF5] hover:border-[#00D9FF]/50 hover:bg-white/10"
            )}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3, delay: index * 0.05 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
          >
            {topic}
          </motion.button>
        );
      })}
    </motion.div>
  );
}
