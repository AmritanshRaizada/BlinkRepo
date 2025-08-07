import { Loader2 } from 'lucide-react';
import { motion } from 'framer-motion';

const Preloader = () => {
  const loadingText = "LOADING TOP ARTISTS".split("");

  return (
    <motion.div 
      className="fixed inset-0 flex flex-col items-center justify-center bg-black z-[9999]"
      initial={{ opacity: 1 }}
      animate={{ opacity: 1 }}
      exit={{ 
        opacity: 0,
        transition: { delay: 0.5 } 
      }}
      transition={{ duration: 0.75 }}
    >
      <div className="flex flex-col items-center space-y-6 p-8 rounded-xl bg-black/80 backdrop-blur-sm border border-purple-500/20">
        {/* Animated Spinner with Purple Glow */}
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ 
            scale: 1, 
            opacity: 1,
            transition: { 
              type: 'spring',
              stiffness: 300,
              damping: 15
            }
          }}
          className="relative"
        >
          <motion.div
            animate={{
              rotate: 360,
              transition: {
                duration: 1.5,
                repeat: Infinity,
                ease: "linear"
              }
            }}
            className="w-16 h-16 rounded-full border-4 border-purple-500 border-t-transparent"
          />
          <motion.div
            animate={{
              rotate: -360,
              transition: {
                duration: 2,
                repeat: Infinity,
                ease: "linear"
              }
            }}
            className="absolute inset-0 w-16 h-16 rounded-full border-4 border-purple-300/50 border-b-transparent"
          />
        </motion.div>

        {/* Animated Text with Purple Accent */}
        <div className="flex items-center space-x-1 overflow-hidden">
          {loadingText.map((char, i) => (
            <motion.span
              key={i}
              initial={{ y: 20, opacity: 0 }}
              animate={{ 
                y: 0, 
                opacity: 1,
                transition: {
                  delay: i * 0.05 + 0.3,
                  type: 'spring',
                  stiffness: 300,
                  damping: 12
                }
              }}
              className="text-2xl font-bold tracking-wider"
              style={{
                color: char !== " " ? '#a855f7' : '#fff', // Purple for letters, white for spaces
                textShadow: '0 0 8px rgba(168, 85, 247, 0.5)'
              }}
            >
              {char === " " ? "\u00A0" : char}
            </motion.span>
          ))}
        </div>

        {/* Purple Gradient Progress Bar */}
        <motion.div 
          className="h-1.5 w-64 bg-gray-800 rounded-full overflow-hidden"
          initial={{ width: 0 }}
          animate={{ 
            width: "100%",
            transition: { 
              duration: 3,
              ease: "easeInOut"
            }
          }}
        >
          <motion.div 
            className="h-full rounded-full"
            initial={{ width: 0 }}
            animate={{ 
              width: "100%",
              transition: { 
                duration: 3,
                ease: "easeInOut"
              }
            }}
            style={{
              background: 'linear-gradient(90deg, #4c1d95 0%, #7e22ce 50%, #a855f7 100%)'
            }}
          />
        </motion.div>

        {/* Subtle Purple Accent Message */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ 
            opacity: 0.7,
            transition: { delay: 1.2 }
          }}
          className="text-sm text-purple-300/80 mt-2 font-mono"
        >
          {"// fetching premium talent..."}
        </motion.p>
      </div>

      {/* Floating Purple Particles */}
      {[...Array(8)].map((_, i) => (
        <motion.div
          key={i}
          initial={{ 
            opacity: 0,
            y: -20,
            x: Math.random() * 100 - 50
          }}
          animate={{ 
            opacity: [0, 0.6, 0],
            y: [0, Math.random() * 60 - 30],
            x: [0, Math.random() * 40 - 20],
            transition: {
              duration: 3 + Math.random() * 3,
              repeat: Infinity,
              delay: i * 0.3
            }
          }}
          className="absolute rounded-full"
          style={{
            width: Math.random() * 6 + 2,
            height: Math.random() * 6 + 2,
            background: `rgba(168, 85, 247, ${Math.random() * 0.5 + 0.3})`,
            filter: 'blur(1px)'
          }}
        />
      ))}
    </motion.div>
  );
};

export default Preloader;