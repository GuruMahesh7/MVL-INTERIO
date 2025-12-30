import { useState } from 'react';
import { motion } from 'framer-motion';
import { Phone, Mail, MapPin, Send } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

const ContactSection = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);

    const form = e.currentTarget;
    const data = new FormData(form);

    // Append the access key from environment variables
    data.append("access_key", import.meta.env.VITE_WEB3FORMS_ACCESS_KEY);

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: data
      });

      const result = await response.json();

      if (result.success) {
        toast({ title: 'Message Sent!', description: 'We will be in touch soon.' });
        setFormData({ name: '', email: '', subject: '', message: '' });
      } else {
        toast({ title: 'Error', description: result.message || 'Something went wrong. Please try again.', variant: "destructive" });
      }
    } catch (error) {
      toast({ title: 'Error', description: 'Failed to send message. Please check your connection.', variant: "destructive" });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <section id="contact" className="py-24 bg-cream/30">
      <div className="container-custom px-4 lg:px-24">

        {/* Header */}
        <div className="text-center mb-16">
          <p className="text-gold uppercase tracking-[0.2em] text-xs font-bold mb-4">Contact Us</p>
          <h2 className="font-display text-5xl md:text-6xl text-wood-darkest mb-4">
            Get In <span className="text-gold">Touch</span>
          </h2>
          <p className="text-muted-foreground font-sans text-lg">Dream home transformations just a message away.</p>
        </div>

        <div className="grid lg:grid-cols-12 gap-12 text-wood-darkest">

          {/* Left Side - Info Cards */}
          <div className="lg:col-span-5 space-y-6">
            <h3 className="font-display text-2xl mb-8">Contact Information</h3>

            {/* Phone Card */}
            <div className="bg-white p-6 rounded-2xl border border-border/10 dark:border-none flex items-start gap-6 hover:shadow-md transition-shadow">
              <div className="bg-gold/10 p-4 rounded-xl text-gold">
                <Phone size={24} />
              </div>
              <div>
                <h4 className="font-bold text-sm uppercase tracking-wider mb-2">Phone</h4>
                <p className="font-sans text-lg">+91 93910 22433</p>
              </div>
            </div>

            {/* Email Card */}
            <div className="bg-white p-6 rounded-2xl border border-border/10 flex items-start gap-6 hover:shadow-md transition-shadow">
              <div className="bg-gold/10 p-4 rounded-xl text-gold">
                <Mail size={24} />
              </div>
              <div>
                <h4 className="font-bold text-sm uppercase tracking-wider mb-2">Email</h4>
                <p className="font-sans text-base break-all">contact@mvlinterio.com</p>
                <p className="font-sans text-base break-all mt-1">DM on Instagram for Quick Response</p>
              </div>
            </div>

            {/* Location Card */}
            <div className="bg-white p-6 rounded-2xl border border-border/10 flex items-start gap-6 hover:shadow-md transition-shadow">
              <div className="bg-gold/10 p-4 rounded-xl text-gold">
                <MapPin size={24} />
              </div>
              <div>
                <h4 className="font-bold text-sm uppercase tracking-wider mb-2">Locations</h4>
                <div className="space-y-4">
                  <div>
                    <p className="font-bold text-sm mb-1">Company</p>
                    <p className="font-sans text-sm text-gray-600">MVL Interio</p>
                  </div>
                  <div>
                    <p className="font-bold text-sm mb-1">Vishakhapatnam</p>
                    <p className="font-sans text-sm text-gray-600 leading-relaxed">
                      Panorama Hills & Celebrity Towers, Vizag
                    </p>
                  </div>
                  <div>
                    <p className="font-bold text-sm mb-1">Hyderabad</p>
                    <p className="font-sans text-sm text-gray-600 leading-relaxed">
                      Nallagandla & Augusta Residency areas, Hyderabad
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Side - Form */}
          <div className="lg:col-span-7">
            <div className="bg-white border border-border/10 p-8 md:p-12 rounded-[2rem] shadow-sm">
              <form onSubmit={handleSubmit} className="space-y-6">

                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs uppercase tracking-wider font-bold text-wood-darkest">Name</label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="John Doe"
                      className="w-full bg-cream border border-border/20 rounded-lg px-4 py-3 text-wood-darkest focus:outline-none focus:border-gold transition-colors placeholder:text-muted-foreground font-sans shadow-sm"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs uppercase tracking-wider font-bold text-wood-darkest">Email</label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="john@example.com"
                      className="w-full bg-cream border border-border/20 rounded-lg px-4 py-3 text-wood-darkest focus:outline-none focus:border-gold transition-colors placeholder:text-muted-foreground font-sans shadow-sm"
                      required
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-xs uppercase tracking-wider font-bold text-wood-darkest">Subject</label>
                  <input
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    placeholder="How can we help?"
                    className="w-full bg-cream border border-border/20 rounded-lg px-4 py-3 text-wood-darkest focus:outline-none focus:border-gold transition-colors placeholder:text-muted-foreground font-sans shadow-sm"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-xs uppercase tracking-wider font-bold text-wood-darkest">Message</label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Tell us more about your project..."
                    rows={5}
                    className="w-full bg-cream border border-border/20 rounded-lg px-4 py-3 text-wood-darkest focus:outline-none focus:border-gold transition-colors placeholder:text-muted-foreground font-sans resize-none shadow-sm"
                    required
                  />
                </div>

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-wood-darkest text-gold py-4 rounded-lg uppercase tracking-widest font-bold hover:bg-wood-dark transition-colors duration-300 flex items-center justify-center gap-2 mt-4 shadow-lg shadow-wood-darkest/20 disabled:opacity-70 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? 'Sending...' : 'Send Message'} <Send size={18} />
                </motion.button>

              </form>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default ContactSection;
