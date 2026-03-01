import { useEffect, useState } from 'react';
import { Link } from '@tanstack/react-router';
import { Phone, Star, Clock, Users, MapPin, Leaf, Zap, Heart, Award, ChevronRight } from 'lucide-react';
import { SiWhatsapp } from 'react-icons/si';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';
import ReserveTableForm from '../components/ReserveTableForm';

const PHONE_HREF = 'tel:+919876543210';
const WHATSAPP_HREF = 'https://wa.me/919876543210?text=Hi%2C%20I%20would%20like%20to%20order%20from%20Flavour%20of%20Spices!';

const trustBadges = [
  { icon: Star, label: '4.6 Rating', sub: 'Google Reviews', fill: true },
  { icon: Users, label: '64+ Reviews', sub: 'Happy Customers' },
  { icon: Award, label: '₹200–400', sub: 'Per Person' },
  { icon: Clock, label: '11 AM – 11 PM', sub: 'Open All Days' },
];

const categories = [
  { name: 'Pizza', img: '/assets/generated/pizza-category.dim_400x300.png', alt: 'Gourmet pizza with melted cheese at Flavour of Spices' },
  { name: 'Chinese Starters', img: '/assets/generated/chinese-starters-category.dim_400x300.png', alt: 'Chinese starters platter with momos and spring rolls at Flavour of Spices' },
  { name: 'Noodles & Pasta', img: '/assets/generated/noodles-category.dim_400x300.png', alt: 'Bowl of noodles with vegetables at Flavour of Spices' },
  { name: 'Burgers & Wraps', img: '/assets/generated/burgers-category.dim_400x300.png', alt: 'Stacked gourmet burger at Flavour of Spices' },
  { name: 'Shakes & Mojitos', img: '/assets/generated/shakes-category.dim_400x300.png', alt: 'Tall milkshake with whipped cream at Flavour of Spices' },
  { name: 'Fresh Juice & Ice Tea', img: '/assets/generated/juice-mojito-category.dim_400x300.png', alt: 'Fresh juice and mojito with mint garnish at Flavour of Spices' },
];

const whyUs = [
  { icon: Leaf, title: 'Fresh Ingredients', desc: 'We source the freshest produce daily for every dish.' },
  { icon: Award, title: 'Affordable Pricing', desc: 'Great food at prices that won\'t break the bank.' },
  { icon: Heart, title: 'Family-Friendly Ambience', desc: 'A warm, welcoming space for everyone.' },
  { icon: Zap, title: 'Fast Service', desc: 'Quick turnaround so you spend more time enjoying.' },
  { icon: MapPin, title: 'Centrally Located', desc: 'Right in the heart of Surathkal, near NITK.' },
];

const reviews = [
  { name: 'Rahul Shetty', rating: 5, quote: 'Best pizza in Surathkal! The cheese burst is absolutely amazing. Highly recommend to everyone near NITK.' },
  { name: 'Priya Nair', rating: 5, quote: 'Visited with family and loved the ambience. The shakes are thick and delicious. Will definitely come back!' },
  { name: 'Arjun Kumar', rating: 4, quote: 'Great Chinese starters and the noodles are top-notch. Very affordable for the quality you get.' },
  { name: 'Sneha Rao', rating: 5, quote: 'The mojitos are refreshing and the service is super fast. Perfect spot for a quick bite with friends.' },
  { name: 'Mohammed Irfan', rating: 5, quote: 'Cozy place with great food. The burgers are juicy and the fries are crispy. My go-to cafe in Mangaluru!' },
];

