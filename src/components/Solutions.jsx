import { motion } from 'framer-motion'
import { ChevronDown, ChevronUp } from 'lucide-react'
import { useState } from 'react'

const Solutions = () => {
  const [openSpec, setOpenSpec] = useState(null)

  const toggleSpec = (index) => {
    setOpenSpec(openSpec === index ? null : index)
  }

  const hardwareSpecs = [
    {
      title: "Connectivity",
      details: "5G module (with LTE-M / NB-IoT fallback) and eSIM for global roaming. Remote management and FOTA (Firmware Over-The-Air)."
    },
    {
      title: "Power System",
      details: "Tempered glass ceiling with integrated monocrystalline solar cells. MPPT charger. LiFePO₄ battery for long life."
    },
    {
      title: "Sensing Technology",
      details: "Dual-beam ultrasonic level sensing for high accuracy across materials. Optional radar for challenging acoustics. Edge vision (RGB + IR) with on-device AI for contamination detection, animals, and illegal dumping cues."
    },
    {
      title: "Environmental Monitoring",
      details: "Temperature, humidity sensors. Tilt/vibration detection (tamper alerts). Door open/close monitoring. GPS (optional)."
    },
    {
      title: "Durability",
      details: "Ruggedized enclosure (IP67 rating). Vandal-resistant fasteners. Sealed connectors."
    }
  ]

  const softwareFeatures = [
    {
      title: "Predictive Analytics",
      details: "Predictive fill-level models and sensor-free forecasting using weather, events, and footfall proxies."
    },
    {
      title: "Smart Routing",
      details: "Dynamic routing with SLA windows, storm pre-collections, and depot constraints. Exportable to hauler systems."
    },
    {
      title: "Hotspot Intelligence",
      details: "Hotspot maps layer: drains, litter history, festivals, schools, transit hubs. Geofenced alerts and workflows."
    },
    {
      title: "Quality Control",
      details: "Quality & contamination scores to support recycling targets and reject rate reduction."
    },
    {
      title: "Impact Analytics",
      details: "Overflow minutes tracking. Avoided leakage (kg). Cost per kg prevented vs intercepted. CO₂ per route."
    },
    {
      title: "Enterprise Integration",
      details: "Open APIs and webhooks. SSO (SAML/OIDC). Role-based access control. Audit logs."
    }
  ]

  return (
    <section id="solutions" className="py-20 relative overflow-hidden bg-gradient-to-b from-white to-gray-50">
      {/* Background elements for depth */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-blue-50/5 to-violet-50/5"></div>
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-gradient-to-r from-blue-100 to-violet-100 rounded-full opacity-10 blur-3xl"></div>
        <div className="absolute bottom-1/3 right-1/4 w-96 h-96 bg-gradient-to-r from-violet-100 to-blue-100 rounded-full opacity-10 blur-3xl"></div>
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
            Enterprise-Grade Hardware & Intelligent Software
          </motion.h2>
          
          <motion.p 
            className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            Designed for reliability, autonomy, and easy retrofits to public bins, compactors, and underground containers
          </motion.p>
        </div>
        
        {/* Dynamic split layout with curved elements */}
        <div className="relative grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Hardware Section with unique flowing design */}
          <motion.div
            className="relative"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            {/* Curved background element */}
            <div className="absolute -top-8 -left-8 w-full h-full bg-gradient-to-br from-blue-100 to-violet-100 rounded-3xl opacity-20 transform rotate-3"></div>
            
            <div className="relative">
              <div className="text-center mb-8">
                <h3 className="text-2xl font-bold text-gray-900 mb-2">binbrain Edge Sensor (5G + Solar)</h3>
                <p className="text-gray-600">Hardware built for any environment</p>
              </div>
              
              {/* Flowing accordion layout */}
              <div className="space-y-4">
                {hardwareSpecs.map((spec, index) => (
                  <motion.div 
                    key={index}
                    className="relative group"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.3, delay: index * 0.1 }}
                  >
                    {/* Connecting line */}
                    {index < hardwareSpecs.length - 1 && (
                      <div className="absolute left-6 top-12 w-0.5 h-4 bg-gradient-to-b from-blue-200 to-violet-200"></div>
                    )}
                    
                    <div className="bg-white rounded-2xl shadow-lg border border-gray-100/50 overflow-hidden backdrop-blur-sm bg-opacity-80">
                      <button
                        className="flex justify-between items-center w-full p-5 text-left group-hover:bg-gray-50/50 transition-colors"
                        onClick={() => toggleSpec(`hw-${index}`)}
                      >
                        <div className="flex items-center">
                          <div className="flex-shrink-0 w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-violet-500 flex items-center justify-center text-white font-bold mr-4">
                            {index + 1}
                          </div>
                          <span className="font-medium text-gray-900">{spec.title}</span>
                        </div>
                        {openSpec === `hw-${index}` ? 
                          <ChevronUp className="h-5 w-5 text-gray-500 group-hover:text-primary-600 transition-colors" /> : 
                          <ChevronDown className="h-5 w-5 text-gray-500 group-hover:text-primary-600 transition-colors" />
                        }
                      </button>
                      {openSpec === `hw-${index}` && (
                        <motion.div 
                          className="px-5 pb-5 text-gray-600 bg-white/50 border-t border-gray-100/50"
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          exit={{ opacity: 0, height: 0 }}
                        >
                          {spec.details}
                        </motion.div>
                      )}
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
          
          {/* Software Section with unique flowing design */}
          <motion.div
            className="relative"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            {/* Curved background element */}
            <div className="absolute -bottom-8 -right-8 w-full h-full bg-gradient-to-tr from-violet-100 to-blue-100 rounded-3xl opacity-20 transform -rotate-3"></div>
            
            <div className="relative">
              <div className="text-center mb-8">
                <h3 className="text-2xl font-bold text-gray-900 mb-2">binbrain Cloud & AI</h3>
                <p className="text-gray-600">Intelligent software that thinks ahead</p>
              </div>
              
              {/* Flowing feature cards layout */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {softwareFeatures.map((feature, index) => (
                  <motion.div
                    key={index}
                    className="relative group"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.3, delay: index * 0.05 }}
                    whileHover={{ y: -5 }}
                  >
                    <div className="bg-gradient-to-br from-white to-gray-50 rounded-2xl shadow-lg border border-gray-100/50 p-5 h-full backdrop-blur-sm bg-opacity-80">
                      <div className="flex items-start mb-3">
                        <div className="flex-shrink-0 w-8 h-8 rounded-lg bg-gradient-to-br from-blue-100 to-violet-100 flex items-center justify-center mr-3">
                          <div className="w-2 h-2 rounded-full bg-gradient-to-r from-blue-500 to-violet-500"></div>
                        </div>
                        <h4 className="font-bold text-gray-900">{feature.title}</h4>
                      </div>
                      <p className="text-gray-600 text-sm">{feature.details}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default Solutions