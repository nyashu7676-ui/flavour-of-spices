import { useEffect, useRef, useState } from 'react';
import { SiWhatsapp } from 'react-icons/si';

const WHATSAPP_BASE = 'https://wa.me/919876543210?text=';

type MenuItem = {
  name: string;
  price: string;
  veg: boolean;
};

type Category = {
  id: string;
  name: string;
  img?: string;
  items: MenuItem[];
};

const categories: Category[] = [
  {
    id: 'pizza',
    name: 'Pizza',
    img: '/assets/generated/pizza-category.dim_400x300.png',
    items: [
      { name: 'Margherita Pizza', price: '₹180', veg: true },
      { name: 'Paneer Tikka Pizza', price: '₹220', veg: true },
      { name: 'Veggie Supreme Pizza', price: '₹240', veg: true },
      { name: 'Cheese Burst Pizza', price: '₹260', veg: true },
      { name: 'Chicken BBQ Pizza', price: '₹280', veg: false },
      { name: 'Pepperoni Pizza', price: '₹300', veg: false },
      { name: 'Spicy Chicken Pizza', price: '₹290', veg: false },
    ],
  },
  {
    id: 'chinese-starters',
    name: 'Chinese Starters',
    img: '/assets/generated/chinese-starters-category.dim_400x300.png',
    items: [
      { name: 'Veg Manchurian (Dry)', price: '₹140', veg: true },
      { name: 'Veg Manchurian (Gravy)', price: '₹150', veg: true },
      { name: 'Paneer Chilli (Dry)', price: '₹160', veg: true },
      { name: 'Veg Spring Rolls', price: '₹130', veg: true },
      { name: 'Chicken Manchurian (Dry)', price: '₹180', veg: false },
      { name: 'Chicken Chilli', price: '₹190', veg: false },
      { name: 'Chicken Lollipop (6 pcs)', price: '₹200', veg: false },
      { name: 'Crispy Chicken', price: '₹210', veg: false },
    ],
  },
  {
    id: 'continental-starters',
    name: 'Continental Starters',
    items: [
      { name: 'Garlic Bread', price: '₹100', veg: true },
      { name: 'Cheese Garlic Bread', price: '₹130', veg: true },
      { name: 'Bruschetta', price: '₹140', veg: true },
      { name: 'Stuffed Mushrooms', price: '₹160', veg: true },
      { name: 'Chicken Strips', price: '₹180', veg: false },
      { name: 'Grilled Chicken Skewers', price: '₹220', veg: false },
    ],
  },
  {
    id: 'fried-rice',
    name: 'Fried Rice',
    items: [
      { name: 'Veg Fried Rice', price: '₹130', veg: true },
      { name: 'Egg Fried Rice', price: '₹150', veg: false },
      { name: 'Chicken Fried Rice', price: '₹170', veg: false },
      { name: 'Schezwan Fried Rice (Veg)', price: '₹150', veg: true },
      { name: 'Schezwan Fried Rice (Chicken)', price: '₹190', veg: false },
    ],
  },
  {
    id: 'noodles',
    name: 'Noodles',
    img: '/assets/generated/noodles-category.dim_400x300.png',
    items: [
      { name: 'Veg Hakka Noodles', price: '₹130', veg: true },
      { name: 'Egg Hakka Noodles', price: '₹150', veg: false },
      { name: 'Chicken Hakka Noodles', price: '₹170', veg: false },
      { name: 'Schezwan Noodles (Veg)', price: '₹150', veg: true },
      { name: 'Schezwan Noodles (Chicken)', price: '₹190', veg: false },
      { name: 'Singapore Noodles', price: '₹180', veg: false },
    ],
  },
  {
    id: 'pasta',
    name: 'Pasta',
    items: [
      { name: 'Penne Arrabbiata', price: '₹160', veg: true },
      { name: 'Pasta in White Sauce', price: '₹170', veg: true },
      { name: 'Pasta in Red Sauce', price: '₹160', veg: true },
      { name: 'Chicken Pasta (White Sauce)', price: '₹200', veg: false },
      { name: 'Chicken Pasta (Red Sauce)', price: '₹200', veg: false },
    ],
  },
  {
    id: 'burgers',
    name: 'Burgers',
    img: '/assets/generated/burgers-category.dim_400x300.png',
    items: [
      { name: 'Veg Burger', price: '₹100', veg: true },
      { name: 'Aloo Tikki Burger', price: '₹110', veg: true },
      { name: 'Paneer Burger', price: '₹140', veg: true },
      { name: 'Chicken Burger', price: '₹150', veg: false },
      { name: 'Spicy Chicken Burger', price: '₹160', veg: false },
      { name: 'Double Patty Burger', price: '₹200', veg: false },
    ],
  },
  {
    id: 'wraps',
    name: 'Wraps',
    items: [
      { name: 'Paneer Tikka Wrap', price: '₹130', veg: true },
      { name: 'Veg Wrap', price: '₹110', veg: true },
      { name: 'Chicken Tikka Wrap', price: '₹160', veg: false },
      { name: 'Grilled Chicken Wrap', price: '₹170', veg: false },
    ],
  },
  {
    id: 'shakes',
    name: 'Shakes',
    img: '/assets/generated/shakes-category.dim_400x300.png',
    items: [
      { name: 'Chocolate Shake', price: '₹120', veg: true },
      { name: 'Strawberry Shake', price: '₹120', veg: true },
      { name: 'Vanilla Shake', price: '₹110', veg: true },
      { name: 'Mango Shake', price: '₹130', veg: true },
      { name: 'Oreo Shake', price: '₹140', veg: true },
      { name: 'Kitkat Shake', price: '₹150', veg: true },
      { name: 'Butterscotch Shake', price: '₹130', veg: true },
    ],
  },
  {
    id: 'mojitos',
    name: 'Mojitos',
    img: '/assets/generated/juice-mojito-category.dim_400x300.png',
    items: [
      { name: 'Classic Mint Mojito', price: '₹90', veg: true },
      { name: 'Watermelon Mojito', price: '₹100', veg: true },
      { name: 'Blue Lagoon Mojito', price: '₹110', veg: true },
      { name: 'Strawberry Mojito', price: '₹100', veg: true },
      { name: 'Kiwi Mojito', price: '₹110', veg: true },
    ],
  },
  {
    id: 'ice-tea',
    name: 'Ice Tea',
    items: [
      { name: 'Lemon Ice Tea', price: '₹80', veg: true },
      { name: 'Peach Ice Tea', price: '₹90', veg: true },
      { name: 'Passion Fruit Ice Tea', price: '₹90', veg: true },
      { name: 'Green Apple Ice Tea', price: '₹90', veg: true },
    ],
  },
  {
    id: 'fresh-juice',
    name: 'Fresh Juice',
    items: [
      { name: 'Orange Juice', price: '₹80', veg: true },
      { name: 'Watermelon Juice', price: '₹70', veg: true },
      { name: 'Pineapple Juice', price: '₹80', veg: true },
      { name: 'Mixed Fruit Juice', price: '₹90', veg: true },
      { name: 'Pomegranate Juice', price: '₹100', veg: true },
    ],
  },
  {
    id: 'luss-sip',
    name: 'Luss Sip',
    items: [
      { name: 'Sweet Lassi', price: '₹70', veg: true },
      { name: 'Mango Lassi', price: '₹90', veg: true },
      { name: 'Rose Lassi', price: '₹80', veg: true },
      { name: 'Salted Lassi', price: '₹70', veg: true },
    ],
  },
  {
    id: 'fizzy-drinks',
    name: 'Fizzy Drinks',
    items: [
      { name: 'Coca-Cola', price: '₹40', veg: true },
      { name: 'Sprite', price: '₹40', veg: true },
      { name: 'Fanta', price: '₹40', veg: true },
      { name: 'Limca', price: '₹40', veg: true },
      { name: 'Soda Water', price: '₹30', veg: true },
    ],
  },
];

