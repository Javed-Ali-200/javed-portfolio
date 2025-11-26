import { useState, useEffect } from 'react'
import { FaGraduationCap, FaBook, FaCode, FaRocket, FaLightbulb, FaGlobe, FaCalendarAlt, FaUniversity, FaAward, FaTrophy } from 'react-icons/fa'
import useIntersectionObserver from '../hooks/useIntersectionObserver'

const Education = () => {
  const [ref, isVisible] = useIntersectionObserver()
  const [animatedEducation, setAnimatedEducation] = useState(false)

  const education = [
    {
      degree: "Bachelor of Science in Computer Science",
      institution: "NFC IET Multan",
      duration: "2021 – 2025",
      description: "CGPA: 3.51/4.0",
      achievements: [
        "Strong foundation in computer science principles",
        "Experience with modern full-stack development",
        "Proficient in database systems and design",
        "Hands-on project development experience"
      ],
      icon: FaGraduationCap,
      color: "blue"
    }
  ]

  const learningAreas = [
    { icon: FaBook, title: "Online Courses", description: "Continuously updating skills through online platforms and courses", color: "blue" },
    { icon: FaCode, title: "Hands-on Practice", description: "Building projects and experimenting with new technologies", color: "green" },
    { icon: FaGlobe, title: "Industry Trends", description: "Staying updated with latest technologies and industry best practices", color: "purple" }
  ]

  useEffect(() => {
    if (isVisible) {
      setTimeout(() => setAnimatedEducation(true), 500)
    }
  }, [isVisible])

  return (
    <section id="education" className="py-20 bg-white dark:bg-gray-800 transition-colors relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5 dark:opacity-10">
        <div className="absolute top-20 left-10 text-4xl font-mono text-blue-600 dark:text-blue-400 floating-particle">
          &lt;education&gt;
        </div>
        <div className="absolute top-40 right-20 text-3xl font-mono text-green-600 dark:text-green-400 floating-particle" style={{ animationDelay: '2s' }}>
          { }
        </div>
        <div className="absolute bottom-20 left-20 text-5xl font-mono text-purple-600 dark:text-purple-400 floating-particle" style={{ animationDelay: '4s' }}>
          function()
        </div>
        <div className="absolute bottom-40 right-10 text-2xl font-mono text-indigo-600 dark:text-indigo-400 floating-particle" style={{ animationDelay: '6s' }}>
          return knowledge;
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16" ref={ref}>
          <h2 className={`text-4xl font-bold text-gray-900 dark:text-white mb-4 ${isVisible ? 'animate-fade-in-down' : 'opacity-0'}`}>
            <span className="gradient-text">Education</span> & Learning
          </h2>
          <p className={`text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto ${isVisible ? 'animate-fade-in-up' : 'opacity-0'}`} style={{ animationDelay: '0.3s' }}>
            My academic background and continuous learning journey
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          {education.map((edu, index) => (
            <div key={index} className={`bg-gray-50 dark:bg-gray-700 rounded-lg p-8 shadow-md hover:shadow-xl transition-all duration-500 card-hover ${isVisible ? 'animate-fade-in-up' : 'opacity-0'}`} style={{ animationDelay: '0.6s' }}>
              <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6">
                <div className="flex items-center gap-4">
                  <div className="p-4 bg-blue-100 dark:bg-blue-900 rounded-full">
                    <edu.icon className="text-2xl text-blue-600 dark:text-blue-400" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">{edu.degree}</h3>
                    <p className="text-xl text-blue-600 dark:text-blue-400 font-semibold flex items-center gap-2">
                      <FaUniversity className="text-lg" />
                      {edu.institution}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2 text-gray-500 dark:text-gray-400 font-medium mt-2 md:mt-0">
                  <FaCalendarAlt className="text-sm" />
                  <span>{edu.duration}</span>
                </div>
              </div>
              
              <p className="text-gray-600 dark:text-gray-300 mb-6 leading-relaxed">
                {edu.description}
              </p>
              
              <div>
                <h4 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-4 flex items-center gap-2">
                  <FaAward className="text-blue-600 dark:text-blue-400" />
                  Key Learning Areas:
                </h4>
                <div className="grid md:grid-cols-2 gap-3">
                  {edu.achievements.map((achievement, achievementIndex) => (
                    <div 
                      key={achievementIndex} 
                      className={`flex items-center p-3 bg-white dark:bg-gray-800 rounded-lg hover:bg-blue-50 dark:hover:bg-blue-900 transition-all duration-300 hover:scale-105 ${animatedEducation ? 'animate-fade-in-up' : 'opacity-0'}`}
                      style={{ animationDelay: `${0.9 + (achievementIndex * 0.1)}s` }}
                    >
                      <div className="w-2 h-2 bg-blue-500 dark:bg-blue-400 rounded-full mr-3"></div>
                      <span className="text-gray-600 dark:text-gray-300">{achievement}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Continuous Learning Section */}
        <div className={`mt-16 bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-gray-700 dark:to-gray-600 rounded-lg p-8 ${isVisible ? 'animate-fade-in-up' : 'opacity-0'}`} style={{ animationDelay: '1.2s' }}>
          <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-8 text-center flex items-center justify-center gap-3">
            <FaLightbulb className="text-yellow-600 dark:text-yellow-400" />
            Continuous Learning
          </h3>
          <div className="grid md:grid-cols-3 gap-6">
            {learningAreas.map((area, index) => (
              <div 
                key={index}
                className={`text-center p-6 bg-white dark:bg-gray-800 rounded-lg shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105 ${isVisible ? 'animate-fade-in-up' : 'opacity-0'}`}
                style={{ animationDelay: `${1.5 + (index * 0.2)}s` }}
              >
                <div className={`w-16 h-16 bg-${area.color}-100 dark:bg-${area.color}-900 rounded-full flex items-center justify-center mx-auto mb-4 hover:rotate-12 transition-transform duration-300`}>
                  <area.icon className={`text-2xl text-${area.color}-600 dark:text-${area.color}-400`} />
                </div>
                <h4 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-2">{area.title}</h4>
                <p className="text-gray-600 dark:text-gray-300 text-sm">
                  {area.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Learning Stats */}
        <div className={`mt-16 grid grid-cols-2 md:grid-cols-4 gap-6 ${isVisible ? 'animate-fade-in-up' : 'opacity-0'}`} style={{ animationDelay: '2.1s' }}>
          {[
            { icon: FaBook, label: "Courses Completed", value: "15+", color: "blue" },
            { icon: FaCode, label: "Projects Built", value: "25+", color: "green" },
            { icon: FaTrophy, label: "Certifications", value: "8+", color: "purple" },
            { icon: FaRocket, label: "Years Learning", value: "4+", color: "indigo" }
          ].map((stat, index) => (
            <div key={index} className="text-center p-4 bg-white dark:bg-gray-700 rounded-lg shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105">
              <div className={`w-12 h-12 mx-auto mb-3 rounded-full bg-${stat.color}-100 dark:bg-${stat.color}-900 flex items-center justify-center`}>
                <stat.icon className={`text-xl text-${stat.color}-600 dark:text-${stat.color}-400`} />
              </div>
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

export default Education
