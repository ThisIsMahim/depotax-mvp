import { Check } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { motion } from 'framer-motion';
import AppointmentDialog from '@/components/AppointmentDialog';

const WhyChooseUs = () => {
  const features = [
    "We can draft your Companies Accounts within 20 days*",
    "We provide you with Unlimited Phone Support.",
    "We will give you a free tax review.",
    "All of your work will have a **100% guarantee** of meeting the deadline.",
    "Since we have been dealing in the UK for past 10 years, we are accustomed to the local legal environment.",
    "Quality Assurance is key Aspect of our firm. The respective Head of Department understands the clients' need and assigns a team that has relevant sector expertise. In addition to the continued communication, the Head of Department outlines the procedures, assists the client with the assignment, reviews the deliverable and delivers it to the client after ensuring the quality of the deliverable",
    "Our office at Greyhound Lane, London SW16 5NL is accessible directly through the British Rail and we offer free parking outside our office"
  ];

  const cards = [
    {
      number: "01",
      title: "Credible Team Network",
      description: "Our team is comprised of qualified accountants, who have valuable experience in advising, monitoring, and coordinating with clients to make sure that all necessary regulatory requirements are fulfilled."
    },
    {
      number: "02",
      title: "Modern Infrastructure",
      description: "We are a friendly & approachable, independent registered firm of Professional accountants, operating from welcoming offices suited with most cutting edge and digital infrastructure we can find in this line of work."
    },
    {
      number: "03",
      title: "Diverse Abilities",
      description: "We deal with every aspect of your tax, ranging from the preparation and submission of your self-assessment tax returns to pro-actively managing your tax affairs for partnerships, Limited companies and contractorship."
    },
    {
      number: "04",
      title: "Professional Work Ethics",
      description: "DepoTax has the ability to offer comprehensive tailor-made solutions to its diversified clientele with utmost professionalism. We don't consider any job small and give our whole to any and every client."
    },
    {
      number: "05",
      title: "Always Meeting the Deadlines",
      description: "Our highly experienced and skilled management team of SFA is capable of performing complex and daunting tasks seamlessly while meeting tight deadlines."
    },
    {
      number: "06",
      title: "Long Term Relationships",
      description: "Our team is focused on building long-term relationships and craft practical, and affordable solutions for the best interest of our respectable clients. You won't believe it but we hold 5.0 Star rating on our Google Profile."
    }
  ];

  return (
    <>
      {/* Red Background Section */}
      <section id="about" className="py-12 md:py-16 bg-primary">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-[3fr_1px_1fr] gap-8 md:gap-12 max-w-6xl mx-auto">
            {/* Left Section: Why choose us? */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-white"
            >
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold mb-8 md:mb-10 leading-tight">
                Why choose us?
              </h2>
              <ul className="space-y-4 md:space-y-5">
                {features.map((feature, index) => (
                  <li key={index} className="flex items-start gap-3 md:gap-4">
                    <div className="flex-shrink-0 w-6 h-6 md:w-7 md:h-7 rounded-full border-2 border-white flex items-center justify-center mt-0.5">
                      <Check className="w-4 h-4 md:w-5 md:h-5 text-white stroke-[2.5]" />
                    </div>
                    <span className="text-white text-base md:text-lg leading-relaxed font-body">
                      {feature.split('**').map((part, i) => 
                        i % 2 === 1 ? (
                          <strong key={i} className="font-semibold italic">{part}</strong>
                        ) : (
                          part
                        )
                      )}
                    </span>
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* Vertical Divider */}
            <div className="hidden md:block w-px bg-white h-full"></div>

            {/* Right Section: Special Availability Hours */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-white"
            >
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold mb-8 md:mb-10 leading-tight">
                Special Availability Hours
              </h2>
              <div className="space-y-6 mb-8 md:mb-10">
                <div>
                  <h3 className="text-xl md:text-2xl font-heading font-bold mb-2">Saturdays:</h3>
                  <p className="text-base md:text-lg font-body">Always Open</p>
                </div>
                <div>
                  <h3 className="text-xl md:text-2xl font-heading font-bold mb-2">Sundays:</h3>
                  <p className="text-base md:text-lg font-body">Available (Appointments Only)</p>
                </div>
              </div>
              <AppointmentDialog>
                <Button
                  variant="outline"
                  size="lg"
                  className="border-2 border-white text-white bg-transparent hover:bg-white hover:text-primary transition-all duration-300 text-base md:text-lg font-heading font-semibold px-8 py-6 rounded-md shadow-none hover:shadow-lg"
                >
                  Book an Appointment
                </Button>
              </AppointmentDialog>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Cards Grid Section */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-0 max-w-6xl mx-auto bg-white border border-gray-200 rounded-lg overflow-hidden shadow-sm">
            {cards.map((card, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className={`
                  p-8 bg-white
                  ${index % 3 !== 2 ? 'border-r border-gray-200' : ''}
                  ${index < 3 ? 'border-b border-gray-200' : ''}
                `}
              >
                <div className="text-primary text-4xl font-bold mb-4">
                  {card.number}
                </div>
                <h3 className="text-xl font-heading font-bold text-foreground mb-3">
                  {card.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {card.description.includes('Google Profile') ? (
                    <>
                      {card.description.split('Google Profile')[0]}
                      <a 
                        href="https://www.google.com/search?q=DepoTax" 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="text-primary hover:underline font-medium"
                      >
                        Google Profile
                      </a>
                      {card.description.split('Google Profile')[1]}
                    </>
                  ) : (
                    card.description
                  )}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default WhyChooseUs;
