import { motion } from 'framer-motion';

const Affiliations = () => {
  const affiliations = [
    { name: 'Sage', logo: '/sage.svg' },
    { name: 'Xero', logo: '/xero.svg' },
    { name: 'IFA', logo: '/IFA.png' },
    { name: 'ACCA', logo: '/acca.svg' },
  ];

  // Duplicate affiliations for seamless infinite scroll
  const duplicatedAffiliations = [...affiliations, ...affiliations];

  return (
    <section className="py-24 bg-secondary/20 overflow-hidden">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-heading font-bold mb-4">
            Our <span className="text-gradient">Affiliations</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Trusted partnerships with industry-leading software providers
          </p>
        </motion.div>

        <div className="max-w-6xl mx-auto">
          <div className="relative overflow-hidden">
            <div className="flex animate-scroll w-fit">
              {duplicatedAffiliations.map((affiliation, index) => (
                <div
                  key={`${affiliation.name}-${index}`}
                  className="flex-shrink-0 px-2 md:px-4 w-[calc(50%-0.5rem)] md:w-[calc(25%-1rem)]"
                >
                  <div className="bg-white rounded-lg md:rounded-xl p-3 md:p-6 shadow-card hover:shadow-elegant transition-all duration-300 hover-lift w-full aspect-[2/1] md:aspect-[2/1] flex items-center justify-center grayscale hover:grayscale-0">
                    <img
                      src={affiliation.logo}
                      alt={affiliation.name}
                      className="max-w-full max-h-full object-contain"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Affiliations;
