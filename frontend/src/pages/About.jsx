import { motion } from 'framer-motion';
import { Users, Code, Layers, Mail, Github } from 'lucide-react';

const About = () => (
  <div className="min-h-screen pt-20 px-6 pb-12">
    <section className="max-w-7xl mx-auto">
      <div className="text-center mb-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium mb-4"
        >
          <Users className="w-4 h-4" />
          About Club
        </motion.div>
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-4xl md:text-5xl font-bold text-text-primary mb-6"
        >
          About Hackathon Club
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-text-secondary text-lg max-w-2xl mx-auto leading-relaxed"
        >
          We are a passionate community of student innovators dedicated to building
          amazing projects, hosting hackathons, and fostering technical excellence
          on campus.
        </motion.p>
      </div>

      <div className="grid md:grid-cols-2 gap-12">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="space-y-6"
        >
          <div className="card-premium p-6">
            <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
              <Code className="w-6 h-6 text-primary" />
            </div>
            <h3 className="text-xl font-bold text-text-primary mb-2">Our Mission</h3>
            <p className="text-text-secondary leading-relaxed">
              To empower students with the skills, resources, and community they need
              to turn ideas into reality through technology and collaboration.
            </p>
          </div>
          <div className="card-premium p-6">
            <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center mb-4">
              <Layers className="w-6 h-6 text-accent" />
            </div>
            <h3 className="text-xl font-bold text-text-primary mb-2">Our Vision</h3>
            <p className="text-text-secondary leading-relaxed">
              To be the leading hackathon club in the region, known for innovation,
              excellence, and producing award-winning projects.
            </p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="space-y-6"
        >
          <div className="card-premium p-6">
            <div className="w-12 h-12 rounded-xl bg-info/10 flex items-center justify-center mb-4">
              <Mail className="w-6 h-6 text-info" />
            </div>
            <h3 className="text-xl font-bold text-text-primary mb-2">Get in Touch</h3>
            <p className="text-text-secondary leading-relaxed mb-4">
              Have questions about joining the club or partnering with us?
              Reach out to us today.
            </p>
            <a href="/contact" className="btn btn-primary flex items-center gap-2 w-fit">
              Contact Us <Mail className="w-4 h-4" />
            </a>
          </div>
          <div className="card-premium p-6">
            <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
              <Github className="w-6 h-6 text-primary" />
            </div>
            <h3 className="text-xl font-bold text-text-primary mb-2">Open Source</h3>
            <p className="text-text-secondary leading-relaxed mb-4">
              All our projects are open source. Contribute and build with us on GitHub.
            </p>
            <a href="#" className="btn btn-outline flex items-center gap-2 w-fit">
              GitHub <Github className="w-4 h-4" />
            </a>
          </div>
        </motion.div>
      </div>

      <div className="mt-16 card-premium p-8 md:p-12">
        <h3 className="text-2xl font-bold text-text-primary mb-6 text-center">Our Values</h3>
        <div className="grid md:grid-cols-3 gap-6">
          {[{
            title: 'Innovation',
            desc: 'Pushing boundaries and exploring new technologies.'
          }, {
            title: 'Collaboration',
            desc: 'Working together to achieve more than we could alone.'
          }, {
            title: 'Excellence',
            desc: 'Striving for quality in everything we build.'
          }].map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="p-6 bg-bg-card rounded-xl border border-border"
            >
              <h4 className="font-bold text-text-primary mb-2">{item.title}</h4>
              <p className="text-text-secondary text-sm">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  </div>
);

export default About;