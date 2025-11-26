import { useState, useEffect } from 'react'
import {
  FaBriefcase,
  FaMapMarkerAlt,
  FaCalendarAlt,
  FaRocket,
  FaCode,
  FaDatabase,
  FaCloud,
  FaTerminal,
  FaBuilding,
  FaGraduationCap,
  FaUsers,
  FaShoppingCart
} from 'react-icons/fa'
import useIntersectionObserver from '../hooks/useIntersectionObserver'

const Experience = () => {
  const [ref, isVisible] = useIntersectionObserver()
  const [hoveredExperience, setHoveredExperience] = useState(null)
  const [animatedExperiences, setAnimatedExperiences] = useState({})

  const experiences = [
    {
      company: "DevCave",
      position: "Associate Software Engineer ",
      location: "Lahore, Pakistan",
      duration: "July 2025 – Present",
      icon: FaRocket,
      color: "indigo",
      projects: [
        {
          name: "Human Resource Management System (HRMS)",
          description: "Built an enterprise-level HR system automating attendance tracking, payroll processing, and leave management for 50+ employees.",
          stack: ["Next.js", "Node.js", "Prisma ORM", "PostgreSQL", "Nodemailer"],
          icon: FaUsers
        },
        {
          name: "Cross-Border Shopping Browser Extension",
          description: "Created a browser extension integrating with Amazon and Zalando using Plasmo framework, enabling international shipping to unsupported regions.",
          stack: ["Plasmo Framework", "Next.js", "Node.js", "Chrome Extensions API"],
          icon: FaShoppingCart
        }
      ]
    },
    {
      company: "K2 Peak Technologies",
      position: "Frontend Developer",
      location: "Rawalpindi, Pakistan",
      duration: "April 2023 – August 2023",
      icon: FaBuilding,
      color: "yellow",
      projects: [
        {
          name: "Various Frontend Projects",
          description:
            "Built responsive and interactive user interfaces using JavaScript, React, HTML5, CSS, and Bootstrap. Worked closely with senior developers to ensure smooth UX and UI consistency.",
          stack: [
            "JavaScript",
            "React",
            "HTML5",
            "CSS",
            "Bootstrap",
            "Meta Sign-Up Clone",
            "NTS Registration Clone",
            "Tourist Guide Website"
          ],
          icon: FaCode
        }
      ]
    }
  ]

  useEffect(() => {
    if (isVisible) {
      experiences.forEach((_, index) => {
        setTimeout(() => {
          setAnimatedExperiences(prev => ({ ...prev, [index]: true }))
        }, index * 200)
      })
    }
  }, [isVisible])

  const getColorClasses = (color, isHovered = false) => {
    const colorMap = {
      blue: {
        bg: isHovered ? 'bg-blue-100 dark:bg-blue-900' : 'bg-blue-50 dark:bg-blue-900',
        text: 'text-blue-600 dark:text-blue-400',
        border: 'border-blue-200 dark:border-blue-700',
        project: 'border-blue-200 dark:border-blue-600',
        tech: 'bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200'
      },
      green: {
        bg: isHovered ? 'bg-green-100 dark:bg-green-900' : 'bg-green-50 dark:bg-green-900',
        text: 'text-green-600 dark:text-green-400',
        border: 'border-green-200 dark:border-green-700',
        project: 'border-green-200 dark:border-green-600',
        tech: 'bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200'
      },
      purple: {
        bg: isHovered ? 'bg-purple-100 dark:bg-purple-900' : 'bg-purple-50 dark:bg-purple-900',
        text: 'text-purple-600 dark:text-purple-400',
        border: 'border-purple-200 dark:border-purple-700',
        project: 'border-purple-200 dark:border-purple-600',
        tech: 'bg-purple-100 dark:bg-purple-900 text-purple-800 dark:text-purple-200'
      },
      indigo: {
        bg: isHovered ? 'bg-indigo-100 dark:bg-indigo-900' : 'bg-indigo-50 dark:bg-indigo-900',
        text: 'text-indigo-600 dark:text-indigo-400',
        border: 'border-indigo-200 dark:border-indigo-700',
        project: 'border-indigo-200 dark:border-indigo-600',
        tech: 'bg-indigo-100 dark:bg-indigo-900 text-indigo-800 dark:text-indigo-200'
      },
      yellow: {
        bg: isHovered ? 'bg-yellow-100 dark:bg-yellow-900' : 'bg-yellow-50 dark:bg-yellow-900',
        text: 'text-yellow-600 dark:text-yellow-400',
        border: 'border-yellow-200 dark:border-yellow-700',
        project: 'border-yellow-200 dark:border-yellow-600',
        tech: 'bg-yellow-100 dark:bg-yellow-900 text-yellow-800 dark:text-yellow-200'
      }
    }
    return colorMap[color] || colorMap.blue
  }

  return (
    <section
      id="experience"
      className="py-20 bg-gray-50 dark:bg-gray-900 transition-colors relative overflow-hidden"
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5 dark:opacity-10">
        <div className="absolute top-20 left-10 text-4xl font-mono text-blue-600 dark:text-blue-400 floating-particle">
          &lt;experience&gt;
        </div>
        <div
          className="absolute top-40 right-20 text-3xl font-mono text-green-600 dark:text-green-400 floating-particle"
          style={{ animationDelay: '2s' }}
        >
          { }
        </div>
        <div
          className="absolute bottom-20 left-20 text-5xl font-mono text-purple-600 dark:text-purple-400 floating-particle"
          style={{ animationDelay: '4s' }}
        >
          function()
        </div>
        <div
          className="absolute bottom-40 right-10 text-2xl font-mono text-indigo-600 dark:text-indigo-400 floating-particle"
          style={{ animationDelay: '6s' }}
        >
          return career;
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16" ref={ref}>
          <h2
            className={`text-4xl font-bold text-gray-900 dark:text-white mb-4 ${
              isVisible ? 'animate-fade-in-down' : 'opacity-0'
            }`}
          >
            Professional <span className="gradient-text">Experience</span>
          </h2>
          <p
            className={`text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto ${
              isVisible ? 'animate-fade-in-up' : 'opacity-0'
            }`}
            style={{ animationDelay: '0.3s' }}
          >
            My journey in the tech industry building scalable software solutions
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {experiences.map((exp, index) => {
            const colors = getColorClasses(exp.color, hoveredExperience === index)
            const isAnimated = animatedExperiences[index]

            return (
              <div
                key={index}
                className={`bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 hover:shadow-xl transition-all duration-500 card-hover border-2 ${colors.border} ${
                  isAnimated ? 'animate-fade-in-up' : 'opacity-0'
                }`}
                style={{ animationDelay: `${index * 0.2}s` }}
                onMouseEnter={() => setHoveredExperience(index)}
                onMouseLeave={() => setHoveredExperience(null)}
              >
                {/* Company Header */}
                <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6">
                  <div className="flex items-center gap-4">
                    <div
                      className={`p-3 rounded-full ${colors.bg} ${colors.text} group-hover:scale-110 transition-transform duration-300`}
                    >
                      <exp.icon className="text-xl" />
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold text-gray-900 dark:text-white">
                        {exp.position}
                      </h3>
                      <p className={`text-xl ${colors.text} font-semibold`}>
                        {exp.company}
                      </p>
                      <div className="flex items-center gap-2 text-gray-600 dark:text-gray-300 mt-1">
                        <FaMapMarkerAlt className="text-sm" />
                        <span className="text-sm">{exp.location}</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 text-gray-500 dark:text-gray-400 font-medium mt-2 md:mt-0">
                    <FaCalendarAlt className="text-sm" />
                    <span className="text-sm">{exp.duration}</span>
                  </div>
                </div>

                {/* Projects */}
                <div className="space-y-6">
                  {exp.projects.map((project, projectIndex) => (
                    <div
                      key={projectIndex}
                      className={`border-l-4 ${colors.project} pl-4 hover:bg-gray-50 dark:hover:bg-gray-700 p-3 rounded-r-lg transition-all duration-300 hover:scale-105`}
                    >
                      <div className="flex items-center gap-2 mb-2">
                        <project.icon className={`text-sm ${colors.text}`} />
                        <h4 className="text-lg font-semibold text-gray-800 dark:text-gray-200">
                          {project.name}
                        </h4>
                      </div>
                      <p className="text-gray-600 dark:text-gray-300 mb-3 text-sm leading-relaxed">
                        {project.description}
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {project.stack.map((tech, techIndex) => (
                          <span
                            key={techIndex}
                            className={`px-2 py-1 ${colors.tech} text-xs rounded-full hover:scale-105 transition-all duration-300`}
                            style={{
                              animationDelay: `${index * 0.2 + projectIndex * 0.1 + techIndex * 0.02
                                }s`,
                              animation: isAnimated
                                ? 'fadeInUp 0.6s ease-out forwards'
                                : 'none',
                              opacity: isAnimated ? 1 : 0
                            }}
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )
          })}
        </div>

        {/* Career Timeline */}
        <div
          className={`mt-16 bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-gray-700 dark:to-gray-600 rounded-lg p-8 ${
            isVisible ? 'animate-fade-in-up' : 'opacity-0'
          }`}
          style={{ animationDelay: '1.5s' }}
        >
          <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-8 text-center flex items-center justify-center gap-3">
            <FaBriefcase className="text-blue-600 dark:text-blue-400" />
            Career Timeline
          </h3>
          <div className="relative">
            <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-blue-200 dark:bg-blue-700 rounded-full"></div>
            {experiences.map((exp, index) => {
              const timelineColors = getColorClasses(exp.color)

              return (
                <div
                  key={index}
                  className={`relative flex items-center mb-8 ${
                    index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'
                  }`}
                >
                  <div
                    className={`w-4 h-4 rounded-full ${timelineColors.bg} border-4 border-white dark:border-gray-800 absolute left-1/2 transform -translate-x-1/2 z-10`}
                  ></div>
                  <div
                    className={`w-1/2 ${
                      index % 2 === 0 ? 'pr-8 text-right' : 'pl-8 text-left'
                    }`}
                  >
                    <div className="bg-white dark:bg-gray-800 rounded-lg p-4 shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105">
                      <h4 className="font-bold text-gray-900 dark:text-white">
                        {exp.position}
                      </h4>
                      <p className={`${timelineColors.text} font-semibold`}>
                        {exp.company}
                      </p>
                      <p className="text-gray-600 dark:text-gray-300 text-sm">
                        {exp.duration}
                      </p>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Experience
