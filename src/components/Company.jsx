import { motion } from 'framer-motion'
import { useState, useEffect } from 'react'

const Company = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY })
    }
    
    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  return (
    <section id="company" className="py-20 relative overflow-hidden bg-gradient-to-b from-white to-gray-50">
      {/* Dynamic floating elements that react to mouse movement */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Large floating blob that subtly follows mouse */}
        <motion.div 
          className="absolute top-1/4 left-1/4 w-96 h-96 bg-gradient-to-r from-blue-100 to-violet-100 rounded-full opacity-15 blur-3xl"
          animate={{
            x: mousePosition.x * 0.02,
            y: mousePosition.y * 0.02,
          }}
          transition={{ type: "spring", stiffness: 50, damping: 20 }}
        ></motion.div>
        
        {/* Medium floating blob */}
        <motion.div 
          className="absolute bottom-1/3 right-1/4 w-80 h-80 bg-gradient-to-r from-violet-100 to-blue-100 rounded-full opacity-10 blur-3xl"
          animate={{
            x: mousePosition.x * -0.015,
            y: mousePosition.y * -0.015,
          }}
          transition={{ type: "spring", stiffness: 40, damping: 15 }}
        ></motion.div>
        
        {/* Subtle circuit-like patterns */}
        <div className="absolute inset-0 opacity-3">
          <div className="w-full h-full" style={{
            backgroundImage: `radial-gradient(circle at 10% 20%, rgba(56, 189, 248, 0.1) 0%, transparent 15%),
                              radial-gradient(circle at 90% 80%, rgba(139, 92, 246, 0.1) 0%, transparent 15%)`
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
            BinBrain
          </motion.h2>
        </div>
        
        {/* Dynamic layered layout */}
        <div className="relative min-h-[500px] mb-16">
          {/* Background layered elements with parallax */}
          <motion.div 
            className="absolute top-0 left-0 w-full h-full"
            style={{ y: -10 }}
          >
            <div className="absolute top-0 -left-20 w-80 h-80 bg-gradient-to-br from-blue-50 to-violet-50 rounded-full opacity-20 transform rotate-12"></div>
          </motion.div>
          
          <motion.div 
            className="absolute top-0 left-0 w-full h-full"
            style={{ y: -5 }}
          >
            <div className="absolute bottom-0 -right-20 w-96 h-96 bg-gradient-to-tr from-violet-50 to-blue-50 rounded-full opacity-15 transform -rotate-12"></div>
          </motion.div>
          
          {/* Content with floating card effect */}
          <div className="relative grid grid-cols-1 lg:grid-cols-2 gap-8 h-full">
            {/* Mission card with floating effect */}
            <motion.div
              className="relative"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              whileHover={{ y: -10 }}
            >
              <div className="absolute -top-4 -left-4 w-full h-full bg-gradient-to-br from-blue-100 to-violet-100 rounded-3xl opacity-20 transform rotate-3"></div>
              
              <div className="relative bg-white rounded-3xl shadow-xl border border-gray-100/50 p-8 backdrop-blur-sm bg-opacity-90 h-full">
                <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-blue-200 to-violet-200 rounded-bl-full opacity-30"></div>
                
                <h3 className="text-2xl font-bold text-gray-900 mb-6">Our Mission</h3>
                <p className="text-lg text-gray-700 mb-6 italic">
                  "Turn off the tap of plastic pollution with upstream intelligence."
                </p>
                <p className="text-gray-600">
                  We're on a mission to prevent marine waste before it reaches rivers and oceans by 
                  deploying cutting-edge IoT and AI technologies in waste management systems.
                </p>
              </div>
            </motion.div>
            
            {/* Approach card with floating effect */}
            <motion.div
              className="relative"
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              whileHover={{ y: -10 }}
            >
              <div className="absolute -bottom-4 -right-4 w-full h-full bg-gradient-to-tr from-violet-100 to-blue-100 rounded-3xl opacity-20 transform -rotate-3"></div>
              
              <div className="relative bg-gradient-to-br from-white to-gray-50 rounded-3xl shadow-xl border border-gray-100/50 p-8 h-full">
                <div className="absolute bottom-0 left-0 w-20 h-20 bg-gradient-to-tr from-violet-200 to-blue-200 rounded-tr-full opacity-30"></div>
                
                <h3 className="text-2xl font-bold text-gray-900 mb-6">Our Approach</h3>
                <ul className="space-y-5">
                  <motion.li 
                    className="flex items-start group"
                    whileHover={{ x: 5 }}
                    transition={{ type: "spring", stiffness: 300 }}
                  >
                    <div className="flex-shrink-0 h-6 w-6 rounded-full bg-gradient-to-r from-primary-100 to-blue-100 flex items-center justify-center mr-4 mt-1 group-hover:scale-110 transition-transform">
                      <div className="h-2 w-2 rounded-full bg-primary-600"></div>
                    </div>
                    <p className="text-gray-700"><span className="font-semibold">Open standards:</span> We believe in interoperability and open protocols</p>
                  </motion.li>
                  <motion.li 
                    className="flex items-start group"
                    whileHover={{ x: 5 }}
                    transition={{ type: "spring", stiffness: 300 }}
                  >
                    <div className="flex-shrink-0 h-6 w-6 rounded-full bg-gradient-to-r from-primary-100 to-blue-100 flex items-center justify-center mr-4 mt-1 group-hover:scale-110 transition-transform">
                      <div className="h-2 w-2 rounded-full bg-primary-600"></div>
                    </div>
                    <p className="text-gray-700"><span className="font-semibold">Measurable impact:</span> Every deployment generates quantifiable environmental outcomes</p>
                  </motion.li>
                </ul>
              </div>
            </motion.div>
          </div>
        </div>
        
        {/* Careers section with enhanced animation */}
        <motion.div
          className="relative"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          whileHover={{ y: -5 }}
        >
          <div className="absolute -top-4 -left-4 w-full h-full bg-gradient-to-br from-blue-100 to-violet-100 rounded-3xl opacity-20 transform rotate-2"></div>
          
          <div className="relative bg-gradient-to-br from-white to-gray-50 rounded-3xl p-10 text-center shadow-xl border border-gray-100/50">
            <div className="absolute top-0 left-0 w-24 h-24 bg-gradient-to-br from-blue-200 to-violet-200 rounded-br-full opacity-20"></div>
            
            <h3 className="text-2xl font-bold text-gray-900 mb-6">Join Our Team</h3>
            <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
              We're looking for talented engineers, data scientists, and operations specialists 
              who are passionate about environmental technology and urban innovation.
            </p>
            <motion.button 
              className="px-8 py-4 bg-gradient-to-r from-primary-600 to-blue-600 text-white font-medium rounded-2xl hover:from-primary-700 hover:to-blue-700 transition-all shadow-lg hover:shadow-xl"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              View Open Positions
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Company