import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { Search, Calendar, Layers, Mail } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import eventService from '../services/eventService';

const Events = () => {
  const { isOwner } = useAuth();
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');

  useEffect(() => {
    loadEvents();
  }, [search]);

  const loadEvents = async () => {
    try {
      const res = await eventService.getEvents({ search });
      setEvents(res.data.events || []);
    } catch (error) {
      console.error('Events error:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen pb-12">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-text-primary">Hackathon Events</h1>
            <p className="text-text-secondary">Upcoming and past club events.</p>
          </div>
          {isOwner && (
            <button className="btn btn-primary">
              <Layers className="w-4 h-4 mr-2" />
              Add Event
            </button>
          )}
        </div>
      </motion.div>

      <div className="card-premium p-6">
        <div className="relative mb-6 max-w-md">
          <Search className="absolute left-3 top-3 w-4 h-4 text-text-muted" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="input pl-10"
            placeholder="Search events..."
          />
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {events.map((event) => (
            <motion.div key={event.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="card-premium p-6">
              <div className="flex items-start gap-4 mb-4">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                  <Calendar className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-bold text-text-primary">{event.title}</h3>
                  <p className="text-text-muted text-xs">{new Date(event.event_date).toLocaleDateString()}</p>
                </div>
              </div>
              <p className="text-text-secondary text-sm mb-4 line-clamp-2">{event.description}</p>
              <div className="flex items-center justify-between text-xs text-text-muted border-t border-border pt-3">
                <span className={`badge ${event.status === 'upcoming' ? 'badge-info' : event.status === 'completed' ? 'badge-success' : 'badge-warning'}`}>
                  {event.status}
                </span>
                {event.registration_link && (
                  <a href={event.registration_link} target="_blank" rel="noopener noreferrer" className="text-primary font-medium hover:underline flex items-center gap-1">
                    Register <Mail className="w-3 h-3" />
                  </a>
                )}
              </div>
            </motion.div>
          ))}
          {events.length === 0 && (
            <div className="col-span-3 card-premium p-12 text-center">
              <Layers className="w-16 h-16 text-text-muted mx-auto mb-4" />
              <p className="text-text-secondary">No events available yet.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Events;