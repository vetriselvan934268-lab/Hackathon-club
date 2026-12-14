import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { Search, FolderKanban, Trash2, Edit3, Code, Github, Globe } from 'lucide-react';
import { Link } from 'react-router-dom';
import projectService from '../services/projectService';
import { error as showError } from '../context/NotificationContext';

const ManageProjects = () => {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const { error } = { error: showError };

  useEffect(() => {
    loadProjects();
  }, [search]);

  const loadProjects = async () => {
    try {
      const res = await projectService.getProjects({ search });
      setProjects(res.data.projects || []);
    } catch (err) {
      error(err.response?.data?.message || 'Failed to load projects');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!confirm('Are you sure you want to delete this project?')) return;
    try {
      await projectService.deleteProject(id);
      setProjects(projects.filter(p => p.id !== id));
    } catch (err) {
      error(err.response?.data?.message || 'Failed to delete project');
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
            <h1 className="text-2xl font-bold text-text-primary">Manage Projects</h1>
            <p className="text-text-secondary">View and manage club projects.</p>
          </div>
          <Link to="/admin/projects/add" className="btn btn-primary">
            <FolderKanban className="w-4 h-4 mr-2" />
            Add Project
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
            placeholder="Search projects..."
          />
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {projects.map((project) => (
            <motion.div key={project.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="card-premium p-6">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="font-bold text-text-primary">{project.title}</h3>
                  <p className="text-text-secondary text-sm mt-1">{project.category || 'General'}</p>
                </div>
                <span className={`px-2 py-1 rounded text-xs font-medium ${project.is_published ? 'bg-green-900/20 text-green-400' : 'bg-red-900/20 text-red-400'}`}>
                  {project.is_published ? 'Published' : 'Draft'}
                </span>
              </div>
              <p className="text-text-secondary text-sm mb-4 line-clamp-2">{project.description}</p>
              <div className="flex gap-2 mb-4">
                {project.technologies?.split(',').slice(0, 3).map((tech, i) => (
                  <span key={i} className="px-2 py-1 bg-border rounded text-xs text-text-muted">
                    {tech.trim()}
                  </span>
                ))}
              </div>
              <div className="flex gap-2">
                <Link to={`/projects/${project.id}`} className="flex-1 btn btn-sm btn-outline text-center">
                  View
                </Link>
                <Link to={`/admin/projects/${project.id}/edit`} className="flex-1 btn btn-sm btn-secondary text-center">
                  Edit
                </Link>
                <button onClick={() => handleDelete(project.id)} className="flex-1 btn btn-sm btn-danger text-center">
                  Delete
                </button>
              </div>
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

export default ManageProjects;