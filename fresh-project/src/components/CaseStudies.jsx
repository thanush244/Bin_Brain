import { motion } from 'framer-motion'
import { Building, ShoppingCart, Hospital } from 'lucide-react'

const CaseStudies = () => {
  const caseStudies = [
    {
      id: 1,
      title: "Global Logistics Company",
      industry: "Transportation",
      challenge: "Needed to optimize fleet management and reduce operational costs.",
      solution: "Implemented our IoT platform for real-time tracking and predictive maintenance.",
      results: "Reduced maintenance costs by 35% and improved delivery times by 20%.",
      icon: <Building className="h-6 w-6 text-primary-600" />
    },
    {
      id: 2,
      title: "Retail Chain Transformation",
      industry: "Retail",
      challenge: "Struggling with inventory management and customer experience.",
      solution: "Deployed our analytics platform with AI-driven demand forecasting.",
      results: "Decreased stockouts by 45% and increased customer satisfaction scores by 30%.",
      icon: <ShoppingCart className="h-6 w-6 text-primary-600" />
    },
    {
      id: 3,
      title: "Healthcare Provider",
      industry: "Healthcare",
      challenge: "Required better patient data management and regulatory compliance.",
      solution: "Integrated our secure cloud platform with existing hospital systems.",
      results: "Achieved full HIPAA compliance and reduced administrative overhead by 25%.",
      icon: <Hospital className="h-6 w-6 text-primary-600" />
    }
  ]

  const clients = [
    { name: "TechCorp", id: 1 },
    { name: "GlobalBank", id: 2 },
    { name: "HealthPlus", id: 3 },
    { name: "EduWorld", id: 4 },
    { name: "AutoDrive", id: 5 },
    { name: "GreenEnergy", id: 6 }
  ]

  return (
    <section id="cases" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Case Studies</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Real-world examples of how our solutions have transformed businesses across industries.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-20">
          {caseStudies.map((study) => (
            <motion.div
              key={study.id}
              className="bg-white rounded-xl shadow-sm overflow-hidden hover:shadow-lg transition-shadow"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: study.id * 0.1 }}
            >
              <div className="p-6">
                <div className="flex justify-between items-start mb-4">
                  <div className="flex items-center">
                    <div className="mr-3">
                      {study.icon}
                    </div>
                    <h3 className="text-xl font-semibold text-gray-900">{study.title}</h3>
                  </div>
                  <span className="inline-block px-3 py-1 bg-primary-100 text-primary-800 text-sm font-medium rounded-full">
                    {study.industry}
                  </span>
                </div>
                
                <div className="space-y-4">
                  <div>
                    <h4 className="font-medium text-gray-900 mb-1">Challenge</h4>
                    <p className="text-gray-600 text-sm">{study.challenge}</p>
                  </div>
                  
                  <div>
                    <h4 className="font-medium text-gray-900 mb-1">Solution</h4>
                    <p className="text-gray-600 text-sm">{study.solution}</p>
                  </div>
                  
                  <div>
                    <h4 className="font-medium text-gray-900 mb-1">Results</h4>
                    <p className="text-gray-600 text-sm">{study.results}</p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h3 className="text-2xl font-bold text-gray-900 mb-4">Trusted by Industry Leaders</h3>
        </motion.div>

        <motion.div 
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          {clients.map((client) => (
            <div 
              key={client.id}
              className="flex items-center justify-center p-6 bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow h-24 border border-gray-100"
            >
              <span className="text-gray-700 font-medium text-center text-lg">{client.name}</span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

export default CaseStudies