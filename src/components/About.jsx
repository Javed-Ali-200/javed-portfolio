import { useState, useEffect } from 'react'
import { FaCode, FaRocket, FaLightbulb, FaHeart, FaTerminal, FaDatabase, FaServer } from 'react-icons/fa'
import ProfileImage from './ProfileImage'
import useIntersectionObserver from '../hooks/useIntersectionObserver'

const About = () => {
  const [ref, isVisible] = useIntersectionObserver()
  const [statsVisible, setStatsVisible] = useState(false)
  const [animatedStats, setAnimatedStats] = useState({ experience: 0, projects: 0, companies: 0 })

  useEffect(() => {
    if (isVisible) {
      const timer = setTimeout(() => setStatsVisible(true), 500)
      return () => clearTimeout(timer)
    }
  }, [isVisible])

  useEffect(() => {
    if (statsVisible) {
      const animateValue = (key, target, duration = 2000) => {
        let start = 0
        const increment = target / (duration / 16)
        const timer = setInterval(() => {
          start += increment
          if (start >= target) {
            setAnimatedStats(prev => ({ ...prev, [key]: target }))
            clearInterval(timer)
          } else {
            setAnimatedStats(prev => ({ ...prev, [key]: Math.floor(start) }))
          }
        }, 16)
      }

      animateValue('experience', 1)
      animateValue('projects', 5)
      animateValue('companies', 1)
    }
  }, [statsVisible])

  const codeSnippets = [
    { icon: FaCode, text: "const passion = 'coding';", delay: 0 },
    { icon: FaRocket, text: "launchProject();", delay: 0.5 },
    { icon: FaLightbulb, text: "innovate();", delay: 1 },
    { icon: FaHeart, text: "love.whatIDo();", delay: 1.5 }
  ]

  return (
    <section id="about" className="py-20 bg-white dark:bg-gray-800 transition-colors relative overflow-hidden">
      {/* Background Code Pattern */}
      <div className="absolute inset-0 opacity-5 dark:opacity-10">
        <div className="absolute top-20 left-10 text-6xl font-mono text-blue-600 dark:text-blue-400 floating-particle">
          { }
        </div>
        <div className="absolute top-40 right-20 text-4xl font-mono text-blue-600 dark:text-blue-400 floating-particle" style={{ animationDelay: '2s' }}>
          &lt;/&gt;
        </div>
        <div className="absolute bottom-20 left-20 text-5xl font-mono text-blue-600 dark:text-blue-400 floating-particle" style={{ animationDelay: '4s' }}>
          function()
        </div>
        <div className="absolute bottom-40 right-10 text-3xl font-mono text-blue-600 dark:text-blue-400 floating-particle" style={{ animationDelay: '6s' }}>
          return true;
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16" ref={ref}>
          <h2 className={`text-4xl font-bold text-gray-900 dark:text-white mb-4 ${isVisible ? 'animate-fade-in-down' : 'opacity-0'}`}>
            About <span className="gradient-text">Me</span>
          </h2>
          <p className={`text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto ${isVisible ? 'animate-fade-in-up' : 'opacity-0'}`} style={{ animationDelay: '0.3s' }}>
            Innovative developer dedicated to crafting seamless digital experiences that inspire and empower users
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Profile Image and Stats */}
          <div className={`text-center lg:text-left ${isVisible ? 'animate-fade-in-left' : 'opacity-0'}`} style={{ animationDelay: '0.6s' }}>
            <div className="relative">
              <ProfileImage />
              {/* Floating Code Icons */}
              <div className="absolute -top-4 -right-4 w-8 h-8 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center code-glow">
                <FaCode className="text-blue-600 dark:text-blue-400 text-sm" />
              </div>
              <div className="absolute -bottom-2 -left-2 w-6 h-6 bg-green-100 dark:bg-green-900 rounded-full flex items-center justify-center pulse-glow">
                <FaTerminal className="text-green-600 dark:text-green-400 text-xs" />
              </div>
            </div>
            
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2 mt-6">Javed Ali</h3>
            <p className="text-xl text-gray-600 dark:text-gray-300 mb-8 flex items-center justify-center lg:justify-start gap-2">
              <FaServer className="text-blue-600 dark:text-blue-400" />
              Full Stack Developer
            </p>
            
            <div className="grid grid-cols-3 gap-6 mb-8">
              <div className="text-center group">
                <div className="text-3xl font-bold text-blue-600 dark:text-blue-400 mb-1 group-hover:scale-110 transition-transform duration-300">
                  {animatedStats.experience > 0 ? `${animatedStats.experience}+` : '0+'}
                </div>
                <div className="text-gray-600 dark:text-gray-300 text-sm">Years Experience</div>
                <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-1 mt-2">
                  <div 
                    className="bg-blue-600 dark:bg-blue-400 h-1 rounded-full progress-animation"
                    style={{ '--progress-width': '75%' }}
                  ></div>
                </div>
              </div>
              <div className="text-center group">
                <div className="text-3xl font-bold text-blue-600 dark:text-blue-400 mb-1 group-hover:scale-110 transition-transform duration-300">
                  {animatedStats.projects}+
                </div>
                <div className="text-gray-600 dark:text-gray-300 text-sm">Projects Delivered</div>
                <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-1 mt-2">
                  <div 
                    className="bg-green-600 dark:bg-green-400 h-1 rounded-full progress-animation"
                    style={{ '--progress-width': '100%' }}
                  ></div>
                </div>
              </div>
              <div className="text-center group">
                <div className="text-3xl font-bold text-blue-600 dark:text-blue-400 mb-1 group-hover:scale-110 transition-transform duration-300">
                  {animatedStats.companies}+
                </div>
                <div className="text-gray-600 dark:text-gray-300 text-sm">Companies Worked</div>
                <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-1 mt-2">
                  <div 
                    className="bg-purple-600 dark:bg-purple-400 h-1 rounded-full progress-animation"
                    style={{ '--progress-width': '83%' }}
                  ></div>
                </div>
              </div>
            </div>

            {/* Code Snippets */}
            <div className="space-y-3">
              {codeSnippets.map((snippet, index) => (
                <div 
                  key={index}
                  className={`flex items-center gap-3 p-3 bg-gray-50 dark:bg-gray-700 rounded-lg hover:bg-blue-50 dark:hover:bg-blue-900 transition-all duration-300 hover:scale-105 ${isVisible ? 'animate-fade-in-left' : 'opacity-0'}`}
                  style={{ animationDelay: `${0.9 + snippet.delay}s` }}
                >
                  <snippet.icon className="text-blue-600 dark:text-blue-400 text-lg" />
                  <code className="text-gray-700 dark:text-gray-300 font-mono text-sm">
                    {snippet.text}
                  </code>
                </div>
              ))}
            </div>
          </div>

          {/* Story */}
          <div className={`${isVisible ? 'animate-fade-in-right' : 'opacity-0'}`} style={{ animationDelay: '0.9s' }}>
            <h4 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 flex items-center gap-3">
              <FaDatabase className="text-blue-600 dark:text-blue-400" />
              My Story
            </h4>
            <div className="space-y-6 text-gray-600 dark:text-gray-300 leading-relaxed">
              <div className={`p-4 bg-gray-50 dark:bg-gray-700 rounded-lg hover:bg-blue-50 dark:hover:bg-blue-900 transition-all duration-300 hover:scale-105 ${isVisible ? 'animate-fade-in-up' : 'opacity-0'}`} style={{ animationDelay: '1.2s' }}>
                <p>
                  I am a dedicated <span className="font-semibold text-blue-600 dark:text-blue-400">Software Engineer</span> driven by the belief that impactful software can transform everyday lives. 
                  What started as a simple curiosity about how applications function soon grew into a genuine passion for 
                  building seamless digital experiences that create real value.
                </p>
              </div>
              
              <div className={`p-4 bg-gray-50 dark:bg-gray-700 rounded-lg hover:bg-green-50 dark:hover:bg-green-900 transition-all duration-300 hover:scale-105 ${isVisible ? 'animate-fade-in-up' : 'opacity-0'}`} style={{ animationDelay: '1.5s' }}>
                <p>
                  Throughout my journey, I've worked on a variety of projects that taught me the significance of <span className="syntax-highlight px-2 py-1 rounded">maintainable code</span>, 
                  intuitive design, and scalable systems. Whether it was developing backend APIs for startups or architecting 
                  solutions for larger enterprises, each experience has refined my perspective as a developer.
                </p>
              </div>
              
              <div className={`p-4 bg-gray-50 dark:bg-gray-700 rounded-lg hover:bg-purple-50 dark:hover:bg-purple-900 transition-all duration-300 hover:scale-105 ${isVisible ? 'animate-fade-in-up' : 'opacity-0'}`} style={{ animationDelay: '1.8s' }}>
                <p>
                  Beyond coding, I love diving into new technologies, contributing to open-source projects, and sharing ideas 
                  with fellow developers. <span className="font-semibold text-purple-600 dark:text-purple-400">Curiosity</span> drives me to keep learning and adapting, ensuring I stay ahead of trends 
                  and create solutions that truly make an impact.
                </p>
              </div>
            </div>

            {/* Skills Preview */}
            <div className={`mt-8 p-6 bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-gray-700 dark:to-gray-600 rounded-lg ${isVisible ? 'animate-fade-in-up' : 'opacity-0'}`} style={{ animationDelay: '2.1s' }}>
              <h5 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-4 flex items-center gap-2">
                <FaRocket className="text-blue-600 dark:text-blue-400" />
                Current Focus
              </h5>
              <div className="flex flex-wrap gap-2">
                {['Frontend Development','Backend Development', 'API Design', 'Database Optimization', 'Cloud Architecture'].map((skill, index) => (
                  <span 
                    key={index}
                    className="px-3 py-1 bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 text-sm rounded-full hover:bg-blue-200 dark:hover:bg-blue-800 transition-colors duration-300"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
