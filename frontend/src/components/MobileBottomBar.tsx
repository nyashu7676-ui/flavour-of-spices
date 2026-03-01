import { Phone } from 'lucide-react';
import { SiWhatsapp } from 'react-icons/si';

const PHONE_HREF = 'tel:+919876543210';
const WHATSAPP_HREF = 'https://wa.me/919876543210?text=Hi%2C%20I%20would%20like%20to%20order%20from%20Flavour%20of%20Spices!';

export default function MobileBottomBar() {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 md:hidden flex border-t border-border shadow-gold-lg">
      <a
        href={PHONE_HREF}
        className="flex-1 flex items-center justify-center gap-2 bg-gold text-primary-foreground py-4 font-semibold text-sm active:opacity-80 transition-opacity"
      >
        <Phone size={18} />
        Call Now
      </a>
      <a
        href={WHATSAPP_HREF}
        target="_blank"
        rel="noopener noreferrer"
        className="flex-1 flex items-center justify-center gap-2 bg-[#25D366] text-white py-4 font-semibold text-sm active:opacity-80 transition-opacity"
      >
        <SiWhatsapp size={18} />
        WhatsApp
      </a>
    </div>
  );
}
