import { useState } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Phone, Mail, MapPin } from 'lucide-react';
import { toast } from 'sonner';

const CTASection = () => {
  const [formData, setFormData] = useState({
    email: '',
    subject: '',
    message: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 1000));

    toast.success('Message sent successfully! We will get back to you soon.');
    setFormData({ email: '', subject: '', message: '' });
    setIsSubmitting(false);
  };

  return (
    <section id="contact" className="py-24 bg-gradient-to-br from-primary to-primary-dark text-primary-foreground relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-96 h-96 bg-white rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-white rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <h2 className="text-4xl md:text-5xl font-heading font-bold mb-4">
            Contact Us
          </h2>
          <p className="text-xl text-primary-foreground/90">
            Get in touch with our team for expert advice and support
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8 max-w-6xl mx-auto items-stretch">
          {/* Left Column - Contact Info & Map */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex flex-col space-y-6"
          >
            {/* Contact Information */}
            <div className="space-y-6 bg-primary/80 backdrop-blur-sm rounded-lg p-6 flex-shrink-0">
              <div className="flex items-start gap-4">
                <Mail className="w-6 h-6 text-white flex-shrink-0 mt-1" />
                <div>
                  <p className="font-semibold mb-1 text-white">Email:</p>
                  <a href="mailto:info@depotax.co.uk" className="text-white/90 hover:text-white transition-colors">
                    info@depotax.co.uk
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <Phone className="w-6 h-6 text-white flex-shrink-0 mt-1" />
                <div>
                  <p className="font-semibold mb-1 text-white">Call:</p>
                  <div className="space-y-1">
                    <a href="tel:+442036599254" className="block text-white/90 hover:text-white transition-colors">
                      +44 20 3659 9254
                    </a>
                    <a href="tel:+447392438213" className="block text-white/90 hover:text-white transition-colors">
                      +44 739 2438 213
                    </a>
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <MapPin className="w-6 h-6 text-white flex-shrink-0 mt-1" />
                <div>
                  <p className="font-semibold mb-1 text-white">Location:</p>
                  <p className="text-white/90">
                    2 - Sanders Parade, Greyhound Lane,<br />
                    Streatham, London SW16 5NL
                  </p>
                </div>
              </div>
            </div>

            {/* Google Maps Embed */}
            <div className="w-full h-[280px] rounded-lg overflow-hidden shadow-2xl flex-shrink-0">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2490.1234567890123!2d-0.12345678901234567!3d51.12345678901234!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNTHCsDA3JzI0LjQiTiAwwrAwNycyNC40Ilc!5e0!3m2!1sen!2suk!4v1234567890123!5m2!1sen!2suk&q=2+Sanders+Parade,+Greyhound+Lane,+Streatham,+London+SW16+5NL"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="DepoTax Location - 2 Sanders Parade, Greyhound Lane, Streatham, London SW16 5NL"
              />
            </div>
          </motion.div>

          {/* Right Column - Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-white rounded-lg p-8 shadow-2xl flex flex-col"
          >
            <form onSubmit={handleSubmit} className="space-y-6 flex flex-col flex-grow">
              <div className="space-y-2">
                <Label htmlFor="email" className="text-gray-900 font-semibold">Your Email</Label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full"
                  placeholder="Enter your email"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="subject" className="text-gray-900 font-semibold">Subject</Label>
                <Input
                  id="subject"
                  name="subject"
                  type="text"
                  required
                  value={formData.subject}
                  onChange={handleChange}
                  className="w-full"
                  placeholder="Enter subject"
                />
              </div>

              <div className="space-y-2 flex-grow flex flex-col">
                <Label htmlFor="message" className="text-gray-900 font-semibold">Message</Label>
                <Textarea
                  id="message"
                  name="message"
                  required
                  value={formData.message}
                  onChange={handleChange}
                  className="w-full flex-grow min-h-[200px]"
                  placeholder="Enter your message"
                />
              </div>

              <Button
                type="submit"
                size="lg"
                disabled={isSubmitting}
                className="w-full bg-primary hover:bg-primary/90 text-white text-lg px-8 py-6 mt-auto"
              >
                {isSubmitting ? 'Sending...' : 'Send Message'}
              </Button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default CTASection;
