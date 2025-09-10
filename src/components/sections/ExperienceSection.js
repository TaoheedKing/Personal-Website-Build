import React from 'react';

// Experience Section Component
const ExperienceSection = () => {
  const experiences = [
    {
      title: 'Senior Full-Stack Developer',
      company: 'Tech Company',
      period: '2022 - Present',
      description: 'Lead development of scalable web applications, mentor junior developers, and collaborate with cross-functional teams to deliver high-quality software solutions.'
    },
    {
      title: 'Full-Stack Developer',
      company: 'Startup Inc.',
      period: '2020 - 2022',
      description: 'Built and maintained multiple client projects using React, Node.js, and cloud technologies. Improved application performance by 40% through optimization techniques.'
    },
    {
      title: 'Frontend Developer',
      company: 'Digital Agency',
      period: '2019 - 2020',
      description: 'Developed responsive web applications and collaborated with designers to create engaging user experiences. Specialized in React ecosystem and modern CSS frameworks.'
    }
  ];

  return (
    <section id="experience" className="py-20 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">Experience</h2>
          <p className="text-xl text-gray-600">
            My professional journey in software development
          </p>
        </div>
        
        <div className="space-y-8">
          {experiences.map((exp, index) => (
            <div key={index} className="relative pl-8 border-l-2 border-blue-200">
              <div className="absolute -left-3 top-0 w-6 h-6 bg-blue-600 rounded-full"></div>
              <div className="bg-gray-50 rounded-lg p-6">
                <h3 className="text-xl font-bold">{exp.title}</h3>
                <div className="text-blue-600 font-medium mb-2">{exp.company}</div>
                <div className="text-gray-500 text-sm mb-3">{exp.period}</div>
                <p className="text-gray-600">{exp.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;

