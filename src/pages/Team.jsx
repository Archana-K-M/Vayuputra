import { useState } from 'react';
import { teamMembers } from '../data/teamData';

const Team = () => {
  const [activeSubsystem, setActiveSubsystem] = useState('all');
  
  // Define subsystems
  const subsystems = [
    { id: 'all', name: 'All Members' },
    { id: 'hw', name: 'Hardware' },
    { id: 'sw', name: 'Software' },
    { id: 'design', name: 'Design' },
    { id: 'faculty', name: 'Faculty' }
  ];

  // Filter team members based on active subsystem
  const filteredMembers = activeSubsystem === 'all' 
    ? teamMembers 
    : teamMembers.filter(member => member.subsystem === activeSubsystem);

  return (
    <section className="min-h-screen py-20 px-4 md:px-10 bg-black">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="w-24 h-1 bg-orange-500 mx-auto mb-4"></div>
          <h2 className="text-3xl md:text-4xl font-bold text-orange-500">Our Team</h2>
          <div className="w-24 h-1 bg-orange-500 mx-auto mt-4"></div>
        </div>

        {/* Subsystem Navigation */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {subsystems.map((subsystem) => (
            <button
              key={subsystem.id}
              onClick={() => setActiveSubsystem(subsystem.id)}
              className={`px-6 py-2 rounded-full transition-colors duration-300 ${
                activeSubsystem === subsystem.id
                  ? 'bg-orange-500 text-white'
                  : 'bg-white/10 text-white hover:bg-white/20'
              }`}
            >
              {subsystem.name}
            </button>
          ))}
        </div>

        {/* Team Members Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredMembers.map((member) => (
            <div 
              key={member.id} 
              className="bg-black/50 border border-orange-500/20 rounded-xl p-6 hover:border-orange-500/50 transition-all duration-300"
            >
              <div className="flex items-start gap-4 mb-4">
                <div className="w-16 h-16 rounded-full bg-orange-500/10 flex items-center justify-center text-orange-500 text-2xl">
                  {member.name.charAt(0)}
                </div>
                <div>
                  <h3 className="text-xl font-bold text-orange-500">{member.name}</h3>
                  <p className="text-white/80">{member.role}</p>
                  <span className="inline-block mt-1 px-3 py-1 text-xs rounded-full bg-orange-500/20 text-orange-300">
                    {member.subsystem.toUpperCase()}
                  </span>
                </div>
              </div>
              <p className="text-white/70 mb-4">{member.bio}</p>
              <div className="flex gap-3">
                {member.links?.linkedin && (
                  <a href={member.links.linkedin} target="_blank" rel="noopener noreferrer" className="text-white/50 hover:text-orange-500 transition-colors">
                    <LinkedInIcon />
                  </a>
                )}
                {member.links?.github && (
                  <a href={member.links.github} target="_blank" rel="noopener noreferrer" className="text-white/50 hover:text-orange-500 transition-colors">
                    <GitHubIcon />
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// Simple icon components
const LinkedInIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
    <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
  </svg>
);

const GitHubIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
  </svg>
);

export default Team;
