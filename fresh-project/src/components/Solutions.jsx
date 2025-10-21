import { motion } from 'framer-motion'
import { 
  Cloud, 
  BarChart3, 
  Shield, 
  Smartphone, 
  Database, 
  Globe 
} from 'lucide-react'

const Solutions = () => {
  const solutions = [
    {
      icon: <Cloud className="h-10 w-10 text-primary-600" />,
      title: "Cloud Integration",
      description: "Seamlessly connect your existing systems with our cloud-native platform for enhanced scalability and flexibility."
    },
    {
      icon: <BarChart3 className="h-10 w-10 text-primary-600" />,
      title: "Analytics & Insights",
      description: "Transform your data into actionable insights with our advanced analytics and visualization tools."
    },
    {
      icon: <Shield className="h-10 w-10 text-primary-600" />,
      title: "Security Solutions",
      description: "Protect your business with enterprise-grade security protocols and compliance frameworks."
    },
    {
      icon: <Smartphone className="h-10 w-10 text-primary-600" />,
      title: "Mobile Applications",
      description: "Extend your business capabilities with our custom mobile applications designed for your workforce."
    },
    {
      icon: <Database className="h-10 w-10 text-primary-600" />,
      title: "Data Management",
      description: "Streamline your data operations with our intelligent data management and governance solutions."
    },
    {
      icon: <Globe className="h-10 w-10 text-primary-600" />,
      title: "IoT Integration",
      description: "Connect and manage your IoT devices with our comprehensive platform for smart operations."
    }
  ]

  return (
    <section id="solutions" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Our Solutions</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Comprehensive technology solutions designed to address your business challenges and drive growth.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {solutions.map((solution, index) => (
            <motion.div
              key={index}
              className="bg-white p-8 rounded-xl shadow-sm hover:shadow-md transition-shadow"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <div className="mb-4">
                {solution.icon}
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">{solution.title}</h3>
              <p className="text-gray-600">{solution.description}</p>
            </motion.div>
          ))}
        </div>

        <motion.div 
          className="mt-16 text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <a 
            href="#contact" 
            className="inline-block px-8 py-3 bg-primary-600 text-white font-medium rounded-lg hover:bg-primary-700 transition-colors shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-transform duration-300"
          >
            Schedule a Consultation
          </a>
        </motion.div>
      </div>
    </section>
  )
}

export default Solutions