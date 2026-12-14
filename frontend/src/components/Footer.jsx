import { Github, Mail, Twitter } from 'lucide-react';

const Footer = () => (
  <footer className="bg-bg-dark border-t border-border pt-12 pb-8 mt-auto">
    <div className="max-w-7xl mx-auto px-6">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
        <div className="col-span-1 md:col-span-2">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-6 h-6 bg-gradient-to-br from-primary to-accent rounded flex items-center justify-center">
              <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C18.832 18.477 17.246 18 15.5 18c-1.747 0-3.332.477-4.5 1.253" />
              </svg>
            </div>
            <span className="font-bold text-lg tracking-tighter text-text-primary">
              Hackathon<span className="text-primary">Club</span>
            </span>
          </div>
          <p className="text-text-secondary text-sm max-w-xs">
            Empowering student innovators through collaborative hackathons, project development, and community building.
          </p>
        </div>
        <div>
          <h4 className="font-semibold text-text-primary mb-4">Quick Links</h4>
          <ul className="space-y-2 text-sm text-text-secondary">
            <li><a href="/projects" className="hover:text-primary transition">Projects</a></li>
            <li><a href="/events" className="hover:text-primary transition">Events</a></li>
            <li><a href="/announcements" className="hover:text-primary transition">Announcements</a></li>
            <li><a href="/contact" className="hover:text-primary transition">Contact Us</a></li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold text-text-primary mb-4">Connect</h4>
          <div className="flex gap-3">
            <a href="#" className="w-10 h-10 rounded-lg bg-border/50 flex items-center justify-center text-text-secondary hover:text-primary hover:bg-border transition">
              <Github className="w-5 h-5" />
            </a>
            <a href="#" className="w-10 h-10 rounded-lg bg-border/50 flex items-center justify-center text-text-secondary hover:text-primary hover:bg-border transition">
              <Twitter className="w-5 h-5" />
            </a>
            <a href="#" className="w-10 h-10 rounded-lg bg-border/50 flex items-center justify-center text-text-secondary hover:text-primary hover:bg-border transition">
              <Mail className="w-5 h-5" />
            </a>
          </div>
        </div>
      </div>
      <div className="border-t border-border pt-8">
        <p className="text-text-muted text-sm text-center">
          &copy; {new Date().getFullYear()} Hackathon Club. All rights reserved.
        </p>
      </div>
    </div>
  </footer>
);

export default Footer;