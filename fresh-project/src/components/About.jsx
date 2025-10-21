import { motion } from 'framer-motion'
import { Target, Zap, Users } from 'lucide-react'

const About = () => {
  const features = [
    {
      icon: <Target className="h-8 w-8 text-primary-600" />,
      title: "Our Mission",
      description: "To empower businesses with intelligent solutions that drive efficiency, innovation, and sustainable growth in an ever-evolving digital landscape."
    },
    {
      icon: <Zap className="h-8 w-8 text-primary-600" />,
      title: "Our Vision",
      description: "Creating a future where technology seamlessly integrates with business operations, enabling organizations to focus on what matters most - delivering value to their customers."
    },
    {
      icon: <Users className="h-8 w-8 text-primary-600" />,
      title: "Our Values",
      description: "We believe in integrity, innovation, and collaboration. Our commitment to excellence drives us to deliver solutions that exceed expectations and build lasting partnerships."
    }
  ]

  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">About Us</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            We are a team of innovators dedicated to transforming how businesses operate through intelligent technology solutions.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              className="bg-gray-50 p-8 rounded-xl hover:shadow-lg transition-shadow"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <div className="mb-4">
                {feature.icon}
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">{feature.title}</h3>
              <p className="text-gray-600">{feature.description}</p>
            </motion.div>
          ))}
        </div>

        <motion.div 
          className="mt-20 bg-gradient-to-r from-primary-50 to-blue-50 rounded-2xl p-8 md:p-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-3xl font-bold text-gray-900 mb-4">Driving Innovation Forward</h3>
              <p className="text-gray-600 mb-6">
                With over a decade of experience in enterprise technology solutions, we've helped hundreds of companies 
                streamline their operations, reduce costs, and accelerate growth through our proprietary platform and services.
              </p>
              <p className="text-gray-600">
                Our team of experts combines deep industry knowledge with cutting-edge technology to deliver solutions 
                that are not just innovative but also practical and measurable in their impact.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-6">
              <div className="bg-white p-6 rounded-xl shadow-sm">
                <div className="text-3xl font-bold text-primary-600 mb-2">500+</div>
                <div className="text-gray-600">Clients Worldwide</div>
              </div>
              <div className="bg-white p-6 rounded-xl shadow-sm">
                <div className="text-3xl font-bold text-primary-600 mb-2">98%</div>
                <div className="text-gray-600">Client Retention</div>
              </div>
              <div className="bg-white p-6 rounded-xl shadow-sm">
                <div className="text-3xl font-bold text-primary-600 mb-2">24/7</div>
                <div className="text-gray-600">Support Available</div>
              </div>
              <div className="bg-white p-6 rounded-xl shadow-sm">
                <div className="text-3xl font-bold text-primary-600 mb-2">15+</div>
                <div className="text-gray-600">Industries Served</div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default About