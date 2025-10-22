import { useState } from 'react';
import { events } from '../data/eventsData';
import { FiArrowLeft, FiArrowRight, FiMapPin, FiCalendar, FiClock } from 'react-icons/fi';

const Events = () => {
  const [selectedEventIndex, setSelectedEventIndex] = useState(null);

  const handleNextEvent = () => {
    setSelectedEventIndex(prev => 
      prev === events.length - 1 ? 0 : prev + 1
    );
  };

  const handlePrevEvent = () => {
    setSelectedEventIndex(prev => 
      prev === 0 ? events.length - 1 : prev - 1
    );
  };

  return (
    <section className="py-20 px-4 md:px-10 bg-black min-h-screen">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="w-24 h-1 bg-orange-500 mx-auto mb-4"></div>
          <h1 className="text-3xl md:text-4xl font-bold text-orange-500">Our Events</h1>
          <div className="w-24 h-1 bg-orange-500 mx-auto mt-4"></div>
        </div>

        {selectedEventIndex !== null ? (
          /* Event Detail View */
          <div className="bg-black/50 border border-orange-500/20 rounded-xl p-8 md:p-12">
            <button 
              onClick={() => setSelectedEventIndex(null)}
              className="flex items-center text-orange-500 mb-8 hover:text-orange-300 transition-colors"
            >
              <FiArrowLeft className="mr-2" /> Back to Events
            </button>

            <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">
              {events[selectedEventIndex].name}
            </h2>
            
            <div className="flex items-center gap-4 text-white/80 mb-6">
              <div className="flex items-center">
                <FiCalendar className="mr-2 text-orange-500" />
                <span>{events[selectedEventIndex].date}</span>
              </div>
              <div className="flex items-center">
                <FiClock className="mr-2 text-orange-500" />
                <span>{events[selectedEventIndex].time}</span>
              </div>
            </div>

            <div className="h-px bg-orange-500/30 my-8"></div>

            <div className="prose prose-invert max-w-none text-white/90 mb-8">
              {events[selectedEventIndex].fullDescription.split('\n').map((paragraph, i) => (
                <p key={i} className="mb-4">{paragraph}</p>
              ))}
            </div>

            <div className="h-px bg-orange-500/30 my-8"></div>

            <div className="mb-8">
              <h3 className="text-xl font-bold text-orange-500 mb-4">Location</h3>
              <div className="flex items-start gap-4">
                <FiMapPin className="text-orange-500 mt-1 flex-shrink-0" />
                <div>
                  <p className="text-white">{events[selectedEventIndex].location}</p>
                  <a 
                    href={`https://maps.google.com?q=${encodeURIComponent(events[selectedEventIndex].location)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-orange-500 hover:text-orange-300 inline-flex items-center mt-2 transition-colors"
                  >
                    Get Directions <FiArrowRight className="ml-1" />
                  </a>
                </div>
              </div>
            </div>

            <div className="flex justify-between mt-12">
              <button 
                onClick={handlePrevEvent}
                className="text-orange-500 hover:text-orange-300 flex items-center transition-colors"
              >
                <FiArrowLeft className="mr-2" /> Previous
              </button>
              <button 
                onClick={() => setSelectedEventIndex(null)}
                className="px-6 py-2 bg-orange-500 text-white rounded hover:bg-orange-600 transition-colors"
              >
                All Events
              </button>
              <button 
                onClick={handleNextEvent}
                className="text-orange-500 hover:text-orange-300 flex items-center transition-colors"
              >
                Next <FiArrowRight className="ml-2" />
              </button>
            </div>
          </div>
        ) : (
          /* Events List View */
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {events.map((event, index) => (
              <div 
                key={event.id}
                onClick={() => setSelectedEventIndex(index)}
                className="bg-black/50 border border-orange-500/20 rounded-xl p-8 hover:border-orange-500/50 cursor-pointer transition-all duration-300"
              >
                <h3 className="text-xl font-bold text-orange-500 mb-2">{event.name}</h3>
                <div className="flex items-center gap-4 text-white/80 mb-4">
                  <div className="flex items-center">
                    <FiCalendar className="mr-2 text-orange-500" />
                    <span>{event.date}</span>
                  </div>
                  <div className="flex items-center">
                    <FiClock className="mr-2 text-orange-500" />
                    <span>{event.time}</span>
                  </div>
                </div>
                <p className="text-white/90 mb-4">{event.description}</p>
                <div className="flex items-center text-orange-500 hover:text-orange-300 transition-colors">
                  <span>View Event Details</span>
                  <FiArrowRight className="ml-2" />
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default Events;
