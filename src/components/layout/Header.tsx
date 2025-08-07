import { Link, useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Music, Search, Menu, MapPin, User, Mic2, LayoutDashboard } from 'lucide-react';
import { FilterState } from '@/hooks/useArtistFilters';
import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect } from 'react';
import { cn } from '@/lib/utils';
import { useAuth } from '@/hooks/useAuth';

interface HeaderProps {
  filters: FilterState;
  updateFilter: <K extends keyof FilterState>(key: K, value: FilterState[K]) => void;
}

const Header = ({ filters, updateFilter }: HeaderProps) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navigate = useNavigate();
  const { user, signOut } = useAuth();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleSearch = () => {
    if (filters.searchQuery || filters.location) {
      navigate('/artists');
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  };

  return (
    <header 
      className={cn(
        "sticky top-0 z-50 w-full transition-all duration-300",
        isScrolled 
          ? "bg-black/95 border-b border-purple-900/30 shadow-lg shadow-purple-900/10" 
          : "bg-black/90 border-b border-transparent"
      )}
    >
      <div className="container mx-auto px-4 h-16 flex items-center justify-between gap-8">
        {/* Logo with enhanced animation */}
        <motion.div 
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          transition={{ type: "spring", stiffness: 400, damping: 10 }}
          className="flex-shrink-0"
        >
          <Link to="/" className="flex items-center space-x-2">
            <motion.div 
              className="w-9 h-9 rounded-lg bg-gradient-to-br from-purple-600 to-purple-800 flex items-center justify-center shadow-lg shadow-purple-600/30"
              whileHover={{ rotate: 15, scale: 1.1 }}
              transition={{ type: "spring", stiffness: 300, damping: 10 }}
            >
              <Music className="w-5 h-5 text-white" />
            </motion.div>
            <motion.span 
              className="font-bold text-xl bg-gradient-to-r from-purple-400 to-purple-200 bg-clip-text text-transparent"
              whileHover={{ scale: 1.03 }}
            >
              BookAnyArtist 
            </motion.span>
          </Link>
        </motion.div>

        {/* Desktop Search Bar - Enhanced */}
        <motion.div 
          className="hidden md:flex flex-1 max-w-xl items-center gap-2 p-1 bg-black/50 rounded-xl backdrop-blur-md border border-purple-900/50 hover:border-purple-600/50 transition-all"
          whileHover={{ scale: 1.01 }}
          transition={{ duration: 0.3 }}
        >
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-purple-400 w-4 h-4" />
            <Input 
              placeholder="Search for artists, bands, DJs..." 
              className="pl-9 bg-transparent border-none h-10 focus-visible:ring-0 text-white placeholder:text-purple-300/70"
              value={filters.searchQuery}
              onChange={(e) => updateFilter('searchQuery', e.target.value)}
              onKeyDown={handleKeyDown}
            />
          </div>
          <div className="w-px h-6 bg-gradient-to-b from-transparent via-purple-900/50 to-transparent" />
          <div className="flex-1 relative">
            <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 text-purple-400 w-4 h-4" />
            <Input 
              placeholder="Location" 
              className="pl-9 bg-transparent border-none h-10 focus-visible:ring-0 text-white placeholder:text-purple-300/70"
              value={filters.location}
              onChange={(e) => updateFilter('location', e.target.value)}
              onKeyDown={handleKeyDown}
            />
          </div>
          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            transition={{ type: "spring", stiffness: 500, damping: 15 }}
          >
            <Button 
              variant="gradient" 
              size="sm" 
              className="h-10 bg-gradient-to-r from-purple-600 to-purple-800 hover:from-purple-500 hover:to-purple-700 shadow-lg shadow-purple-600/20"
              onClick={handleSearch}
            >
              <Search className="w-4 h-4 mr-2" />
              Search
            </Button>
          </motion.div>
        </motion.div>

        {/* Desktop Actions - Enhanced */}
        <div className="hidden md:flex items-center space-x-3 flex-shrink-0">
          {user ? (
            // Authenticated user actions
            <>
              <motion.div 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                transition={{ type: "spring", stiffness: 400, damping: 10 }}
              >
                <span className="text-purple-200 text-sm">
                  Hello, {user.user_metadata?.name || user.email?.split('@')[0] || 'User'}!
                </span>
              </motion.div>
              <motion.div 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                transition={{ type: "spring", stiffness: 400, damping: 10 }}
              >
                <Link to="/dashboard">
                  <Button 
                    variant="ghost" 
                    size="sm" 
                    className="hover:bg-purple-900/30 rounded-lg text-purple-200 hover:text-white"
                  >
                    <LayoutDashboard className="w-4 h-4 mr-2 text-purple-300" />
                    Dashboard
                  </Button>
                </Link>
              </motion.div>
              <motion.div 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                transition={{ type: "spring", stiffness: 400, damping: 10 }}
              >
                <Button 
                  variant="outline" 
                  size="sm" 
                  className="rounded-lg border-purple-700 bg-purple-900/20 hover:bg-purple-800/30 hover:border-purple-500 text-purple-100 hover:text-white"
                  onClick={signOut}
                >
                  <User className="w-4 h-4 mr-2 text-purple-300" />
                  Sign Out
                </Button>
              </motion.div>
            </>
          ) : (
            // Unauthenticated user actions
            <>
              <motion.div 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                transition={{ type: "spring", stiffness: 400, damping: 10 }}
              >
                <Link to="/auth">
                  <Button 
                    variant="ghost" 
                    size="sm" 
                    className="hover:bg-purple-900/30 rounded-lg text-purple-200 hover:text-white"
                  >
                    <User className="w-4 h-4 mr-2 text-purple-300" />
                    Sign In
                  </Button>
                </Link>
              </motion.div>
              <motion.div 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                transition={{ type: "spring", stiffness: 400, damping: 10 }}
              >
                <Link to="/register-artist">
                  <Button 
                    variant="outline" 
                    size="sm" 
                    className="rounded-lg border-purple-700 bg-purple-900/20 hover:bg-purple-800/30 hover:border-purple-500 text-purple-100 hover:text-white"
                  >
                    <Mic2 className="w-4 h-4 mr-2 text-purple-300" />
                    Join as Artist
                  </Button>
                </Link>
              </motion.div>
            </>
          )}
        </div>

        {/* Mobile Menu Button - Enhanced */}
        <motion.div 
          className="md:hidden"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          transition={{ type: "spring", stiffness: 400, damping: 10 }}
        >
          <Button 
            variant="ghost" 
            size="icon" 
            className="rounded-lg text-purple-300 hover:bg-purple-900/30"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            <Menu className="w-5 h-5" />
          </Button>
        </motion.div>

        {/* Mobile Menu - Enhanced */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div 
              className="fixed inset-0 top-16 bg-black/95 backdrop-blur-xl z-40 md:hidden"
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.2, ease: "easeInOut" }}
            >
              <div className="container mx-auto px-4 py-6 space-y-4">
                {/* Mobile Search */}
                <motion.div 
                  className="space-y-3"
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 }}
                >
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-purple-400 w-4 h-4" />
                    <Input 
                      placeholder="Search artists..." 
                      className="pl-9 bg-black/50 border-purple-900/50 h-12 text-white placeholder:text-purple-300/70"
                      value={filters.searchQuery}
                      onChange={(e) => updateFilter('searchQuery', e.target.value)}
                      onKeyDown={handleKeyDown}
                    />
                  </div>
                  <div className="relative">
                    <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 text-purple-400 w-4 h-4" />
                    <Input 
                      placeholder="Location" 
                      className="pl-9 bg-black/50 border-purple-900/50 h-12 text-white placeholder:text-purple-300/70"
                      value={filters.location}
                      onChange={(e) => updateFilter('location', e.target.value)}
                      onKeyDown={handleKeyDown}
                    />
                  </div>
                  <motion.div
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <Button 
                      variant="gradient" 
                      className="w-full h-12 bg-gradient-to-r from-purple-600 to-purple-800 shadow-lg shadow-purple-600/20"
                      onClick={handleSearch}
                    >
                      <Search className="w-5 h-5 mr-2" />
                      Search Artists
                    </Button>
                  </motion.div>
                </motion.div>

                {/* Mobile Navigation */}
                <motion.div 
                  className="pt-4 border-t border-purple-900/30"
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                >
                  {user ? (
                    // Authenticated mobile menu
                    <>
                      <div className="mb-4 p-4 bg-purple-900/20 rounded-lg">
                        <p className="text-purple-100 text-sm">
                          Hello, {user.user_metadata?.name || user.email?.split('@')[0] || 'User'}!
                        </p>
                      </div>
                      <motion.div
                        whileHover={{ x: 5 }}
                        whileTap={{ x: 0 }}
                      >
                        <Link to="/dashboard" onClick={() => setMobileMenuOpen(false)}>
                          <Button 
                            variant="ghost" 
                            className="w-full h-14 justify-start text-lg text-purple-100 hover:bg-purple-900/30 hover:text-white"
                          >
                            <LayoutDashboard className="w-5 h-5 mr-3 text-purple-300" />
                            Dashboard
                          </Button>
                        </Link>
                      </motion.div>
                      <motion.div
                        whileHover={{ x: 5 }}
                        whileTap={{ x: 0 }}
                      >
                        <Button 
                          variant="ghost" 
                          className="w-full h-14 justify-start text-lg text-purple-100 hover:bg-purple-900/30 hover:text-white"
                          onClick={() => {
                            setMobileMenuOpen(false);
                            signOut();
                          }}
                        >
                          <User className="w-5 h-5 mr-3 text-purple-300" />
                          Sign Out
                        </Button>
                      </motion.div>
                    </>
                  ) : (
                    // Unauthenticated mobile menu
                    <>
                      <motion.div
                        whileHover={{ x: 5 }}
                        whileTap={{ x: 0 }}
                      >
                        <Link to="/auth" onClick={() => setMobileMenuOpen(false)}>
                          <Button 
                            variant="ghost" 
                            className="w-full h-14 justify-start text-lg text-purple-100 hover:bg-purple-900/30 hover:text-white"
                          >
                            <User className="w-5 h-5 mr-3 text-purple-300" />
                            Sign In
                          </Button>
                        </Link>
                      </motion.div>
                      <motion.div
                        whileHover={{ x: 5 }}
                        whileTap={{ x: 0 }}
                      >
                        <Link to="/register-artist" onClick={() => setMobileMenuOpen(false)}>
                          <Button 
                            variant="ghost" 
                            className="w-full h-14 justify-start text-lg text-purple-100 hover:bg-purple-900/30 hover:text-white"
                          >
                            <Mic2 className="w-5 h-5 mr-3 text-purple-300" />
                            Join as Artist
                          </Button>
                        </Link>
                      </motion.div>
                    </>
                  )}
                </motion.div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
};

export default Header;
