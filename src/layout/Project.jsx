import React from "react";
import { FaGithub, FaExternalLinkAlt, FaReact, FaNodeJs, FaDatabase } from "react-icons/fa";
import { SiTailwindcss, SiMongodb, SiExpress } from "react-icons/si";
import BlurBlob from './../components/BlurBlob';

const ProjectsSection = () => {
  const projects = [
    {
      id: 1,
      title: "Bd Tour Management",
      description: "A comprehensive tour management system for Bangladesh tourism with booking functionality, destination management, and user authentication.",
      image: "https://i.ibb.co.com/x8zYWH4j/david-kohler-VFRTXGw1-Vj-U-unsplash.jpg",
      technologies: ["React", "Node.js", "MongoDB", "Express", "Tailwind CSS"],
      githubLink: "https://github.com/shaoynhassan/ST-Tour-Management",
      liveLink: "https://st-tour-management.vercel.app/",
      features: ["User Authentication", "Booking System", "Destination Management", "Responsive Design"]
    },
    {
      id: 2,
      title: "NEST  Mart  Grocery Store",
      description: "An interactive assessment platform for live classes with real-time evaluation and progress tracking features.",
      image: "https://i.ibb.co.com/zWkRkN7b/Screenshot-1.pnghttps://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=500&h=300&fit=crop",
      technologies: ["React", "JavaScript", "CSS3", "HTML5"],
      githubLink: "https://github.com/shaoynhassan/NEST-Mart-Grocery",
      liveLink: "https://nest-mart-grocery-omega.vercel.app/",
      features: ["green shop", "Progress Tracking", "Interactive UI", "responsive Design"]
    },
    {
      id: 3,
      title: "DRAMATIC Movie website",
      description: "A React-based portfolio project showcasing dramatic UI interactions and advanced state management.",
      image: "https://i.ibb.co.com/WmbYhGT/Screenshot-2.png",
      technologies: ["React", "Tailwind CSS", "JavaScript", "CSS3"],
      githubLink: "https://github.com/shaoynhassan/DRAMATIC-Project",
      liveLink: "https://dramatic-project.vercel.app/",
      features: ["Responsive Design", "Modern UI", "Project Showcase", "Smooth Animations","search movie"]
    },
    {
      id: 4,
      title: "Body Shape Website",
      description: "A modern fitness website offering workout plans, trainer guidance, and seamless membership management.",
      image: "https://i.ibb.co.com/0RFtPb3w/Screenshot-3.png",
      technologies: ["HTML5", "CSS3", "JavaScript"],
      githubLink: "https://github.com/shaoynhassan/Body-Shape-Website",
      liveLink: "https://body-shape-website.vercel.app/",
      features: ["Workout Plans","Trainer Booking","Membership Management","Nutrition Guides","Progress Tracking","Class Schedule","Online Payments"]

    }
  ];

  const getTechIcon = (tech) => {
    const icons = {
      "React": <FaReact className="text-blue-400" />,
      "Node.js": <FaNodeJs className="text-green-500" />,
      "MongoDB": <FaDatabase className="text-green-600" />,
      "Express": <SiExpress className="text-gray-800" />,
      "Tailwind CSS": <SiTailwindcss className="text-cyan-400" />,
      "JavaScript": <div className="w-4 h-4 bg-yellow-400 rounded-sm"></div>,
      "CSS3": <div className="w-4 h-4 bg-blue-600 rounded-sm"></div>,
      "HTML5": <div className="w-4 h-4 bg-orange-500 rounded-sm"></div>,
      "PHP": <div className="w-4 h-4 bg-purple-500 rounded-sm"></div>
    };
    return icons[tech] || <div className="w-4 h-4 bg-gray-400 rounded-sm"></div>;
  };

  return (
    <section id="projects" className=" bg-gray-900 text-white">
        <BlurBlob position={{ top:"35%", left:"20%" }} size={{ width:"25%", height:"30%"}} ></BlurBlob>
        <BlurBlob position={{ top:"60%", left:"70%" }} size={{ width:"25%", height:"30%"}} ></BlurBlob>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-green-500 mb-4">
            My Projects
          </h2>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Here are some of the projects I've worked on. Each project represents my passion for creating meaningful digital experiences.
          </p>
          <div className="mt-6">
            <a
              href="https://github.com/shaoynhassan"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-gray-800 hover:bg-gray-700 px-6 py-3 rounded-full font-semibold transition-all duration-300 transform hover:scale-105"
            >
              <FaGithub className="text-xl" />
              View All on GitHub
            </a>
          </div>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
          {projects.map((project) => (
            <div
              key={project.id}
              className="bg-gray-800 rounded-xl overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-700"
            >
              {/* Project Image */}
              <div className="relative overflow-hidden h-48">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                />
                <div className="absolute inset-0 bg-black bg-opacity-40 opacity-0 hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-4">
                  <a
                    href={project.githubLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-white text-gray-900 p-3 rounded-full hover:bg-gray-200 transition-colors duration-200"
                  >
                    <FaGithub className="text-xl" />
                  </a>
                  {project.liveLink !== "#" && (
                    <a
                      href={project.liveLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-green-500 text-gray-900 p-3 rounded-full hover:bg-green-400 transition-colors duration-200"
                    >
                      <FaExternalLinkAlt className="text-xl" />
                    </a>
                  )}
                </div>
              </div>

              {/* Project Content */}
              <div className="p-6">
                <h3 className="text-2xl font-bold text-white mb-3">
                  {project.title}
                </h3>
                
                <p className="text-gray-300 mb-4 leading-relaxed">
                  {project.description}
                </p>

                {/* Features */}
                <div className="mb-4">
                  <h4 className="text-sm font-semibold text-green-500 mb-2">
                    Key Features:
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {project.features.map((feature, index) => (
                      <span
                        key={index}
                        className="bg-gray-700 text-gray-300 px-3 py-1 rounded-full text-xs font-medium"
                      >
                        {feature}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Technologies */}
                <div className="flex items-center justify-between border-t border-gray-700 pt-4">
                  <div className="flex items-center gap-2 flex-wrap">
                    {project.technologies.map((tech, index) => (
                      <div
                        key={index}
                        className="flex items-center gap-1 text-sm text-gray-400"
                        title={tech}
                      >
                        {getTechIcon(tech)}
                        <span className="hidden sm:inline">{tech}</span>
                      </div>
                    ))}
                  </div>
                  
                  <div className="flex gap-3">
                    <a
                      href={project.githubLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-gray-400 hover:text-white transition-colors duration-200"
                      title="View Code"
                    >
                      <FaGithub className="text-xl" />
                    </a>
                    {project.liveLink !== "#" && (
                      <a
                        href={project.liveLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-gray-400 hover:text-green-500 transition-colors duration-200"
                        title="Live Demo"
                      >
                        <FaExternalLinkAlt className="text-xl" />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* GitHub Stats Section */}
        <div className="mt-16 text-center">
          <div className="bg-gray-800 rounded-2xl p-8 max-w-4xl mx-auto">
            <h3 className="text-2xl font-bold text-green-500 mb-6">
              GitHub Activity
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              <div className="text-center">
                <div className="text-3xl font-bold text-white">10+</div>
                <div className="text-gray-400">Repositories</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-white">4+</div>
                <div className="text-gray-400">Projects</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-white">100+</div>
                <div className="text-gray-400">Commits</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-white">Active</div>
                <div className="text-gray-400">Status</div>
              </div>
            </div>
            <a
              href="https://github.com/shaoynhassan"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 mt-6 bg-green-500 text-gray-900 px-6 py-3 rounded-full font-bold hover:bg-green-400 transition-all duration-300 transform hover:scale-105"
            >
              <FaGithub className="text-xl" />
              Follow me on GitHub
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;