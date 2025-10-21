import { motion } from 'framer-motion'
import { Building, Plane, School, MapPin, Anchor } from 'lucide-react'

const UseCases = () => {
  const cases = [
    {
      icon: <Building className="h-6 w-6" />,
      title: "Coastal Cities",
      description: "Storm-ready operations that keep trash out of rivers and harbors"
    },
    {
      icon: <Plane className="h-6 w-6" />,
      title: "Airports & Transit",
      description: "High-footfall accuracy, faster turns, zero-overflow SLAs"
    },
    {
      icon: <School className="h-6 w-6" />,
      title: "Universities & Campuses",
      description: "Contamination alerts and sustainable ops reporting"
    },
    {
      icon: <MapPin className="h-6 w-6" />,
      title: "Tourist Districts & Events",
      description: "Pop-up return points with real-time monitoring"
    },
    {
      icon: <Anchor className="h-6 w-6" />,
      title: "Industrial Parks & Ports",
      description: "Hazardous or wind-blown waste prevention and compliance"
    }
  ]

  return (
    <section id="use-cases" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.h2 
            className="text-3xl md:text-4xl font-bold text-gray-900 mb-4"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            Use Cases
          </motion.h2>
          
          <motion.p 
            className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            Tailored solutions for diverse environments and operational needs
          </motion.p>
        </div>
        
        {/* Professional alternating layout */}
        <div className="space-y-16">
          {cases.map((useCase, index) => (
            <motion.div
              key={index}
              className={`flex flex-col ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} items-center gap-12`}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              {/* Icon and title section */}
              <div className="md:w-2/5">
                <div className="flex items-start">
                  <div className="flex-shrink-0 w-14 h-14 rounded-xl bg-gradient-to-br from-blue-500 to-violet-500 flex items-center justify-center text-white shadow-lg">
                    {useCase.icon}
                  </div>
                  <div className="ml-6">
                    <h3 className="text-2xl font-bold text-gray-900 mb-3">{useCase.title}</h3>
                    <p className="text-gray-600 leading-relaxed">
                      {useCase.description}
                    </p>
                  </div>
                </div>
              </div>
              
              {/* Visual placeholder section */}
              <div className="md:w-3/5">
                <div className="bg-gradient-to-br from-gray-50 to-white rounded-2xl p-8 border border-gray-100 shadow-sm">
                  <div className="h-64 bg-gradient-to-r from-blue-100 to-violet-100 rounded-xl flex items-center justify-center">
                    <span className="text-gray-500 font-medium">{useCase.title} Visualization</span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default UseCases