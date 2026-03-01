import { useEffect } from 'react';
import { Link } from '@tanstack/react-router';
import { Phone, MapPin, Clock, Star } from 'lucide-react';
import { SiWhatsapp } from 'react-icons/si';

const PHONE_HREF = 'tel:+919876543210';
const WHATSAPP_HREF = 'https://wa.me/919876543210?text=Hi%2C%20I%20would%20like%20to%20know%20more%20about%20Flavour%20of%20Spices!';

export default function About() {
  useEffect(() => {
    document.title = 'About Us – Flavour of Spices | Local Cafe in Surathkal';
    const meta = document.querySelector('meta[name="description"]');
    const content = 'Learn about Flavour of Spices, a beloved local cafe in Surathkal, Mangaluru. Our story, mission, and commitment to fresh, affordable food for families, students, and the community near NITK.';
    if (meta) meta.setAttribute('content', content);
    else {
      const m = document.createElement('meta');
      m.name = 'description';
      m.content = content;
      document.head.appendChild(m);
    }
  }, []);

  return (
    <div className="pb-24 md:pb-8">
      {/* Hero Banner */}
      <div className="relative h-64 sm:h-80 overflow-hidden">
        <img
          src="/assets/generated/cafe-interior.dim_900x600.png"
          alt="Cozy cafe interior with warm ambient lighting at Flavour of Spices, Surathkal"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-10">
          <h1 className="font-serif text-4xl sm:text-5xl font-bold text-foreground">
            Our <span className="text-gold">Story</span>
          </h1>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12 space-y-16">
        {/* Story Section */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
          <div>
            <h2 className="font-serif text-3xl font-bold text-foreground mb-4">
              Born in <span className="text-gold">Surathkal</span>
            </h2>
            <p className="text-foreground/75 leading-relaxed mb-4">
              Flavour of Spices started with a simple dream — to create a place where everyone in Surathkal could enjoy great food without burning a hole in their pocket. Nestled in the heart of Surathkal, just a stone's throw from NITK, we opened our doors to serve the vibrant community of students, families, and working professionals.
            </p>
            <p className="text-foreground/75 leading-relaxed">
              From our first pizza to our hundredth milkshake, every dish we serve is crafted with care, using fresh ingredients and recipes perfected over time. We believe that good food brings people together, and that's exactly what we set out to do.
            </p>
          </div>
          <div className="rounded-2xl overflow-hidden border border-border/50 shadow-gold">
            <img
              src="/assets/generated/cafe-interior.dim_900x600.png"
              alt="Warm and inviting interior of Flavour of Spices cafe in Surathkal"
              className="w-full h-64 object-cover"
            />
          </div>
        </section>

        {/* Mission */}
        <section className="bg-surface border border-border/50 rounded-2xl p-8 sm:p-10">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-full bg-gold/15 flex items-center justify-center">
              <Star size={20} className="text-gold fill-gold" />
            </div>
            <h2 className="font-serif text-2xl font-bold text-foreground">Our Mission</h2>
          </div>
          <p className="text-foreground/75 leading-relaxed text-lg">
            To be Surathkal's most loved cafe — a place where every guest feels at home, every meal is a delight, and every visit is worth coming back for. We are committed to serving fresh, flavorful food at prices that make great dining accessible to all.
          </p>
        </section>

        {/* Local Focus */}
        <section>
          <h2 className="font-serif text-3xl font-bold text-foreground mb-6">
            Rooted in the <span className="text-gold">Community</span>
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            {[
              {
                icon: MapPin,
                title: 'Near NITK',
                desc: 'Conveniently located near the National Institute of Technology Karnataka, we\'re the go-to spot for students and faculty alike.',
              },
              {
                icon: Clock,
                title: 'Always Open',
                desc: 'Open 11 AM to 11 PM every single day — because hunger doesn\'t follow a schedule.',
              },
              {
                icon: Star,
                title: 'Community Favorite',
                desc: 'With 64+ Google reviews and a 4.6 rating, we\'re proud to be Surathkal\'s most trusted cafe.',
              },
            ].map((item) => (
              <div key={item.title} className="bg-surface-raised border border-border/50 rounded-xl p-5 hover:border-gold/30 transition-colors">
                <div className="w-10 h-10 rounded-full bg-gold/10 flex items-center justify-center mb-3">
                  <item.icon size={20} className="text-gold" />
                </div>
                <h3 className="font-serif font-semibold text-foreground mb-2">{item.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Owner Message */}
        <section className="relative bg-surface border border-gold/20 rounded-2xl p-8 sm:p-10 overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-gold/5 rounded-full -translate-y-1/2 translate-x-1/2" />
          <div className="relative">
            <div className="text-gold text-5xl font-serif leading-none mb-4">"</div>
            <blockquote className="text-foreground/80 text-lg leading-relaxed italic mb-6">
              We started Flavour of Spices because we wanted to create a space where people could come, relax, and enjoy truly good food. Every dish on our menu is something we're proud of. When our customers leave with a smile, that's our greatest reward. Thank you for making us a part of your daily life in Surathkal.
            </blockquote>
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-gold/20 flex items-center justify-center text-gold font-bold text-lg font-serif">
                F
              </div>
              <div>
                <p className="font-serif font-bold text-foreground">The Founder</p>
                <p className="text-muted-foreground text-sm">Flavour of Spices, Surathkal</p>
              </div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="text-center">
          <h2 className="font-serif text-2xl font-bold text-foreground mb-4">
            Come Visit Us Today
          </h2>
          <p className="text-muted-foreground mb-6">We'd love to serve you. Walk in or call ahead!</p>
          <div className="flex flex-wrap justify-center gap-4">
            <a
              href={PHONE_HREF}
              className="inline-flex items-center gap-2 bg-gold text-primary-foreground px-6 py-3 rounded font-semibold hover:opacity-90 transition-opacity shadow-gold"
            >
              <Phone size={16} />
              Call Now
            </a>
            <a
              href={WHATSAPP_HREF}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#25D366] text-white px-6 py-3 rounded font-semibold hover:opacity-90 transition-opacity"
            >
              <SiWhatsapp size={16} />
              Chat on WhatsApp
            </a>
            <Link
              to="/menu"
              className="inline-flex items-center gap-2 border border-gold text-gold px-6 py-3 rounded font-semibold hover:bg-gold/10 transition-colors"
            >
              View Our Menu
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
