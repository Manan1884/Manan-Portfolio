import { useState } from "react";
import { RevealOnScroll } from "../RevealOnScroll";

export const Projects = ({ isDarkMode }) => {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const projects = [
    {
      title: "Weather Forecasting Application",
      description: "Comprehensive weather app with real-time weather information, 7-day forecasts, and severe weather alerts using Python, Flask, and MySQL.",
      technologies: ["Python", "Flask", "MySQL", "Requests", "JSON"],
      category: "Full-Stack",
      link: "https://github.com/Manan1884/Weather-Prediction-App"
    },
    {
      title: "AI-Powered Fleet Management System",
      description: "Full-stack fleet management with AI-driven predictive analytics, real-time vehicle monitoring, and maintenance optimization.",
      technologies: ["Python", "FastAPI", "React", "MongoDB", "Scikit-learn", "Pandas"],
      category: "AI/ML",
      link: "https://github.com/Manan1884/Fleet-Maintenance"
    },
    {
      title: "AI-Powered CRM System",
      description: "Full-stack CRM with AI-powered customer churn prediction, sales tracking, support ticket handling, and business analytics.",
      technologies: ["Python", "FastAPI", "React", "MongoDB", "Scikit-learn", "NumPy"],
      category: "AI/ML",
      link: "https://github.com/Manan1884/CRM"
    },
    {
      title: "AI Feature Engineering Platform",
      description: "Automated data preprocessing, feature engineering, model training, hyperparameter optimization, and performance evaluation platform.",
      technologies: ["Python", "FastAPI", "React", "MongoDB", "Scikit-learn", "Pandas"],
      category: "AI/ML",
      link: "https://github.com/Manan1884/feature-engineering-model-optimization"
    },
    {
      title: "AI-Powered Code Review Environment",
      description: "Automated pull request analysis using LLMs for identifying code quality issues, logical errors, and security vulnerabilities.",
      technologies: ["Next.js", "Node.js", "React", "MongoDB", "OpenAI GPT-4o", "TypeScript"],
      category: "AI/ML",
      link: "https://github.com/Manan1884/code-review-env"
    }
  ];

  const categories = ["All", "AI/ML", "Full-Stack"];

  const filteredProjects = selectedCategory === "All" 
    ? projects 
    : projects.filter(project => project.category === selectedCategory);
  return (
    <section
      id="projects"
      className="min-h-screen flex items-center justify-center py-20"
    >
      <RevealOnScroll>
        <div className="max-w-5xl mx-auto px-4">
          <h2 className="text-3xl font-bold mb-8 bg-gradient-to-r from-blue-500 to-cyan-400 bg-clip-text text-transparent text-center">
            {" "}
            Featured Projects
          </h2>
          
          <div className="flex justify-center gap-4 mb-8">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-full transition-all ${
                  selectedCategory === category
                    ? "bg-blue-500 text-white"
                    : isDarkMode ? "bg-white/10 text-gray-300 hover:bg-white/20" : "bg-gray-200 text-gray-700 hover:bg-gray-300"
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredProjects.map((project, index) => (
              <div key={index} className={`p-5 rounded-xl border hover:-translate-y-1 hover:border-blue-500/30 hover:shadow-[0_2px_8px_rgba(59,130,246,0.2)] transition-all duration-300 hover:scale-105 ${isDarkMode ? 'border-white/10 bg-white/5' : 'border-gray-200 bg-white'}`}>
                <h3 className="text-xl font-bold mb-2 text-center">{project.title}</h3>
                <p className={`${isDarkMode ? 'text-gray-400' : 'text-gray-700'} mb-4`}>
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.technologies.map((tech, key) => (
                    <span
                      key={key}
                      className={`${isDarkMode ? 'bg-blue-500/10 text-blue-500 hover:bg-blue-500/20' : 'bg-blue-100 text-blue-700 hover:bg-blue-200'} py-1 px-3 rounded-full text-sm hover:shadow-[0_2px_8px_rgba(59,130,246,0.1)] transition-all
                      `}
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex justify-between items-center">
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`${isDarkMode ? 'text-blue-400 hover:text-blue-300' : 'text-blue-600 hover:text-blue-500'} transition-colors my-4`}
                  >
                    View Project →
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </RevealOnScroll>
    </section>
  );
};
