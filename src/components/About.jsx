import { motion } from 'framer-motion'
import { useState, useEffect } from 'react'

const About = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY })
    }
    
    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  return (
    <section id="about" className="py-20 relative overflow-hidden bg-white">
      {/* Dynamic floating elements that react to mouse movement */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Large floating blob that subtly follows mouse */}
        <motion.div 
          className="absolute top-1/4 left-1/4 w-96 h-96 bg-gradient-to-r from-blue-100 to-violet-100 rounded-full opacity-20 blur-3xl"
          animate={{
            x: mousePosition.x * 0.02,
            y: mousePosition.y * 0.02,
          }}
          transition={{ type: "spring", stiffness: 50, damping: 20 }}
        ></motion.div>
        
        {/* Medium floating blob */}
        <motion.div 
          className="absolute bottom-1/3 right-1/4 w-80 h-80 bg-gradient-to-r from-violet-100 to-blue-100 rounded-full opacity-15 blur-3xl"
          animate={{
            x: mousePosition.x * -0.015,
            y: mousePosition.y * -0.015,
          }}
          transition={{ type: "spring", stiffness: 40, damping: 15 }}
        ></motion.div>
        
        {/* Small floating element */}
        <motion.div 
          className="absolute top-1/3 right-1/3 w-40 h-40 bg-gradient-to-r from-blue-200 to-violet-200 rounded-full opacity-10 blur-2xl"
          animate={{
            x: mousePosition.x * 0.01,
            y: mousePosition.y * 0.01,
          }}
          transition={{ type: "spring", stiffness: 30, damping: 10 }}
        ></motion.div>
        
        {/* Subtle circuit-like patterns */}
        <div className="absolute inset-0 opacity-5">
          <div className="w-full h-full" style={{
            backgroundImage: `radial-gradient(circle at 10% 20%, rgba(56, 189, 248, 0.2) 0%, transparent 15%),
                              radial-gradient(circle at 90% 80%, rgba(139, 92, 246, 0.2) 0%, transparent 15%),
                              radial-gradient(circle at 50% 30%, rgba(96, 165, 250, 0.1) 0%, transparent 20%)`
          }}></div>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <motion.h2 
            className="text-3xl md:text-4xl font-bold text-gray-900 mb-4"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            Binbrain
          </motion.h2>
          
          <motion.p 
            className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            Pioneering AI-driven smart collection to prevent marine waste
          </motion.p>
        </div>
        
        {/* Dynamic layered layout with parallax effects */}
        <div className="relative min-h-[600px]">
          {/* Background layered elements with parallax */}
          <motion.div 
            className="absolute top-0 left-0 w-full h-full"
            style={{ y: -10 }}
          >
            {/* Curved decorative element */}
            <div className="absolute top-10 -left-20 w-80 h-80 bg-gradient-to-br from-blue-50 to-violet-50 rounded-full opacity-30 transform rotate-12"></div>
          </motion.div>
          
          <motion.div 
            className="absolute top-0 left-0 w-full h-full"
            style={{ y: -5 }}
          >
            {/* Another curved element */}
            <div className="absolute bottom-20 -right-20 w-96 h-96 bg-gradient-to-tr from-violet-50 to-blue-50 rounded-full opacity-20 transform -rotate-12"></div>
          </motion.div>
          
          {/* Central content with floating card effect */}
          <div className="relative flex flex-col lg:flex-row items-center justify-between gap-12 h-full">
            {/* Story section with floating effect */}
            <motion.div
              className="lg:w-7/12 relative"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              whileHover={{ y: -10 }}
            >
              <div className="relative bg-white rounded-3xl shadow-xl border border-gray-100/50 p-8 backdrop-blur-sm bg-opacity-80">
                <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-blue-50 to-violet-50 rounded-bl-full opacity-50"></div>
                
                <h3 className="text-2xl font-bold text-gray-900 mb-6">The Storm That Didn't Carry Trash</h3>
                
                <p className="text-gray-600 mb-6">
                  An immersive narrative of how Binbrain prevents marine pollution
                </p>
                
                <div className="space-y-4">
                  <motion.div 
                    className="flex items-start group"
                    whileHover={{ x: 5 }}
                    transition={{ type: "spring", stiffness: 300 }}
                  >
                    <div className="flex-shrink-0 mt-1 w-3 h-3 rounded-full bg-gradient-to-r from-blue-500 to-violet-500 group-hover:scale-125 transition-transform"></div>
                    <p className="ml-4 text-gray-700">
                      At 3:07 p.m., thunder rolled over a coastal city. In the past, rain funneled a day's litter into storm drains, creeks, and the sea. But this time, Binbrain had already pre-positioned crews and cleared high-risk blocks.
                    </p>
                  </motion.div>
                  
                  <motion.div 
                    className="flex items-start group"
                    whileHover={{ x: 5 }}
                    transition={{ type: "spring", stiffness: 300 }}
                  >
                    <div className="flex-shrink-0 mt-1 w-3 h-3 rounded-full bg-gradient-to-r from-blue-500 to-violet-500 group-hover:scale-125 transition-transform"></div>
                    <p className="ml-4 text-gray-700">
                      When the rain came, gutters stayed clear. Downstream, the interceptor lifted only a fraction of the usual waste—because we prevented it from entering the water in the first place.
                    </p>
                  </motion.div>
                </div>
              </div>
            </motion.div>
            
            {/* Mission section with overlapping design */}
            <motion.div
              className="lg:w-5/12 relative"
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              whileHover={{ y: -10 }}
            >
              {/* Overlapping decorative element */}
              <div className="absolute -top-6 -left-6 w-full h-full bg-gradient-to-br from-blue-100 to-violet-100 rounded-2xl opacity-20 transform rotate-6"></div>
              
              <div className="relative h-full">
                <div className="relative bg-gradient-to-br from-white to-gray-50 rounded-3xl shadow-xl border border-gray-100/50 p-8 h-full flex flex-col">
                  <div className="absolute top-0 left-0 w-24 h-24 bg-gradient-to-br from-blue-200 to-violet-200 rounded-br-full opacity-30"></div>
                  
                  <div className="flex-grow flex flex-col justify-center">
                    <div className="text-center mb-8">
                      <h3 className="text-2xl font-bold text-gray-900 mb-6">Our Mission</h3>
                      
                      {/* Futuristic icon with enhanced animation */}
                      <div className="flex justify-center mb-6">
                        <motion.div 
                          className="relative w-28 h-28 rounded-full bg-gradient-to-br from-blue-500 to-violet-500 flex items-center justify-center shadow-xl"
                          whileHover={{ scale: 1.1, rotate: 10 }}
                          transition={{ type: "spring", stiffness: 300 }}
                        >
                          {/* Animated ring */}
                          <motion.div 
                            className="absolute inset-0 rounded-full border-4 border-blue-300 opacity-50"
                            animate={{ 
                              scale: [1, 1.2, 1],
                              opacity: [0.5, 0.2, 0.5]
                            }}
                            transition={{ 
                              duration: 3,
                              repeat: Infinity,
                              ease: "easeInOut"
                            }}
                          ></motion.div>
                          
                          {/* Inner glow */}
                          <div className="absolute inset-2 rounded-full bg-gradient-to-br from-blue-400 to-violet-400 opacity-70 animate-pulse"></div>
                          <span className="text-white text-2xl font-bold relative z-10">BB</span>
                        </motion.div>
                      </div>
                      
                      <p className="text-gray-700 italic">
                        "Turn off the tap of plastic pollution with upstream intelligence."
                      </p>
                    </div>
                    
                    {/* Key values with micro-interactions */}
                    <div className="space-y-4">
                      <motion.div 
                        className="flex items-center p-3 rounded-lg hover:bg-white/50 transition-colors cursor-pointer"
                        whileHover={{ x: 5 }}
                        transition={{ type: "spring", stiffness: 300 }}
                      >
                        <div className="flex-shrink-0 w-8 h-8 rounded-lg bg-gradient-to-br from-blue-100 to-violet-100 flex items-center justify-center">
                          <div className="w-2 h-2 rounded-full bg-gradient-to-r from-blue-500 to-violet-500"></div>
                        </div>
                        <span className="ml-3 text-gray-700">AI-Powered Predictive Analytics</span>
                      </motion.div>
                      
                      <motion.div 
                        className="flex items-center p-3 rounded-lg hover:bg-white/50 transition-colors cursor-pointer"
                        whileHover={{ x: 5 }}
                        transition={{ type: "spring", stiffness: 300 }}
                      >
                        <div className="flex-shrink-0 w-8 h-8 rounded-lg bg-gradient-to-br from-blue-100 to-violet-100 flex items-center justify-center">
                          <div className="w-2 h-2 rounded-full bg-gradient-to-r from-blue-500 to-violet-500"></div>
                        </div>
                        <span className="ml-3 text-gray-700">IoT-Enabled Smart Sensors</span>
                      </motion.div>
                      
                      <motion.div 
                        className="flex items-center p-3 rounded-lg hover:bg-white/50 transition-colors cursor-pointer"
                        whileHover={{ x: 5 }}
                        transition={{ type: "spring", stiffness: 300 }}
                      >
                        <div className="flex-shrink-0 w-8 h-8 rounded-lg bg-gradient-to-br from-blue-100 to-violet-100 flex items-center justify-center">
                          <div className="w-2 h-2 rounded-full bg-gradient-to-r from-blue-500 to-violet-500"></div>
                        </div>
                        <span className="ml-3 text-gray-700">Real-Time Environmental Impact</span>
                      </motion.div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
        
        {/* Bottom section with About heading */}
        <div className="mt-20 text-center">
          <motion.h2 
            className="text-2xl font-bold text-gray-900"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            About
          </motion.h2>
        </div>
      </div>
    </section>
  )
}

export default About