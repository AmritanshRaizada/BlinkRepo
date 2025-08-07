import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Search, MapPin, Star, Music, ArrowRight } from 'lucide-react';
import { FilterState } from '@/hooks/useArtistFilters';
import { motion, Variants } from 'framer-motion';
import { useEffect, useState } from 'react';
import videoBg from './bg.mp4';

interface HeroSectionProps {
  filters: FilterState;
  updateFilter: <K extends keyof FilterState>(key: K, value: FilterState[K]) => void;
}

const HeroSection = ({ filters, updateFilter }: HeroSectionProps) => {
  const [isMounted, setIsMounted] = useState(false);
  
  useEffect(() => {
    setIsMounted(true);
  }, []);

  const handleSearch = () => {
    const featuredArtistsSection = document.getElementById('featured-artists');
    if (featuredArtistsSection) {
      featuredArtistsSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Animation variants
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.3
      }
    }
  };

  const itemVariants: Variants = {
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 120,
        damping: 12,
        mass: 0.5
      }
    }
  };

  const floatingVariants: Variants = {
    float: {
      y: [-15, 15, -15],
      transition: {
        duration: 8,
        repeat: Infinity,
        ease: "easeInOut"
      }
    }
  };

  const pulseVariants: Variants = {
    pulse: {
      scale: [1, 1.03, 1],
      opacity: [0.8, 1, 0.8],
      transition: {
        duration: 4,
        repeat: Infinity,
        ease: "easeInOut"
      }
    }
  };

  return (
    <section className="relative bg-background overflow-hidden h-screen">
      {/* Enhanced video background with stronger overlay */}
      {/* Background video - clean version */}
<div className="absolute inset-0 z-0">
  <video
    autoPlay
    loop
    muted
    playsInline
    className="w-full h-full object-cover"
  >
    <source src={videoBg} type="video/mp4" />
  </video>
</div>
      
      {/* Floating music notes with improved animation */}
      {isMounted && (
        <>
          <motion.div 
            className="absolute top-1/4 left-1/4 text-purple-300/50"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ 
              opacity: [0, 0.5, 0],
              x: [0, 40, 0],
              y: [0, -40, 0],
              rotate: [0, 15, 0]
            }}
            transition={{ 
              duration: 12,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 0.5
            }}
          >
            <Music size={52} />
          </motion.div>
          <motion.div 
            className="absolute top-1/3 right-1/4 text-purple-200/50"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ 
              opacity: [0, 0.4, 0],
              x: [0, -30, 0],
              y: [0, 30, 0],
              rotate: [0, -10, 0]
            }}
            transition={{ 
              duration: 10,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 1.5
            }}
          >
            <Music size={40} />
          </motion.div>
          <motion.div 
            className="absolute bottom-1/4 right-1/3 text-purple-400/50"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ 
              opacity: [0, 0.6, 0],
              x: [0, 20, -15, 0],
              y: [0, -25, 15, 0],
              rotate: [0, 20, -10, 0]
            }}
            transition={{ 
              duration: 14,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 2.5
            }}
          >
            <Music size={46} />
          </motion.div>
        </>
      )}
      
      {/* Enhanced gradient blob with pulse effect */}
      <motion.div 
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[30rem] h-[30rem] bg-gradient-to-br from-purple-600/20 via-purple-500/15 to-pink-500/10 rounded-full blur-[100px]"
        variants={pulseVariants}
        animate="pulse"
      />
      
      <div className="relative z-10 container mx-auto px-4 h-full flex flex-col justify-center items-center text-center">
        <motion.div
          className="flex flex-col items-center"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.h1 
            className="relative text-5xl md:text-7xl font-bold mb-6 text-white drop-shadow-xl"
            variants={itemVariants}
          >
            Find and Book <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-300 to-purple-500">Your Perfect Artist</span>
          </motion.h1>
          
          <motion.p 
            className="relative text-xl md:text-2xl mb-10 text-purple-100/90 max-w-3xl mx-auto drop-shadow-md leading-relaxed"
            variants={itemVariants}
          >
            Discover talented musicians, DJs, and performers for your next event. 
            <span className="block mt-2 text-purple-200/80">Curated selection. Easy booking. Unforgettable experiences.</span>
          </motion.p>
          
          {/* Enhanced search bar */}
          <motion.div 
            className="relative max-w-2xl w-full mx-auto mb-10"
            variants={itemVariants}
          >
            <motion.div 
              className="flex items-center bg-white/15 backdrop-blur-md rounded-xl p-1.5 border-2 border-purple-400/30 hover:border-purple-400/50 transition-all shadow-xl"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <MapPin className="w-6 h-6 text-purple-300 mx-4" />
              <Input
                type="text"
                placeholder="Search by location, artist, or genre..."
                className="flex-grow bg-transparent border-none focus:ring-0 text-white placeholder:text-purple-200/70 focus:placeholder:text-purple-200/40 text-lg h-14 font-medium"
                value={filters.location}
                onChange={(e) => updateFilter('location', e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
              />
              <Button
                size="lg"
                className="px-8 bg-gradient-to-r from-purple-600 to-purple-500 hover:from-purple-500 hover:to-purple-400 text-white h-14 transition-all shadow-lg hover:shadow-purple-500/30 flex items-center gap-2"
                onClick={handleSearch}
              >
                <Search className="w-5 h-5" />
                <span>Search</span>
                <ArrowRight className="w-4 h-4" />
              </Button>
            </motion.div>
          </motion.div>
          
          {/* Enhanced CTA buttons */}
          <motion.div 
            className="relative flex gap-6 justify-center"
            variants={itemVariants}
          >
            <motion.div 
              whileHover={{ scale: 1.05 }} 
              whileTap={{ scale: 0.95 }}
              transition={{ type: "spring", stiffness: 400, damping: 15 }}
            >
              <Button 
                size="lg" 
                onClick={handleSearch}
                className="px-8 py-6 bg-gradient-to-r from-purple-600 to-purple-500 hover:from-purple-500 hover:to-purple-400 text-white text-lg font-semibold shadow-xl hover:shadow-purple-500/30 transition-all"
              >
                Browse Featured Artists
              </Button>
            </motion.div>
            <motion.div 
              whileHover={{ scale: 1.05 }} 
              whileTap={{ scale: 0.95 }}
              transition={{ type: "spring", stiffness: 400, damping: 15 }}
            >
              <Button 
                variant="outline" 
                size="lg"
                className="px-8 py-6 border-2 border-purple-400 text-purple-100 hover:bg-purple-900/40 hover:text-white text-lg font-semibold backdrop-blur-sm bg-white/5 hover:border-purple-300 transition-all"
              >
                Join as Artist
              </Button>
            </motion.div>
          </motion.div>
          
          {/* Enhanced floating elements */}
          <motion.div 
            className="absolute -bottom-20 left-1/4 bg-gradient-to-r from-purple-900/90 to-purple-800/90 backdrop-blur-md border border-purple-400/30 rounded-full px-5 py-3 flex items-center shadow-2xl"
            variants={floatingVariants}
            animate="float"
          >
            <div className="flex -space-x-3 mr-3">
              {[1, 2, 3].map((i) => (
                <motion.div 
                  key={i}
                  className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-300 to-purple-500 border-2 border-white shadow-md"
                  whileHover={{ scale: 1.1 }}
                />
              ))}
            </div>
            <span className="text-sm font-semibold text-white">100+ Featured Artists</span>
          </motion.div>
          
          <motion.div 
            className="absolute -bottom-16 right-1/4 bg-gradient-to-r from-purple-800/90 to-purple-900/90 backdrop-blur-md border border-purple-400/30 rounded-full px-5 py-3 flex items-center shadow-2xl"
            variants={floatingVariants}
            animate="float"
            initial={{ y: 20 }}
          >
            <Star className="w-5 h-5 fill-yellow-400 text-yellow-400 mr-2" />
            <span className="text-sm font-semibold text-white">Top Rated Performers</span>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
