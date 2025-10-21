import { useState, useEffect } from 'react'
import { Menu, X } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  const toggleMenu = () => {
    setIsOpen(!isOpen)
  }

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 10) {
        setScrolled(true)
      } else {
        setScrolled(false)
      }
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navItems = [
    { name: 'Home', href: '#home' },
    { name: 'Solutions', href: '#solutions' },
    { name: 'How It Works', href: '#how-it-works' },
    { name: 'BinBrain', href: '#company' },
    { name: 'Contact', href: '#contact' }
  ]

  return (
    <motion.nav 
      className={`fixed w-full z-50 transition-all duration-300 ease-in-out ${
        scrolled 
          ? 'bg-gray-900/90 backdrop-blur-md py-3 shadow-lg' 
          : 'bg-transparent py-5'
      }`}
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`flex justify-between items-center transition-all duration-300 ease-in-out ${scrolled ? 'h-14' : 'h-20'}`}>
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center">
            <span 
              className={`font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-300 to-teal-300 transition-all duration-300 ease-in-out ${
                scrolled ? 'text-xl' : 'text-2xl'
              }`}
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              BinBrain
            </span>
          </div>
          
          {/* Desktop menu */}
          <div className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className={`text-blue-100 hover:text-white transition-colors duration-300 relative group font-medium ${
                  scrolled ? 'text-sm' : 'text-base'
                }`}
                style={{ fontFamily: "'Inter', sans-serif" }}
              >
                {item.name}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-blue-300 to-teal-300 transition-all duration-300 group-hover:w-full"></span>
              </a>
            ))}
            
            <a 
              href="#contact" 
              className={`bg-gradient-to-r from-blue-600 to-teal-600 text-white font-medium rounded-lg hover:from-blue-500 hover:to-teal-500 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 ${
                scrolled ? 'px-4 py-2 text-sm' : 'px-6 py-2.5 text-base'
              }`}
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              Request Demo
            </a>
          </div>
          
          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={toggleMenu}
              className="inline-flex items-center justify-center p-2 rounded-md text-blue-100 hover:text-white focus:outline-none"
              aria-label="Toggle menu"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>
      
      {/* Mobile menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            className="md:hidden fixed inset-0 z-50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            {/* Backdrop */}
            <div 
              className="absolute inset-0 bg-gray-900/80 backdrop-blur-sm"
              onClick={toggleMenu}
            ></div>
            
            {/* Drawer */}
            <motion.div 
              className="relative bg-gray-800/90 backdrop-blur-xl h-full w-4/5 ml-auto p-6 shadow-2xl"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            >
              <div className="flex flex-col h-full">
                <div className="flex justify-between items-center mb-12">
                  <span 
                    className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-300 to-teal-300"
                    style={{ fontFamily: "'Inter', sans-serif" }}
                  >
                    BinBrain
                  </span>
                  <button
                    onClick={toggleMenu}
                    className="inline-flex items-center justify-center p-2 rounded-md text-blue-100 hover:text-white"
                    aria-label="Close menu"
                  >
                    <X className="h-6 w-6" />
                  </button>
                </div>
                
                <div className="flex flex-col space-y-6 flex-grow">
                  {navItems.map((item) => (
                    <a
                      key={item.name}
                      href={item.href}
                      className="text-xl text-blue-100 hover:text-white transition-colors duration-300 py-2 font-medium"
                      style={{ fontFamily: "'Inter', sans-serif" }}
                      onClick={toggleMenu}
                    >
                      {item.name}
                    </a>
                  ))}
                </div>
                
                <div className="pt-6 border-t border-gray-700">
                  <a 
                    href="#contact" 
                    className="w-full block text-center px-6 py-3.5 bg-gradient-to-r from-blue-600 to-teal-600 text-white font-medium rounded-lg hover:from-blue-500 hover:to-teal-500 transition-all duration-300 shadow-lg hover:shadow-xl"
                    style={{ fontFamily: "'Inter', sans-serif" }}
                    onClick={toggleMenu}
                  >
                    Request Demo
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  )
}

export default Navbar