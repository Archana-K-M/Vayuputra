import { useState } from 'react';
import { FiMail, FiPhone, FiMapPin, FiLinkedin, FiGithub, FiPlus, FiArrowRight, FiX } from 'react-icons/fi';
import ContactForm from '../components/ContactForm';

const Support = () => {
  const [selectedSponsor, setSelectedSponsor] = useState(null);
  const [showSponsorForm, setShowSponsorForm] = useState(false);

  const teamContacts = [
    {
      name: "John Doe",
      role: "Team Lead",
      email: "john@vayuputra.com",
      phone: "+1 (555) 123-4567",
      linkedin: "https://linkedin.com/in/johndoe",
      github: "https://github.com/johndoe"
    },
    {
      name: "Jane Smith",
      role: "Technical Lead",
      email: "jane@vayuputra.com",
      phone: "+1 (555) 987-6543",
      linkedin: "https://linkedin.com/in/janesmith",
      github: "https://github.com/janesmith"
    },
  ];

  const sponsors = [
    {
      id: 1,
      name: "Tech Innovations Inc.",
      logo: "public/img.png",
      tier: "Platinum Sponsor",
      description: "Leading provider of drone components and technology solutions",
      website: "https://techinnovations.com",
      contact: "sponsorships@techinnovations.com",
      contribution: "$25,000 annually in hardware and funding"
    },
    {
      id: 2,
      name: "Future Drones Co.",
      logo: "public/img.png",
      tier: "Gold Sponsor",
      description: "Innovators in autonomous flight systems",
      website: "https://futuredrones.com",
      contact: "partnerships@futuredrones.com",
      contribution: "$15,000 annually in software licenses"
    },
  ];

  const handleSponsorClick = (sponsor) => {
    setSelectedSponsor(sponsor);
  };

  const handleBecomeSponsor = () => {
    setShowSponsorForm(true);
  };

  return (
    <section className="py-20 px-4 md:px-10 bg-black min-h-screen">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="w-24 h-1 bg-orange-500 mx-auto mb-4"></div>
          <h1 className="text-3xl md:text-4xl font-bold text-orange-500">Support Our Mission</h1>
          <div className="w-24 h-1 bg-orange-500 mx-auto mt-4"></div>
          <p className="text-white/80 mt-6 max-w-2xl mx-auto">
            Help us build the future. Your donation or sponsorship helps our team reach new heights!
          </p>
        </div>

        {/* Sponsors Section */}
        <div className="mb-28">
          <h2 className="text-2xl md:text-3xl font-bold text-orange-500 mb-8 text-center">Our Sponsors</h2>
          
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
            {sponsors.map((sponsor) => (
              <div 
                key={sponsor.id}
                onClick={() => handleSponsorClick(sponsor)}
                className="bg-black/50 border border-orange-500/20 rounded-xl p-6 flex flex-col items-center hover:border-orange-500/50 transition-all duration-300 cursor-pointer"
              >
                <div className="w-32 h-32 rounded-full mb-4 flex items-center justify-center overflow-hidden bg-white/5">
                  <img 
                    src={sponsor.logo} 
                    alt={sponsor.name} 
                    className="w-full h-full object-contain p-4"
                  />
                </div>
                <h3 className="text-white text-center font-medium">{sponsor.name}</h3>
                <span className="text-orange-500/80 text-sm mt-2">{sponsor.tier}</span>
              </div>
            ))}
            
            {/* Become a Sponsor Card */}
            <div 
              onClick={handleBecomeSponsor}
              className="bg-black/50 border-2 border-dashed border-orange-500/30 rounded-xl p-6 flex flex-col items-center justify-center hover:border-orange-500/50 transition-all duration-300 cursor-pointer"
            >
              <div className="w-32 h-32 bg-orange-500/10 rounded-full mb-4 flex items-center justify-center text-orange-500">
                <FiPlus className="text-4xl" />
              </div>
              <h3 className="text-white text-center font-medium">Become a Sponsor</h3>
              <span className="text-orange-500/80 text-sm mt-2">Join our mission</span>
            </div>
          </div>
        </div>

        {/* Sponsor Detail Modal */}
        {selectedSponsor && (
          <div className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4">
            <div className="bg-black border border-orange-500/30 rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
              <div className="p-6">
                <div className="flex justify-between items-start mb-6">
                  <div>
                    <h2 className="text-2xl md:text-3xl font-bold text-orange-500">{selectedSponsor.name}</h2>
                    <span className="text-orange-300">{selectedSponsor.tier}</span>
                  </div>
                  <button 
                    onClick={() => setSelectedSponsor(null)}
                    className="text-white/50 hover:text-orange-500 transition-colors"
                  >
                    <FiX size={24} />
                  </button>
                </div>

                <div className="flex flex-col md:flex-row gap-8 mb-8">
                  <div className="w-full md:w-1/3 flex justify-center">
                    <div className="w-48 h-48 rounded-full bg-white/5 flex items-center justify-center overflow-hidden">
                      <img 
                        src={selectedSponsor.logo} 
                        alt={selectedSponsor.name} 
                        className="w-full h-full object-contain p-6"
                      />
                    </div>
                  </div>
                  <div className="w-full md:w-2/3">
                    <p className="text-white/90 mb-6">{selectedSponsor.description}</p>
                    
                    <div className="space-y-4">
                      <div>
                        <h3 className="text-orange-500 font-medium mb-1">Contribution</h3>
                        <p className="text-white/80">{selectedSponsor.contribution}</p>
                      </div>
                      <div>
                        <h3 className="text-orange-500 font-medium mb-1">Website</h3>
                        <a 
                          href={selectedSponsor.website} 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="text-white/80 hover:text-orange-500 transition-colors"
                        >
                          {selectedSponsor.website}
                        </a>
                      </div>
                      <div>
                        <h3 className="text-orange-500 font-medium mb-1">Contact</h3>
                        <a 
                          href={`mailto:${selectedSponsor.contact}`}
                          className="text-white/80 hover:text-orange-500 transition-colors"
                        >
                          {selectedSponsor.contact}
                        </a>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex justify-end">
                  <a
                    href={`mailto:${selectedSponsor.contact}?subject=Partnership Inquiry`}
                    className="px-6 py-2 bg-orange-500 text-white rounded hover:bg-orange-600 transition-colors flex items-center"
                  >
                    Contact Sponsor <FiArrowRight className="ml-2" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Become Sponsor Form Modal */}
        {showSponsorForm && (
          <div className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4">
            <div className="bg-black border border-orange-500/30 rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
              <div className="p-6">
                <div className="flex justify-between items-start mb-6">
                  <h2 className="text-2xl md:text-3xl font-bold text-orange-500">Become a Sponsor</h2>
                  <button 
                    onClick={() => setShowSponsorForm(false)}
                    className="text-white/50 hover:text-orange-500 transition-colors"
                  >
                    <FiX size={24} />
                  </button>
                </div>

                <div className="prose prose-invert text-white/80 mb-8">
                  <p>We offer multiple sponsorship tiers with various benefits. Please fill out the form below and our team will contact you with more information.</p>
                </div>

                <ContactForm isSponsorForm={true} />
              </div>
            </div>
          </div>
        )}

        {/* Map and Contact Details Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Map Section */}
          <div className="bg-black/50 border border-orange-500/20 rounded-xl overflow-hidden">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3502.566715672756!2d-81.47198768491876!3d28.61390098242671!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x88e7685b2f9a3247%3A0x1c1a7b1e0e4b0b1e!2sUniversity%20of%20Central%20Florida!5e0!3m2!1sen!2sus!4v1620000000000!5m2!1sen!2sus"
              width="100%"
              height="400"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
            ></iframe>
            <div className="p-6">
              <div className="flex items-start gap-4">
                <FiMapPin className="text-orange-500 mt-1 flex-shrink-0" />
                <div>
                  <h3 className="text-xl font-bold text-white mb-2">Our Location</h3>
                  <p className="text-white/80">123 Innovation Drive, Orlando, FL 32816</p>
                  <a 
                    href="https://maps.google.com?q=123+Innovation+Drive,+Orlando,+FL+32816"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-orange-500 hover:text-orange-300 inline-flex items-center mt-2 transition-colors"
                  >
                    Get Directions <FiArrowRight className="ml-1" />
                  </a>
                </div>
              </div>
            </div>
          </div>
          
          {/* Team Contacts Section */}
          <div className="bg-black/50 border border-orange-500/20 rounded-xl p-8">
            <h2 className="text-2xl font-bold text-orange-500 mb-6">Contact Our Team</h2>
            <div className="space-y-6">
              {teamContacts.map((member, index) => (
                <div key={index} className="border-b border-orange-500/10 pb-6 last:border-0 last:pb-0">
                  <h3 className="text-xl font-bold text-white">{member.name}</h3>
                  <p className="text-orange-500/80 mb-4">{member.role}</p>
                  
                  <div className="space-y-2">
                    <div className="flex items-center text-white/80">
                      <FiMail className="mr-3 text-orange-500" />
                      <a href={`mailto:${member.email}`} className="hover:text-orange-300 transition-colors">
                        {member.email}
                      </a>
                    </div>
                    <div className="flex items-center text-white/80">
                      <FiPhone className="mr-3 text-orange-500" />
                      <a href={`tel:${member.phone.replace(/\D/g, '')}`} className="hover:text-orange-300 transition-colors">
                        {member.phone}
                      </a>
                    </div>
                    <div className="flex gap-4 mt-3">
                      <a 
                        href={member.linkedin} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="text-white/50 hover:text-orange-500 transition-colors"
                      >
                        <FiLinkedin size={20} />
                      </a>
                      <a 
                        href={member.github} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="text-white/50 hover:text-orange-500 transition-colors"
                      >
                        <FiGithub size={20} />
                      </a>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Support;
