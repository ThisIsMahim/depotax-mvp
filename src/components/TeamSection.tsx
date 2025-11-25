import { motion } from 'framer-motion';
import { Linkedin, Twitter, Facebook } from 'lucide-react';
import { Link } from 'react-router-dom';

const TeamSection = () => {
  const team = [
    {
      name: 'Ajmal Baig',
      role: 'Managing Director',
      image: '/ajmal-baig.png',
    },
    {
      name: 'Ali Shan',
      role: 'Senior Tax Consultant',
      image: '/ali-shan.png',
    },
    {
      name: 'Taimoor',
      role: 'Accounting Manager',
      image: '/taimoor.png',
    },
  ];

  return (
    <section id="team" className="py-24 bg-background">
      <div className="container flex flex-col items-center gap-10 mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16 space-y-6"
        >
          <h2 className="text-4xl md:text-5xl font-heading font-bold mb-4">
            Our <span className="text-gradient">Team</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Meet our dedicated professionals committed to your success
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-10 lg:gap-16 max-w-6xl mx-auto">
          {team.map((member, index) => (
            <motion.div
              key={member.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="text-center group"
            >
              <div className="relative mb-6 mx-auto w-56 h-56">
                <div className="absolute inset-0 bg-gradient-to-br from-primary via-primary/80 to-primary/60 rounded-full blur-2xl opacity-30 group-hover:opacity-50 transition-opacity duration-500" />
                <div className="relative w-full h-full rounded-full overflow-hidden border-4 border-white/90 shadow-2xl hover:shadow-primary/30 transition-all duration-500 group-hover:scale-105 group-hover:border-primary/50">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                </div>
              </div>
              
              <h3 className="text-2xl md:text-3xl font-heading font-bold mb-2 text-foreground group-hover:text-primary transition-colors duration-300">
                {member.name}
              </h3>
              <p className="text-muted-foreground mb-6 text-base md:text-lg font-medium">{member.role}</p>
              
              <div className="flex items-center justify-center gap-4">
                <motion.a
                  href="/developerhire"
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-11 h-11 rounded-full bg-gradient-to-br from-secondary/60 to-secondary/40 backdrop-blur-sm flex items-center justify-center hover:bg-gradient-to-br hover:from-primary hover:to-primary/80 hover:text-white hover:shadow-lg hover:shadow-primary/30 transition-all duration-300 border border-border/50 hover:border-primary/50"
                  aria-label="LinkedIn"
                >
                  <Linkedin className="w-5 h-5" />
                </motion.a>
                <motion.a
                  href="/developerhire"
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-11 h-11 rounded-full bg-gradient-to-br from-secondary/60 to-secondary/40 backdrop-blur-sm flex items-center justify-center hover:bg-gradient-to-br hover:from-primary hover:to-primary/80 hover:text-white hover:shadow-lg hover:shadow-primary/30 transition-all duration-300 border border-border/50 hover:border-primary/50"
                  aria-label="Twitter"
                >
                  <Twitter className="w-5 h-5" />
                </motion.a>
                <motion.a
                  href="/developerhire"
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-11 h-11 rounded-full bg-gradient-to-br from-secondary/60 to-secondary/40 backdrop-blur-sm flex items-center justify-center hover:bg-gradient-to-br hover:from-primary hover:to-primary/80 hover:text-white hover:shadow-lg hover:shadow-primary/30 transition-all duration-300 border border-border/50 hover:border-primary/50"
                  aria-label="Facebook"
                >
                  <Facebook className="w-5 h-5" />
                </motion.a>
              </div>
            </motion.div>
          ))}
        </div>
        <Link
            to="/developerhire"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-6 py-3 font-semibold text-white shadow-lg shadow-primary/30 transition hover:-translate-y-0.5 hover:bg-primary/90"
          >
            See all
          </Link>
      </div>
    </section>
  );
};

export default TeamSection;
