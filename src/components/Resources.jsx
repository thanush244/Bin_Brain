import { motion } from 'framer-motion'
import { BookOpen, FileText, MessageCircle, Download } from 'lucide-react'

const Resources = () => {
  const resourceCategories = [
    {
      title: "Documentation",
      icon: <BookOpen className="h-8 w-8" />,
      items: [
        { name: "API Documentation", link: "#" },
        { name: "Webhooks Guide", link: "#" },
        { name: "Deployment Guides", link: "#" },
        { name: "Sensor Mounting Handbook", link: "#" }
      ]
    },
    {
      title: "Blog & Insights",
      icon: <FileText className="h-8 w-8" />,
      items: [
        { name: "City pilots case studies", link: "#" },
        { name: "Data stories", link: "#" },
        { name: "DRS insights", link: "#" },
        { name: "Storm-prep playbooks", link: "#" }
      ]
    },
    {
      title: "Support",
      icon: <MessageCircle className="h-8 w-8" />,
      items: [
        { name: "24/7 ticketing system", link: "#" },
        { name: "Live chat support", link: "#" },
        { name: "Emergency ops channel during storms", link: "#" }
      ]
    }
  ]

  return (
    <section id="resources" className="py-20 relative overflow-hidden">
      {/* Asymmetric background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-0 w-1/3 h-full bg-gradient-to-r from-blue-50 to-transparent"></div>
        <div className="absolute bottom-0 right-0 w-1/4 h-1/2 bg-gradient-to-t from-violet-50 to-transparent rounded-tl-full"></div>
        <div className="absolute top-1/4 right-1/3 w-64 h-64 bg-gradient-to-r from-blue-100 to-violet-100 rounded-full opacity-20 blur-3xl"></div>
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
            Resources
          </motion.h2>
          
          <motion.p 
            className="text-xl text-gray-600 max-w-3xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            Explore our documentation, insights, and support resources
          </motion.p>
        </div>
        
        {/* Asymmetric resource categories layout */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {resourceCategories.map((category, index) => (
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
              
              <div className="relative bg-white rounded-3xl p-8 shadow-lg border border-gray-100/50 h-full">
                <div className="absolute top-0 right-0 w-16 h-16 bg-gradient-to-br from-blue-100 to-violet-100 rounded-bl-full opacity-50"></div>
                
                <div className="flex justify-center mb-6">
                  <motion.div 
                    className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-gray-50 to-white shadow-md border border-gray-100 group-hover:shadow-lg transition-all"
                    whileHover={{ 
                      y: -5,
                      rotate: 5
                    }}
                    transition={{ type: "spring", stiffness: 300 }}
                  >
                    <div className="text-primary-600">
                      {category.icon}
                    </div>
                  </motion.div>
                </div>
                
                <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">{category.title}</h3>
                
                <ul className="space-y-4">
                  {category.items.map((item, itemIndex) => (
                    <li key={itemIndex}>
                      <a 
                        href={item.link} 
                        className="flex items-center text-gray-700 hover:text-primary-600 transition-colors group/item"
                      >
                        <span className="flex-grow group-hover/item:underline underline-offset-4 decoration-primary-300">{item.name}</span>
                        <Download className="h-4 w-4 group-hover/item:scale-110 transition-transform" />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Resources