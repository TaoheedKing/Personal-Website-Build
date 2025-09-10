import React from 'react';
import { Github, ExternalLink } from 'lucide-react';
import Button from '../Button';

// Project Card Component
const ProjectCard = ({ title, description, tech, liveUrl, githubUrl, imageGradient }) => (
  <div className="bg-gray-800 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden group border border-gray-700">
    <div className={`h-48 bg-gradient-to-br ${imageGradient} flex items-center justify-center`}>
      <div className="text-white text-xl font-bold opacity-20 group-hover:opacity-30 transition-opacity">
        {title}
      </div>
    </div>
    
    <div className="p-6">
      <h3 className="text-xl font-bold mb-3 text-white">{title}</h3>
      <p className="text-gray-400 mb-4">{description}</p>
      
      <div className="flex flex-wrap gap-2 mb-4">
        {tech.map((item) => (
          <span 
            key={item}
            className="px-3 py-1 bg-gray-700 text-gray-300 text-sm rounded-full"
          >
            {item}
          </span>
        ))}
      </div>
      
      <div className="flex gap-3">
        {liveUrl && (
          <Button variant="secondary" size="sm">
            <ExternalLink size={16} className="mr-2" />
            Live Demo
          </Button>
        )}
        {githubUrl && (
          <Button variant="outline" size="sm">
            <Github size={16} className="mr-2" />
            Code
          </Button>
        )}
      </div>
    </div>
  </div>
);

// Projects Section Component
const ProjectsSection = () => {
  const projects = [
    {
      title: 'Wardrobe',
      description: 'A modern wardrobe management application with clean UI and intuitive design for organizing personal items.',
      tech: ['HTML', 'CSS', 'JavaScript'],
      liveUrl: 'https://github.com/TaoheedKing/Wardrobe',
      githubUrl: 'https://github.com/TaoheedKing/Wardrobe',
      imageGradient: 'from-blue-500 to-purple-600'
    },
    {
      title: 'Requester App',
      description: 'A JavaScript-based application for handling requests and managing workflows efficiently.',
      tech: ['JavaScript', 'Node.js', 'Express'],
      liveUrl: 'https://github.com/TaoheedKing/Requester-App',
      githubUrl: 'https://github.com/TaoheedKing/Requester-App',
      imageGradient: 'from-green-500 to-teal-600'
    },
    {
      title: 'Java One Week Bootcamp',
      description: 'Comprehensive Java learning project covering fundamental concepts and best practices.',
      tech: ['Java', 'OOP', 'Spring Boot'],
      liveUrl: 'https://github.com/TaoheedKing/JavaOneWeek',
      githubUrl: 'https://github.com/TaoheedKing/JavaOneWeek',
      imageGradient: 'from-orange-500 to-red-600'
    }
  ];

  return (
    <section id="projects" className="min-h-screen py-24 bg-gray-900">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4 text-white">MY PROJECTS</h2>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            A collection of projects that showcase my skills in modern web development 
            and problem-solving approach.
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <ProjectCard key={index} {...project} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;

