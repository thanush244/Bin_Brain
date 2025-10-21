import { motion } from 'framer-motion'
import { Shield, Key, Eye, FileText } from 'lucide-react'

const Security = () => {
  const securityPillars = [
    {
      icon: <Shield className="h-10 w-10" />,
      title: "Data Security",
      details: [
        "TLS 1.2+ in transit",
        "AES-256 at rest",
        "Regional data residency options"
      ]
    },
    {
      icon: <Key className="h-10 w-10" />,
      title: "Identity & Access",
      details: [
        "SSO (SAML/OIDC)",
        "RBAC (Role-Based Access Control)",
        "Least-privilege roles",
        "Audit logs"
      ]
    },
    {
      icon: <Eye className="h-10 w-10" />,
      title: "Device Security",
      details: [
        "Secure boot",
        "Signed firmware",
        "OTA updates",
        "Tamper event detection"
      ]
    },
    {
      icon: <FileText className="h-10 w-10" />,
      title: "Compliance Standards",
      details: [
        "ISO 27001 roadmap",
        "GDPR-ready data processing addendum",
        "Accessibility WCAG 2.1 AA"
      ]
    }
  ]

  return (
    <section id="security" className="py-20 relative overflow-hidden">
      {/* Asymmetric background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-violet-50 to-transparent"></div>
        <div className="absolute bottom-0 left-0 w-1/4 h-1/2 bg-gradient-to-t from-blue-50 to-transparent rounded-tr-full"></div>
        <div className="absolute top-1/3 left-1/4 w-72 h-72 bg-gradient-to-r from-violet-100 to-blue-100 rounded-full opacity-20 blur-3xl"></div>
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
            Enterprise Security & Compliance Built-In
          </motion.h2>
          
          <motion.p 
            className="text-xl text-gray-600 max-w-3xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            Protecting your data and infrastructure with enterprise-grade security measures
          </motion.p>
        </div>
        
        {/* Asymmetric security pillars layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {securityPillars.map((pillar, index) => (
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
              
              <div className="relative bg-white rounded-3xl p-8 shadow-lg border border-gray-100/50 h-full flex flex-col">
                <div className="absolute top-0 right-0 w-16 h-16 bg-gradient-to-br from-blue-100 to-violet-100 rounded-bl-full opacity-50"></div>
                
                <div className="flex justify-center mb-6">
                  <motion.div 
                    className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-gradient-to-br from-gray-50 to-white shadow-md border border-gray-100 group-hover:shadow-lg transition-all"
                    whileHover={{ 
                      y: -5,
                      scale: 1.05
                    }}
                    transition={{ type: "spring", stiffness: 300 }}
                  >
                    <div className="text-primary-600">
                      {pillar.icon}
                    </div>
                  </motion.div>
                </div>
                
                <h3 className="text-xl font-bold text-gray-900 mb-6 text-center">{pillar.title}</h3>
                
                <ul className="space-y-3 flex-grow">
                  {pillar.details.map((detail, detailIndex) => (
                    <li key={detailIndex} className="flex items-start">
                      <div className="flex-shrink-0 h-5 w-5 rounded-full bg-gradient-to-r from-primary-100 to-blue-100 flex items-center justify-center mr-3 mt-0.5">
                        <div className="h-1.5 w-1.5 rounded-full bg-primary-600"></div>
                      </div>
                      <span className="text-gray-700">{detail}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
        
        <motion.div 
          className="mt-16 text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <div className="inline-block bg-gradient-to-r from-blue-500 to-violet-500 text-white rounded-full px-8 py-4 font-medium shadow-lg">
            Security-first approach to protect your operations and data
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Security