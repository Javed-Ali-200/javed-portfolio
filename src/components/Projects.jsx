import { useState, useEffect } from 'react'
import { FaExternalLinkAlt, FaGithub, FaRocket, FaCode, FaDatabase, FaCloud, FaTerminal, FaStar, FaEye, FaHeart, FaUsers, FaShoppingCart, FaShoppingBasket, FaPlane } from 'react-icons/fa'
import useIntersectionObserver from '../hooks/useIntersectionObserver'

const Projects = () => {
  const [ref, isVisible] = useIntersectionObserver()
  const [hoveredProject, setHoveredProject] = useState(null)
  const [animatedProjects, setAnimatedProjects] = useState({})

  const projects = [
    {
      title: "MockMentor",
      description: "Developed a full-stack application leveraging Gemini AI to generate contextual interview questions and provide real-time feedback via facial expression analysis. Engineered with Next.js for SSR, enhancing SEO and achieving 40% faster initial load performance.",
      image: "/api/placeholder/400/300",
      technologies: ["React.js", "Next.js", "Node.js", "Express.js", "MongoDB", "Gemini AI", "WebRTC"],
      liveUrl: "https://mock-mentor-sandy.vercel.app/",
      githubUrl: "#",
      featured: true,
      category: "AI Platform",
      icon: FaRocket,
      color: "purple"
    },
    {
      title: "HR Management System",
      description: "Built an enterprise-level HR system automating attendance tracking, payroll processing, and leave management for 50+ employees. Designed interactive dashboards with automated email notifications, reducing manual follow-ups by 60%.",
      image: "/api/placeholder/400/300",
      technologies: ["Next.js", "Node.js", "Prisma ORM", "PostgreSQL", "Nodemailer"],
      liveUrl: "#",
      githubUrl: "#",
      featured: false,
      category: "Enterprise",
      icon: FaUsers,
      color: "blue"
    },
    {
      title: "Shopping Extension",
      description: "Created a browser extension integrating with Amazon and Zalando using Plasmo framework, enabling international shipping to unsupported regions. Implemented proxy checkout system allowing users to purchase products globally.",
      image: "/api/placeholder/400/300",
      technologies: ["Plasmo", "Next.js", "Node.js", "Chrome API"],
      liveUrl: "#",
      githubUrl: "#",
      featured: false,
      category: "Browser Extension",
      icon: FaShoppingCart,
      color: "indigo"
    },
    {
      title: "Grocery Delivery",
      description: "Designed and developed a full-stack MERN e-commerce platform serving 50+ daily users with cart, orders, and inventory management. Implemented JWT-based authentication and role-based access control.",
      image: "/api/placeholder/400/300",
      technologies: ["MongoDB", "Express.js", "React.js", "Node.js", "JWT", "Redux"],
      liveUrl: "#",
      githubUrl: "https://github.com/Javed-Ali-200/MERN-Stack-Ecommerce-Project",
      featured: false,
      category: "E-commerce",
      icon: FaShoppingBasket,
      color: "green"
    },
    {
      title: "Travel Booking",
      description: "Developed a responsive tour booking platform with interactive image galleries and real-time guide availability. Integrated Email.js for automated booking confirmations and customer inquiries.",
      image: "/api/placeholder/400/300",
      technologies: ["React.js", "Tailwind CSS", "Email.js", "Context API"],
      liveUrl: "https://lost-in-the-north.vercel.app/",
      githubUrl: "#",
      featured: false,
      category: "Travel",
      icon: FaPlane,
      color: "blue"
    },
    {
      title: "Bootabazaar",
      description: "Developed an e-commerce web application tailored for plant enthusiasts. A comprehensive platform that allows users to browse, search, and purchase various plants with a user-friendly interface and secure payment processing.",
      image: "/api/placeholder/400/300",
      technologies: ["Nest.js", "React.js", "PostgreSQL", "DigitalOcean", "OneSignal", "Postman", "Passport", "Nodemailer", "UUID", "bcrypt", "JWT"],
      liveUrl: "https://bootabazaar.com",
      githubUrl: "#",
      featured: true,
      category: "E-commerce",
      icon: FaDatabase,
      color: "green"
    },
    {
      title: "Waltzai.com",
      description: "A US-based AI-driven marketing platform that creates and optimizes landing pages using AI. Worked as a backend developer implementing AI integrations and optimizing performance.",
      image: "/api/placeholder/400/300",
      technologies: ["Python", "NestJS", "Jupyter Notebook", "Supabase", "Prisma", "OpenAI", "Replicate", "Redis", "GrapesJS", "NextJS", "Matomo", "Swagger", "AWS"],
      liveUrl: "https://waltzai.com",
      githubUrl: "#",
      featured: false,
      category: "AI Platform",
      icon: FaRocket,
      color: "purple"
    },
    {
      title: "Tradelogiq.com",
      description: "A Canadian-based trading platform for exchange-listed equities. Designed the backend reporting module from scratch with real-time data processing and comprehensive analytics.",
      image: "/api/placeholder/400/300",
      technologies: ["NestJS", "ReactJS", "Cookies", "MariaDB", "Prisma", "Redis", "Socket.io", "SendGrid", "Docker", "Swagger", "AWS", "Azure"],
      liveUrl: "https://tradelogiq.com",
      githubUrl: "#",
      featured: false,
      category: "Trading Platform",
      icon: FaCloud,
      color: "blue"
    },
    {
      title: "Laari.com",
      description: "A Pakistan-based logistics platform that digitizes and streamlines transportation and delivery operations. Contributed as a backend developer implementing real-time tracking and route optimization.",
      image: "/api/placeholder/400/300",
      technologies: ["Node.js", "NestJS", "React.js", "MongoDB", "Twilio", "AWS"],
      liveUrl: "https://laari.com",
      githubUrl: "#",
      featured: false,
      category: "Logistics",
      icon: FaTerminal,
      color: "indigo"
    }
  ]

  useEffect(() => {
    if (isVisible) {
      projects.forEach((_, index) => {
        setTimeout(() => {
          setAnimatedProjects(prev => ({ ...prev, [index]: true }))
        }, index * 300)
      })
    }
  }, [isVisible])

  const getColorClasses = (color, isHovered = false) => {
    const colorMap = {
      green: {
        bg: isHovered ? 'from-green-200 to-green-300 dark:from-green-800 dark:to-green-900' : 'from-green-100 to-green-200 dark:from-green-900 dark:to-green-800',
        text: 'text-green-600 dark:text-green-400',
        border: 'border-green-200 dark:border-green-700',
        button: 'bg-green-600 dark:bg-green-500 hover:bg-green-700 dark:hover:bg-green-600',
        tech: 'bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200'
      },
      purple: {
        bg: isHovered ? 'from-purple-200 to-purple-300 dark:from-purple-800 dark:to-purple-900' : 'from-purple-100 to-purple-200 dark:from-purple-900 dark:to-purple-800',
        text: 'text-purple-600 dark:text-purple-400',
        border: 'border-purple-200 dark:border-purple-700',
        button: 'bg-purple-600 dark:bg-purple-500 hover:bg-purple-700 dark:hover:bg-purple-600',
        tech: 'bg-purple-100 dark:bg-purple-900 text-purple-800 dark:text-purple-200'
      },
      blue: {
        bg: isHovered ? 'from-blue-200 to-blue-300 dark:from-blue-800 dark:to-blue-900' : 'from-blue-100 to-blue-200 dark:from-blue-900 dark:to-blue-800',
        text: 'text-blue-600 dark:text-blue-400',
        border: 'border-blue-200 dark:border-blue-700',
        button: 'bg-blue-600 dark:bg-blue-500 hover:bg-blue-700 dark:hover:bg-blue-600',
        tech: 'bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200'
      },
      indigo: {
        bg: isHovered ? 'from-indigo-200 to-indigo-300 dark:from-indigo-800 dark:to-indigo-900' : 'from-indigo-100 to-indigo-200 dark:from-indigo-900 dark:to-indigo-800',
        text: 'text-indigo-600 dark:text-indigo-400',
        border: 'border-indigo-200 dark:border-indigo-700',
        button: 'bg-indigo-600 dark:bg-indigo-500 hover:bg-indigo-700 dark:hover:bg-indigo-600',
        tech: 'bg-indigo-100 dark:bg-indigo-900 text-indigo-800 dark:text-indigo-200'
      }
    }
    return colorMap[color] || colorMap.blue
  }

  return (
    <section id="projects" className="py-20 bg-white dark:bg-gray-800 transition-colors relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5 dark:opacity-10">
        <div className="absolute top-20 left-10 text-4xl font-mono text-blue-600 dark:text-blue-400 floating-particle">
          &lt;projects&gt;
        </div>
        <div className="absolute top-40 right-20 text-3xl font-mono text-green-600 dark:text-green-400 floating-particle" style={{ animationDelay: '2s' }}>
          { }
        </div>
        <div className="absolute bottom-20 left-20 text-5xl font-mono text-purple-600 dark:text-purple-400 floating-particle" style={{ animationDelay: '4s' }}>
          function()
        </div>
        <div className="absolute bottom-40 right-10 text-2xl font-mono text-indigo-600 dark:text-indigo-400 floating-particle" style={{ animationDelay: '6s' }}>
          return projects;
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16" ref={ref}>
          <h2 className={`text-4xl font-bold text-gray-900 dark:text-white mb-4 ${isVisible ? 'animate-fade-in-down' : 'opacity-0'}`}>
            Projects That <span className="gradient-text">Make a Difference</span>
          </h2>
          <p className={`text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto ${isVisible ? 'animate-fade-in-up' : 'opacity-0'}`} style={{ animationDelay: '0.3s' }}>
            Explore my latest projects that showcase innovation, creativity, and technical excellence
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, index) => {
            const colors = getColorClasses(project.color, hoveredProject === index)
            const isAnimated = animatedProjects[index]
            
            return (
              <div 
                key={index} 
                className={`bg-white dark:bg-gray-700 rounded-lg shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-500 card-hover border-2 ${colors.border} ${isAnimated ? 'animate-fade-in-up' : 'opacity-0'}`}
                style={{ animationDelay: `${index * 0.3}s` }}
                onMouseEnter={() => setHoveredProject(index)}
                onMouseLeave={() => setHoveredProject(null)}
              >
                {/* Project Header */}
                <div className={`h-64 bg-gradient-to-br ${colors.bg} flex items-center justify-center relative overflow-hidden`}>
                  <div className="absolute inset-0 bg-black bg-opacity-10 dark:bg-opacity-20"></div>
                  <div className="text-6xl font-bold text-gray-600 dark:text-gray-400 relative z-10 group-hover:scale-110 transition-transform duration-300">
                    {project.title.charAt(0)}
                  </div>
                  
                  {/* Floating Icons */}
                  <div className="absolute top-4 right-4 w-8 h-8 bg-white dark:bg-gray-800 rounded-full flex items-center justify-center shadow-lg">
                    <project.icon className={`text-lg ${colors.text}`} />
                  </div>
                  
                  {project.featured && (
                    <div className="absolute top-4 left-4 bg-yellow-100 dark:bg-yellow-900 text-yellow-800 dark:text-yellow-200 text-xs font-semibold px-2 py-1 rounded-full flex items-center gap-1">
                      <FaStar className="text-xs" />
                      Featured
                    </div>
                  )}
                  
                  {/* Category Badge */}
                  <div className="absolute bottom-4 left-4 bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 text-xs font-medium px-2 py-1 rounded-full shadow-lg">
                    {project.category}
                  </div>
                </div>
                
                <div className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2">
                      <project.icon className={`text-xl ${colors.text}`} />
                      {project.title}
                    </h3>
                    <div className="flex items-center gap-2 text-gray-500 dark:text-gray-400 text-sm">
                      <FaEye className="text-xs" />
                      <span>Live Demo</span>
                    </div>
                  </div>
                  
                  <p className="text-gray-600 dark:text-gray-300 mb-6 leading-relaxed">
                    {project.description}
                  </p>
                  
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.technologies.map((tech, techIndex) => (
                      <span 
                        key={techIndex}
                        className={`px-3 py-1 ${colors.tech} text-sm rounded-full hover:scale-105 transition-all duration-300 hover:shadow-md`}
                        style={{ 
                          animationDelay: `${(index * 0.3) + (techIndex * 0.05)}s`,
                          animation: isAnimated ? 'fadeInUp 0.6s ease-out forwards' : 'none',
                          opacity: isAnimated ? 1 : 0
                        }}
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  
                  <div className="flex gap-4">
                    <a 
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`group flex items-center gap-2 ${colors.button} text-white px-4 py-2 rounded-lg transition-all duration-300 hover:scale-105 hover:shadow-lg`}
                    >
                      <FaExternalLinkAlt size={14} className="group-hover:rotate-12 transition-transform duration-300" />
                      Live Site
                    </a>
                    <a 
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center gap-2 border-2 border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 px-4 py-2 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-600 transition-all duration-300 hover:scale-105"
                    >
                      <FaGithub size={14} className="group-hover:rotate-12 transition-transform duration-300" />
                      Code
                    </a>
                  </div>
                </div>
              </div>
            )
          })}
        </div>

        {/* Additional Projects Note */}
        <div className={`mt-16 text-center ${isVisible ? 'animate-fade-in-up' : 'opacity-0'}`} style={{ animationDelay: '1.5s' }}>
          <div className="bg-gradient-to-r from-gray-50 to-blue-50 dark:from-gray-700 dark:to-gray-600 rounded-lg p-8">
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4 flex items-center justify-center gap-3">
              <FaCode className="text-blue-600 dark:text-blue-400" />
              More Projects
            </h3>
            <p className="text-gray-600 dark:text-gray-300 mb-6 max-w-3xl mx-auto">
              I've worked on many more projects including <span className="font-semibold text-blue-600 dark:text-blue-400">Nairobiprofessional.com</span>, <span className="font-semibold text-green-600 dark:text-green-400">Sotr.web.com</span>, 
              <span className="font-semibold text-purple-600 dark:text-purple-400"> Wineish App</span>, and various freelance projects. Each project has taught me something new 
              and helped me grow as a developer.
            </p>
            <a 
              href="https://github.com/Javed-Ali-200"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 bg-gray-800 dark:bg-gray-700 text-white px-6 py-3 rounded-lg hover:bg-gray-900 dark:hover:bg-gray-600 transition-all duration-300 hover:scale-105 hover:shadow-lg"
            >
              <FaGithub className="group-hover:rotate-12 transition-transform duration-300" />
              View All Projects on GitHub
            </a>
          </div>
        </div>

        {/* Project Stats */}
        <div className={`mt-16 grid grid-cols-2 md:grid-cols-4 gap-6 ${isVisible ? 'animate-fade-in-up' : 'opacity-0'}`} style={{ animationDelay: '1.8s' }}>
          {[
            { icon: FaRocket, label: "Projects Completed", value: "10+", color: "blue" },
            { icon: FaCode, label: "Lines of Code", value: "50K+", color: "green" },
            { icon: FaHeart, label: "Happy Clients", value: "5+", color: "purple" },
            { icon: FaStar, label: "Technologies Used", value: "25+", color: "indigo" }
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

export default Projects
