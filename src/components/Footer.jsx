import { motion } from 'framer-motion'
import { 
  Facebook, 
  Twitter, 
  Linkedin, 
  Instagram,
  Youtube,
  Mail,
  Phone,
  MapPin
} from 'lucide-react'

const Footer = () => {
  const navigation = {
    solutions: [
      { name: 'Hardware', href: '#solutions' },
      { name: 'Software', href: '#solutions' },
      { name: 'Analytics', href: '#impact' },
      { name: 'Security', href: '#security' }
    ],
    support: [
      { name: 'Documentation', href: '#resources' },
      { name: 'Guides', href: '#resources' },
      { name: 'API Status', href: '#resources' },
      { name: 'Help Center', href: '#contact' }
    ],
    company: [
      { name: 'About', href: '#about' },
      { name: 'Blog', href: '#resources' },
      { name: 'Careers', href: '#company' },
      { name: 'Press', href: '#contact' },
      { name: 'Partners', href: '#company' }
    ]
  }

  return (
    <footer className="relative overflow-hidden">
      {/* Asymmetric background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-0 w-1/3 h-full bg-gradient-to-r from-blue-50 to-transparent"></div>
        <div className="absolute bottom-0 right-0 w-1/4 h-1/2 bg-gradient-to-t from-violet-50 to-transparent rounded-tl-full"></div>
      </div>
      
      {/* Gradient line at the top */}
      <div className="h-px bg-gradient-to-r from-transparent via-blue-200 to-transparent"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          <div className="lg:col-span-2">
            <motion.div 
              className="flex items-center mb-6"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <span className="text-2xl font-bold text-gray-900">BInBrain</span>
            </motion.div>
            <motion.p 
              className="text-gray-600 max-w-md mb-8"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              AI-driven smart collection that prevents marine waste before it reaches rivers and oceans.
            </motion.p>
            <motion.div 
              className="flex space-x-5"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <a href="#" className="text-gray-500 hover:text-primary-600 transition-colors group">
                <Facebook className="h-5 w-5 group-hover:scale-110 transition-transform" />
              </a>
              <a href="#" className="text-gray-500 hover:text-primary-600 transition-colors group">
                <Twitter className="h-5 w-5 group-hover:scale-110 transition-transform" />
              </a>
              <a href="#" className="text-gray-500 hover:text-primary-600 transition-colors group">
                <Linkedin className="h-5 w-5 group-hover:scale-110 transition-transform" />
              </a>
              <a href="#" className="text-gray-500 hover:text-primary-600 transition-colors group">
                <Instagram className="h-5 w-5 group-hover:scale-110 transition-transform" />
              </a>
              <a href="#" className="text-gray-500 hover:text-primary-600 transition-colors group">
                <Youtube className="h-5 w-5 group-hover:scale-110 transition-transform" />
              </a>
            </motion.div>
          </div>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <h3 className="text-sm font-semibold text-gray-900 uppercase tracking-wider mb-6">Solutions</h3>
            <ul className="space-y-4">
              {navigation.solutions.map((item) => (
                <li key={item.name}>
                  <a href={item.href} className="text-gray-600 hover:text-primary-600 transition-colors group">
                    <span className="group-hover:underline underline-offset-4 decoration-primary-300">
                      {item.name}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <h3 className="text-sm font-semibold text-gray-900 uppercase tracking-wider mb-6">Support</h3>
            <ul className="space-y-4">
              {navigation.support.map((item) => (
                <li key={item.name}>
                  <a href={item.href} className="text-gray-600 hover:text-primary-600 transition-colors group">
                    <span className="group-hover:underline underline-offset-4 decoration-primary-300">
                      {item.name}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <h3 className="text-sm font-semibold text-gray-900 uppercase tracking-wider mb-6">Company</h3>
            <ul className="space-y-4">
              {navigation.company.map((item) => (
                <li key={item.name}>
                  <a href={item.href} className="text-gray-600 hover:text-primary-600 transition-colors group">
                    <span className="group-hover:underline underline-offset-4 decoration-primary-300">
                      {item.name}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
        
        <motion.div 
          className="mt-16 pt-8 border-t border-gray-200"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-500 text-sm mb-4 md:mb-0">
              &copy; 2025 BInBrain. All rights reserved.
            </p>
            <div className="flex space-x-8">
              <a href="#" className="text-gray-600 hover:text-primary-600 text-sm transition-colors group">
                <span className="group-hover:underline underline-offset-4 decoration-primary-300">
                  Privacy Policy
                </span>
              </a>
              <a href="#" className="text-gray-600 hover:text-primary-600 text-sm transition-colors group">
                <span className="group-hover:underline underline-offset-4 decoration-primary-300">
                  Terms of Service
                </span>
              </a>
              <a href="#" className="text-gray-600 hover:text-primary-600 text-sm transition-colors group">
                <span className="group-hover:underline underline-offset-4 decoration-primary-300">
                  Cookies
                </span>
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </footer>
  )
}

export default Footer