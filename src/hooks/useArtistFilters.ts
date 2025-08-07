import { useState, useMemo } from 'react';
import { Artist } from '@/data/mockArtists';

export interface FilterState {
  searchQuery: string;
  selectedCategories: { main: string, sub: string[] };
  location: string;
  selectedEventType: string;
  priceRange: [number, number];
  minimumRating: number;
  eventDate: Date | undefined;
  sortBy: 'featured' | 'price-low' | 'price-high' | 'rating' | 'newest';
}

const initialFilters: FilterState = {
  searchQuery: '',
  selectedCategories: { main: '', sub: [] },
  location: '',
  selectedEventType: '',
  priceRange: [100, 100000],
  minimumRating: 0,
  eventDate: undefined,
  sortBy: 'featured',
};

export const useArtistFilters = (artists: Artist[]) => {
  const [filters, setFilters] = useState<FilterState>(initialFilters);

  const filteredAndSortedArtists = useMemo(() => {
    const filtered = artists.filter((artist) => {
      // Search query filter
      if (filters.searchQuery) {
        const query = filters.searchQuery.toLowerCase();
        const matchesSearch =
          artist.name.toLowerCase().includes(query) ||
          artist.categories.some(c => c.main.toLowerCase().includes(query) || c.sub.toLowerCase().includes(query)) ||
          artist.location.toLowerCase().includes(query) ||
          artist.bio.toLowerCase().includes(query);

        if (!matchesSearch) return false;
      }

      // Category filter
      if (filters.selectedCategories.main) {
        const hasMatchingMainCategory = artist.categories.some(c => c.main === filters.selectedCategories.main);
        if (!hasMatchingMainCategory) return false;

        if (filters.selectedCategories.sub.length > 0) {
          const hasMatchingSubCategory = filters.selectedCategories.sub.some(sub =>
            artist.categories.some(c => c.sub === sub)
          );
          if (!hasMatchingSubCategory) return false;
        }
      }

      // Location filter
      if (filters.location) {
        const matchesLocation = artist.location.toLowerCase().includes(filters.location.toLowerCase());
        if (!matchesLocation) return false;
      }

      // Price range filter
      const isInPriceRange = artist.packages.some(p => p.price >= filters.priceRange[0] && p.price <= filters.priceRange[1]);
      if (!isInPriceRange) {
        return false;
      }

      // Rating filter
      if (artist.rating < filters.minimumRating) {
        return false;
      }

      // Date availability filter
      if (filters.eventDate) {
        const dateString = filters.eventDate.toISOString().split('T')[0];
        const availability = artist.availability[dateString];
        if (availability !== 'available') {
          return false;
        }
      }

      return true;
    });

    // Sort the filtered results
    filtered.sort((a, b) => {
      switch (filters.sortBy) {
        case 'price-low':
          return a.basePrice - b.basePrice;
        case 'price-high':
          return b.basePrice - a.basePrice;
        case 'rating':
          return b.rating - a.rating;
        case 'newest':
          return b.yearsExperience - a.yearsExperience;
        case 'featured':
        default:
          return b.rating * b.reviewCount - a.rating * a.reviewCount;
      }
    });

    return filtered;
  }, [artists, filters]);

  const updateFilter = <K extends keyof FilterState>(
    key: K,
    value: FilterState[K]
  ) => {
    setFilters(prev => ({ ...prev, [key]: value }));
  };

  const clearFilters = () => {
    setFilters(initialFilters);
  };

  const activeFiltersCount = useMemo(() => {
    let count = 0;
    if (filters.searchQuery) count++;
    if (filters.selectedCategories.main) count++;
    if (filters.location) count++;
    if (filters.selectedEventType) count++;
    if (filters.priceRange[0] !== 100 || filters.priceRange[1] !== 100000) count++;
    if (filters.minimumRating > 0) count++;
    if (filters.eventDate) count++;
    return count;
  }, [filters]);

  return {
    filters,
    filteredAndSortedArtists,
    updateFilter,
    clearFilters,
    activeFiltersCount,
  };
};
