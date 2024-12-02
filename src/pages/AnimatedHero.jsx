import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ChevronDown } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import one from '../assets/images/10.png';
import two from '../assets/images/13.png';
import three from '../assets/images/1.png';
import four from '../assets/images/4.jpg';
import five from '../assets/images/engage.jpg';
import impilo from '../assets/logo/impilo.svg';

const AnimatedHero = () => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);

  // Handle window resize
  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const backgrounds = [
    {
      element: <img src={one} className="w-full h-full object-cover" alt="Health Tech" />,
      position: isMobile ? 'center' : 'left'
    },
    {
      element: <img src={two} className="w-full h-full object-cover" alt="Health Tech" />,
      position: isMobile ? 'center' : 'up'
    },
    {
      element: <img src={three} className="w-full h-full object-cover" alt="Health Tech" />,
      position: isMobile ? 'center' : 'diagonal'
    },
    {
      element: <img src={four} className="w-full h-full object-cover" alt="Health Tech" />,
      position: isMobile ? 'center' : 'diagonal'
    },
    {
      element: <img src={five} className="w-full h-full object-cover" alt="Health Tech" />,
      position: isMobile ? 'center' : 'diagonal'
    },
    {
      element: (
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 1000" className="w-full h-full">
          <defs>
            <linearGradient id="grad2" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" style={{ stopColor: '#22c55e', stopOpacity: 0.8 }} />
              <stop offset="100%" style={{ stopColor: '#16a34a', stopOpacity: 0.3 }} />
            </linearGradient>
            <filter id="glow">
              <feGaussianBlur stdDeviation="3" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>
          
          <motion.path
            d="M100 500 L200 500 L250 200 L300 800 L350 500 L400 500 L450 400 L500 600 L550 500 L900 500"
            stroke="url(#grad2)"
            strokeWidth={isMobile ? "4" : "8"}
            fill="none"
            filter="url(#glow)"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 2, repeat: Infinity }}
          />
          
          {[...Array(3)].map((_, i) => (
            <motion.circle
              key={i}
              cx={300 + i * 200}
              cy="500"
              r={isMobile ? "20" : "30"}
              fill="#22c55e"
              filter="url(#glow)"
              initial={{ scale: 0.8, opacity: 0.3 }}
              animate={{ scale: [0.8, 1.2, 0.8], opacity: [0.3, 0.7, 0.3] }}
              transition={{ duration: 2, delay: i * 0.3, repeat: Infinity }}
            />
          ))}
        </svg>
      ),
      position: "center"
    }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % backgrounds.length);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const imageVariants = {
    enter: (direction) => ({
      x: isMobile ? 0 : direction === "right" ? 1000 : direction === "left" ? -1000 : 0,
      y: isMobile ? 50 : direction === "up" ? 1000 : direction === "diagonal" ? 1000 : 0,
      opacity: 0,
      scale: direction === "center" ? 1.1 : isMobile ? 1 : 0.5,
    }),
    center: {
      x: 0,
      y: 0,
      opacity: 1,
      scale: 1,
      transition: {
        duration: isMobile ? 0.8 : 1.2,
        type: "spring",
        stiffness: isMobile ? 50 : 30,
        damping: isMobile ? 20 : 15,
      },
    },
    exit: (direction) => ({
      x: isMobile ? 0 : direction === "right" ? -1000 : direction === "left" ? 1000 : 0,
      y: isMobile ? -50 : direction === "up" ? -1000 : direction === "diagonal" ? -1000 : 0,
      opacity: 0,
      scale: direction === "center" ? 0.9 : isMobile ? 1 : 1.5,
      transition: {
        duration: isMobile ? 0.5 : 1,
      },
    }),
  };

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-gradient-to-br from-green-900 to-green-800">
      <AnimatePresence mode="wait">
        <motion.div
          key={currentImageIndex}
          className="absolute inset-0"
          custom={backgrounds[currentImageIndex].position}
          variants={imageVariants}
          initial="enter"
          animate="center"
          exit="exit"
        >
          {backgrounds[currentImageIndex].element}
          {/* Add a dark overlay */}
          <div className="absolute inset-0 bg-black/40" />
        </motion.div>
      </AnimatePresence>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-32">
        <div className="max-w-3xl backdrop-blur-sm bg-black/20 p-6 md:p-8 rounded-xl">
          <motion.div
            initial={{ x: -50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <img src={impilo} alt="Impilo Logo" className="h-12 md:h-16 mb-6 drop-shadow-lg" />
            <h1 className="text-4xl md:text-7xl font-bold text-white mb-4 md:mb-6 leading-tight drop-shadow-[0_4px_4px_rgba(0,0,0,0.4)]">
              Empowering Health Systems with Digital Precision
            </h1>
          </motion.div>

          <motion.div
            initial={{ x: -50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <p className="text-lg md:text-2xl text-white mb-8 md:mb-12 leading-relaxed drop-shadow-[0_2px_2px_rgba(0,0,0,0.4)]">
              Empowering Healthcare in Zimbabwe through Modern Technology and Innovation
            </p>
          </motion.div>

          <motion.div
            className="flex flex-col sm:flex-row gap-4 sm:gap-6"
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            <Link
              to="/solutions"
              className="bg-white text-green-800 px-6 md:px-8 py-3 md:py-4 rounded-full text-base md:text-lg font-semibold 
                       hover:bg-green-50 transition-all transform hover:scale-105 flex items-center justify-center group shadow-lg"
            >
              Explore Solutions
              <motion.div
                className="ml-2"
                initial={{ x: 0 }}
                animate={{ x: [0, 5, 0] }}
                transition={{ repeat: Infinity, duration: 1.5 }}
              >
                <ArrowRight className="h-4 w-4 md:h-5 md:w-5" />
              </motion.div>
            </Link>
            <Link
              to="/community"
              className="border-2 border-white text-white px-6 md:px-8 py-3 md:py-4 rounded-full text-base md:text-lg 
                       font-semibold hover:bg-white/20 transition-all transform hover:scale-105 text-center shadow-lg backdrop-blur-sm"
            >
              Join Community
            </Link>
          </motion.div>
        </div>
      </div>

      <motion.div
        className="absolute bottom-6 md:bottom-10 left-1/2 transform -translate-x-1/2"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          duration: 1,
          delay: 1,
          y: {
            repeat: Infinity,
            duration: 1.5,
            ease: "easeInOut",
          },
        }}
      >
        <ChevronDown className="h-6 w-6 md:h-8 md:w-8 text-white drop-shadow-lg" />
      </motion.div>
    </section>
  );
};

export default AnimatedHero;