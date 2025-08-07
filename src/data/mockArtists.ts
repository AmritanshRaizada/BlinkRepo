export interface Category {
  main: string;
  sub: string;
}

export interface Artist {
  id: string;
  name: string;
  categories: Category[];
  location: string;
  basePrice: number;
  rating: number;
  reviewCount: number;
  image: string;
  bio: string;
  yearsExperience: number;
  socialLinks: {
    instagram?: string;
    facebook?: string;
    spotify?: string;
    youtube?: string;
  };
  packages: {
    id: string;
    name: string;
    description: string;
    price: number;
    duration: string;
    includes: string[];
  }[];
  gallery: {
    id: string;
    type: 'image' | 'video';
    url: string;
    caption?: string;
  }[];
  reviews: {
    id: string;
    clientName: string;
    rating: number;
    comment: string;
    date: string;
    event: string;
  }[];
  availability: {
    [date: string]: 'available' | 'booked' | 'unavailable';
  };
}

export const mockArtists: Artist[] = [
  {
    id: '1',
    name: 'Raghav Mehta',
    categories: [
      { main: 'Performing Artists', sub: 'Singers' },
      { main: 'Cultural & Regional Artists', sub: 'Sufi Singers' }
    ],
    location: 'Mumbai, Maharashtra',
    basePrice: 25000,
    rating: 4.9,
    reviewCount: 127,
    image: 'https://blog.mentoria.com/wp-content/uploads/2023/01/s1.jpg',
    bio: 'Raghav Mehta is a renowned Hindustani classical vocalist with over 15 years of experience. Trained under the legendary Ustad Zakir Hussain, he specializes in khayal, thumri, and Sufi renditions. He has performed at prestigious venues across India and internationally.',
    yearsExperience: 15,
    socialLinks: {
      instagram: '@raghavmehtaofficial',
      youtube: 'Raghav Mehta Classical'
    },
    packages: [
      {
        id: 'solo',
        name: 'Classical Solo',
        description: 'Traditional Hindustani classical performance',
        price: 25000,
        duration: '2 hours',
        includes: ['Harmonium accompaniment', 'Tabla player', 'Sound system']
      },
      {
        id: 'ensemble',
        name: 'Full Ensemble',
        description: 'Complete classical ensemble with 3 musicians',
        price: 45000,
        duration: '3 hours',
        includes: ['Full sound system', 'Custom ragas', 'Traditional lighting']
      }
    ],
    gallery: [
      { id: '1', type: 'image', url: 'https://images.unsplash.com/photo-1604076913837-52ab5629fba9?w=600', caption: 'Performance at NCPA Mumbai' },
      { id: '2', type: 'image', url: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=600', caption: 'Sufi night performance' }
    ],
    reviews: [
      {
        id: '1',
        clientName: 'Taj Hotels',
        rating: 5,
        comment: 'Raghav mesmerized our guests with his soulful renditions. Truly a master of his craft.',
        date: '2024-01-15',
        event: 'Corporate Gala'
      }
    ],
    availability: {
      '2024-02-01': 'available',
      '2024-02-02': 'booked',
      '2024-02-03': 'available'
    }
  },
  {
    id: '2',
    name: 'DJ Kavya',
    categories: [
      { main: 'Performing Artists', sub: 'DJs' }
    ],
    location: 'Delhi, NCR',
    basePrice: 40000,
    rating: 4.8,
    reviewCount: 89,
    image: 'https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?w=400',
    bio: 'DJ Kavya is one of India\'s top female DJs, known for her electrifying Bollywood remixes and high-energy sets. She has performed at major clubs across India and international music festivals.',
    yearsExperience: 8,
    socialLinks: {
      instagram: '@djkavyaofficial',
      youtube: 'DJ Kavya'
    },
    packages: [
      {
        id: 'club',
        name: 'Club Package',
        description: 'High-energy DJ set for clubs and parties',
        price: 40000,
        duration: '4 hours',
        includes: ['Professional DJ equipment', 'Basic lighting']
      },
      {
        id: 'wedding',
        name: 'Wedding Package',
        description: 'Custom Bollywood and Punjabi mixes for weddings',
        price: 75000,
        duration: '6 hours',
        includes: ['Premium sound system', 'Laser lights', 'Fog machine']
      }
    ],
    gallery: [
      { id: '1', type: 'image', url: 'https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?w=600', caption: 'Sunburn Festival Performance' },
      { id: '2', type: 'image', url: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=600', caption: 'Club Night in Delhi' }
    ],
    reviews: [
      {
        id: '1',
        clientName: 'Shaadi Events',
        rating: 5,
        comment: 'DJ Kavya made our wedding reception unforgettable! The dance floor was packed all night.',
        date: '2024-01-20',
        event: 'Wedding Reception'
      }
    ],
    availability: {
      '2024-02-01': 'available',
      '2024-02-02': 'available',
      '2024-02-03': 'booked'
    }
  },
  {
    id: '3',
    name: 'The Sitar Ensemble',
    categories: [
      { main: 'Performing Artists', sub: 'Instrumentalists' },
      { main: 'Performing Artists', sub: 'Bands' }
    ],
    location: 'Kolkata, West Bengal',
    basePrice: 60000,
    rating: 5.0,
    reviewCount: 156,
    image: 'https://www.liveabout.com/thmb/JdtFteUvC4vqjGDs-zbLXrSuSsY=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/GettyImages-92336094-cc70496282a54d439b059e3aea7ff5ac.jpg',
    bio: 'The Sitar Ensemble brings together three generations of sitar maestros to create mesmerizing classical and fusion performances. They have performed at the Dover Lane Music Conference and international cultural festivals.',
    yearsExperience: 25,
    socialLinks: {
      instagram: '@sitarensemble',
      youtube: 'Sitar Ensemble Official'
    },
    packages: [
      {
        id: 'classical',
        name: 'Classical Performance',
        description: 'Traditional sitar performance with tabla',
        price: 60000,
        duration: '2 hours',
        includes: ['Three sitar players', 'Tabla accompaniment', 'Sound system']
      },
      {
        id: 'fusion',
        name: 'Fusion Experience',
        description: 'East-meets-West fusion performance',
        price: 85000,
        duration: '3 hours',
        includes: ['Additional musicians', 'Custom compositions', 'Lighting design']
      }
    ],
    gallery: [
      { id: '1', type: 'image', url: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=600', caption: 'Performance at Kolkata Music Festival' },
      { id: '2', type: 'image', url: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=600', caption: 'International cultural festival' }
    ],
    reviews: [
      {
        id: '1',
        clientName: 'Indian Cultural Society',
        rating: 5,
        comment: 'An absolutely transcendental performance that left the audience spellbound.',
        date: '2024-01-12',
        event: 'Cultural Festival'
      }
    ],
    availability: {
      '2024-02-01': 'booked',
      '2024-02-02': 'available',
      '2024-02-03': 'available'
    }
  },
  {
    id: '4',
    name: 'Punjabi Beats',
    categories: [
      { main: 'Performing Artists', sub: 'Bands' },
      { main: 'Cultural & Regional Artists', sub: 'Folk Artists' }
    ],
    location: 'Chandigarh, Punjab',
    basePrice: 35000,
    rating: 4.7,
    reviewCount: 93,
    image: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=400',
    bio: 'Punjabi Beats brings the energetic sounds of Punjab to your event. Specializing in live bhangra performances with dhol, tumbi, and vocals, they create an unforgettable festive atmosphere.',
    yearsExperience: 10,
    socialLinks: {
      instagram: '@punjabibeatsofficial',
      youtube: 'Punjabi Beats Live'
    },
    packages: [
      {
        id: 'basic',
        name: 'Bhangra Performance',
        description: 'Traditional bhangra with 4 dancers',
        price: 35000,
        duration: '1.5 hours',
        includes: ['Dhol player', 'Live vocals', 'Costumed dancers']
      },
      {
        id: 'premium',
        name: 'Full Punjabi Experience',
        description: 'Complete Punjabi folk performance',
        price: 65000,
        duration: '3 hours',
        includes: ['8 dancers', 'Multiple musicians', 'Traditional costumes', 'Interactive segments']
      }
    ],
    gallery: [
      { id: '1', type: 'image', url: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=600', caption: 'Wedding performance' },
      { id: '2', type: 'image', url: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=600', caption: 'Baisakhi festival' }
    ],
    reviews: [
      {
        id: '1',
        clientName: 'Singh Wedding Planners',
        rating: 5,
        comment: 'Punjabi Beats had everyone dancing at our client\'s wedding. The energy was incredible!',
        date: '2024-01-18',
        event: 'Wedding Sangeet'
      }
    ],
    availability: {
      '2024-02-01': 'available',
      '2024-02-02': 'available',
      '2024-02-03': 'booked'
    }
  },
  {
    id: '5',
    name: 'Carnatic Dreams',
    categories: [
      { main: 'Performing Artists', sub: 'Singers' },
      { main: 'Cultural & Regional Artists', sub: 'Bhajan Singers' }
    ],
    location: 'Chennai, Tamil Nadu',
    basePrice: 30000,
    rating: 4.6,
    reviewCount: 74,
    image: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=400',
    bio: 'Carnatic Dreams presents authentic South Indian classical music with a contemporary touch. Led by vocalist Priya Iyer, the group performs traditional kritis and innovative fusion pieces.',
    yearsExperience: 12,
    socialLinks: {
      instagram: '@carnaticdreams',
      youtube: 'Carnatic Dreams'
    },
    packages: [
      {
        id: 'classical',
        name: 'Classical Concert',
        description: 'Traditional Carnatic music performance',
        price: 30000,
        duration: '2 hours',
        includes: ['Vocalist', 'Violin', 'Mridangam', 'Tambura']
      },
      {
        id: 'fusion',
        name: 'Fusion Experience',
        description: 'Carnatic fusion with Western elements',
        price: 50000,
        duration: '3 hours',
        includes: ['Additional musicians', 'Custom arrangements', 'Sound system']
      }
    ],
    gallery: [
      { id: '1', type: 'image', url: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=600', caption: 'Margazhi Festival performance' },
      { id: '2', type: 'image', url: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=600', caption: 'Temple concert' }
    ],
    reviews: [
      {
        id: '1',
        clientName: 'Chennai Cultural Association',
        rating: 5,
        comment: 'An exquisite performance that honored tradition while embracing innovation.',
        date: '2024-01-10',
        event: 'Music Festival'
      }
    ],
    availability: {
      '2024-02-01': 'available',
      '2024-02-02': 'booked',
      '2024-02-03': 'available'
    }
  },
  {
    id: '6',
    name: 'Bollywood Divas',
    categories: [
      { main: 'Dance Performers', sub: 'Dance Groups' }
    ],
    location: 'Mumbai, Maharashtra',
    basePrice: 45000,
    rating: 4.8,
    reviewCount: 112,
    image: 'https://custom-images.strikinglycdn.com/res/hrscywv4p/image/upload/c_limit,fl_lossy,h_9000,w_1200,f_auto,q_auto/1537981/53419779_424048055015931_9067161580263196441_n_v5qewo.jpg',
    bio: 'Bollywood Divas bring the glamour and energy of Hindi cinema to your event. Their high-energy dance performances feature iconic Bollywood numbers with professional dancers and stunning costumes.',
    yearsExperience: 8,
    socialLinks: {
      instagram: '@bollywooddivas',
      youtube: 'Bollywood Divas Official'
    },
    packages: [
      {
        id: 'standard',
        name: 'Dance Performance',
        description: 'Bollywood dance show with 4 dancers',
        price: 45000,
        duration: '30 minutes',
        includes: ['Costumed dancers', 'Soundtrack', 'Basic lighting']
      },
      {
        id: 'premium',
        name: 'Full Production',
        description: 'Complete Bollywood experience',
        price: 90000,
        duration: '1 hour',
        includes: ['8 dancers', 'Live singers', 'Custom choreography', 'Stage effects']
      }
    ],
    gallery: [
      { id: '1', type: 'image', url: 'https://images.unsplash.com/photo-1506629905607-bea65d04d3c6?w=600', caption: 'Filmfare Awards performance' },
      { id: '2', type: 'image', url: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=600', caption: 'Corporate event' }
    ],
    reviews: [
      {
        id: '1',
        clientName: 'Star TV',
        rating: 5,
        comment: 'Bollywood Divas brought the house down at our awards show. Professional and spectacular!',
        date: '2024-01-14',
        event: 'Awards Show'
      }
    ],
    availability: {
      '2024-02-01': 'booked',
      '2024-02-02': 'available',
      '2024-02-03': 'available'
    }
  },
  {
    id: '7',
    name: 'DJ Rohan',
    categories: [
      { main: 'Performing Artists', sub: 'DJs' }
    ],
    location: 'Goa',
    basePrice: 50000,
    rating: 4.5,
    reviewCount: 67,
    image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400',
    bio: 'DJ Rohan is Goa\'s premier electronic music artist, known for his deep house and techno sets. Resident DJ at top beach clubs, he brings international club vibes to every performance.',
    yearsExperience: 6,
    socialLinks: {
      instagram: '@djrohangoanights',
      youtube: 'DJ Rohan Goa'
    },
    packages: [
      {
        id: 'club',
        name: 'Club Set',
        description: 'Signature techno/house set',
        price: 50000,
        duration: '4 hours',
        includes: ['Professional equipment', 'Basic lighting']
      },
      {
        id: 'festival',
        name: 'Festival Package',
        description: 'Extended festival set',
        price: 100000,
        duration: '6 hours',
        includes: ['Premium sound system', 'Visual effects', 'Stage production']
      }
    ],
    gallery: [
      { id: '1', type: 'image', url: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=600', caption: 'Sunset performance at Vagator' },
      { id: '2', type: 'image', url: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=600', caption: 'Hilltop party' }
    ],
    reviews: [
      {
        id: '1',
        clientName: 'Goa Music Festival',
        rating: 4,
        comment: 'Rohan kept the crowd moving until sunrise. Perfect closing set!',
        date: '2024-01-16',
        event: 'Music Festival'
      }
    ],
    availability: {
      '2024-02-01': 'available',
      '2024-02-02': 'available',
      '2024-02-03': 'available'
    }
  },
  {
    id: '8',
    name: 'Folk Roots',
    categories: [
      { main: 'Cultural & Regional Artists', sub: 'Folk Artists' }
    ],
    location: 'Jaipur, Rajasthan',
    basePrice: 35000,
    rating: 4.9,
    reviewCount: 88,
    image: 'https://upload.wikimedia.org/wikipedia/en/7/73/Folk_Roots%2C_New_Routes_cover.jpg',
    bio: 'Folk Roots presents authentic Rajasthani folk music and dance. Their performances feature traditional instruments like morchang, khartal, and dholak, with mesmerizing Kalbeliya dance.',
    yearsExperience: 10,
    socialLinks: {
      instagram: '@folkrootsjaipur',
      youtube: 'Folk Roots Rajasthan'
    },
    packages: [
      {
        id: 'standard',
        name: 'Folk Performance',
        description: 'Traditional Rajasthani folk show',
        price: 35000,
        duration: '1.5 hours',
        includes: ['5 musicians', '2 dancers', 'Traditional instruments']
      },
      {
        id: 'premium',
        name: 'Cultural Experience',
        description: 'Complete Rajasthani cultural showcase',
        price: 65000,
        duration: '3 hours',
        includes: ['Interactive segments', 'Costumed performers', 'Sound system', 'Lighting']
      }
    ],
    gallery: [
      { id: '1', type: 'image', url: 'https://images.unsplash.com/photo-1586312638970-8a6530516e1a?w=600', caption: 'Desert festival performance' },
      { id: '2', type: 'image', url: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=600', caption: 'Cultural event' }
    ],
    reviews: [
      {
        id: '1',
        clientName: 'Rajasthan Tourism',
        rating: 5,
        comment: 'Folk Roots gave our international guests an authentic taste of Rajasthani culture. Magical performance!',
        date: '2024-01-11',
        event: 'Cultural Show'
      }
    ],
    availability: {
      '2024-02-01': 'available',
      '2024-02-02': 'available',
      '2024-02-03': 'booked'
    }
  }
];

export const artistCategories = {
  "Performing Artists": {
    "Singers": ["Bollywood", "Classical", "Sufi", "Ghazal", "Punjabi/Folk", "English/Pop/Rock"],
    "Bands": ["Live Bands", "Fusion Bands", "Jazz Bands", "Rock Bands", "Indie Bands"],
    "DJs": ["Bollywood DJs", "Techno/EDM DJs", "International DJs", "Wedding DJs"],
    "Instrumentalists": ["Violinist", "Pianist", "Saxophonist", "Flutist", "Guitarist", "Tabla/Dholak Players"]
  },
  "Dance Performers": {
    "Solo Dancers": ["Classical (Kathak, Bharatanatyam, etc.)", "Contemporary", "Belly Dance", "Western/Freestyle"],
    "Dance Groups": ["Bollywood Troupes", "Cultural/Traditional Folk", "Flashmob Troupes", "International Dance Acts"]
  },
  "Special Acts & Entertainers": {
    "Magicians & Illusionists": [],
    "Mentalists": [],
    "Stand-Up Comedians": [],
    "Mimicry Artists": [],
    "Jugglers": [],
    "Fire Performers": [],
    "LED/Neon Acts": [],
    "Aerial Artists": [],
    "Laser Shows": []
  },
  "Kids & Family Entertainment": {
    "Puppet Show Artists": [],
    "Balloon Artists": [],
    "Mascot Performers": [],
    "Clowns": [],
    "Face Painters": []
  },
  "Interactive & Modern Artists": {
    "Live Caricature Artists": [],
    "Speed Painters": [],
    "Live Portrait Artists": [],
    "Sand Art Performers": [],
    "UV Light Acts": [],
    "Shadow Artists": []
  },
  "Emcees & Hosts": {
    "Male Emcee": [],
    "Female Emcee": [],
    "Anchor-Cum-Performer (Sing/Dance/Host)": [],
    "Bilingual/Multilingual Emcees": []
  },
  "Cultural & Regional Artists": {
    "Bhajan Singers": [],
    "Sufi Singers": [],
    "Folk Artists": ["Rajasthan", "Gujarat", "Punjab"],
    "International Acts": ["Russian Belly Dancers", "African Drummers"]
  },
  "Comedy & Entertainment": {
    "Stand-Up Comedians": [],
    "Sketch Comedy Artists": [],
    "Impressionists": ["Mimic voices/celebrities"],
    "Satirical Comedians": ["Political or social commentary"],
    "Improvisational (Improv) Comedians": [],
    "Musical Comedians": [],
    "Character Comedians": ["Play a specific recurring role"],
    "Comedy Magicians": [],
    "Mimicry Artists": [],
    "Digital/Content Comedians": ["YouTubers", "Instagram Reels creators"]
  }
};

export const eventTypes = [
  'Wedding', 'Corporate Event', 'Birthday Party', 'Anniversary', 
  'Festival', 'Club Night', 'Private Party', 'Concert', 'Gala',
  'Sangeet', 'Mehndi', 'Reception'
];

export const locations = [
  'Mumbai, Maharashtra', 'Delhi, NCR', 'Bangalore, Karnataka', 'Chennai, Tamil Nadu', 
  'Hyderabad, Telangana', 'Kolkata, West Bengal', 'Pune, Maharashtra', 'Jaipur, Rajasthan',
  'Chandigarh, Punjab', 'Goa'
];
