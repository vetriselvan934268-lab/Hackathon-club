import { motion } from 'framer-motion';
import { Github, Globe, Code, Users } from 'lucide-react';

const ProjectCard = ({ project }) => {
  const techs = project.technologies ? project.technologies.split(',').map(t => t.trim()) : [];

  return (
    <motion.div
      whileHover={{ y: -5 }}
      className="card-premium group animate-fade-in"
      style={{ transitionDelay: '0.1s' }}
    >
      <div className="relative h-48 rounded-xl overflow-hidden mb-4 border border-border">
        {project.image_url ? (
          <img src={project.image_url} alt={project.title} className="w-full h-full object-cover" />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center">
            <Code className="w-12 h-12 text-primary/50" />
          </div>
        )}
        <div className="absolute top-3 right-3 flex gap-2">
          {project.github_url && (
            <button className="p-2 bg-black/60 backdrop-blur text-white rounded hover:bg-primary/80 transition">
              <Github className="w-4 h-4" />
            </button>
          )}
          {project.live_url && (
            <button className="p-2 bg-black/60 backdrop-blur text-white rounded hover:bg-primary/80 transition">
              <Globe className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>
      
      <h3 className="text-lg font-bold text-text-primary mb-2 group-hover:text-primary transition">{project.title}</h3>
      <p className="text-text-secondary text-sm mb-4 line-clamp-2">{project.description}</p>
      
      <div className="flex flex-wrap gap-2 mb-4">
        {techs.slice(0, 5).map((tech, i) => (
          <span key={i} className="px-2 py-1 bg-border rounded text-xs text-text-muted">
            {tech}
          </span>
        ))}
      </div>
      
      <div className="flex items-center justify-between text-xs text-text-muted border-t border-border pt-3">
        <span className="flex items-center gap-1.5">
          <Users className="w-3 h-3" />
          {project.member_count || 0} members
        </span>
        <span>
          {project.is_published ? (
            <span className="badge badge-success">Published</span>
          ) : (
            <span className="badge badge-error">Draft</span>
          )}
        </span>
      </div>
    </motion.div>
  );
};

export default ProjectCard;