import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { Search, Code, Github, Globe, Layers } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import projectService from '../services/projectService';
import ProjectCard from '../components/ProjectCard';

const Projects = () => {
  const { isOwner } = useAuth();
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');

  useEffect(() => {
    loadProjects();
  }, [search]);

  const loadProjects = async () => {
    try {
      const res = await projectService.getProjects({ search });
      setProjects(res.data.projects || []);
    } catch (error) {
      console.error('Projects error:', error);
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
            <h1 className="text-2xl font-bold text-text-primary">Projects</h1>
            <p className="text-text-secondary">Explore projects built by our club members.</p>
          </div>
          {isOwner && (
            <button className="btn btn-primary">
              <Layers className="w-4 h-4 mr-2" />
              Add Project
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
            placeholder="Search projects..."
          />
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {projects.map((project) => (
            <motion.div key={project.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <ProjectCard project={project} />
            </motion.div>
          ))}
          {projects.length === 0 && (
            <div className="col-span-3 card-premium p-12 text-center">
              <Code className="w-16 h-16 text-text-muted mx-auto mb-4" />
              <p className="text-text-secondary">No projects available yet.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Projects;