import { useParams } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  Star, MapPin, Calendar, Clock, Users, Award, 
  Instagram, Facebook, Youtube, Music, Heart, Share2, ChevronLeft
} from 'lucide-react';
import { mockArtists } from '@/data/mockArtists';
import { Link } from 'react-router-dom';

const ArtistProfile = () => {
  const { id } = useParams();
  const artist = mockArtists.find(a => a.id === id);
  const [activeTab, setActiveTab] = useState('about');
  const [isSaved, setIsSaved] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  if (!artist) {
    return (
      <motion.div 
        className="min-h-screen flex items-center justify-center bg-black text-white"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-2">Artist Not Found</h1>
          <p className="text-purple-300">The artist you're looking for doesn't exist.</p>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div 
      className="min-h-screen bg-black text-white"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
    >
      {/* Sticky Header - Black with Purple Accents */}
      <motion.header 
        className="sticky top-0 z-50 w-full bg-black/95 border-b border-purple-900/30 shadow-lg shadow-purple-900/10 backdrop-blur-md"
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          {/* Logo with enhanced animation */}
          <motion.div 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            transition={{ type: "spring", stiffness: 400, damping: 10 }}
          >
            <Link to="/" className="flex items-center space-x-3">
              <motion.div 
                className="w-9 h-9 rounded-lg bg-gradient-to-br from-purple-600 to-purple-800 flex items-center justify-center shadow-lg shadow-purple-600/30"
                whileHover={{ rotate: 15 }}
                transition={{ type: "spring", stiffness: 300, damping: 10 }}
              >
                <Music className="w-5 h-5 text-white" />
              </motion.div>
              <span className="font-bold text-2xl bg-gradient-to-r from-purple-400 to-purple-200 bg-clip-text text-transparent">
                BookAnyArtist
              </span>
            </Link>
          </motion.div>

          {/* Back button with enhanced styling */}
          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            transition={{ type: "spring", stiffness: 400, damping: 10 }}
          >
            <Button 
              variant="outline" 
              asChild
              className="border-purple-700 bg-purple-900/20 hover:bg-purple-800/30 hover:border-purple-500 text-purple-100 hover:text-white shadow-sm"
            >
              <Link to="/" className="flex items-center">
                <ChevronLeft className="w-4 h-4 mr-2 text-purple-300" />
                <span>Back to Search</span>
              </Link>
            </Button>
          </motion.div>
        </div>
      </motion.header>
      
      {/* Hero Section with Parallax Effect */}
      <motion.div 
        className="relative h-[30rem] bg-gradient-to-br from-black to-purple-900/30 overflow-hidden"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
      >
        <motion.div 
          className="absolute inset-0"
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.2 }}
        >
          <img 
            src={artist.image} 
            alt={artist.name}
            className="w-full h-full object-cover opacity-70"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-purple-900/20 to-transparent" />
        </motion.div>
        
        <div className="relative z-10 container mx-auto px-4 h-full flex items-end pb-12">
          <motion.div 
            className="text-white"
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.8 }}
          >
            <div className="flex flex-wrap gap-2 mb-6">
              {artist.categories.map((cat) => (
                <motion.div
                  key={`${cat.main}-${cat.sub}`}
                  whileHover={{ scale: 1.05 }}
                  transition={{ type: "spring", stiffness: 400, damping: 10 }}
                >
                  <Badge variant="secondary" className="bg-purple-900/50 text-purple-100 border-purple-700 hover:bg-purple-800/70">
                    {cat.sub}
                  </Badge>
                </motion.div>
              ))}
            </div>
            <h1 className="text-5xl md:text-6xl font-bold mb-4">{artist.name}</h1>
            <div className="flex flex-wrap items-center gap-6 text-purple-100">
              <div className="flex items-center gap-2">
                <MapPin className="w-5 h-5 text-purple-300" />
                <span>{artist.location}</span>
              </div>
              <div className="flex items-center gap-2">
                <Star className="w-5 h-5 fill-purple-400 text-purple-400" />
                <span>{artist.rating} <span className="text-purple-300">({artist.reviewCount} reviews)</span></span>
              </div>
              <div className="flex items-center gap-2">
                <Award className="w-5 h-5 text-purple-300" />
                <span>{artist.yearsExperience} years experience</span>
              </div>
            </div>
          </motion.div>
        </div>
      </motion.div>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Quick Actions */}
            <motion.div 
              className="flex flex-wrap gap-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
            >
              <motion.div whileHover={{ scale: 1.03 }}>
                <Button variant="gradient" size="lg" className="flex-1 min-w-48 bg-gradient-to-r from-purple-600 to-purple-800 hover:from-purple-500 hover:to-purple-700 shadow-lg shadow-purple-600/20">
                  <Calendar className="w-5 h-5 mr-2" />
                  Book Now
                </Button>
              </motion.div>
              <motion.div whileHover={{ scale: 1.03 }}>
                <Button 
                  variant="outline-white" 
                  size="lg"
                  onClick={() => setIsSaved(!isSaved)}
                  className={`border-purple-700 bg-purple-900/20 hover:bg-purple-800/30 hover:border-purple-500 ${isSaved ? 'bg-purple-900/40' : ''}`}
                >
                  <Heart className={`w-5 h-5 mr-2 ${isSaved ? 'fill-purple-500 text-purple-500' : 'text-purple-300'}`} />
                  {isSaved ? 'Saved' : 'Save'}
                </Button>
              </motion.div>
              <motion.div whileHover={{ scale: 1.03 }}>
                <Button variant="outline-white" size="lg" className="border-purple-700 bg-purple-900/20 hover:bg-purple-800/30 hover:border-purple-500 text-purple-100">
                  <Share2 className="w-5 h-5 mr-2 text-purple-300" />
                  Share
                </Button>
              </motion.div>
            </motion.div>

            {/* Tabs Content */}
            <Tabs 
              defaultValue="about" 
              className="w-full"
              onValueChange={setActiveTab}
            >
              <motion.div layout>
                <TabsList className="grid w-full grid-cols-4 bg-black/20 border border-purple-900/30">
                  {['about', 'packages', 'gallery', 'reviews'].map((tab) => (
                    <motion.div
                      key={tab}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <TabsTrigger 
                        value={tab} 
                        className={`capitalize ${activeTab === tab ? 'bg-purple-900/50 text-white' : 'text-purple-200'}`}
                      >
                        {tab}
                      </TabsTrigger>
                    </motion.div>
                  ))}
                </TabsList>
              </motion.div>

              {/* About Tab */}
              <TabsContent value="about" className="space-y-6">
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.2 }}
                >
                  <Card className="border-purple-900/30 bg-black/20 hover:shadow-purple-900/10 transition-shadow">
                    <CardHeader>
                      <CardTitle className="text-white">About {artist.name}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-purple-200 leading-relaxed">{artist.bio}</p>
                      
                      <div className="mt-6 grid grid-cols-2 md:grid-cols-3 gap-4">
                        {[
                          { icon: <Users className="w-6 h-6 mx-auto mb-2 text-purple-400" />, 
                            title: "Experience", 
                            value: `${artist.yearsExperience} years` 
                          },
                          { icon: <Star className="w-6 h-6 mx-auto mb-2 text-purple-400 fill-purple-400" />, 
                            title: "Rating", 
                            value: `${artist.rating}/5.0` 
                          },
                          { icon: <Award className="w-6 h-6 mx-auto mb-2 text-purple-400" />, 
                            title: "Reviews", 
                            value: `${artist.reviewCount} reviews` 
                          }
                        ].map((item, index) => (
                          <motion.div
                            key={index}
                            whileHover={{ y: -5 }}
                            className="text-center p-4 bg-purple-900/20 rounded-lg border border-purple-900/30"
                          >
                            {item.icon}
                            <div className="font-semibold text-white">{item.title}</div>
                            <div className="text-sm text-purple-300">{item.value}</div>
                          </motion.div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>

                {/* Social Links */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.3 }}
                > 
                  <Card className="border-purple-900/30 bg-black/20 hover:shadow-purple-900/10 transition-shadow">
                    <CardHeader>
                      <CardTitle className="text-white">Connect</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="flex flex-wrap gap-3">
                        {Object.entries(artist.socialLinks).map(([platform, url]) => {
                          if (!url) return null;
                          const icons: { [key: string]: React.ReactNode } = {
                            instagram: <Instagram className="w-4 h-4 mr-2 text-purple-300" />,
                            facebook: <Facebook className="w-4 h-4 mr-2 text-purple-300" />,
                            youtube: <Youtube className="w-4 h-4 mr-2 text-purple-300" />,
                            spotify: <Music className="w-4 h-4 mr-2 text-purple-300" />
                          };
                          return (
                            <motion.div
                              key={platform}
                              whileHover={{ scale: 1.05 }}
                            >
                              <Button 
                                variant="outline" 
                                size="sm"
                                className="border-purple-700 bg-purple-900/20 hover:bg-purple-800/30 hover:border-purple-500 text-purple-100"
                                asChild
                              >
                                <a href={url} target="_blank" rel="noopener noreferrer">
                                  {icons[platform]}
                                  {platform.charAt(0).toUpperCase() + platform.slice(1)}
                                </a>
                              </Button>
                            </motion.div>
                          );
                        })}
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              </TabsContent>

              {/* Packages Tab */}
              <TabsContent value="packages" className="space-y-6">
                <AnimatePresence>
                  {artist.packages.map((pkg) => (
                    <motion.div
                      key={pkg.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <Card className="border-purple-900/30 bg-black/20 hover:shadow-purple-900/10 transition-shadow group">
                        <CardContent className="p-6">
                          <div className="flex flex-col md:flex-row justify-between items-start gap-4 mb-4">
                            <div>
                              <h3 className="text-xl font-bold mb-2 text-white group-hover:text-purple-300 transition-colors">
                                {pkg.name}
                              </h3>
                              <p className="text-purple-200 mb-4">{pkg.description}</p>
                            </div>
                            <div className="text-right">
                              <div className="text-3xl font-bold text-purple-400">₹{pkg.price}</div>
                              <div className="text-sm text-purple-300">{pkg.duration}</div>
                            </div>
                          </div>
                          
                          <div className="mb-6">
                            <h4 className="font-semibold mb-2 text-white">Includes:</h4>
                            <ul className="space-y-2">
                              {pkg.includes.map((item, index) => (
                                <motion.li 
                                  key={index} 
                                  className="flex items-center text-sm text-purple-200"
                                  whileHover={{ x: 5 }}
                                >
                                  <div className="w-2 h-2 bg-purple-400 rounded-full mr-3" />
                                  {item}
                                </motion.li>
                              ))}
                            </ul>
                          </div>
                          
                          <motion.div whileHover={{ scale: 1.02 }}>
                            <Button 
                              variant="gradient" 
                              className="w-full bg-gradient-to-r from-purple-600 to-purple-800 hover:from-purple-500 hover:to-purple-700 shadow-lg shadow-purple-600/20"
                              size="lg"
                            >
                              Select Package
                            </Button>
                          </motion.div>
                        </CardContent>
                      </Card>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </TabsContent>

              {/* Gallery Tab */}
              <TabsContent value="gallery">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <AnimatePresence>
                    {artist.gallery.map((item) => (
                      <motion.div
                        key={item.id}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.5 }}
                        layout
                      >
                        <Card className="overflow-hidden border-purple-900/30 group">
                          <motion.div 
                            className="aspect-video overflow-hidden"
                            whileHover={{ scale: 1.02 }}
                          >
                            <img 
                              src={item.url} 
                              alt={item.caption}
                              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                            />
                          </motion.div>
                          {item.caption && (
                            <CardContent className="p-4 bg-black/30">
                              <p className="text-sm text-purple-200">{item.caption}</p>
                            </CardContent>
                          )}
                        </Card>
                      </motion.div>
                    ))}
                  </AnimatePresence>
                </div>
              </TabsContent>

              {/* Reviews Tab */}
              <TabsContent value="reviews" className="space-y-6">
                <AnimatePresence>
                  {artist.reviews.map((review) => (
                    <motion.div
                      key={review.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <Card className="border-purple-900/30 bg-black/20 hover:shadow-purple-900/10 transition-shadow">
                        <CardContent className="p-6">
                          <div className="flex justify-between items-start mb-4">
                            <div>
                              <h4 className="font-semibold text-white">{review.clientName}</h4>
                              <p className="text-sm text-purple-300">{review.event}</p>
                            </div>
                            <div className="flex items-center gap-1">
                              {[...Array(5)].map((_, i) => (
                                <Star 
                                  key={i} 
                                  className={`w-4 h-4 ${i < review.rating ? 'fill-purple-400 text-purple-400' : 'text-purple-900'}`} 
                                />
                              ))}
                            </div>
                          </div>
                          <p className="text-purple-200 mb-2">{review.comment}</p>
                          <p className="text-xs text-purple-400">{review.date}</p>
                        </CardContent>
                      </Card>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </TabsContent>
            </Tabs>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Booking Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="sticky top-24"
            >
              <Card className="border-purple-900/30 bg-black/20 hover:shadow-purple-900/10 transition-shadow">
                <CardHeader>
                  <CardTitle className="text-white">Book {artist.name}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="text-center">
                    <div className="text-4xl font-bold text-purple-400 mb-2">
                      ₹{artist.basePrice}
                    </div>
                    <div className="text-sm text-purple-300">Starting price</div>
                  </div>
                  
                  <div className="space-y-4">
                    <motion.div whileHover={{ scale: 1.02 }}>
                      <Button 
                        variant="gradient" 
                        className="w-full bg-gradient-to-r from-purple-600 to-purple-800 hover:from-purple-500 hover:to-purple-700 shadow-lg shadow-purple-600/20"
                        size="lg"
                      >
                        <Calendar className="w-4 h-4 mr-2" />
                        Check Availability
                      </Button>
                    </motion.div>
                    <motion.div whileHover={{ scale: 1.02 }}>
                      <Button 
                        variant="outline-white" 
                        className="w-full border-purple-700 bg-purple-900/20 hover:bg-purple-800/30 hover:border-purple-500 text-purple-100"
                        size="lg"
                      >
                        Send Message
                      </Button>
                    </motion.div>
                  </div>

                  <div className="text-center text-xs text-purple-400">
                    Free consultation • No booking fees
                  </div>
                </CardContent>
                <CardFooter className="flex justify-between text-sm text-purple-300">
                  <div className="flex items-center gap-1">
                    <Clock className="w-4 h-4" />
                    <span>Response: 1 hour</span>
                  </div>
                  <div>95% booking rate</div>
                </CardFooter>
              </Card>
            </motion.div>

            {/* Quick Stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
            >
              <Card className="border-purple-900/30 bg-black/20 hover:shadow-purple-900/10 transition-shadow">
                <CardHeader>
                  <CardTitle className="text-white">At a Glance</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {[
                    { label: "Response time", value: "Within 1 hour" },
                    { label: "Booking rate", value: "95%" },
                    { label: "Cancellation", value: "Flexible" },
                    { label: "Events performed", value: "250+" },
                    { label: "Travel distance", value: "50 miles" }
                  ].map((item, index) => (
                    <motion.div 
                      key={index}
                      whileHover={{ x: 5 }}
                      className="flex justify-between py-2 border-b border-purple-900/20 last:border-0"
                    >
                      <span className="text-purple-300">{item.label}</span>
                      <span className="font-medium text-white">{item.value}</span>
                    </motion.div>
                  ))}
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default ArtistProfile;
