import { useState, useEffect } from 'react'
import { FaCode, FaRocket, FaHeart, FaStar, FaTerminal, FaDatabase, FaCloud, FaBolt } from 'react-icons/fa'
import useIntersectionObserver from '../hooks/useIntersectionObserver'

const AnimationShowcase = () => {
  const [ref, isVisible] = useIntersectionObserver()
  const [activeDemo, setActiveDemo] = useState(0)

  const demos = [
    {
      title: "Typing Animation",
      description: "Simulates code typing with blinking cursor",
      icon: FaCode,
      color: "blue"
    },
    {
      title: "Floating Particles",
      description: "Subtle background animations for depth",
      icon: FaRocket,
      color: "green"
    },
    {
      title: "Hover Effects",
      description: "Interactive elements with smooth transitions",
      icon: FaHeart,
      color: "purple"
    },
    {
      title: "Stagger Animations",
      description: "Sequential element reveals for better UX",
      icon: FaStar,
      color: "indigo"
    },
    {
      title: "Progress Bars",
      description: "Animated skill and progress indicators",
      icon: FaTerminal,
      color: "yellow"
    },
    {
      title: "Code Syntax",
      description: "Programming-themed visual elements",
      icon: FaDatabase,
      color: "red"
    },
    {
      title: "Gradient Text",
      description: "Animated gradient text effects",
      icon: FaCloud,
      color: "pink"
    },
    {
      title: "Scroll Animations",
      description: "Elements animate as they enter viewport",
      icon: FaBolt,
      color: "teal"
    }
  ]

  useEffect(() => {
    if (isVisible) {
      const interval = setInterval(() => {
        setActiveDemo(prev => (prev + 1) % demos.length)
      }, 2000)
      return () => clearInterval(interval)
    }
  }, [isVisible, demos.length])

  return (
    <section className="py-20 bg-gradient-to-br from-gray-50 to-blue-50 dark:from-gray-900 dark:to-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16" ref={ref}>
          <h2 className={`text-4xl font-bold text-gray-900 dark:text-white mb-4 ${isVisible ? 'animate-fade-in-down' : 'opacity-0'}`}>
            Animation <span className="gradient-text">Showcase</span>
          </h2>
          <p className={`text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto ${isVisible ? 'animate-fade-in-up' : 'opacity-0'}`} style={{ animationDelay: '0.3s' }}>
            Experience the power of modern web animations in this programming-themed portfolio
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {demos.map((demo, index) => {
            const isActive = activeDemo === index
            const colors = {
              blue: 'bg-blue-100 dark:bg-blue-900 text-blue-600 dark:text-blue-400',
              green: 'bg-green-100 dark:bg-green-900 text-green-600 dark:text-green-400',
              purple: 'bg-purple-100 dark:bg-purple-900 text-purple-600 dark:text-purple-400',
              indigo: 'bg-indigo-100 dark:bg-indigo-900 text-indigo-600 dark:text-indigo-400',
              yellow: 'bg-yellow-100 dark:bg-yellow-900 text-yellow-600 dark:text-yellow-400',
              red: 'bg-red-100 dark:bg-red-900 text-red-600 dark:text-red-400',
              pink: 'bg-pink-100 dark:bg-pink-900 text-pink-600 dark:text-pink-400',
              teal: 'bg-teal-100 dark:bg-teal-900 text-teal-600 dark:text-teal-400'
            }

            return (
              <div
                key={index}
                className={`p-6 bg-white dark:bg-gray-800 rounded-lg shadow-md transition-all duration-500 hover:shadow-xl cursor-pointer ${
                  isActive ? 'scale-105 ring-2 ring-blue-500' : 'hover:scale-105'
                } ${isVisible ? 'animate-fade-in-up' : 'opacity-0'}`}
                style={{ animationDelay: `${index * 0.1}s` }}
                onClick={() => setActiveDemo(index)}
              >
                <div className={`w-12 h-12 rounded-lg flex items-center justify-center mb-4 ${colors[demo.color]} ${
                  isActive ? 'animate-pulse' : ''
                }`}>
                  <demo.icon className="text-xl" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                  {demo.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-300 text-sm">
                  {demo.description}
                </p>
              </div>
            )
          })}
        </div>

        {/* Live Demo Area */}
        <div className={`mt-16 bg-white dark:bg-gray-800 rounded-lg p-8 shadow-lg ${isVisible ? 'animate-fade-in-up' : 'opacity-0'}`} style={{ animationDelay: '1s' }}>
          <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 text-center">
            Live Demo: {demos[activeDemo]?.title}
          </h3>
          
          <div className="bg-gray-900 dark:bg-gray-700 rounded-lg p-6 code-glow">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-3 h-3 bg-red-500 rounded-full"></div>
              <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
              <div className="w-3 h-3 bg-green-500 rounded-full"></div>
              <span className="text-gray-400 text-sm ml-4">animation-demo.js</span>
            </div>
            
            <div className="text-green-400 font-mono text-sm">
              <div>// {demos[activeDemo]?.description}</div>
              <div className="mt-2">
                <div>const animation = {`{`}</div>
                <div className="ml-4">type: <span className="text-blue-400">"{demos[activeDemo]?.title}"</span>,</div>
                <div className="ml-4">duration: <span className="text-yellow-400">"300ms"</span>,</div>
                <div className="ml-4">easing: <span className="text-purple-400">"cubic-bezier(0.4, 0, 0.2, 1)"</span>,</div>
                <div className="ml-4">performance: <span className="text-green-400">"optimized"</span></div>
                <div>{`};`}</div>
              </div>
              <div className="mt-4 text-yellow-400">
                // ✨ Smooth, accessible, and performant animations
              </div>
            </div>
          </div>
        </div>

        {/* Performance Stats */}
        <div className={`mt-12 grid grid-cols-2 md:grid-cols-4 gap-6 ${isVisible ? 'animate-fade-in-up' : 'opacity-0'}`} style={{ animationDelay: '1.3s' }}>
          {[
            { label: "Animations", value: "50+", color: "blue" },
            { label: "Performance", value: "60fps", color: "green" },
            { label: "Accessibility", value: "100%", color: "purple" },
            { label: "Mobile Ready", value: "✓", color: "indigo" }
          ].map((stat, index) => (
            <div key={index} className="text-center p-4 bg-white dark:bg-gray-800 rounded-lg shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105">
              <div className={`text-2xl font-bold text-${stat.color}-600 dark:text-${stat.color}-400 mb-1`}>
                {stat.value}
              </div>
              <div className="text-gray-600 dark:text-gray-300 text-sm">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default AnimationShowcase
