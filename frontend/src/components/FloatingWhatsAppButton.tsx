import { SiWhatsapp } from 'react-icons/si';

const WHATSAPP_HREF = 'https://wa.me/919876543210?text=Hi%2C%20I%20would%20like%20to%20order%20from%20Flavour%20of%20Spices!';

export default function FloatingWhatsAppButton() {
  return (
    <a
      href={WHATSAPP_HREF}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-20 right-4 md:bottom-6 md:right-6 z-50 w-14 h-14 rounded-full bg-[#25D366] text-white flex items-center justify-center shadow-gold-lg hover:scale-110 transition-transform"
    >
      <SiWhatsapp size={28} />
    </a>
  );
}
