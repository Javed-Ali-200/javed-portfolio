import { useState, useEffect } from 'react'
import { FaGithub, FaLinkedin, FaEnvelope, FaPhone, FaMapMarkerAlt, FaCode, FaTerminal } from 'react-icons/fa'
import useTypingAnimation from '../hooks/useTypingAnimation'
import useIntersectionObserver from '../hooks/useIntersectionObserver'

const Hero = () => {
  const [particles, setParticles] = useState([])
  const [ref, isVisible] = useIntersectionObserver()
  
  const { displayText: typingText } = useTypingAnimation("Software Engineer", 100, 1000)
  const { displayText: statusText } = useTypingAnimation("Open to new opportunities", 50, 2000)

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  // Generate floating particles
  useEffect(() => {
    const generateParticles = () => {
      const newParticles = Array.from({ length: 20 }, (_, i) => ({
        id: i,
        x: Math.random() * 100,
        y: Math.random() * 100,
        size: Math.random() * 4 + 2,
        speed: Math.random() * 2 + 1,
        delay: Math.random() * 5
      }))
      setParticles(newParticles)
    }

    generateParticles()
  }, [])

  return (
    <section id="home" className="relative pt-20 pb-16 bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800 overflow-hidden">
      {/* Animated Background Particles */}
      <div className="absolute inset-0 pointer-events-none">
        {particles.map((particle) => (
          <div
            key={particle.id}
            className="absolute w-1 h-1 bg-blue-400 dark:bg-blue-300 rounded-full opacity-30 floating-particle"
            style={{
              left: `${particle.x}%`,
              top: `${particle.y}%`,
              animationDelay: `${particle.delay}s`,
              animationDuration: `${particle.speed}s`
            }}
          />
        ))}
      </div>

      {/* Code Background Pattern */}
      <div className="absolute inset-0 opacity-5 dark:opacity-10">
        <div className="absolute top-10 left-10 text-2xl font-mono text-blue-600 dark:text-blue-400 floating-particle">
          &lt;/&gt;
        </div>
        <div className="absolute top-20 right-20 text-xl font-mono text-blue-600 dark:text-blue-400 floating-particle" style={{ animationDelay: '1s' }}>
          { }
        </div>
        <div className="absolute bottom-20 left-20 text-lg font-mono text-blue-600 dark:text-blue-400 floating-particle" style={{ animationDelay: '2s' }}>
          console.log()
        </div>
        <div className="absolute bottom-10 right-10 text-xl font-mono text-blue-600 dark:text-blue-400 floating-particle" style={{ animationDelay: '3s' }}>
          function()
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center" ref={ref}>
          {/* Status Badge with Animation */}
          <div className={`inline-flex items-center px-4 py-2 rounded-full bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200 text-sm font-medium mb-8 ${isVisible ? 'animate-fade-in-down' : 'opacity-0'}`}>
            <div className="w-2 h-2 bg-green-500 dark:bg-green-400 rounded-full mr-2 pulse-glow"></div>
            <span className="terminal-cursor">{statusText}</span>
          </div>

          {/* Main Heading with Typing Effect */}
          <h1 className={`text-4xl md:text-6xl font-bold text-gray-900 dark:text-white mb-6 ${isVisible ? 'animate-fade-in-up' : 'opacity-0'}`}>
            Hi, I'm <span className="gradient-text">Javed Ali</span>
          </h1>
          
          {/* Animated Job Title */}
          <div className={`mb-8 ${isVisible ? 'animate-fade-in-up' : 'opacity-0'}`} style={{ animationDelay: '0.5s' }}>
            <h2 className="text-2xl md:text-3xl text-gray-700 dark:text-gray-300 mb-2">
              <FaCode className="inline-block mr-3 text-blue-600 dark:text-blue-400" />
              {typingText}
              <span className="terminal-cursor"></span>
            </h2>
            <div className="flex items-center justify-center gap-2 text-sm text-gray-500 dark:text-gray-400">
              <FaTerminal className="text-blue-600 dark:text-blue-400" />
              <span className="font-mono">Frontend & Backend Developer & API Designer</span>
            </div>
          </div>
          
          {/* Description with Stagger Animation */}
          <div className={`text-lg md:text-xl text-gray-600 dark:text-gray-300 mb-12 max-w-3xl mx-auto ${isVisible ? 'animate-fade-in-up' : 'opacity-0'}`} style={{ animationDelay: '1s' }}>
            <p className="mb-4">
              I design, develop, and test software applications with <span className="font-semibold text-blue-600 dark:text-blue-400">6 month</span> of experience.
            </p>
            <p>
              Skilled in frontend and backend development and API design with a passion for solving complex problems 
              and building <span className="syntax-highlight px-2 py-1 rounded">scalable solutions</span>.
            </p>
          </div>

          {/* Action Buttons with Hover Effects */}
          <div className={`flex flex-col sm:flex-row gap-4 justify-center mb-12 ${isVisible ? 'animate-fade-in-up' : 'opacity-0'}`} style={{ animationDelay: '1.5s' }}>
            <button 
              onClick={() => scrollToSection('projects')}
              className="group bg-blue-600 dark:bg-blue-500 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 dark:hover:bg-blue-600 transition-all duration-300 hover-glow relative overflow-hidden"
            >
              <span className="relative z-10 flex items-center gap-2">
                <FaCode className="group-hover:rotate-12 transition-transform duration-300" />
                View My Work
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-blue-700 to-blue-600 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></div>
            </button>
            <a 
              href="/resume.pdf" 
              download
              className="group border-2 border-blue-600 dark:border-blue-400 text-blue-600 dark:text-blue-400 px-8 py-3 rounded-lg font-semibold hover:bg-blue-600 dark:hover:bg-blue-500 hover:text-white transition-all duration-300 relative overflow-hidden"
            >
              <span className="relative z-10 flex items-center gap-2">
                <FaTerminal className="group-hover:scale-110 transition-transform duration-300" />
                Download CV
              </span>
              <div className="absolute inset-0 bg-blue-600 dark:bg-blue-500 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-right"></div>
            </a>
          </div>

          {/* Contact Info with Stagger Animation */}
          <div className={`flex flex-wrap justify-center gap-6 text-gray-600 dark:text-gray-300 ${isVisible ? 'animate-fade-in-up' : 'opacity-0'}`} style={{ animationDelay: '2s' }}>
            <a 
              href="mailto:athar9157@gmail.com"
              className="group flex items-center gap-2 hover:text-blue-600 dark:hover:text-blue-400 transition-all duration-300 hover:scale-105"
            >
              <div className="p-2 rounded-full bg-blue-100 dark:bg-blue-900 group-hover:bg-blue-200 dark:group-hover:bg-blue-800 transition-colors duration-300">
                <FaEnvelope className="group-hover:rotate-12 transition-transform duration-300" />
              </div>
              <span className="font-medium">hire.javedali@gmail.com</span>
            </a>
            <a 
              href="tel:+923444352630"
              className="group flex items-center gap-2 hover:text-blue-600 dark:hover:text-blue-400 transition-all duration-300 hover:scale-105"
            >
              <div className="p-2 rounded-full bg-blue-100 dark:bg-blue-900 group-hover:bg-blue-200 dark:group-hover:bg-blue-800 transition-colors duration-300">
                <FaPhone className="group-hover:rotate-12 transition-transform duration-300" />
              </div>
              <span className="font-medium">+92 344 435 2630</span>
            </a>
            <div className="group flex items-center gap-2">
              <div className="p-2 rounded-full bg-blue-100 dark:bg-blue-900 group-hover:bg-blue-200 dark:group-hover:bg-blue-800 transition-colors duration-300">
                <FaMapMarkerAlt className="group-hover:rotate-12 transition-transform duration-300" />
              </div>
              <span className="font-medium">Lahore, Pakistan</span>
            </div>
          </div>

          {/* Social Links with Hover Effects */}
          <div className={`flex justify-center gap-6 mt-8 ${isVisible ? 'animate-fade-in-up' : 'opacity-0'}`} style={{ animationDelay: '2.5s' }}>
            <a 
              href="https://github.com/Javed-Ali-200"
              target="_blank"
              rel="noopener noreferrer"
              className="group text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition-all duration-300 hover:scale-110"
            >
              <div className="p-3 rounded-full bg-gray-100 dark:bg-gray-700 group-hover:bg-blue-100 dark:group-hover:bg-blue-900 transition-colors duration-300">
                <FaGithub size={24} className="group-hover:rotate-12 transition-transform duration-300" />
              </div>
            </a>
            <a 
              href="https://linkedin.com/in/javed-ali-balti/"
              target="_blank"
              rel="noopener noreferrer"
              className="group text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition-all duration-300 hover:scale-110"
            >
              <div className="p-3 rounded-full bg-gray-100 dark:bg-gray-700 group-hover:bg-blue-100 dark:group-hover:bg-blue-900 transition-colors duration-300">
                <FaLinkedin size={24} className="group-hover:rotate-12 transition-transform duration-300" />
              </div>
            </a>
          </div>

          {/* Code Snippet Decoration */}
          <div className={`mt-12 max-w-2xl mx-auto ${isVisible ? 'animate-fade-in-up' : 'opacity-0'}`} style={{ animationDelay: '3s' }}>
            <div className="bg-gray-900 dark:bg-gray-800 rounded-lg p-4 code-glow">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                <span className="text-gray-400 text-sm ml-4">portfolio.js</span>
              </div>
              <div className="text-green-400 font-mono text-sm">
                <div>const developer = {`{`}</div>
                <div className="ml-4">name: <span className="text-blue-400">"Javed Ali"</span>,</div>
                <div className="ml-4">role: <span className="text-blue-400">"Software Engineer"</span>,</div>
                <div className="ml-4">passion: <span className="text-blue-400">"Building amazing things"</span></div>
                <div>{`};`}</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
