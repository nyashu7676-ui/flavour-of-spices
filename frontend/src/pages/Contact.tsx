import { useEffect, useState } from 'react';
import { Phone, MapPin, Clock, CheckCircle, Loader2 } from 'lucide-react';
import { SiWhatsapp } from 'react-icons/si';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { useSubmitMessage } from '../hooks/useQueries';

const PHONE = '+91 98765 43210';
const PHONE_HREF = 'tel:+919876543210';
const WHATSAPP_HREF = 'https://wa.me/919876543210?text=Hi%2C%20I%20have%20a%20query%20for%20Flavour%20of%20Spices!';

export default function Contact() {
  const [form, setForm] = useState({ name: '', phone: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const mutation = useSubmitMessage();

  useEffect(() => {
    document.title = 'Contact Us – Flavour of Spices | Reserve a Table in Surathkal';
    const meta = document.querySelector('meta[name="description"]');
    const content = 'Contact Flavour of Spices in Surathkal, Mangaluru. Call us, chat on WhatsApp, or fill out our form to reserve a table. Open 11 AM – 11 PM daily. Best cafe near NITK.';
    if (meta) meta.setAttribute('content', content);
    else {
      const m = document.createElement('meta');
      m.name = 'description';
      m.content = content;
      document.head.appendChild(m);
    }
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await mutation.mutateAsync(form);
      setSubmitted(true);
    } catch {
      // error handled via mutation.isError
    }
  };

  return (
    <div className="pb-24 md:pb-8">
      {/* Page Header */}
      <div className="bg-surface border-b border-border py-10 text-center">
        <h1 className="font-serif text-4xl sm:text-5xl font-bold text-foreground mb-2">
          Get in <span className="text-gold">Touch</span>
        </h1>
        <p className="text-muted-foreground">We'd love to hear from you</p>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          {/* Left: Info */}
          <div className="space-y-8">
            {/* Quick Contact */}
            <div className="space-y-4">
              <h2 className="font-serif text-2xl font-bold text-foreground">Contact Info</h2>
              <a
                href={PHONE_HREF}
                className="flex items-center gap-4 bg-surface-raised border border-border/50 rounded-xl p-4 hover:border-gold/40 transition-colors group"
              >
                <div className="w-12 h-12 rounded-full bg-gold/10 flex items-center justify-center shrink-0">
                  <Phone size={22} className="text-gold" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground uppercase tracking-wider mb-0.5">Call Us</p>
                  <p className="font-semibold text-gold text-lg group-hover:underline">{PHONE}</p>
                </div>
              </a>
              <a
                href={WHATSAPP_HREF}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 bg-surface-raised border border-border/50 rounded-xl p-4 hover:border-[#25D366]/40 transition-colors group"
              >
                <div className="w-12 h-12 rounded-full bg-[#25D366]/10 flex items-center justify-center shrink-0">
                  <SiWhatsapp size={22} className="text-[#25D366]" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground uppercase tracking-wider mb-0.5">WhatsApp</p>
                  <p className="font-semibold text-[#25D366] group-hover:underline">Chat with us</p>
                </div>
              </a>
              <div className="flex items-start gap-4 bg-surface-raised border border-border/50 rounded-xl p-4">
                <div className="w-12 h-12 rounded-full bg-gold/10 flex items-center justify-center shrink-0">
                  <MapPin size={22} className="text-gold" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground uppercase tracking-wider mb-0.5">Address</p>
                  <p className="font-medium text-foreground">Surathkal, Mangaluru,</p>
                  <p className="font-medium text-foreground">Karnataka 575014</p>
                </div>
              </div>
              <div className="flex items-center gap-4 bg-surface-raised border border-border/50 rounded-xl p-4">
                <div className="w-12 h-12 rounded-full bg-gold/10 flex items-center justify-center shrink-0">
                  <Clock size={22} className="text-gold" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground uppercase tracking-wider mb-0.5">Hours</p>
                  <p className="font-semibold text-foreground">11 AM – 11 PM</p>
                  <p className="text-muted-foreground text-sm">Open All Days</p>
                </div>
              </div>
            </div>

            {/* Google Maps */}
            <div>
              <h2 className="font-serif text-2xl font-bold text-foreground mb-4">Find Us</h2>
              <div className="rounded-xl overflow-hidden border border-border/50 shadow-md">
                <iframe
                  title="Flavour of Spices location on Google Maps"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3886.0!2d74.7933!3d13.0143!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bbf6b0000000001%3A0x0!2sSurathkal%2C+Mangaluru%2C+Karnataka+575014!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
                  width="100%"
                  height="250"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>
          </div>

          {/* Right: Contact Form */}
          <div>
            <h2 className="font-serif text-2xl font-bold text-foreground mb-6">Send Us a Message</h2>
            {submitted ? (
              <div className="flex flex-col items-center justify-center py-12 gap-4 text-center bg-surface-raised border border-border/50 rounded-xl">
                <CheckCircle size={52} className="text-gold" />
                <h3 className="font-serif text-xl font-bold text-gold">Message Sent!</h3>
                <p className="text-muted-foreground text-sm max-w-xs">
                  Thank you, {form.name}! We've received your message and will get back to you shortly.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5 bg-surface-raised border border-border/50 rounded-xl p-6">
                <div className="space-y-1.5">
                  <Label htmlFor="contact-name" className="text-foreground/80 text-sm">Full Name *</Label>
                  <Input
                    id="contact-name"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Your name"
                    required
                    className="bg-surface border-border text-foreground placeholder:text-muted-foreground focus:border-gold"
                  />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="contact-phone" className="text-foreground/80 text-sm">Phone Number *</Label>
                  <Input
                    id="contact-phone"
                    name="phone"
                    type="tel"
                    value={form.phone}
                    onChange={handleChange}
                    placeholder="+91 98765 43210"
                    required
                    className="bg-surface border-border text-foreground placeholder:text-muted-foreground focus:border-gold"
                  />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="contact-message" className="text-foreground/80 text-sm">Message *</Label>
                  <Textarea
                    id="contact-message"
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    placeholder="How can we help you? Reservation, inquiry, feedback..."
                    required
                    rows={5}
                    className="bg-surface border-border text-foreground placeholder:text-muted-foreground focus:border-gold resize-none"
                  />
                </div>
                {mutation.isError && (
                  <p className="text-destructive text-sm">Something went wrong. Please try again.</p>
                )}
                <Button
                  type="submit"
                  disabled={mutation.isPending}
                  className="w-full bg-gold text-primary-foreground hover:opacity-90 font-semibold py-3 text-base"
                >
                  {mutation.isPending ? (
                    <><Loader2 size={18} className="animate-spin mr-2" /> Sending...</>
                  ) : (
                    'Send Message'
                  )}
                </Button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
