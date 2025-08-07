import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Grid3X3, List, Search, X, SlidersHorizontal } from 'lucide-react';
import { mockArtists } from '@/data/mockArtists';
import { useArtistFilters, FilterState } from '@/hooks/useArtistFilters';
import ArtistCard from './ArtistCard';
import ArtistCardSkeleton from './ArtistCardSkeleton';
import FilterSidebar from './FilterSidebar';
import { Artist } from '@/data/mockArtists';

interface FeaturedArtistsProps {
  filters: FilterState;
  filteredAndSortedArtists: Artist[];
  updateFilter: <K extends keyof FilterState>(key: K, value: FilterState[K]) => void;
  clearFilters: () => void;
  activeFiltersCount: number;
}

const FeaturedArtists = ({
  filters,
  filteredAndSortedArtists,
  updateFilter,
  clearFilters,
  activeFiltersCount,
}: FeaturedArtistsProps) => {
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [isScrolled, setIsScrolled] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [isMoreLoading, setIsMoreLoading] = useState(false);
  const [visibleCount, setVisibleCount] = useState(6);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1500); // Simulate loading delay

    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section id="featured-artists" className="py-16 bg-white">
      <div className="container mx-auto px-4">
        {/* Section Header with Animation */}
        <motion.div 
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-purple-600 to-purple-400 bg-clip-text text-transparent">
            Curated Performers
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Discover exceptional talent for your next event
          </p>
        </motion.div>

        {/* Sticky Search and Filter Bar */}
        <motion.div 
          className={`mb-8 sticky top-16 z-30 py-3 bg-white/95 backdrop-blur transition-all ${isScrolled ? 'border-b border-gray-200 shadow-sm' : ''}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          <div className="flex flex-col lg:flex-row gap-4 items-center justify-between">
            {/* Enhanced Search Input */}
            <motion.div 
              className="flex-1 max-w-xl relative"
              whileHover={{ scale: 1.01 }}
            >
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <Input
                type="text"
                placeholder="Search artists, categories, locations..."
                value={filters.searchQuery}
                onChange={(e) => updateFilter('searchQuery', e.target.value)}
                className="pl-10 h-12 bg-gray-50 border-gray-200 focus:border-purple-300"
              />
            </motion.div>

            {/* Premium Filter Controls */}
            <div className="flex items-center gap-3">
              {/* Mobile Filter Button */}
              <motion.div 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="lg:hidden"
              >
                <Button 
                  variant={activeFiltersCount > 0 ? "default" : "outline"}
                  onClick={() => setIsFilterOpen(true)}
                  className={`relative ${activeFiltersCount > 0 ? 'bg-purple-600 hover:bg-purple-700' : 'border-gray-300'}`}
                >
                  <SlidersHorizontal className="w-4 h-4 mr-2" />
                  Filters
                  {activeFiltersCount > 0 && (
                    <span className="absolute -top-2 -right-2 bg-purple-700 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                      {activeFiltersCount}
                    </span>
                  )}
                </Button>
              </motion.div>

              {/* Premium Sort Dropdown */}
              <motion.div whileHover={{ scale: 1.03 }}>
                <Select 
                  value={filters.sortBy} 
                  onValueChange={(value: 'featured' | 'price-low' | 'price-high' | 'rating' | 'newest') => updateFilter('sortBy', value)}
                >
                  <SelectTrigger className="w-48 h-12 border-gray-200 hover:border-purple-300">
                    <SelectValue placeholder="Sort by" />
                  </SelectTrigger>
                  <SelectContent className="bg-white border-gray-200">
                    <SelectItem value="featured" className="hover:bg-purple-50 focus:bg-purple-50">Featured</SelectItem>
                    <SelectItem value="price-low" className="hover:bg-purple-50 focus:bg-purple-50">Price: Low to High</SelectItem>
                    <SelectItem value="price-high" className="hover:bg-purple-50 focus:bg-purple-50">Price: High to Low</SelectItem>
                    <SelectItem value="rating" className="hover:bg-purple-50 focus:bg-purple-50">Highest Rated</SelectItem>
                    <SelectItem value="newest" className="hover:bg-purple-50 focus:bg-purple-50">Newest</SelectItem>
                  </SelectContent>
                </Select>
              </motion.div>

              {/* View Mode Toggle - Premium Style */}
              <motion.div 
                className="hidden md:flex border border-gray-200 rounded-lg p-1 bg-gray-50"
                whileHover={{ scale: 1.03 }}
              >
                <Button
                  variant={viewMode === 'grid' ? 'default' : 'ghost'}
                  size="sm"
                  onClick={() => setViewMode('grid')}
                  className={`rounded-md ${viewMode === 'grid' ? 'bg-purple-600 hover:bg-purple-700 shadow' : 'text-gray-600 hover:bg-purple-50'}`}
                >
                  <Grid3X3 className="w-4 h-4" />
                </Button>
                <Button
                  variant={viewMode === 'list' ? 'default' : 'ghost'}
                  size="sm"
                  onClick={() => setViewMode('list')}
                  className={`rounded-md ${viewMode === 'list' ? 'bg-purple-600 hover:bg-purple-700 shadow' : 'text-gray-600 hover:bg-purple-50'}`}
                >
                  <List className="w-4 h-4" />
                </Button>
              </motion.div>
            </div>
          </div>
        </motion.div>

        {/* Results Header with Animation */}
        <motion.div 
          className="mb-8 flex flex-col md:flex-row items-center justify-between gap-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          <p className="text-gray-600">
            Showing <span className="font-semibold text-gray-900">{filteredAndSortedArtists.slice(0, visibleCount).length}</span> of <span className="font-semibold text-gray-900">{mockArtists.length}</span> artists
          </p>
          {activeFiltersCount > 0 && (
            <motion.div whileHover={{ scale: 1.03 }}>
              <Button 
                variant="ghost" 
                onClick={clearFilters} 
                className="text-sm flex items-center gap-2 text-gray-600 hover:text-purple-600"
              >
                <X className="w-4 h-4" />
                Clear all filters ({activeFiltersCount})
              </Button>
            </motion.div>
          )}
        </motion.div>

        {/* Main Content Area */}
        <div className="flex gap-8 relative">
          {/* Premium Filter Sidebar */}
          <FilterSidebar 
            isOpen={isFilterOpen} 
            onClose={() => setIsFilterOpen(false)}
            filters={filters}
            updateFilter={updateFilter}
            clearFilters={clearFilters}
            activeFiltersCount={activeFiltersCount}
            className="w-80 flex-shrink-0"
          />

          {/* Animated Artists Grid */}
          <div className="flex-1">
            {isLoading ? (
              <div className={`grid gap-6 ${viewMode === 'grid' ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3' : 'grid-cols-1'}`}>
                {Array.from({ length: 6 }).map((_, index) => (
                  <ArtistCardSkeleton key={index} />
                ))}
              </div>
            ) : filteredAndSortedArtists.length > 0 ? (
              <motion.div 
                className={`
                  grid gap-6
                  ${viewMode === 'grid' 
                    ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3' 
                    : 'grid-cols-1'
                  }
                `}
                layout
              >
                <AnimatePresence>
                  {filteredAndSortedArtists.slice(0, visibleCount).map((artist) => (
                    <motion.div
                      key={artist.id}
                      layout
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.9 }}
                      transition={{ duration: 0.3 }}
                    >
                      <ArtistCard 
                        artist={artist} 
                        layoutMode={viewMode} 
                      />
                    </motion.div>
                  ))}
                </AnimatePresence>
              </motion.div>
            ) : (
              <motion.div 
                className="col-span-full text-center py-16"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.4 }}
              >
                <p className="text-lg text-gray-600 mb-6">No artists match your current filters</p>
                <motion.div whileHover={{ scale: 1.03 }}>
                  <Button 
                    variant="outline" 
                    onClick={clearFilters}
                    className="border-purple-300 hover:border-purple-400 text-purple-600"
                  >
                    Reset filters
                  </Button>
                </motion.div>
              </motion.div>
            )}

            {/* Skeleton loaders for "Show More" */}
            {isMoreLoading && (
              <div className={`grid gap-6 ${viewMode === 'grid' ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3' : 'grid-cols-1'} mt-6`}>
                {Array.from({ length: 6 }).map((_, index) => (
                  <ArtistCardSkeleton key={index} />
                ))}
              </div>
            )}

            {/* Load More Button with Animation */}
            {!isLoading && !isMoreLoading && visibleCount < filteredAndSortedArtists.length && (
              <motion.div 
                className="text-center mt-16"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true, margin: "100px" }}
              >
                <motion.div whileHover={{ scale: 1.03 }}>
                  <Button 
                    variant="outline" 
                    size="lg"
                    className="border-purple-300 hover:border-purple-400 text-purple-600 px-8"
                    onClick={() => {
                      setIsMoreLoading(true);
                      setTimeout(() => {
                        setVisibleCount(prev => prev + 6);
                        setIsMoreLoading(false);
                      }, 1000); // Simulate loading delay
                    }}
                  >
                    Show More Artists
                  </Button>
                </motion.div>
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeaturedArtists;
