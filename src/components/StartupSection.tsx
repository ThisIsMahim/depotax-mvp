import { motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import startupSupport from '@/assets/startup-support.jpg';
import { useNavigate } from 'react-router-dom';

const StartupSection = () => {
  const benefits = [
    'Company formation and registration',
    'Business plan development',
    'Funding and finance advice',
    'Tax planning and optimization',
    'Accounting system setup',
    'Ongoing support and mentorship',
  ];
  const navigate = useNavigate();
  const goToDeveloperHire = () => navigate('/developerhire');

  return (
    <section className="py-24 bg-secondary/30">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="order-2 md:order-1"
          >
            <div className="rounded-2xl overflow-hidden shadow-elegant">
              <img
                src={startupSupport}
                alt="Startup Support"
                className="w-full h-full object-cover"
              />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="order-1 md:order-2"
          >
            <h2 className="text-4xl md:text-5xl font-heading font-bold mb-6">
              Complete <span className="text-gradient">Startup Packages</span>
            </h2>
            
            <p className="text-lg text-muted-foreground mb-8">
              Launch your business with confidence. Our comprehensive startup packages include everything you need to establish a strong financial foundation.
            </p>

            <ul className="space-y-4 mb-8">
              {benefits.map((benefit) => (
                <li key={benefit} className="flex items-center gap-3">
                  <CheckCircle2 className="w-6 h-6 text-primary flex-shrink-0" />
                  <span className="text-foreground">{benefit}</span>
                </li>
              ))}
            </ul>

            <Button onClick={goToDeveloperHire} size="lg" className="shadow-elegant">
              Explore Startup Packages
            </Button>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default StartupSection;
