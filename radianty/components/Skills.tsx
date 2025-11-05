export default function Skills() {
  const skillCategories = [
    {
      title: "Frontend",
      skills: [
        "React / Next.js",
        "TypeScript",
        "Tailwind CSS",
        "HTML5 / CSS3",
        "Vue.js",
        "Responsive Design",
      ],
      gradient: "from-purple-600 to-pink-600",
    },
    {
      title: "Backend",
      skills: [
        "Node.js / Express",
        "Python / Django",
        "REST APIs",
        "GraphQL",
        "PostgreSQL",
        "MongoDB",
      ],
      gradient: "from-pink-600 to-orange-500",
    },
    {
      title: "Tools & Others",
      skills: [
        "Git / GitHub",
        "Docker",
        "AWS / Vercel",
        "CI/CD",
        "Figma",
        "Agile / Scrum",
      ],
      gradient: "from-orange-500 to-purple-600",
    },
  ];

  return (
    <section id="skills" className="py-20 bg-gray-50 dark:bg-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-purple-600 via-pink-600 to-orange-500 bg-clip-text text-transparent">
              Skills & Expertise
            </span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-purple-600 via-pink-600 to-orange-500 mx-auto rounded-full"></div>
          <p className="mt-6 text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            A comprehensive toolkit for building modern, scalable applications
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {skillCategories.map((category, index) => (
            <div
              key={index}
              className="bg-white dark:bg-gray-900 rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2"
            >
              <h3
                className={`text-2xl font-bold mb-6 bg-gradient-to-r ${category.gradient} bg-clip-text text-transparent`}
              >
                {category.title}
              </h3>
              <ul className="space-y-3">
                {category.skills.map((skill, skillIndex) => (
                  <li
                    key={skillIndex}
                    className="flex items-center text-gray-700 dark:text-gray-300"
                  >
                    <div
                      className={`w-2 h-2 rounded-full bg-gradient-to-r ${category.gradient} mr-3`}
                    ></div>
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
