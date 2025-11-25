import { FileText, TrendingUp, DollarSign, Briefcase, Home, Calculator, Rocket, Shield, MoreHorizontal } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { motion } from 'framer-motion';

const ServicesGrid = () => {
  const services = [
    {
      icon: FileText,
      title: 'Accounting & Bookkeeping',
      description: 'Professional bookkeeping and accounting services for businesses of all sizes.',
    },
    {
      icon: TrendingUp,
      title: 'Management Accounts',
      description: 'Detailed financial reports to help you make informed business decisions.',
    },
    {
      icon: DollarSign,
      title: 'Payroll Services',
      description: 'Efficient payroll management ensuring compliance and accuracy.',
    },
    {
      icon: Briefcase,
      title: 'Value Added Services',
      description: 'Business advisory and strategic planning to drive growth.',
    },
    {
      icon: Home,
      title: 'Property Accounting',
      description: 'Specialized accounting services for property investors and landlords.',
    },
    {
      icon: Calculator,
      title: 'Self Assessment & Tax Returns',
      description: 'Expert assistance with personal and corporate tax returns.',
    },
    {
      icon: Rocket,
      title: 'Business Startup',
      description: 'Complete support for new businesses from formation to launch.',
    },
    {
      icon: Shield,
      title: 'Tax Investigation',
      description: 'Professional representation and support during HMRC investigations.',
    },
    {
      icon: MoreHorizontal,
      title: 'Other Services',
      description: 'Additional tailored solutions to meet your specific needs.',
    },
  ];

  return (
    <section id="services" className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-heading font-bold mb-4">
            Comprehensive <span className="text-gradient">Business Solutions</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Full-service accounting and tax support for every stage of your business journey
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card className="p-6 h-full hover-lift shadow-card hover:shadow-elegant transition-all duration-300 cursor-pointer group">
                  <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                    <Icon className="w-7 h-7 text-primary" />
                  </div>
                  <h3 className="text-xl font-heading font-bold mb-2">
                    {service.title}
                  </h3>
                  <p className="text-muted-foreground text-sm">
                    {service.description}
                  </p>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ServicesGrid;
