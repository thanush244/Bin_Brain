import { motion } from 'framer-motion'
import { Building, Plane, School } from 'lucide-react'

const CaseStudies = () => {
  const caseStudies = [
    {
      id: 1,
      title: "Coastal City Pilot",
      industry: "Municipal Authority",
      challenge: "Needed storm-ready operations to keep trash out of rivers and harbors.",
      solution: "Deployed Binbrain sensors and AI routing before hurricane season.",
      results: "Reduced storm-event leakage by 42% and cut collection costs by 30%.",
      icon: <Building className="h-6 w-6 text-primary-600" />
    },
    {
      id: 2,
      title: "International Airport",
      industry: "Transportation",
      challenge: "High-footfall accuracy and zero-overflow SLAs required.",
      solution: "Implemented real-time monitoring with predictive analytics.",
      results: "Achieved 99.7% SLA compliance and 45% fewer collections.",
      icon: <Plane className="h-6 w-6 text-primary-600" />
    },
    {
      id: 3,
      title: "University Campus",
      industry: "Education",
      challenge: "Contamination alerts and sustainable ops reporting needed.",
      solution: "Integrated quality control features with recycling tracking.",
      results: "Reduced contamination at MRF by 38% and improved reporting accuracy.",
      icon: <School className="h-6 w-6 text-primary-600" />
    }
  ]

  return (
    <section id="cases" className="py-20 relative overflow-hidden">
      {/* Asymmetric background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-violet-50 to-transparent"></div>
        <div className="absolute bottom-0 left-0 w-1/4 h-1/2 bg-gradient-to-t from-blue-50 to-transparent rounded-tr-full"></div>
        <div className="absolute top-1/3 left-1/3 w-72 h-72 bg-gradient-to-r from-violet-100 to-blue-100 rounded-full opacity-20 blur-3xl"></div>
      </div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-4xl font-bold text-gray-900 mb-6">Case Studies</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Real-world examples of how Binbrain has transformed waste management operations.
          </p>
        </motion.div>

        {/* Asymmetric case studies layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {caseStudies.map((study) => (
            <motion.div
              key={study.id}
              className="relative group"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: study.id * 0.1 }}
            >
              {/* Unique card design with gradient effects */}
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-blue-200 via-violet-200 to-blue-200 opacity-0 group-hover:opacity-20 blur-xl transition-opacity duration-500"></div>
              
              <div className="relative bg-white rounded-3xl shadow-lg overflow-hidden border border-gray-100/50 h-full">
                <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-blue-100 to-violet-100 rounded-bl-full opacity-50"></div>
                
                <div className="p-8">
                  <div className="flex justify-between items-start mb-6">
                    <div className="flex items-center">
                      <div className="mr-4">
                        {study.icon}
                      </div>
                      <h3 className="text-xl font-semibold text-gray-900">{study.title}</h3>
                    </div>
                    <span className="inline-block px-4 py-2 bg-gradient-to-r from-primary-100 to-blue-100 text-primary-800 text-sm font-medium rounded-full">
                      {study.industry}
                    </span>
                  </div>
                  
                  <div className="space-y-5">
                    <div>
                      <h4 className="font-medium text-gray-900 mb-2">Challenge</h4>
                      <p className="text-gray-600 text-sm">{study.challenge}</p>
                    </div>
                    
                    <div>
                      <h4 className="font-medium text-gray-900 mb-2">Solution</h4>
                      <p className="text-gray-600 text-sm">{study.solution}</p>
                    </div>
                    
                    <div>
                      <h4 className="font-medium text-gray-900 mb-2">Results</h4>
                      <p className="text-gray-600 text-sm">{study.results}</p>
                    </div>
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

export default CaseStudies