import Header from '@/components/layout/Header';
import HeroSection from '@/components/home/HeroSection';
import FeaturedArtists from '@/components/home/FeaturedArtists';
import Footer from '@/components/layout/Footer';
import { useArtistFilters } from '@/hooks/useArtistFilters';
import { mockArtists } from '@/data/mockArtists';

const Index = () => {
  const artistFilters = useArtistFilters(mockArtists);

  return (
    <div className="min-h-screen bg-background">
      <Header 
        filters={artistFilters.filters}
        updateFilter={artistFilters.updateFilter}
      />
      <HeroSection 
        filters={artistFilters.filters}
        updateFilter={artistFilters.updateFilter}
      />
      <FeaturedArtists {...artistFilters} />
      <Footer />
    </div>
  );
};

export default Index;
