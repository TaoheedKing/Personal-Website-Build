import React from 'react';
import { Download } from 'lucide-react';
import Button from '../Button';

// About Section Component
const AboutSection = () => {
  const skills = [
    'HTML', 'CSS', 'JavaScript', 'TypeScript', 'React', 'Redux',
    'Tailwind', 'Node.js', 'Express', 'MongoDB', 'Git', 'Figma'
  ];

  return (
    <section id="about" className="min-h-screen py-20 bg-gray-900 flex items-center">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl font-bold mb-6 text-white">MY SKILLS AND SERVICES</h2>
            <div className="space-y-6 text-gray-300">
              <p>
                I'm well-versed in modern frontend development technologies such as HTML5,
                CSS3, JavaScript, and ReactJS. I also have experience with various frontend
                frameworks such as Bootstrap, Materialize, and Semantic UI.
              </p>
              <div className="flex gap-4 pt-4">
                <Button variant="outline">
                  <Download size={18} className="mr-2" />
                  Resume
                </Button>
              </div>
            </div>
          </div>
          
          <div>
            <h3 className="text-2xl font-bold mb-6 text-white text-center md:text-left">Skills & Technologies</h3>
            <div className="grid grid-cols-3 sm:grid-cols-4 gap-6 justify-items-center">
              {skills.map((skill, index) => (
                <div 
                  key={skill}
                  className="w-20 h-20 bg-white rounded-full flex items-center justify-center text-gray-900 font-bold text-xs text-center hover:bg-gray-200 transition-colors duration-200"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  {skill}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;

