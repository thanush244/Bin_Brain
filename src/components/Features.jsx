import { motion } from 'framer-motion'
import { Shield, Zap, BarChart, Globe } from 'lucide-react'

const Features = () => {
  const features = [
    {
      icon: <Shield className="h-10 w-10" />,
      title: "Storm Prevention",
      description: "Reduce storm-event leakage by ≥40% with pre-emptive collections and hotspot prediction"
    },
    {
      icon: <Zap className="h-10 w-10" />,
      title: "Cost Efficiency",
      description: "Cut collection costs 20–45% via dynamic routing and fewer unnecessary trips"
    },
    {
      icon: <BarChart className="h-10 w-10" />,
      title: "Data Verification",
      description: "Verify impact with audit-ready data for policy (e.g., DRS, EPR) and funding"
    },
    {
      icon: <Globe className="h-10 w-10" />,
      title: "Universal Deployment",
      description: "Deploy anywhere: 5G connectivity, solar-powered, IP67-rated hardware"
    }
  ]

  return (
    <section className="py-20 relative overflow-hidden">
      {/* Asymmetric background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-violet-50 to-transparent"></div>
        <div className="absolute bottom-0 left-0 w-1/4 h-1/2 bg-gradient-to-t from-blue-50 to-transparent rounded-tr-full"></div>
        <div className="absolute top-1/3 left-1/3 w-72 h-72 bg-gradient-to-r from-violet-100 to-blue-100 rounded-full opacity-20 blur-3xl"></div>
      </div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <motion.h2 
            className="text-4xl font-bold text-gray-900 mb-6"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            Key Value Propositions
          </motion.h2>
          
          <motion.p 
            className="text-xl text-gray-600 max-w-3xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            How Binbrain transforms waste management with AI-driven intelligence
          </motion.p>
        </div>
        
        {/* Asymmetric grid layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              className="relative group"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              {/* Unique card design with gradient border */}
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-blue-200 via-violet-200 to-blue-200 opacity-0 group-hover:opacity-30 blur-xl transition-opacity duration-500"></div>
              
              <div className="relative bg-white rounded-3xl p-8 shadow-lg border border-gray-100/50 h-full flex flex-col">
                <div className="absolute top-0 right-0 w-16 h-16 bg-gradient-to-br from-blue-100 to-violet-100 rounded-bl-full opacity-50"></div>
                
                <div className="flex justify-center mb-6">
                  <motion.div 
                    className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-gradient-to-br from-gray-50 to-white shadow-md border border-gray-100 group-hover:shadow-lg transition-all"
                    whileHover={{ 
                      y: -5,
                      rotate: 5
                    }}
                    transition={{ type: "spring", stiffness: 300 }}
                  >
                    <div className="text-primary-600">
                      {feature.icon}
                    </div>
                  </motion.div>
                </div>
                
                <motion.h3 
                  className="text-xl font-bold text-gray-900 mb-4 text-center"
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 }}
                >
                  {feature.title}
                </motion.h3>
                
                <motion.p 
                  className="text-gray-600 text-center flex-grow"
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 }}
                >
                  {feature.description}
                </motion.p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Features