import { motion } from 'framer-motion'
import { 
  Zap, 
  Clock, 
  TrendingUp, 
  Lock, 
  Cpu, 
  Wifi 
} from 'lucide-react'

const Features = () => {
  const features = [
    {
      icon: <Zap className="h-8 w-8 text-primary-600" />,
      title: "Lightning Fast",
      description: "Optimized performance ensures rapid processing and minimal latency for all operations."
    },
    {
      icon: <Clock className="h-8 w-8 text-primary-600" />,
      title: "Real-time Analytics",
      description: "Access live data and insights to make informed decisions instantly."
    },
    {
      icon: <TrendingUp className="h-8 w-8 text-primary-600" />,
      title: "Scalable Architecture",
      description: "Grow your operations seamlessly without worrying about infrastructure limitations."
    },
    {
      icon: <Lock className="h-8 w-8 text-primary-600" />,
      title: "Enterprise Security",
      description: "Military-grade encryption and security protocols to protect your valuable data."
    },
    {
      icon: <Cpu className="h-8 w-8 text-primary-600" />,
      title: "AI-Powered Insights",
      description: "Machine learning algorithms that continuously improve and adapt to your business needs."
    },
    {
      icon: <Wifi className="h-8 w-8 text-primary-600" />,
      title: "Seamless Integration",
      description: "Connect with your existing tools and workflows without disruption."
    }
  ]

  return (
    <section id="technology" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Advanced Technology</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Cutting-edge features powered by innovative technology to drive your business forward.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              className="flex flex-col items-center text-center p-6"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <div className="mb-4 p-3 bg-primary-50 rounded-full">
                {feature.icon}
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">{feature.title}</h3>
              <p className="text-gray-600">{feature.description}</p>
            </motion.div>
          ))}
        </div>

        <motion.div 
          className="mt-20 bg-gradient-to-r from-primary-600 to-blue-700 rounded-2xl p-8 md:p-12 text-white"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-3xl font-bold mb-4">Future-Proof Your Business</h3>
              <p className="text-primary-100 mb-6">
                Our platform is continuously evolving with the latest technological advancements to ensure 
                you always have access to cutting-edge solutions that keep you ahead of the competition.
              </p>
              <ul className="space-y-3">
                <li className="flex items-center">
                  <div className="mr-3 h-2 w-2 bg-white rounded-full"></div>
                  <span>Regular feature updates and enhancements</span>
                </li>
                <li className="flex items-center">
                  <div className="mr-3 h-2 w-2 bg-white rounded-full"></div>
                  <span>Proactive security patches and improvements</span>
                </li>
                <li className="flex items-center">
                  <div className="mr-3 h-2 w-2 bg-white rounded-full"></div>
                  <span>Compatibility with emerging technologies</span>
                </li>
              </ul>
            </div>
            <div className="bg-white bg-opacity-10 backdrop-blur-sm rounded-xl p-6">
              <h4 className="text-xl font-semibold mb-4">Platform Statistics</h4>
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-white bg-opacity-10 rounded-lg p-4">
                  <div className="text-2xl font-bold">99.9%</div>
                  <div className="text-primary-200">Uptime</div>
                </div>
                <div className="bg-white bg-opacity-10 rounded-lg p-4">
                  <div className="text-2xl font-bold">&lt;50ms</div>
                  <div className="text-primary-200">Response Time</div>
                </div>
                <div className="bg-white bg-opacity-10 rounded-lg p-4">
                  <div className="text-2xl font-bold">24/7</div>
                  <div className="text-primary-200">Monitoring</div>
                </div>
                <div className="bg-white bg-opacity-10 rounded-lg p-4">
                  <div className="text-2xl font-bold">10x</div>
                  <div className="text-primary-200">Performance</div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Features