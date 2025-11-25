import { Building2, Users, User } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

const KeyServices = () => {
  const navigate = useNavigate();
  const goToDeveloperHire = () => navigate('/developerhire');

  const services = [
    {
      icon: Building2,
      title: 'Limited Companies',
      features: [
        'Company formation & registration',
        'Annual accounts & tax returns',
        'VAT registration & returns',
        'Corporation tax planning',
      ],
    },
    {
      icon: Users,
      title: 'Contractors',
      features: [
        'IR35 compliance support',
        'Contractor accounting services',
        'Expense management',
        'Quarterly tax planning',
      ],
    },
    {
      icon: User,
      title: 'Individuals',
      features: [
        'Self-assessment tax returns',
        'Personal tax planning',
        'Capital gains tax advice',
        'HMRC correspondence',
      ],
    },
  ];

  return (
    <section className="py-24 bg-secondary/30">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-heading font-bold mb-4">
            Our <span className="text-gradient">Key Services</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Tailored solutions for businesses and individuals
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
              >
                <Card className="p-8 h-full hover-lift shadow-card hover:shadow-elegant transition-all duration-300 flex flex-col">
                  <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mb-6">
                    <Icon className="w-8 h-8 text-primary" />
                  </div>
                  <h3 className="text-2xl font-heading font-bold mb-4">
                    {service.title}
                  </h3>
                  <ul className="space-y-3 mb-6 flex-grow">
                    {service.features.map((feature) => (
                      <li key={feature} className="flex items-start">
                        <span className="w-1.5 h-1.5 bg-primary rounded-full mt-2 mr-3 flex-shrink-0" />
                        <span className="text-muted-foreground">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <Button variant="outline" className="w-full group mt-auto" onClick={goToDeveloperHire}>
                    Learn More
                    <span className="ml-2 group-hover:translate-x-1 transition-transform">→</span>
                  </Button>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default KeyServices;