function VegBadge({ veg }: { veg: boolean }) {
  return (
    <span
      className={`inline-flex items-center gap-1 text-xs font-semibold px-2 py-0.5 rounded border ${
        veg
          ? 'border-green-600 text-green-500 bg-green-950/40'
          : 'border-red-600 text-red-400 bg-red-950/40'
      }`}
    >
      <span className={`w-2 h-2 rounded-full ${veg ? 'bg-green-500' : 'bg-red-500'}`} />
      {veg ? 'Veg' : 'Non-Veg'}
    </span>
  );
}

export default function Menu() {
  const [activeCategory, setActiveCategory] = useState(categories[0].id);
  const sectionRefs = useRef<Record<string, HTMLElement | null>>({});
  const tabsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    document.title = 'Menu – Flavour of Spices | Pizza, Chinese, Shakes in Surathkal';
    const meta = document.querySelector('meta[name="description"]');
    const content = 'Explore the full menu at Flavour of Spices, Surathkal. Pizza, Chinese starters, noodles, burgers, shakes, mojitos, fresh juice and more. Best pizza in Surathkal near NITK.';
    if (meta) meta.setAttribute('content', content);
    else {
      const m = document.createElement('meta');
      m.name = 'description';
      m.content = content;
      document.head.appendChild(m);
    }
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveCategory(entry.target.id);
          }
        });
      },
      { rootMargin: '-30% 0px -60% 0px', threshold: 0 }
    );
    Object.values(sectionRefs.current).forEach((el) => {
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  const scrollToCategory = (id: string) => {
    const el = sectionRefs.current[id];
    if (el) {
      const offset = 120;
      const top = el.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
    // Scroll tab into view
    const tabEl = tabsRef.current?.querySelector(`[data-tab="${id}"]`) as HTMLElement | null;
    tabEl?.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
  };

  const buildWhatsAppLink = (itemName: string) => {
    const msg = encodeURIComponent(`Hi! I'd like to order: ${itemName} from Flavour of Spices.`);
    return `${WHATSAPP_BASE}${msg}`;
  };

  return (
    <div className="pb-24 md:pb-8">
      {/* Page Header */}
      <div className="bg-surface border-b border-border py-10 text-center">
        <h1 className="font-serif text-4xl sm:text-5xl font-bold text-foreground mb-2">
          Our <span className="text-gold">Menu</span>
        </h1>
        <p className="text-muted-foreground">Fresh, affordable, and made with love</p>
      </div>

      {/* Sticky Category Tabs */}
      <div className="sticky top-16 z-40 bg-background/95 backdrop-blur-sm border-b border-border shadow-sm">
        <div
          ref={tabsRef}
          className="flex gap-2 overflow-x-auto px-4 py-3 scrollbar-hide"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {categories.map((cat) => (
            <button
              key={cat.id}
              data-tab={cat.id}
              onClick={() => scrollToCategory(cat.id)}
              className={`shrink-0 px-4 py-1.5 rounded-full text-sm font-medium transition-colors border ${
                activeCategory === cat.id
                  ? 'bg-gold text-primary-foreground border-gold'
                  : 'border-border text-muted-foreground hover:border-gold/50 hover:text-gold'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>
      </div>

      {/* Menu Sections */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8 space-y-12">
        {categories.map((cat) => (
          <section
            key={cat.id}
            id={cat.id}
            ref={(el) => { sectionRefs.current[cat.id] = el; }}
          >
            {/* Category Header */}
            <div className="flex items-center gap-4 mb-6">
              {cat.img && (
                <img
                  src={cat.img}
                  alt={`${cat.name} at Flavour of Spices`}
                  className="w-16 h-16 rounded-lg object-cover border border-border/50"
                />
              )}
              <div>
                <h2 className="font-serif text-2xl font-bold text-foreground">{cat.name}</h2>
                <div className="h-0.5 w-12 bg-gold mt-1 rounded-full" />
              </div>
            </div>

            {/* Items Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {cat.items.map((item) => (
                <div
                  key={item.name}
                  className="flex items-center justify-between gap-3 bg-surface-raised border border-border/50 rounded-lg px-4 py-3 hover:border-gold/30 transition-colors"
                >
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <VegBadge veg={item.veg} />
                    </div>
                    <p className="font-medium text-foreground text-sm mt-1 truncate">{item.name}</p>
                    <p className="text-gold font-bold text-sm">{item.price}</p>
                  </div>
                  <a
                    href={buildWhatsAppLink(item.name)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="shrink-0 flex items-center gap-1.5 bg-[#25D366] text-white px-3 py-1.5 rounded text-xs font-semibold hover:opacity-90 transition-opacity"
                  >
                    <SiWhatsapp size={13} />
                    Order
                  </a>
                </div>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
