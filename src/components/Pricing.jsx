import { motion } from 'framer-motion'
import { Check } from 'lucide-react'

const Pricing = () => {
  const pricingTiers = [
    {
      name: "Hardware",
      price: "₹5,000 INR",
      period: "per unit",
      description: "binbrain Edge Sensor (5G + Solar)",
      features: [
        "Volume discounts available",
        "Charging Circuit pricing will be decided after discussion between Hari/Dinesh and Perumal"
      ],
      cta: "Get Custom Quote"
    },
    {
      name: "Software Platform",
      price: "₹4,000 INR",
      period: "per sensor/month",
      description: "Platform subscription",
      features: [
        "Pricing depends on features and volume",
        "Full access to binbrain Cloud & AI",
        "Real-time analytics and reporting"
      ],
      cta: "Get Custom Quote"
    },
    {
      name: "Professional Services",
      price: "Custom",
      period: "",
      description: "Expert support and implementation",
      features: [
        "Pilot setup",
        "Training",
        "Integrations",
        "Ongoing support"
      ],
      cta: "Get Custom Quote"
    }
  ]

  return (
    <section id="pricing" className="py-20 relative overflow-hidden">
      {/* Asymmetric background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-0 w-1/3 h-full bg-gradient-to-r from-blue-50 to-transparent"></div>
        <div className="absolute bottom-0 right-0 w-1/4 h-1/2 bg-gradient-to-t from-violet-50 to-transparent rounded-tl-full"></div>
        <div className="absolute top-1/4 right-1/4 w-80 h-80 bg-gradient-to-r from-blue-100 to-violet-100 rounded-full opacity-20 blur-3xl"></div>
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
            Simple, Transparent Pricing
          </motion.h2>
          
          <motion.p 
            className="text-xl text-gray-600 max-w-3xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            (Indicative; final pricing upon scope)
          </motion.p>
        </div>
        
        {/* Asymmetric pricing cards layout */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {pricingTiers.map((tier, index) => (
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
              
              <div className="relative bg-white rounded-3xl shadow-xl overflow-hidden border border-gray-100/50 h-full flex flex-col">
                <div className={`absolute ${index === 1 ? 'top-0 right-0 w-24 h-24 bg-gradient-to-br from-blue-200 to-violet-200 rounded-bl-full opacity-40' : 'top-0 left-0 w-16 h-16 bg-gradient-to-br from-blue-100 to-violet-100 rounded-br-full opacity-50'}`}></div>
                
                <div className="p-8 flex-grow">
                  <h3 className="text-2xl font-bold text-gray-900 mb-3">{tier.name}</h3>
                  
                  <div className="mb-6">
                    <span className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-violet-600 bg-clip-text text-transparent">{tier.price}</span>
                    {tier.period && <span className="text-gray-600"> {tier.period}</span>}
                  </div>
                  
                  <p className="text-gray-600 mb-8">{tier.description}</p>
                  
                  <ul className="space-y-4 mb-8">
                    {tier.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-start">
                        <Check className="h-5 w-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                        <span className="text-gray-600">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                
                <div className="p-8 pt-0">
                  <button className="w-full bg-gradient-to-r from-blue-500 to-violet-500 text-white font-medium py-4 rounded-2xl hover:from-blue-600 hover:to-violet-600 transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-transform duration-300">
                    {tier.cta}
                  </button>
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
          transition={{ duration: 0.5 }}
        >
          <p className="text-gray-600 max-w-2xl mx-auto">
            Binbrain's flexible pricing model ensures you only pay for what you need, with options to scale as your operations grow.
          </p>
        </motion.div>
      </div>
    </section>
  )
}

export default Pricing