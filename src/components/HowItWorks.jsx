import { motion } from 'framer-motion'
import { 
  Cpu, 
  Cloud, 
  Zap, 
  RouteIcon, 
  BarChart 
} from 'lucide-react'

const HowItWorks = () => {
  const steps = [
    {
      icon: <Cpu className="h-8 w-8" />,
      title: "Instrument",
      description: "Install edge sensors on priority bins/dumpsters. Activate eSIM. Auto-join the tenant."
    },
    {
      icon: <Cloud className="h-8 w-8" />,
      title: "Forecast",
      description: "binbrain models predict fill and overflow risk using sensor history, weather, events, and seasonality."
    },
    {
      icon: <Zap className="h-8 w-8" />,
      title: "Pre-empt",
      description: "Ahead of storms, schedule micro-collections to keep gutters clear. Auto-notify crews when SLA thresholds near."
    },
    {
      icon: <RouteIcon className="h-8 w-8" />,
      title: "Optimize",
      description: "Dynamic routes minimize distance and time while meeting capacity limits and time windows."
    },
    {
      icon: <BarChart className="h-8 w-8" />,
      title: "Verify",
      description: "Outfall audits + smart bin telemetry quantify avoided leakage and cost per kg prevented."
    }
  ]

  return (
    <section id="how-it-works" className="py-20 relative overflow-hidden">
      {/* Asymmetric background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-violet-50 to-transparent"></div>
        <div className="absolute bottom-0 left-0 w-1/4 h-1/2 bg-gradient-to-t from-blue-50 to-transparent rounded-tr-full"></div>
        <div className="absolute top-1/3 left-1/4 w-64 h-64 bg-gradient-to-r from-violet-100 to-blue-100 rounded-full opacity-20 blur-3xl"></div>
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
            How Binbrain Works
          </motion.h2>
          
          <motion.p 
            className="text-xl text-gray-600 max-w-3xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            A 5-step visual process flow from sensor to action to impact
          </motion.p>
        </div>
        
        {/* Asymmetric timeline layout */}
        <div className="relative">
          {/* Decorative timeline element */}
          <div className="absolute left-1/2 top-0 bottom-0 w-1 bg-gradient-to-b from-blue-200 via-violet-200 to-blue-200 rounded-full transform -translate-x-1/2 opacity-30"></div>
          
          <div className="space-y-12">
            {steps.map((step, index) => (
              <motion.div
                key={index}
                className={`flex items-center ${index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'} group`}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                {/* Step indicator */}
                <div className="relative z-10 flex-shrink-0 w-20 h-20 rounded-full bg-gradient-to-br from-white to-gray-50 shadow-lg border-4 border-white flex items-center justify-center">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-500 to-violet-500 flex items-center justify-center text-white font-bold">
                    {index + 1}
                  </div>
                </div>
                
                {/* Content card with unique asymmetric design */}
                <div className={`flex-grow ${index % 2 === 0 ? 'ml-8' : 'mr-8'}`}>
                  <div className="relative">
                    <div className={`absolute ${index % 2 === 0 ? '-top-4 -left-4' : '-top-4 -right-4'} w-full h-full bg-gradient-to-br from-blue-100 to-violet-100 rounded-3xl opacity-30`}></div>
                    
                    <div className="relative bg-white rounded-3xl p-8 shadow-lg border border-gray-100/50">
                      <div className={`absolute ${index % 2 === 0 ? 'top-0 right-0' : 'top-0 left-0'} w-16 h-16 bg-gradient-to-br from-blue-200 to-violet-200 rounded-bl-full ${index % 2 === 0 ? 'rounded-bl-full' : 'rounded-br-full'} opacity-40`}></div>
                      
                      <div className="flex items-start gap-6">
                        <motion.div 
                          className="flex-shrink-0 inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-gray-50 to-white shadow-md border border-gray-100"
                          whileHover={{ 
                            y: -5,
                            rotate: 5
                          }}
                          transition={{ type: "spring", stiffness: 300 }}
                        >
                          <div className="text-primary-600">
                            {step.icon}
                          </div>
                        </motion.div>
                        
                        <div>
                          <h3 className="text-2xl font-bold text-gray-900 mb-3">{step.title}</h3>
                          <p className="text-gray-600">{step.description}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
        
        <motion.div 
          className="mt-20 text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.5 }}
        >
          <div className="inline-flex items-center justify-center bg-gradient-to-br from-white to-gray-50 rounded-3xl p-10 shadow-lg border border-gray-100/50 w-full max-w-4xl">
            <div className="relative w-full">
              <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-blue-200 to-violet-200 rounded-bl-full opacity-40"></div>
              
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Animated Illustrations</h3>
              <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
                Visual representations showing the flow from sensor deployment to data analytics and environmental impact.
              </p>
              <div className="h-56 bg-gradient-to-r from-blue-100 to-violet-100 rounded-2xl flex items-center justify-center border border-gray-100/50 shadow-inner">
                <div className="text-center">
                  <div className="inline-block bg-gradient-to-r from-blue-500 to-violet-500 text-white font-bold text-lg px-8 py-4 rounded-2xl shadow-lg">
                    Interactive Infographic Visualization
                  </div>
                  <p className="text-gray-500 text-sm mt-3">Real-time data visualization dashboard</p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default HowItWorks