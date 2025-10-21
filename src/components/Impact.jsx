import { motion } from 'framer-motion'
import { Droplets, DollarSign, Leaf, FileText } from 'lucide-react'

const Impact = () => {
  const metrics = [
    {
      icon: <Droplets className="h-12 w-12" />,
      value: "≥40%",
      label: "Storm Leakage Reduction",
      description: "Reduction in pilot corridors",
      visual: "Water/storm icon"
    },
    {
      icon: <DollarSign className="h-12 w-12" />,
      value: "20–45%",
      label: "Operational Savings",
      description: "Fewer collections and overflow incidents",
      visual: "Cost/efficiency icon"
    },
    {
      icon: <Leaf className="h-12 w-12" />,
      value: "Measurable",
      label: "Environmental Outcomes",
      description: "Drop in outfall litter counts and contamination reduction at MRFs",
      visual: "Ocean/environment icon"
    },
    {
      icon: <FileText className="h-12 w-12" />,
      value: "Verified",
      label: "Policy Support",
      description: "Data for DRS/EPR design and grant reporting",
      visual: "Document/compliance icon"
    }
  ]

  return (
    <section id="impact" className="py-20 relative overflow-hidden">
      {/* Asymmetric background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-0 w-1/3 h-full bg-gradient-to-r from-blue-50 to-transparent"></div>
        <div className="absolute bottom-0 right-0 w-1/4 h-1/2 bg-gradient-to-t from-violet-50 to-transparent rounded-tl-full"></div>
        <div className="absolute top-1/4 right-1/3 w-72 h-72 bg-gradient-to-r from-blue-100 to-violet-100 rounded-full opacity-20 blur-3xl"></div>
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
            Measurable Impact, Verified Results
          </motion.h2>
          
          <motion.p 
            className="text-xl text-gray-600 max-w-3xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            Quantifiable outcomes that demonstrate Binbrain's effectiveness
          </motion.p>
        </div>
        
        {/* Asymmetric mosaic layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {metrics.map((metric, index) => (
            <motion.div
              key={index}
              className="relative group"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              {/* Unique card design with gradient effects */}
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-blue-200 via-violet-200 to-blue-200 opacity-0 group-hover:opacity-20 blur-xl transition-opacity duration-500"></div>
              
              <div className="relative bg-white rounded-3xl shadow-lg p-8 border border-gray-100/50 h-full flex flex-col">
                <div className="absolute top-0 right-0 w-16 h-16 bg-gradient-to-br from-blue-100 to-violet-100 rounded-bl-full opacity-50"></div>
                
                <div className="flex justify-center mb-6">
                  <motion.div 
                    className="inline-flex items-center justify-center w-24 h-24 rounded-2xl bg-gradient-to-br from-gray-50 to-white shadow-md border border-gray-100 group-hover:shadow-lg transition-all"
                    whileHover={{ 
                      y: -5,
                      scale: 1.05
                    }}
                    transition={{ type: "spring", stiffness: 300 }}
                  >
                    <div className="text-primary-600">
                      {metric.icon}
                    </div>
                  </motion.div>
                </div>
                
                <div className="text-center flex-grow">
                  <div className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-violet-600 bg-clip-text text-transparent mb-3">
                    {metric.value}
                  </div>
                  <motion.h3 
                    className="text-xl font-bold text-gray-900 mb-3"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 }}
                  >
                    {metric.label}
                  </motion.h3>
                  <motion.p 
                    className="text-gray-600 mb-6"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3 }}
                  >
                    {metric.description}
                  </motion.p>
                  <div className="inline-block bg-gradient-to-r from-gray-100 to-blue-50 rounded-full px-4 py-2 text-sm text-gray-600 border border-gray-100/50">
                    {metric.visual}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
        
        <motion.div 
          className="mt-16 text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          <div className="inline-block bg-gradient-to-r from-blue-500 to-violet-500 text-white rounded-full px-8 py-4 font-medium shadow-lg">
            Data Verification: Audit-ready data for policy and funding
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Impact