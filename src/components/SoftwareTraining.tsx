import { motion } from 'framer-motion';
import { GraduationCap } from 'lucide-react';
import { Button } from '@/components/ui/button';
import teamCollab from '@/assets/team-collab.jpg';
import { useNavigate } from 'react-router-dom';

const SoftwareTraining = () => {
  const navigate = useNavigate();

  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center">
                <GraduationCap className="w-6 h-6 text-primary" />
              </div>
              <h2 className="text-4xl font-heading font-bold">
                Free Accounting <span className="text-gradient">Software Training</span>
              </h2>
            </div>
            
            <p className="text-lg text-muted-foreground mb-6">
              We provide comprehensive training on industry-leading accounting software to help you manage your finances efficiently.
            </p>

            <div className="space-y-4 mb-8">
              <div className="flex items-start gap-3">
                <div className="w-2 h-2 bg-primary rounded-full mt-2" />
                <div>
                  <h4 className="font-heading font-semibold mb-1">Xero Cloud Accounting</h4>
                  <p className="text-muted-foreground text-sm">Beautiful software for small businesses</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-2 h-2 bg-primary rounded-full mt-2" />
                <div>
                  <h4 className="font-heading font-semibold mb-1">Sage Business Cloud</h4>
                  <p className="text-muted-foreground text-sm">Complete accounting and payroll solution</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-2 h-2 bg-primary rounded-full mt-2" />
                <div>
                  <h4 className="font-heading font-semibold mb-1">QuickBooks Online</h4>
                  <p className="text-muted-foreground text-sm">Easy-to-use accounting for growing businesses</p>
                </div>
              </div>
            </div>

            <Button size="lg" className="shadow-elegant" onClick={() => navigate('/developerhire')}>
              Learn More About Training
            </Button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="rounded-2xl overflow-hidden shadow-elegant">
              <img
                src={teamCollab}
                alt="Software Training"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -right-6 bg-primary text-primary-foreground p-6 rounded-2xl shadow-elegant">
              <p className="text-sm font-semibold mb-1">Certified Partners</p>
              <p className="text-3xl font-bold">100%</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default SoftwareTraining;
