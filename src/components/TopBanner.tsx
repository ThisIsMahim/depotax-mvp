import { motion } from 'framer-motion';
import { Award } from 'lucide-react';

const TopBanner = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.4 }}
      className="bg-transparent py-3 px-4 rounded-md"
    >
      <div className="flex items-center justify-center gap-3 text-white">
        <Award className="w-5 h-5" />
        <p className="text-sm md:text-base font-medium">
          Celebrating 13 Years of Service
        </p>
      </div>
    </motion.div>
  );
};

export default TopBanner;
