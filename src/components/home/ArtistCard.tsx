import { Link } from 'react-router-dom';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Star, MapPin } from 'lucide-react';
import { Artist } from '@/data/mockArtists';
import { motion } from 'framer-motion';

interface ArtistCardProps {
  artist: Artist;
  layoutMode?: 'grid' | 'list';
}

const ArtistCard = ({ artist, layoutMode = 'grid' }: ArtistCardProps) => {
  if (!artist) return null;

  return (
    <motion.div
      whileHover={{ scale: 1.015 }}
      className={`transition-shadow hover:shadow-lg ${layoutMode === 'list' ? 'flex gap-4' : ''}`}
    >
      <div className="block w-full">
        <Card className="overflow-hidden hover:border-primary transition-all duration-300 h-full">
          
          {/* Image */}
          <div className={`overflow-hidden ${layoutMode === 'grid' ? 'aspect-[4/3]' : 'h-48'}`}>
            <img
              src={artist.image}
              alt={artist.name}
              className="w-full h-full object-cover"
            />
          </div>

          {/* Info */}
          <CardContent className="p-4 flex flex-col justify-between h-full">
            
            <div className="mb-4 space-y-2">
              {/* Name & Rating */}
              <div className="flex justify-between items-start">
                <h3 className="text-lg font-semibold">{artist.name}</h3>
                <div className="flex items-center gap-1 text-sm text-muted-foreground">
                  <Star className="w-4 h-4" />
                  <span>{artist.rating}</span>
                </div>
              </div>

              {/* Location */}
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <MapPin className="w-4 h-4" />
                <span>{artist.location}</span>
              </div>

              {/* Categories */}
              <div className="flex flex-wrap gap-2 mt-2">
                {artist.categories.slice(0, 2).map((cat) => (
                  <Badge key={`${cat.main}-${cat.sub}`} variant="secondary" className="text-xs">
                    {cat.sub}
                  </Badge>
                ))}
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex gap-2 mt-auto">
              <Link to={`/artists/${artist.id}`} className="w-1/2">
                <Button variant="outline" className="w-full text-sm">
                  View Profile
                </Button>
              </Link>
              <Button
                variant="default"
                className="w-1/2 text-sm"
                onClick={(e) => {
                  e.preventDefault(); // Prevents card navigation
                  alert(`Booking initiated for ${artist.name}`);
                }}
              >
                Book Now
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </motion.div>
  );
};

export default ArtistCard;
