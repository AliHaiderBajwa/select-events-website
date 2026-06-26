import { Calendar, MapPin, ExternalLink } from 'lucide-react';

export default function Events() {
  const events = [
    {
      image: 'https://images.pexels.com/photos/1190298/pexels-photo-1190298.jpeg?auto=compress&cs=tinysrgb&w=800',
      name: 'Underground Warehouse Session',
      date: 'Coming Soon',
      location: 'Manchester',
      status: 'Tickets TBA',
    },
    {
      image: 'https://images.pexels.com/photos/2747449/pexels-photo-2747449.jpeg?auto=compress&cs=tinysrgb&w=800',
      name: 'Summer Festival Takeover',
      date: 'Coming Soon',
      location: 'Bristol',
      status: 'Tickets TBA',
    },
    {
      image: 'https://images.pexels.com/photos/1763075/pexels-photo-1763075.jpeg?auto=compress&cs=tinysrgb&w=800',
      name: 'Secret Location Rave',
      date: 'Coming Soon',
      location: 'London',
      status: 'Tickets TBA',
    },
  ];

  return (
    <section id="events" className="relative py-32 bg-gray-900">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-6xl font-black text-white mb-6">
            What's{' '}
            <span className="bg-gradient-to-r from-cyan-400 to-pink-500 text-transparent bg-clip-text">
              Coming Up
            </span>
          </h2>
          <p className="text-xl text-gray-400">
            Follow our socials to stay updated on ticket releases
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {events.map((event, index) => (
            <div
              key={index}
              className="group relative bg-black rounded-3xl overflow-hidden hover:shadow-2xl hover:shadow-cyan-500/30 transition-all duration-300 hover:scale-105"
            >
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src={event.image}
                  alt={event.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent"></div>
              </div>

              <div className="absolute bottom-0 left-0 right-0 p-6">
                <h3 className="text-2xl font-bold text-white mb-3">
                  {event.name}
                </h3>

                <div className="flex items-center gap-2 text-gray-300 mb-2">
                  <Calendar size={18} className="text-cyan-400" />
                  <span>{event.date}</span>
                </div>

                <div className="flex items-center gap-2 text-gray-300 mb-4">
                  <MapPin size={18} className="text-pink-400" />
                  <span>{event.location}</span>
                </div>

                <button className="w-full bg-gradient-to-r from-cyan-500 to-pink-500 text-white py-3 rounded-full font-bold hover:shadow-lg hover:shadow-cyan-500/50 transition-all flex items-center justify-center gap-2">
                  {event.status}
                  <ExternalLink size={18} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
