import Link from 'next/link';
import { Phone, Mail, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-pink-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-9 h-9 rounded-full bg-pink-400 flex items-center justify-center text-white font-bold text-lg">F</div>
              <div>
                <div className="font-display font-bold text-lg leading-none">House of Femora</div>
                <div className="text-pink-300 text-[10px] tracking-[3px] uppercase">Elegance Redefined</div>
              </div>
            </div>
            <p className="text-pink-200 text-sm leading-relaxed">Bringing you the finest in women's fashion accessories — watches, jewellery & more.</p>
          </div>
          <div>
            <h4 className="text-xs font-bold uppercase tracking-widest text-pink-300 mb-5">Shop</h4>
            {['Watches', 'Earrings', 'Necklaces', 'Bracelets', 'Rings'].map(cat => (
              <Link key={cat} href={`/products?category=${cat.toLowerCase()}`} className="block text-sm text-pink-100 hover:text-white mb-2.5 transition-colors">{cat}</Link>
            ))}
          </div>
          <div>
            <h4 className="text-xs font-bold uppercase tracking-widest text-pink-300 mb-5">Help</h4>
            {['Track Order', 'Returns & Exchanges', 'Size Guide', 'FAQs', 'Contact Us'].map(item => (
              <a key={item} href="#" className="block text-sm text-pink-100 hover:text-white mb-2.5 transition-colors">{item}</a>
            ))}
          </div>
          <div>
            <h4 className="text-xs font-bold uppercase tracking-widest text-pink-300 mb-5">Contact</h4>
            <div className="bg-pink-800 rounded-2xl p-4 space-y-3">
              <div className="flex items-center gap-2.5 text-sm text-pink-100">
                <Phone size={14} className="text-pink-400 flex-shrink-0" />
                <span>1233456788</span>
              </div>
              <div className="flex items-center gap-2.5 text-sm text-pink-100">
                <Mail size={14} className="text-pink-400 flex-shrink-0" />
                <span>help@houseoffemora.com</span>
              </div>
              <div className="flex items-start gap-2.5 text-sm text-pink-100">
                <MapPin size={14} className="text-pink-400 flex-shrink-0 mt-0.5" />
                <span>Mon–Sat, 10am – 7pm IST</span>
              </div>
            </div>
            <div className="mt-3 flex items-center gap-2 bg-pink-800 rounded-xl px-3 py-2.5">
              <span className="text-sm">🚚</span>
              <span className="text-xs text-pink-200 font-medium">Free shipping above ₹500</span>
            </div>
          </div>
        </div>
        <div className="border-t border-pink-800 pt-6 flex flex-col sm:flex-row justify-between items-center gap-3 text-xs text-pink-400">
          <p>© 2026 House of Femora. All rights reserved.</p>
          <div className="flex gap-4">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-white transition-colors">Refund Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
