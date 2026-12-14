import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Play, Mail, Users, Trophy, Code, Layers, Target, Calendar } from 'lucide-react';
import projectService from '../services/projectService';
import eventService from '../services/eventService';
import ProjectCard from '../components/ProjectCard';

const Home = () => {
  const [projects, setProjects] = useState([]);
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      try {
        const [pRes, eRes] = await Promise.all([
          projectService.getProjects({ is_published: 'true' }),
          eventService.getEvents({ status: 'upcoming' }),
        ]);
        setProjects(pRes.data.projects || []);
        setEvents(eRes.data.events || []);
      } catch (error) {
        console.error('Home data error:', error);
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, []);

  const stats = [
    { value: '50+', label: 'Members', icon: <Users className="w-6 h-6" /> },
    { value: '12+', label: 'Projects', icon: <Code className="w-6 h-6" /> },
    { value: '8+', label: 'Hackathons', icon: <Layers className="w-6 h-6" /> },
    { value: '100+', label: 'Awards', icon: <Trophy className="w-6 h-6" /> },
  ];

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin" />
          <p className="text-text-secondary">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen relative overflow-hidden">
      <div className="absolute inset-0 z-0">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-[120px] -translate-x-1/2 -translate-y-1/2" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-accent/10 rounded-full blur-[120px] translate-y-1/2" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative z-10"
      >
        <section className="pt-20 pb-16 px-6 md:pt-32 md:pb-24">
          <div className="max-w-7xl mx-auto">
            <div className="text-center md:text-left md:max-w-2xl">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium mb-6"
              >
                <Target className="w-4 h-4" />
                Build. Innovate. Win.
              </motion.div>
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="text-5xl md:text-7xl font-bold text-text-primary mb-6 leading-tight"
              >
                Empowering the Next<br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">
                  Generation of Innovators
                </span>
              </motion.h1>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="text-text-secondary text-lg md:text-xl mb-8 max-w-xl leading-relaxed"
              >
                A professional club management platform for college hackathon communities.
                Manage projects, events, announcements, and team collaboration in one place.
              </motion.p>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
          {/* Stats Section */}
          <section className="py-12 px-6 border-y border-border">
            <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6">
              {stats.map((stat, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="card-premium p-6 text-center"
                >
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center mb-4">
                    {stat.icon}
                  </div>
          {/* What We Do */}
          <section className="py-20 px-6">
            <div className="max-w-7xl mx-auto">
              <div className="text-center mb-16">
                <h2 className="text-3xl md:text-4xl font-bold text-text-primary mb-4">What We Do</h2>
                <p className="text-text-secondary max-w-2xl mx-auto">Building a community of innovators through collaboration and competition.</p>
              </div>
              <div className="grid md:grid-cols-3 gap-8">
                {[{
                  title: 'Project Development',
                  description: 'Collaborate on innovative projects with team members.',
                  icon: <Code className="w-6 h-6 text-primary" />
                }, {
                  title: 'Hackathon Events',
                  description: 'Participate in and organize hackathon events.',
                  icon: <Layers className="w-6 h-6 text-accent" />
                }, {
                  title: 'Team Management',
                  description: 'Manage club members and track contributions.',
                  icon: <Users className="w-6 h-6 text-info" />
                }].map((item, i) => (
                  <motion.div
                    key={i}
          {/* Featured Projects */}
          <section className="py-20 px-6 bg-bg-panel">
            <div className="max-w-7xl mx-auto">
              <div className="flex items-center justify-between mb-10">
                <div>
                  <h2 className="text-3xl md:text-4xl font-bold text-text-primary mb-2">Featured Projects</h2>
                  <p className="text-text-secondary">Explore innovative projects built by our club members.</p>
                </div>
                <Link to="/projects" className="text-sm font-medium text-primary hover:text-accent transition">
                  View all →
                </Link>
              </div>
              <div className="grid md:grid-cols-3 gap-6">
                {projects.slice(0, 6).map((project) => (
                  <motion.div key={project.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                    <ProjectCard project={project} />
                  </motion.div>
                ))}
          {/* Upcoming Events */}
          <section className="py-20 px-6">
            <div className="max-w-7xl mx-auto">
              <div className="flex items-center justify-between mb-10">
                <div>
                  <h2 className="text-3xl md:text-4xl font-bold text-text-primary mb-2">Upcoming Hackathons</h2>
                  <p className="text-text-secondary">Don't miss our upcoming events and hackathons.</p>
                </div>
                <Link to="/events" className="text-sm font-medium text-primary hover:text-accent transition">
                  View all →
                </Link>
              </div>
              <div className="grid md:grid-cols-3 gap-6">
                {events.slice(0, 3).map((event) => (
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
                      <span>{event.status}</span>
                      {event.registration_link && (
                        <Link to={event.registration_link} className="text-primary font-medium hover:underline">
                          Register
                        </Link>
                      )}
                    </div>
                  </motion.div>
                ))}
                {events.length === 0 && (
                  <div className="col-span-3 card-premium p-12 text-center">
                    <p className="text-text-secondary">No upcoming events.</p>
                  </div>
                )}
              </div>
            </div>
          </section>

          {/* Contact CTA */}
          <section className="py-20 px-6">
            <div className="max-w-4xl mx-auto card-premium text-center p-12 md:p-16 rounded-2xl bg-gradient-to-br from-primary/10 to-accent/10 border-primary/20">
              <h2 className="text-3xl md:text-4xl font-bold text-text-primary mb-4">Ready to Join?</h2>
              <p className="text-text-secondary text-lg mb-8 max-w-xl mx-auto">
                Become part of our vibrant community of innovators and creators.
              </p>
              <Link to="/contact" className="btn btn-primary px-8 py-3">
                <Mail className="w-5 h-5 mr-2" />
                Contact Us
              </Link>
            </div>
          </section>
        </motion.div>
    </div>
  );
};
                {projects.length === 0 && (
                  <div className="col-span-3 card-premium p-12 text-center">
                    <p className="text-text-secondary">No projects available yet.</p>
                  </div>
                )}
              </div>
            </div>
          </section>
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.1 }}
                    className="card-premium p-8"
                  >
                    <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-6">
                      {item.icon}
                    </div>
                    <h3 className="text-xl font-bold text-text-primary mb-3">{item.title}</h3>
                    <p className="text-text-secondary leading-relaxed">{item.description}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>
                  <div className="text-2xl font-bold text-text-primary mb-1">{stat.value}</div>
                  <div className="text-text-secondary text-sm">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </section>
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start"
              >
                <Link to="/projects" className="btn btn-primary px-8 py-3 flex items-center gap-2">
                  <ArrowRight className="w-5 h-5" />
                  Explore Projects
                </Link>
                <Link to="/events" className="btn btn-outline px-8 py-3 flex items-center gap-2">
                  <Play className="w-5 h-5" />
                  View Events
                </Link>
              </motion.div>
            </div>
          </div>
        </section>
      </motion.div>
    </div>
  );
};

export default Home;