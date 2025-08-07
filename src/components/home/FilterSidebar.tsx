import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { Slider } from '@/components/ui/slider';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { Calendar } from '@/components/ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { X, Filter, Calendar as CalendarIcon } from 'lucide-react';
import { format } from 'date-fns';
import { cn } from '@/lib/utils';
import { artistCategories, eventTypes, locations } from '@/data/mockArtists';
import { FilterState } from '@/hooks/useArtistFilters';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';

interface FilterSidebarProps {
  isOpen: boolean;
  onClose: () => void;
  filters: FilterState;
  updateFilter: <K extends keyof FilterState>(key: K, value: FilterState[K]) => void;
  clearFilters: () => void;
  activeFiltersCount: number;
  className?: string;
}

const FilterSidebar = ({ isOpen, onClose, filters, updateFilter, clearFilters, activeFiltersCount, className }: FilterSidebarProps) => {
  const handleCategoryChange = (mainCategory: string) => {
    updateFilter('selectedCategories', { main: mainCategory, sub: [] });
  };

  const handleSubCategoryChange = (subCategory: string) => {
    const currentSubs = filters.selectedCategories.sub;
    const newSubs = currentSubs.includes(subCategory)
      ? currentSubs.filter(s => s !== subCategory)
      : [...currentSubs, subCategory];
    updateFilter('selectedCategories', { ...filters.selectedCategories, sub: newSubs });
  };

  const handleRatingChange = (rating: number) => {
    updateFilter('minimumRating', rating);
  };
  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={onClose}
        />
      )}
      
      {/* Sidebar */}
      <div className={cn(
        `
        fixed lg:sticky top-0 left-0 h-screen lg:h-auto w-80 bg-background z-50 lg:z-auto
        transform transition-transform duration-300 ease-in-out
        ${isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
        border-r lg:border-r-0 shadow-xl lg:shadow-none
      `,
        className
      )}>
        <Card className="h-full rounded-none lg:rounded-lg border-0 lg:border">
          <CardHeader className="flex flex-row items-center justify-between border-b lg:border-b-0">
            <CardTitle className="flex items-center gap-2">
              <Filter className="w-5 h-5" />
              Filters
            </CardTitle>
            <Button 
              variant="ghost" 
              size="icon" 
              onClick={onClose}
              className="lg:hidden"
            >
              <X className="w-5 h-5" />
            </Button>
          </CardHeader>
          
          <CardContent className="p-6 space-y-8 overflow-y-auto">
            {/* Category Filter */}
            <div>
              <h3 className="font-semibold mb-4">Category</h3>
              <Accordion type="single" collapsible className="w-full" value={filters.selectedCategories.main} onValueChange={handleCategoryChange}>
                {Object.entries(artistCategories).map(([main, subs]) => (
                  <AccordionItem value={main} key={main}>
                    <AccordionTrigger>{main}</AccordionTrigger>
                    <AccordionContent>
                      <div className="space-y-2 pl-2">
                        {Object.keys(subs).map((sub) => (
                          <div key={sub} className="flex items-center space-x-2">
                            <Checkbox
                              id={`sub-${sub}`}
                              checked={filters.selectedCategories.sub.includes(sub)}
                              onCheckedChange={() => handleSubCategoryChange(sub)}
                            />
                            <label
                              htmlFor={`sub-${sub}`}
                              className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 cursor-pointer"
                            >
                              {sub}
                            </label>
                          </div>
                        ))}
                      </div>
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>

            {/* Event Type */}
            <div>
              <h3 className="font-semibold mb-4">Event Type</h3>
              <Select 
                value={filters.selectedEventType} 
                onValueChange={(value) => updateFilter('selectedEventType', value === 'all' ? '' : value)}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select event type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Event Types</SelectItem>
                  {eventTypes.map((type) => (
                    <SelectItem key={type} value={type}>
                      {type}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Location */}
            <div>
              <h3 className="font-semibold mb-4">Location</h3>
              <Select 
                value={filters.location} 
                onValueChange={(value) => updateFilter('location', value === 'all' ? '' : value)}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select location" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Locations</SelectItem>
                  {locations.map((location) => (
                    <SelectItem key={location} value={location}>
                      {location}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Event Date */}
            <div>
              <h3 className="font-semibold mb-4">Event Date</h3>
              <Popover>
                <PopoverTrigger asChild>
                  <Button
                    variant="outline"
                    className={cn(
                      "w-full justify-start text-left font-normal",
                      !filters.eventDate && "text-muted-foreground"
                    )}
                  >
                    <CalendarIcon className="mr-2 h-4 w-4" />
                    {filters.eventDate ? format(filters.eventDate, "PPP") : "Select event date"}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0" align="start">
                  <Calendar
                    mode="single"
                    selected={filters.eventDate}
                    onSelect={(date) => updateFilter('eventDate', date)}
                    initialFocus
                    className="pointer-events-auto"
                    disabled={(date) => date < new Date()}
                  />
                </PopoverContent>
              </Popover>
              {filters.eventDate && (
                <Button 
                  variant="ghost" 
                  size="sm" 
                  onClick={() => updateFilter('eventDate', undefined)}
                  className="mt-2 w-full"
                >
                  Clear date
                </Button>
              )}
            </div>

            {/* Price Range */}
            <div>
              <h3 className="font-semibold mb-4">Price Range</h3>
              <div className="space-y-4">
                <Slider
                  value={[filters.priceRange[0], filters.priceRange[1]]}
                  onValueChange={(value) => updateFilter('priceRange', value as [number, number])}
                  max={100000}
                  min={100}
                  step={100}
                  className="w-full"
                />
                <div className="flex justify-between text-sm text-muted-foreground">
                  <span>₹{filters.priceRange[0]}</span>
                  <span>₹{filters.priceRange[1]}</span>
                </div>
              </div>
            </div>

            {/* Rating Filter */}
            <div>
              <h3 className="font-semibold mb-4">Minimum Rating</h3>
              <div className="space-y-2">
                {[4.5, 4.0, 3.5, 3.0].map((rating) => (
                  <div key={rating} className="flex items-center space-x-2">
                    <Checkbox 
                      id={`rating-${rating}`}
                      checked={filters.minimumRating === rating}
                      onCheckedChange={() => handleRatingChange(rating)}
                    />
                    <label 
                      htmlFor={`rating-${rating}`} 
                      className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 cursor-pointer flex items-center gap-1"
                    >
                      {rating}+ ⭐
                    </label>
                  </div>
                ))}
              </div>
            </div>

            {/* Active Filters */}
            {activeFiltersCount > 0 && (
              <div>
                <div className="flex items-center justify-between mb-3">
                  <h3 className="font-semibold">Active Filters</h3>
                  <Button variant="ghost" size="sm" onClick={clearFilters} className="text-muted-foreground">
                    Clear All
                  </Button>
                </div>
                <div className="flex flex-wrap gap-2">
                  {filters.selectedCategories.main && (
                    <Badge variant="secondary" className="flex items-center gap-1">
                      {filters.selectedCategories.main}
                      <X
                        className="w-3 h-3 cursor-pointer"
                        onClick={() => handleCategoryChange('')}
                      />
                    </Badge>
                  )}
                  {filters.selectedCategories.sub.map((sub) => (
                     <Badge key={sub} variant="secondary" className="flex items-center gap-1">
                      {sub}
                      <X
                        className="w-3 h-3 cursor-pointer"
                        onClick={() => handleSubCategoryChange(sub)}
                      />
                    </Badge>
                  ))}
                  {filters.location && (
                    <Badge variant="secondary" className="flex items-center gap-1">
                      {filters.location}
                      <X 
                        className="w-3 h-3 cursor-pointer" 
                        onClick={() => updateFilter('location', '')}
                      />
                    </Badge>
                  )}
                  {filters.selectedEventType && (
                    <Badge variant="secondary" className="flex items-center gap-1">
                      {filters.selectedEventType}
                      <X 
                        className="w-3 h-3 cursor-pointer" 
                        onClick={() => updateFilter('selectedEventType', '')}
                      />
                    </Badge>
                  )}
                  {filters.eventDate && (
                    <Badge variant="secondary" className="flex items-center gap-1">
                      {format(filters.eventDate, "MMM dd")}
                      <X 
                        className="w-3 h-3 cursor-pointer" 
                        onClick={() => updateFilter('eventDate', undefined)}
                      />
                    </Badge>
                  )}
                </div>
              </div>
            )}

            {/* Apply Filters Button - Mobile Only */}
            <Button 
              variant="gradient" 
              className="w-full sticky bottom-0 lg:hidden"
              onClick={onClose}
            >
              Apply Filters
            </Button>
          </CardContent>
        </Card>
      </div>
    </>
  );
};

export default FilterSidebar;
