import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ChevronDown } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import one from '../assets/images/10.png';
import two from '../assets/images/13.png';
import three from '../assets/images/1.png';

const AnimatedHero = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const backgrounds = [
    {
      element: <img src={one} className="w-full h-full object-cover" alt="Health Tech" />,
      position: 'left'
    },
    {
      element: <img src={two} className="w-full h-full object-cover" alt="Health Tech" />,
      position: 'up'
    },
    {
      element: <img src={three} className="w-full h-full object-cover" alt="Health Tech" />,
      position: 'diagonal'
    },
    {
      element: (
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 1000" className="w-full h-full">
          <defs>
            <linearGradient id="grad1" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" style={{ stopColor: '#22c55e', stopOpacity: 0.3 }} />
              <stop offset="100%" style={{ stopColor: '#16a34a', stopOpacity: 0.6 }} />
            </linearGradient>
            <filter id="glow">
              <feGaussianBlur stdDeviation="3" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>
          
          {/* Animated DNA Helix */}
          <motion.g
            initial={{ rotate: 0 }}
            animate={{ rotate: 360 }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          >
            <path d="M500 200C300 400 700 600 500 800" stroke="url(#grad1)" strokeWidth="20" fill="none" filter="url(#glow)" />
            <path d="M500 200C700 400 300 600 500 800" stroke="url(#grad1)" strokeWidth="20" fill="none" filter="url(#glow)" />
            
            {/* Connection nodes */}
            {[...Array(5)].map((_, i) => (
              <circle key={i} cx={500 + Math.sin(i * Math.PI / 2) * 100} cy={300 + i * 100} r="15" 
                      fill="#4ade80" filter="url(#glow)" />
            ))}
          </motion.g>

          {/* Pulsing Medical Cross */}
          <motion.path
            motion.path
            d="M450 350 
               L500 350 
               Q550 350 550 400
               L550 425
               L575 425
               Q625 425 625 475
               L625 525
               Q625 575 575 575
               L525 575
               L525 600
               Q525 650 475 650
               L425 650
               Q375 650 375 600
               L375 575
               L325 575
               Q275 575 275 525
               L275 475
               Q275 425 325 425
               L375 425
               L375 400
               Q375 350 425 350
               Z"
            fill="#22c55e"
            filter="url(#glow)"
            initial={{ scale: 1, opacity: 0.5 }}
            animate={{ 
              scale: [1, 1.1, 1],
              opacity: [0.5, 0.8, 0.5],
              pathLength: [0, 1]
            }}
            transition={{ 
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
        </svg>
      ),
      position: "right"
    },
    {
      element: (
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 1000" className="w-full h-full">
          <defs>
            <linearGradient id="grad2" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" style={{ stopColor: '#22c55e', stopOpacity: 0.8 }} />
              <stop offset="100%" style={{ stopColor: '#16a34a', stopOpacity: 0.3 }} />
            </linearGradient>
          </defs>
          
          {/* Animated Heart Monitor */}
          <motion.path
            d="M100 500 L200 500 L250 200 L300 800 L350 500 L400 500 L450 400 L500 600 L550 500 L900 500"
            stroke="url(#grad2)"
            strokeWidth="8"
            fill="none"
            filter="url(#glow)"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 2, repeat: Infinity }}
          />
          
          {/* Pulsing Circles */}
          {[...Array(3)].map((_, i) => (
            <motion.circle
              key={i}
              cx={300 + i * 200}
              cy="500"
              r="30"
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
    setIsVisible(true);
    const interval = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % backgrounds.length);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const imageVariants = {
    enter: (direction) => ({
      x: direction === "right" ? 1000 : direction === "left" ? -1000 : 0,
      y: direction === "up" ? 1000 : direction === "diagonal" ? 1000 : 0,
      opacity: 0,
      scale: direction === "center" ? 1.5 : 0.5,
      rotate: getRotation(direction),
    }),
    center: {
      x: 0,
      y: 0,
      opacity: 1,
      scale: 1,
      rotate: 0,
      transition: {
        duration: 1.2,
        type: "spring",
        stiffness: 30,
        damping: 15,
      },
    },
    exit: (direction) => ({
      x: direction === "right" ? -1000 : direction === "left" ? 1000 : 0,
      y: direction === "up" ? -1000 : direction === "diagonal" ? -1000 : 0,
      opacity: 0,
      scale: direction === "center" ? 0.5 : 1.5,
      rotate: getRotation(direction) * -1,
      transition: {
        duration: 1,
      },
    }),
  };

  function getRotation(direction) {
    switch (direction) {
      case "right": return 45;
      case "left": return -45;
      case "up": return 0;
      case "diagonal": return 135;
      default: return 0;
    }
  }


  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-gradient-to-br from-green-900 to-green-800">
      {/* Animated Background Patterns */}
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
        </motion.div>
      </AnimatePresence>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32">
        <div className="max-w-3xl">
          <motion.div
            initial={{ x: -100, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
          >
             <img src="/src/assets/images/Impilo EHR logo.png" alt="Impilo Logo" className="h-16" />
            <h1 className="text-7xl font-bold text-white mb-6 leading-tight">
              Impilo Electronic Health Records
            </h1>
          </motion.div>

          <motion.div
            initial={{ x: -100, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 1, delay: 0.4 }}
          >
            <p className="text-2xl text-green-50 mb-12 leading-relaxed">
              Empowering Healthcare in Zimbabwe through Modern Technology and
              Innovation
            </p>
          </motion.div>

          <motion.div
            className="flex gap-6"
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 1, delay: 0.6 }}
          >
            <Link
              to="/about"
              className="bg-white text-green-800 px-8 py-4 rounded-full text-lg font-semibold 
                       hover:bg-green-50 transition-all transform hover:scale-105 flex items-center group"
            >
              Get Started
              <motion.div
                className="ml-2"
                initial={{ x: 0 }}
                animate={{ x: [0, 5, 0] }}
                transition={{ repeat: Infinity, duration: 1.5 }}
              >
                <ArrowRight className="h-5 w-5" />
              </motion.div>
            </Link>
            <Link
              to="/community"
              className="border-2 border-white text-white px-8 py-4 rounded-full text-lg font-semibold 
                       hover:bg-white/10 transition-all transform hover:scale-105"
            >
              Join Community
            </Link>
          </motion.div>
        </div>
      </div>

      {/* Animated Scroll Indicator */}
      <motion.div
        className="absolute bottom-10 left-1/2 transform -translate-x-1/2"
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
        <ChevronDown className="h-8 w-8 text-white" />
      </motion.div>
    </section>
  );
};

export default AnimatedHero;
