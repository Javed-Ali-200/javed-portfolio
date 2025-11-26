import { useState, useEffect } from 'react'
import { FaCode, FaDatabase, FaCloud, FaTools, FaRocket, FaCog, FaTerminal, FaServer, FaBolt } from 'react-icons/fa'
import useIntersectionObserver from '../hooks/useIntersectionObserver'

const Skills = () => {
  const [ref, isVisible] = useIntersectionObserver()
  const [hoveredCategory, setHoveredCategory] = useState(null)
  const [animatedSkills, setAnimatedSkills] = useState({})

  const skillCategories = [
    {
      title: "Backend Development",
      icon: FaServer,
      color: "blue",
      skills: [
        "JavaScript", "TypeScript", "Node.js", "NestJS", "Express.js", 
        "Python (Basics)", "RESTful APIs", "GraphQL", "Microservices (Basics)"
      ]
    },
    {
      title: "Frontend Development", 
      icon: FaCode,
      color: "green",
      skills: [
        "React.js", "Next.js", "HTML5", "CSS3", "JavaScript", 
        "TypeScript", "Responsive Design", "Bootstrap"
      ]
    },
    {
      title: "Database & Storage",
      icon: FaDatabase,
      color: "purple",
      skills: [
        "PostgreSQL", "MongoDB", "MariaDB", "SQL", "Redis", 
        "Sequelize", "Prisma", "AWS RDS", "Azure Blob Storage"
      ]
    },
    {
      title: "Cloud & DevOps",
      icon: FaCloud,
      color: "indigo",
      skills: [
        "AWS (S3, EC2, RDS, SES)", "Azure (Blob Storage)", "Docker (Basics)", 
        "DigitalOcean", "Git", "GitHub", "GitLab"
      ]
    },
    {
      title: "APIs & Integrations",
      icon: FaBolt,
      color: "yellow",
      skills: [
        "OpenAI", "Replicate", "SendGrid", "Twilio", "Taqniyat", 
        "OneSignal", "Beekeeper", "Payment Integration (Moyasar)"
      ]
    },
    {
      title: "Development Tools",
      icon: FaTools,
      color: "red",
      skills: [
        "JWT", "OAuth", "WebSockets", "Socket.io", "Swagger", 
        "Postman", "Jira", "Passport", "Throttler"
      ]
    }
  ]

  const additionalSkills = [
    {
      title: "Problem Solving",
      icon: FaCog,
      description: "Strong analytical skills with experience in debugging complex issues and optimizing application performance.",
      color: "blue"
    },
    {
      title: "Team Collaboration",
      icon: FaRocket,
      description: "Experienced in working with cross-functional teams using Agile methodology and code reviews.",
      color: "green"
    },
    {
      title: "API Design",
      icon: FaTerminal,
      description: "Expertise in designing RESTful APIs, implementing authentication, and ensuring security best practices.",
      color: "purple"
    },
    {
      title: "Performance Optimization",
      icon: FaBolt,
      description: "Focus on writing clean, efficient code and optimizing applications for better performance and scalability.",
      color: "indigo"
    }
  ]

  useEffect(() => {
    if (isVisible) {
      skillCategories.forEach((category, index) => {
        setTimeout(() => {
          setAnimatedSkills(prev => ({ ...prev, [index]: true }))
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
        skill: 'bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200'
      },
      green: {
        bg: isHovered ? 'bg-green-100 dark:bg-green-900' : 'bg-green-50 dark:bg-green-900',
        text: 'text-green-600 dark:text-green-400',
        border: 'border-green-200 dark:border-green-700',
        skill: 'bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200'
      },
      purple: {
        bg: isHovered ? 'bg-purple-100 dark:bg-purple-900' : 'bg-purple-50 dark:bg-purple-900',
        text: 'text-purple-600 dark:text-purple-400',
        border: 'border-purple-200 dark:border-purple-700',
        skill: 'bg-purple-100 dark:bg-purple-900 text-purple-800 dark:text-purple-200'
      },
      indigo: {
        bg: isHovered ? 'bg-indigo-100 dark:bg-indigo-900' : 'bg-indigo-50 dark:bg-indigo-900',
        text: 'text-indigo-600 dark:text-indigo-400',
        border: 'border-indigo-200 dark:border-indigo-700',
        skill: 'bg-indigo-100 dark:bg-indigo-900 text-indigo-800 dark:text-indigo-200'
      },
      yellow: {
        bg: isHovered ? 'bg-yellow-100 dark:bg-yellow-900' : 'bg-yellow-50 dark:bg-yellow-900',
        text: 'text-yellow-600 dark:text-yellow-400',
        border: 'border-yellow-200 dark:border-yellow-700',
        skill: 'bg-yellow-100 dark:bg-yellow-900 text-yellow-800 dark:text-yellow-200'
      },
      red: {
        bg: isHovered ? 'bg-red-100 dark:bg-red-900' : 'bg-red-50 dark:bg-red-900',
        text: 'text-red-600 dark:text-red-400',
        border: 'border-red-200 dark:border-red-700',
        skill: 'bg-red-100 dark:bg-red-900 text-red-800 dark:text-red-200'
      }
    }
    return colorMap[color] || colorMap.blue
  }

  return (
    <section id="skills" className="py-20 bg-gray-50 dark:bg-gray-900 transition-colors relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5 dark:opacity-10">
        <div className="absolute top-20 left-10 text-4xl font-mono text-blue-600 dark:text-blue-400 floating-particle">
          &lt;skills&gt;
        </div>
        <div className="absolute top-40 right-20 text-3xl font-mono text-green-600 dark:text-green-400 floating-particle" style={{ animationDelay: '2s' }}>
          { }
        </div>
        <div className="absolute bottom-20 left-20 text-5xl font-mono text-purple-600 dark:text-purple-400 floating-particle" style={{ animationDelay: '4s' }}>
          function()
        </div>
        <div className="absolute bottom-40 right-10 text-2xl font-mono text-indigo-600 dark:text-indigo-400 floating-particle" style={{ animationDelay: '6s' }}>
          return skills;
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16" ref={ref}>
          <h2 className={`text-4xl font-bold text-gray-900 dark:text-white mb-4 ${isVisible ? 'animate-fade-in-down' : 'opacity-0'}`}>
            Skills & <span className="gradient-text">Expertise</span>
          </h2>
          <p className={`text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto ${isVisible ? 'animate-fade-in-up' : 'opacity-0'}`} style={{ animationDelay: '0.3s' }}>
            Technologies and tools I work with to build exceptional software solutions
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillCategories.map((category, index) => {
            const colors = getColorClasses(category.color, hoveredCategory === index)
            const isAnimated = animatedSkills[index]
            
            return (
              <div 
                key={index} 
                className={`bg-white dark:bg-gray-800 rounded-lg p-6 shadow-md hover:shadow-xl transition-all duration-500 card-hover border-2 ${colors.border} ${isAnimated ? 'animate-fade-in-up' : 'opacity-0'}`}
                style={{ animationDelay: `${index * 0.2}s` }}
                onMouseEnter={() => setHoveredCategory(index)}
                onMouseLeave={() => setHoveredCategory(null)}
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className={`p-3 rounded-full ${colors.bg} ${colors.text} group-hover:scale-110 transition-transform duration-300`}>
                    <category.icon className="text-xl" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white">{category.title}</h3>
                </div>
                
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill, skillIndex) => (
                    <span 
                      key={skillIndex}
                      className={`px-3 py-1 ${colors.skill} text-sm rounded-full hover:scale-105 transition-all duration-300 hover:shadow-md`}
                      style={{ 
                        animationDelay: `${(index * 0.2) + (skillIndex * 0.05)}s`,
                        animation: isAnimated ? 'fadeInUp 0.6s ease-out forwards' : 'none',
                        opacity: isAnimated ? 1 : 0
                      }}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            )
          })}
        </div>

        {/* Additional Skills */}
        <div className={`mt-16 bg-white dark:bg-gray-800 rounded-lg p-8 shadow-md ${isVisible ? 'animate-fade-in-up' : 'opacity-0'}`} style={{ animationDelay: '1.5s' }}>
          <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-8 text-center flex items-center justify-center gap-3">
            <FaRocket className="text-blue-600 dark:text-blue-400" />
            Additional Skills
          </h3>
          <div className="grid md:grid-cols-2 gap-8">
            {additionalSkills.map((skill, index) => {
              const colors = getColorClasses(skill.color)
              return (
                <div 
                  key={index}
                  className={`p-6 rounded-lg ${colors.bg} hover:scale-105 transition-all duration-300 hover:shadow-lg ${isVisible ? 'animate-fade-in-up' : 'opacity-0'}`}
                  style={{ animationDelay: `${1.8 + (index * 0.2)}s` }}
                >
                  <div className="flex items-center gap-3 mb-4">
                    <div className={`p-3 rounded-full ${colors.bg} ${colors.text} hover:rotate-12 transition-transform duration-300`}>
                      <skill.icon className="text-xl" />
                    </div>
                    <h4 className="text-lg font-semibold text-gray-800 dark:text-gray-200">{skill.title}</h4>
                  </div>
                  <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                    {skill.description}
                  </p>
                </div>
              )
            })}
          </div>
        </div>

        {/* Skills Progress Visualization */}
        <div className={`mt-16 bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-gray-700 dark:to-gray-600 rounded-lg p-8 ${isVisible ? 'animate-fade-in-up' : 'opacity-0'}`} style={{ animationDelay: '2.5s' }}>
          <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-8 text-center flex items-center justify-center gap-3">
            <FaCode className="text-blue-600 dark:text-blue-400" />
            Skill Proficiency
          </h3>
          <div className="grid md:grid-cols-2 gap-6">
            {[{ skill: 'frontend Development', level: 90, color: 'blue' },
              { skill: 'Backend Development', level: 90, color: 'blue' },
              { skill: 'Database Design', level: 85, color: 'green' },
              { skill: 'API Development', level: 88, color: 'purple' },
            
            ].map((item, index) => (
              <div key={index} className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="font-medium text-gray-700 dark:text-gray-300">{item.skill}</span>
                  <span className="text-sm text-gray-500 dark:text-gray-400">{item.level}%</span>
                </div>
                <div className="w-full bg-gray-200 dark:bg-gray-600 rounded-full h-2">
                  <div 
                    className={`bg-${item.color}-600 dark:bg-${item.color}-400 h-2 rounded-full progress-animation`}
                    style={{ 
                      '--progress-width': `${item.level}%`,
                      animationDelay: `${3 + (index * 0.2)}s`
                    }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Skills
