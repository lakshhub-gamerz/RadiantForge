export default function Projects() {
  const projects = [
    {
      title: "E-Commerce Platform",
      description:
        "A full-featured online shopping platform with payment integration, inventory management, and real-time analytics.",
      tags: ["Next.js", "TypeScript", "Stripe", "PostgreSQL"],
      gradient: "from-purple-600 to-pink-600",
    },
    {
      title: "Task Management App",
      description:
        "Collaborative project management tool with real-time updates, team chat, and advanced filtering capabilities.",
      tags: ["React", "Node.js", "Socket.io", "MongoDB"],
      gradient: "from-pink-600 to-orange-500",
    },
    {
      title: "AI Content Generator",
      description:
        "Intelligent content creation platform leveraging AI to generate high-quality articles, social media posts, and marketing copy.",
      tags: ["Python", "FastAPI", "OpenAI", "React"],
      gradient: "from-orange-500 to-purple-600",
    },
    {
      title: "Fitness Tracking Dashboard",
      description:
        "Comprehensive health and fitness tracking application with workout plans, nutrition logging, and progress visualization.",
      tags: ["Vue.js", "Express", "Chart.js", "MySQL"],
      gradient: "from-purple-600 to-orange-500",
    },
    {
      title: "Real Estate Marketplace",
      description:
        "Property listing and search platform with advanced filters, virtual tours, and integrated messaging system.",
      tags: ["Next.js", "GraphQL", "Prisma", "AWS"],
      gradient: "from-pink-600 to-purple-600",
    },
    {
      title: "Social Media Analytics",
      description:
        "Powerful analytics dashboard for tracking social media performance across multiple platforms with actionable insights.",
      tags: ["React", "Python", "D3.js", "Redis"],
      gradient: "from-orange-500 to-pink-600",
    },
  ];

  return (
    <section id="projects" className="py-20 bg-white dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-purple-600 via-pink-600 to-orange-500 bg-clip-text text-transparent">
              Featured Projects
            </span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-purple-600 via-pink-600 to-orange-500 mx-auto rounded-full"></div>
          <p className="mt-6 text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            A showcase of my recent work and creative solutions
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className="bg-gray-50 dark:bg-gray-800 rounded-2xl p-6 hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 group"
            >
              <div
                className={`w-full h-48 bg-gradient-to-br ${project.gradient} rounded-xl mb-6 flex items-center justify-center group-hover:scale-105 transition-transform duration-300`}
              >
                <div className="text-white text-6xl opacity-50">
                  <svg
                    className="w-20 h-20"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1.5}
                      d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"
                    />
                  </svg>
                </div>
              </div>

              <h3 className="text-2xl font-bold mb-3 text-gray-900 dark:text-white">
                {project.title}
              </h3>
              <p className="text-gray-600 dark:text-gray-400 mb-4 leading-relaxed">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-2">
                {project.tags.map((tag, tagIndex) => (
                  <span
                    key={tagIndex}
                    className="px-3 py-1 bg-white dark:bg-gray-900 text-gray-700 dark:text-gray-300 rounded-full text-sm font-medium border border-gray-200 dark:border-gray-700"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
