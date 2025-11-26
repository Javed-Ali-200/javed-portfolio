import { useState } from 'react'
import { 
  FaEnvelope, 
  FaPhone, 
  FaMapMarkerAlt, 
  FaGithub, 
  FaLinkedin, 
  FaPaperPlane, 
  FaCode, 
  FaRocket, 
  FaHeart, 
  FaTerminal 
} from 'react-icons/fa'
import useIntersectionObserver from '../hooks/useIntersectionObserver'

const Contact = () => {
  const [ref, isVisible] = useIntersectionObserver()
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  })
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsSubmitting(true)
    
    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 2000))
    
    console.log('Form submitted:', formData)
    alert('Thank you for your message! I will get back to you soon.')
    setFormData({ name: '', email: '', subject: '', message: '' })
    setIsSubmitting(false)
  }

  const contactInfo = [
    {
      icon: FaEnvelope,
      title: "Email",
      value: "hire.javedali@gmail.com",
      href: "mailto:hire.javedali@gmail.com",
      color: "blue"
    },
    {
      icon: FaPhone,
      title: "Phone",
      value: "+92 344 435 2630",
      href: "tel:+923444352630",
      color: "green"
    },
    {
      icon: FaMapMarkerAlt,
      title: "Location",
      value: "Lahore, Pakistan",
      href: "#",
      color: "purple"
    }
  ]

  const socialLinks = [
    {
      icon: FaGithub,
      href: "https://github.com/Javed-Ali-200",
      label: "GitHub",
      color: "gray"
    },
    {
      icon: FaLinkedin,
      href: "https://linkedin.com/in/javed-ali-balti",
      label: "LinkedIn",
      color: "blue"
    }
  ]

  return (
    <section id="contact" className="py-20 bg-gray-50 dark:bg-gray-900 transition-colors relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5 dark:opacity-10">
        <div className="absolute top-20 left-10 text-4xl font-mono text-blue-600 dark:text-blue-400 floating-particle">
          &lt;contact&gt;
        </div>
        <div className="absolute top-40 right-20 text-3xl font-mono text-green-600 dark:text-green-400 floating-particle" style={{ animationDelay: '2s' }}>
          { }
        </div>
        <div className="absolute bottom-20 left-20 text-5xl font-mono text-purple-600 dark:text-purple-400 floating-particle" style={{ animationDelay: '4s' }}>
          function()
        </div>
        <div className="absolute bottom-40 right-10 text-2xl font-mono text-indigo-600 dark:text-indigo-400 floating-particle" style={{ animationDelay: '6s' }}>
          return message;
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16" ref={ref}>
          <h2 className={`text-4xl font-bold text-gray-900 dark:text-white mb-4 ${isVisible ? 'animate-fade-in-down' : 'opacity-0'}`}>
            Get In <span className="gradient-text">Touch</span>
          </h2>
          <p className={`text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto ${isVisible ? 'animate-fade-in-up' : 'opacity-0'}`} style={{ animationDelay: '0.3s' }}>
            Have a project in mind or just want to chat? Reach out to me.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Information */}
          <div className={`${isVisible ? 'animate-fade-in-left' : 'opacity-0'}`} style={{ animationDelay: '0.6s' }}>
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-8 flex items-center gap-3">
              <FaCode className="text-blue-600 dark:text-blue-400" />
              Contact Information
            </h3>
            
            <div className="space-y-6">
              {contactInfo.map((info, index) => (
                <div 
                  key={index}
                  className={`flex items-center p-4 bg-white dark:bg-gray-800 rounded-lg shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105 ${isVisible ? 'animate-fade-in-up' : 'opacity-0'}`}
                  style={{ animationDelay: `${0.9 + (index * 0.2)}s` }}
                >
                  <div className={`w-12 h-12 bg-${info.color}-100 dark:bg-${info.color}-900 rounded-lg flex items-center justify-center mr-4 group-hover:rotate-12 transition-transform duration-300`}>
                    <info.icon className={`text-${info.color}-600 dark:text-${info.color}-400 text-xl`} />
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold text-gray-800 dark:text-gray-200">{info.title}</h4>
                    <a 
                      href={info.href}
                      className={`text-gray-600 dark:text-gray-300 hover:text-${info.color}-600 dark:hover:text-${info.color}-400 transition-colors`}
                    >
                      {info.value}
                    </a>
                  </div>
                </div>
              ))}
            </div>

            {/* Social Links */}
            <div className={`mt-12 ${isVisible ? 'animate-fade-in-up' : 'opacity-0'}`} style={{ animationDelay: '1.5s' }}>
              <h4 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-4 flex items-center gap-2">
                <FaRocket className="text-blue-600 dark:text-blue-400" />
                Connect with me
              </h4>
              <div className="flex space-x-4">
                {socialLinks.map((social, index) => (
                  <a 
                    key={index}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`group w-12 h-12 bg-${social.color}-800 dark:bg-${social.color}-700 text-white rounded-lg flex items-center justify-center hover:bg-${social.color}-900 dark:hover:bg-${social.color}-600 transition-all duration-300 hover:scale-110 hover:rotate-12`}
                  >
                    <social.icon size={20} />
                  </a>
                ))}
              </div>
            </div>

            {/* Fun Code Snippet */}
            <div className={`mt-8 bg-gray-900 dark:bg-gray-800 rounded-lg p-4 code-glow ${isVisible ? 'animate-fade-in-up' : 'opacity-0'}`} style={{ animationDelay: '1.8s' }}>
              <div className="flex items-center gap-2 mb-2">
                <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                <span className="text-gray-400 text-sm ml-4">contact.js</span>
              </div>
              <div className="text-green-400 font-mono text-sm">
                <div>const contact = {`{`}</div>
                <div className="ml-4">email: <span className="text-blue-400">"hire.javedali@gmail.com"</span>,</div>
                <div className="ml-4">phone: <span className="text-blue-400">"+92 344 4352630"</span>,</div>
                <div className="ml-4">location: <span className="text-blue-400">"Lahore, Pakistan"</span></div>
                <div>{`};`}</div>
                <div className="mt-2 text-yellow-400">// Let's build something amazing together!</div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className={`${isVisible ? 'animate-fade-in-right' : 'opacity-0'}`} style={{ animationDelay: '0.9s' }}>
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-8 flex items-center gap-3">
              <FaPaperPlane className="text-blue-600 dark:text-blue-400" />
              Send a Message
            </h3>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Your Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 hover:scale-105"
                    placeholder="Enter your name"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 hover:scale-105"
                    placeholder="Enter your email"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="subject" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Subject
                </label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 hover:scale-105"
                  placeholder="Enter subject"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={6}
                  className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 hover:scale-105"
                  placeholder="Enter your message"
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="group w-full bg-blue-600 dark:bg-blue-500 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 dark:hover:bg-blue-600 transition-all duration-300 flex items-center justify-center gap-2 hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSubmitting ? (
                  <>
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                    Sending...
                  </>
                ) : (
                  <>
                    <FaPaperPlane className="group-hover:rotate-12 transition-transform duration-300" />
                    Send Message
                  </>
                )}
              </button>
            </form>

            {/* Response Time Info */}
            <div className={`mt-8 p-4 bg-green-50 dark:bg-green-900 rounded-lg ${isVisible ? 'animate-fade-in-up' : 'opacity-0'}`} style={{ animationDelay: '2.1s' }}>
              <div className="flex items-center gap-2 text-green-800 dark:text-green-200">
                <FaHeart className="text-sm" />
                <span className="text-sm font-medium">I typically respond within 24 hours</span>
              </div>
            </div>
          </div>
        </div>

        {/* Call to Action */}
        <div className={`mt-16 text-center ${isVisible ? 'animate-fade-in-up' : 'opacity-0'}`} style={{ animationDelay: '2.4s' }}>
          <div className="bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-gray-700 dark:to-gray-600 rounded-lg p-8">
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4 flex items-center justify-center gap-3">
              <FaTerminal className="text-blue-600 dark:text-blue-400" />
              Ready to Start a Project?
            </h3>
            <p className="text-gray-600 dark:text-gray-300 mb-6 max-w-2xl mx-auto">
              Let's discuss your ideas and bring them to life with cutting-edge technology and creative solutions.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a 
                href="mailto:athar9157@gmail.com"
                className="group inline-flex items-center gap-2 bg-blue-600 dark:bg-blue-500 text-white px-6 py-3 rounded-lg hover:bg-blue-700 dark:hover:bg-blue-600 transition-all duration-300 hover:scale-105"
              >
                <FaEnvelope className="group-hover:rotate-12 transition-transform duration-300" />
                Start a Conversation
              </a>
              <a 
                href="https://github.com/Javed-Ali-200"
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 border-2 border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 px-6 py-3 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-600 transition-all duration-300 hover:scale-105"
              >
                <FaGithub className="group-hover:rotate-12 transition-transform duration-300" />
                View My Work
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Contact
