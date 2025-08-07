import { Link } from 'react-router-dom';
import { Music, Mail, Phone, MapPin } from 'lucide-react';
import { motion } from 'framer-motion';
import logo from '@/logo.png';

const Footer = () => {
  return (
    <footer className="bg-black border-t border-purple-900/30">
      <div className="container mx-auto px-4 py-16">
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-4 gap-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
        >
          {/* Brand */}
          <div className="space-y-6">
            <motion.div
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
            >
              <Link to="/" className="flex items-center space-x-3">
                <motion.div 
                  className="w-10 h-10 rounded-lg bg-gradient-to-br from-purple-600 to-purple-800 flex items-center justify-center shadow-lg shadow-purple-600/30"
                  whileHover={{ rotate: 10 }}
                  transition={{ type: "spring", stiffness: 300, damping: 10 }}
                >
                  <Music className="w-5 h-5 text-white" />
                </motion.div>
                <img src={logo} alt="ArtistBook Logo" className="h-10 w-auto" />
              </Link>
            </motion.div>
            <p className="text-purple-300/80 text-sm leading-relaxed">
              Connecting talented artists with amazing events. Book directly and create unforgettable experiences.
            </p>
          </div>

          {/* For Clients */}
          <div className="space-y-6">
            <h3 className="font-semibold text-lg text-purple-200">For Clients</h3>
            <div className="space-y-3 text-sm">
              <motion.div whileHover={{ x: 5 }}>
                <Link to="/find-artists" className="block text-purple-300/80 hover:text-purple-100 transition-colors">
                  Find Artists
                </Link>
              </motion.div>
              <motion.div whileHover={{ x: 5 }}>
                <Link to="/how-it-works" className="block text-purple-300/80 hover:text-purple-100 transition-colors">
                  How It Works
                </Link>
              </motion.div>
              <motion.div whileHover={{ x: 5 }}>
                <Link to="/pricing" className="block text-purple-300/80 hover:text-purple-100 transition-colors">
                  Pricing
                </Link>
              </motion.div>
              <motion.div whileHover={{ x: 5 }}>
                <Link to="/faq" className="block text-purple-300/80 hover:text-purple-100 transition-colors">
                  FAQ
                </Link>
              </motion.div>
            </div>
          </div>

          {/* For Artists */}
          <div className="space-y-6">
            <h3 className="font-semibold text-lg text-purple-200">For Artists</h3>
            <div className="space-y-3 text-sm">
              <motion.div whileHover={{ x: 5 }}>
                <Link to="/join" className="block text-purple-300/80 hover:text-purple-100 transition-colors">
                  Join as Artist
                </Link>
              </motion.div>
              <motion.div whileHover={{ x: 5 }}>
                <Link to="/artist-resources" className="block text-purple-300/80 hover:text-purple-100 transition-colors">
                  Resources
                </Link>
              </motion.div>
              <motion.div whileHover={{ x: 5 }}>
                <Link to="/success-stories" className="block text-purple-300/80 hover:text-purple-100 transition-colors">
                  Success Stories
                </Link>
              </motion.div>
              <motion.div whileHover={{ x: 5 }}>
                <Link to="/artist-support" className="block text-purple-300/80 hover:text-purple-100 transition-colors">
                  Support
                </Link>
              </motion.div>
            </div>
          </div>

          {/* Contact */}
          <div className="space-y-6">
            <h3 className="font-semibold text-lg text-purple-200">Contact</h3>
            <div className="space-y-4 text-sm text-purple-300/80">
              <motion.div 
                className="flex items-center gap-3 hover:text-purple-100 transition-colors"
                whileHover={{ x: 5 }}
              >
                <Mail className="w-5 h-5 text-purple-400" />
                <span>hello@artistbook.com</span>
              </motion.div>
              <motion.div 
                className="flex items-center gap-3 hover:text-purple-100 transition-colors"
                whileHover={{ x: 5 }}
              >
                <Phone className="w-5 h-5 text-purple-400" />
                <span>1-800-ARTIST</span>
              </motion.div>
              <motion.div 
                className="flex items-center gap-3 hover:text-purple-100 transition-colors"
                whileHover={{ x: 5 }}
              >
                <MapPin className="w-5 h-5 text-purple-400" />
                <span>San Francisco, CA</span>
              </motion.div>
            </div>
          </div>
        </motion.div>

        <motion.div 
          className="border-t border-purple-900/30 mt-16 pt-8 flex flex-col md:flex-row justify-between items-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          viewport={{ once: true }}
        >
          <p className="text-purple-300/60 text-sm">
            © 2024 ArtistBook. All rights reserved.
          </p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <motion.div whileHover={{ scale: 1.05 }}>
              <Link to="/privacy" className="text-purple-300/60 hover:text-purple-100 text-sm transition-colors">
                Privacy Policy
              </Link>
            </motion.div>
            <motion.div whileHover={{ scale: 1.05 }}>
              <Link to="/terms" className="text-purple-300/60 hover:text-purple-100 text-sm transition-colors">
                Terms of Service
              </Link>
            </motion.div>
            <motion.div whileHover={{ scale: 1.05 }}>
              <Link to="/cookies" className="text-purple-300/60 hover:text-purple-100 text-sm transition-colors">
                Cookie Policy
              </Link>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;