export default function Home() {
  const [reserveOpen, setReserveOpen] = useState(false);

  useEffect(() => {
    document.title = 'Flavour of Spices – Best Cafe in Surathkal for Pizza, Shakes & Chinese';
    const meta = document.querySelector('meta[name="description"]');
    if (meta) {
      meta.setAttribute('content', 'Flavour of Spices is the best cafe in Surathkal near NITK. Enjoy fresh pizza, Chinese starters, noodles, shakes & more. Family restaurant in Mangaluru. Call now or book a table!');
    } else {
      const newMeta = document.createElement('meta');
      newMeta.name = 'description';
      newMeta.content = 'Flavour of Spices is the best cafe in Surathkal near NITK. Enjoy fresh pizza, Chinese starters, noodles, shakes & more. Family restaurant in Mangaluru. Call now or book a table!';
      document.head.appendChild(newMeta);
    }

    // LocalBusiness JSON-LD
    const existingScript = document.getElementById('local-business-schema');
    if (!existingScript) {
      const script = document.createElement('script');
      script.id = 'local-business-schema';
      script.type = 'application/ld+json';
      script.textContent = JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'Restaurant',
        name: 'Flavour of Spices',
        description: 'Best cafe in Surathkal for pizza, Chinese food, shakes, and more.',
        address: {
          '@type': 'PostalAddress',
          streetAddress: 'Surathkal',
          addressLocality: 'Mangaluru',
          addressRegion: 'Karnataka',
          postalCode: '575014',
          addressCountry: 'IN',
        },
        telephone: '+91-98765-43210',
        openingHours: 'Mo-Su 11:00-23:00',
        priceRange: '₹200–₹400',
        servesCuisine: ['Pizza', 'Chinese', 'Continental', 'Beverages'],
        aggregateRating: {
          '@type': 'AggregateRating',
          ratingValue: '4.6',
          reviewCount: '64',
        },
      });
      document.head.appendChild(script);
    }
  }, []);

  return (
    <>
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="/assets/generated/hero-food-banner.dim_1200x600.png"
            alt="Vibrant spread of pizza, milkshakes, and noodles at Flavour of Spices, Surathkal"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-background/95 via-background/75 to-background/30" />
        </div>
        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 py-20">
          <div className="max-w-xl">
            <span className="inline-block text-gold text-xs font-semibold uppercase tracking-widest mb-4 border border-gold/40 px-3 py-1 rounded-full">
              📍 Surathkal, Mangaluru
            </span>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight mb-4">
              <span className="text-foreground">Surathkal's Favorite Cafe for </span>
              <span className="gold-text-gradient">Shakes, Pizza & Chinese</span>
            </h1>
            <p className="text-foreground/70 text-lg sm:text-xl mb-8 font-light">
              Affordable. Fresh. Family Friendly.
            </p>
            <div className="flex flex-wrap gap-3">
              <a
                href={PHONE_HREF}
                className="inline-flex items-center gap-2 bg-gold text-primary-foreground px-6 py-3 rounded font-semibold text-sm hover:opacity-90 transition-opacity shadow-gold"
              >
                <Phone size={16} />
                Call Now
              </a>
              <a
                href={WHATSAPP_HREF}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#25D366] text-white px-6 py-3 rounded font-semibold text-sm hover:opacity-90 transition-opacity"
              >
                <SiWhatsapp size={16} />
                Order on WhatsApp
              </a>
              <button
                onClick={() => setReserveOpen(true)}
                className="inline-flex items-center gap-2 border border-gold text-gold px-6 py-3 rounded font-semibold text-sm hover:bg-gold/10 transition-colors"
              >
                📅 Book a Table
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Badges */}
      <section className="bg-surface border-y border-border py-8">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {trustBadges.map((badge) => (
              <div key={badge.label} className="flex flex-col items-center text-center p-4 rounded-lg bg-surface-raised border border-border/50">
                <badge.icon
                  size={28}
                  className="text-gold mb-2"
                  fill={badge.fill ? 'currentColor' : 'none'}
                />
                <span className="font-serif font-bold text-lg text-foreground">{badge.label}</span>
                <span className="text-muted-foreground text-xs mt-0.5">{badge.sub}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Popular Categories */}
      <section className="py-16 max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-10">
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-foreground mb-2">
            Explore Our <span className="text-gold">Menu</span>
          </h2>
          <p className="text-muted-foreground">Something delicious for everyone</p>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 sm:gap-6">
          {categories.map((cat) => (
            <Link
              key={cat.name}
              to="/menu"
              className="group relative rounded-xl overflow-hidden aspect-[4/3] block shadow-md hover:shadow-gold transition-shadow"
            >
              <img
                src={cat.img}
                alt={cat.alt}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/30 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-3 sm:p-4">
                <h3 className="font-serif font-bold text-foreground text-sm sm:text-base">{cat.name}</h3>
                <span className="text-gold text-xs flex items-center gap-1 mt-0.5">
                  View Full Menu <ChevronRight size={12} />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="bg-surface border-y border-border py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-10">
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-foreground mb-2">
              Why Choose <span className="text-gold">Us?</span>
            </h2>
            <p className="text-muted-foreground">We're more than just a cafe</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
            {whyUs.map((item) => (
              <div key={item.title} className="flex flex-col items-center text-center p-5 rounded-xl bg-surface-raised border border-border/50 hover:border-gold/40 transition-colors">
                <div className="w-12 h-12 rounded-full bg-gold/10 flex items-center justify-center mb-3">
                  <item.icon size={22} className="text-gold" />
                </div>
                <h3 className="font-serif font-semibold text-foreground text-sm mb-1">{item.title}</h3>
                <p className="text-muted-foreground text-xs leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Google Reviews */}
      <section className="py-16 max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-10">
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-foreground mb-2">
            What Our <span className="text-gold">Customers Say</span>
          </h2>
          <div className="flex items-center justify-center gap-1 mt-2">
            {[1,2,3,4,5].map((s) => (
              <Star key={s} size={18} className="text-gold fill-gold" />
            ))}
            <span className="text-muted-foreground text-sm ml-2">4.6 on Google</span>
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {reviews.map((review, i) => (
            <div key={i} className="bg-surface-raised border border-border/50 rounded-xl p-5 hover:border-gold/30 transition-colors">
              <div className="flex items-center gap-1 mb-3">
                {Array.from({ length: review.rating }).map((_, j) => (
                  <Star key={j} size={14} className="text-gold fill-gold" />
                ))}
              </div>
              <p className="text-foreground/80 text-sm leading-relaxed mb-4 italic">"{review.quote}"</p>
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-gold/20 flex items-center justify-center text-gold font-bold text-sm">
                  {review.name[0]}
                </div>
                <span className="font-semibold text-sm text-foreground">{review.name}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Final CTA */}
      <section className="bg-surface border-t border-border py-16">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-foreground mb-3">
            Hungry? <span className="text-gold">Call Now</span> or Reserve Your Table
          </h2>
          <p className="text-muted-foreground mb-8">Open 11 AM – 11 PM, every day. Walk in or book ahead!</p>
          <div className="flex flex-wrap justify-center gap-4">
            <a
              href={PHONE_HREF}
              className="inline-flex items-center gap-2 bg-gold text-primary-foreground px-8 py-4 rounded font-bold text-base hover:opacity-90 transition-opacity shadow-gold"
            >
              <Phone size={20} />
              Call Now
            </a>
            <button
              onClick={() => setReserveOpen(true)}
              className="inline-flex items-center gap-2 border-2 border-gold text-gold px-8 py-4 rounded font-bold text-base hover:bg-gold/10 transition-colors"
            >
              📅 Book a Table
            </button>
          </div>
        </div>
      </section>

      {/* Reserve Table Dialog */}
      <Dialog open={reserveOpen} onOpenChange={setReserveOpen}>
        <DialogContent className="bg-surface border-border max-w-lg">
          <DialogHeader>
            <DialogTitle className="font-serif text-2xl text-gold">Reserve a Table</DialogTitle>
            <DialogDescription className="text-muted-foreground">
              Book your spot at Flavour of Spices. We'll be ready for you!
            </DialogDescription>
          </DialogHeader>
          <ReserveTableForm onSuccess={() => setTimeout(() => setReserveOpen(false), 3000)} />
        </DialogContent>
      </Dialog>
    </>
  );
}
