import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { Search, Calendar, Trash2, Edit3, Layers } from 'lucide-react';
import { Link } from 'react-router-dom';
import eventService from '../services/eventService';
import { error as showError } from '../context/NotificationContext';

const ManageEvents = () => {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const { error } = { error: showError };

  useEffect(() => {
    loadEvents();
  }, [search]);

  const loadEvents = async () => {
    try {
      const res = await eventService.getEvents({ search });
      setEvents(res.data.events || []);
    } catch (err) {
      error(err.response?.data?.message || 'Failed to load events');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!confirm('Are you sure you want to delete this event?')) return;
    try {
      await eventService.deleteEvent(id);
      setEvents(events.filter(e => e.id !== id));
    } catch (err) {
      error(err.response?.data?.message || 'Failed to delete event');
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
            <h1 className="text-2xl font-bold text-text-primary">Manage Events</h1>
            <p className="text-text-secondary">View and manage hackathon events.</p>
          </div>
          <Link to="/admin/events/add" className="btn btn-primary">
            <Layers className="w-4 h-4 mr-2" />
            Add Event
          </Link>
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

        <div className="space-y-4">
          {events.map((event) => (
            <motion.div key={event.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="card-premium p-6">
              <div className="flex items-start justify-between mb-3">
                <div>
                  <h3 className="font-bold text-text-primary">{event.title}</h3>
                  <p className="text-text-secondary text-sm">{new Date(event.event_date).toLocaleDateString()}</p>
                </div>
                <span className={`px-2 py-1 rounded text-xs font-medium ${event.status === 'upcoming' ? 'bg-blue-900/20 text-blue-400' : event.status === 'completed' ? 'bg-green-900/20 text-green-400' : 'bg-yellow-900/20 text-yellow-400'}`}>
                  {event.status}
                </span>
              </div>
              <p className="text-text-secondary text-sm mb-4 line-clamp-2">{event.description}</p>
              <div className="flex gap-2">
                <Link to={`/events/${event.id}`} className="flex-1 btn btn-sm btn-outline text-center">
                  View
                </Link>
                <Link to={`/admin/events/${event.id}/edit`} className="flex-1 btn btn-sm btn-secondary text-center">
                  Edit
                </Link>
                <button onClick={() => handleDelete(event.id)} className="flex-1 btn btn-sm btn-danger text-center">
                  Delete
                </button>
              </div>
            </motion.div>
          ))}
          {events.length === 0 && (
            <div className="card-premium p-12 text-center">
              <Calendar className="w-16 h-16 text-text-muted mx-auto mb-4" />
              <p className="text-text-secondary">No events available yet.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ManageEvents;