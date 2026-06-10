'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ShoppingBag, Search, User, Menu, X, ChevronDown, LogOut, Package, Settings } from 'lucide-react';
import { useCartStore, useAuthStore } from '@/store';
import toast from 'react-hot-toast';

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const count = useCartStore((s) => s.count());
  const { user, logout } = useAuthStore();
  const router = useRouter();

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handler);
    return () => window.removeEventListener('scroll', handler);
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/products?search=${encodeURIComponent(searchQuery.trim())}`);
      setSearchOpen(false);
      setSearchQuery('');
    }
  };

  const handleLogout = () => {
    logout();
    toast.success('Logged out successfully');
    router.push('/');
  };

  const NAV_LINKS = [
    { label: 'Home', href: '/' },
    { label: 'Watches', href: '/products?category=watches' },
    { label: 'Earrings', href: '/products?category=earrings' },
    { label: 'Necklaces', href: '/products?category=necklaces' },
    { label: 'Bracelets', href: '/products?category=bracelets' },
    { label: 'Rings', href: '/products?category=rings' },
  ];

  return (
    <>
      {/* SHIPPING BAR */}
      <div className="bg-pink-400 text-white text-center py-2.5 text-xs font-medium tracking-wide">
        🚚 Free shipping on all orders above ₹500 &nbsp;·&nbsp; Use code <strong>WELCOME20</strong> for 20% off
      </div>

      {/* MAIN NAV */}
      <nav className={`sticky top-0 z-50 bg-white transition-shadow duration-300 ${scrolled ? 'shadow-md' : 'border-b border-pink-100'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* LOGO */}
            <Link href="/" className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-pink-400 flex items-center justify-center text-white font-bold text-lg">F</div>
              <div>
                <div className="font-display font-bold text-pink-800 text-lg leading-none">House of Femora</div>
                <div className="text-pink-400 text-[10px] tracking-[3px] uppercase font-medium">Elegance Redefined</div>
              </div>
            </Link>

            {/* DESKTOP NAV */}
            <div className="hidden lg:flex items-center gap-7">
              {NAV_LINKS.map((link) => (
                <Link key={link.label} href={link.href} className="text-sm text-gray-600 hover:text-pink-500 font-medium transition-colors">
                  {link.label}
                </Link>
              ))}
            </div>

            {/* ACTIONS */}
            <div className="flex items-center gap-3">
              <button onClick={() => setSearchOpen(true)} className="p-2 text-gray-500 hover:text-pink-400 transition-colors" aria-label="Search">
                <Search size={20} />
              </button>

              <Link href="/cart" className="relative p-2 text-gray-500 hover:text-pink-400 transition-colors" aria-label="Cart">
                <ShoppingBag size={20} />
                {count > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 bg-pink-400 text-white text-[10px] font-bold w-4.5 h-4.5 min-w-[18px] min-h-[18px] rounded-full flex items-center justify-center">
                    {count > 9 ? '9+' : count}
                  </span>
                )}
              </Link>

              {user ? (
                <div className="relative">
                  <button
                    onClick={() => setUserMenuOpen(!userMenuOpen)}
                    className="flex items-center gap-1.5 px-3 py-2 rounded-full bg-pink-50 text-pink-700 text-sm font-medium hover:bg-pink-100 transition-colors"
                  >
                    <User size={15} />
                    <span className="hidden sm:block max-w-[100px] truncate">{user.name.split(' ')[0]}</span>
                    <ChevronDown size={13} />
                  </button>
                  {userMenuOpen && (
                    <div className="absolute right-0 mt-2 w-52 bg-white rounded-2xl shadow-xl border border-gray-100 py-2 z-50">
                      {user.role === 'admin' && (
                        <Link href="/admin" className="flex items-center gap-2 px-4 py-2.5 text-sm text-gray-700 hover:bg-pink-50 hover:text-pink-600" onClick={() => setUserMenuOpen(false)}>
                          <Settings size={15} /> Admin Panel
                        </Link>
                      )}
                      <Link href="/profile" className="flex items-center gap-2 px-4 py-2.5 text-sm text-gray-700 hover:bg-pink-50 hover:text-pink-600" onClick={() => setUserMenuOpen(false)}>
                        <User size={15} /> My Profile
                      </Link>
                      <Link href="/orders" className="flex items-center gap-2 px-4 py-2.5 text-sm text-gray-700 hover:bg-pink-50 hover:text-pink-600" onClick={() => setUserMenuOpen(false)}>
                        <Package size={15} /> My Orders
                      </Link>
                      <div className="border-t border-gray-100 mt-1 pt-1">
                        <button onClick={handleLogout} className="w-full flex items-center gap-2 px-4 py-2.5 text-sm text-red-500 hover:bg-red-50">
                          <LogOut size={15} /> Logout
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <Link href="/login" className="btn-primary text-sm px-5 py-2">Login</Link>
              )}

              <button className="lg:hidden p-2 text-gray-500" onClick={() => setMenuOpen(!menuOpen)}>
                {menuOpen ? <X size={22} /> : <Menu size={22} />}
              </button>
            </div>
          </div>
        </div>

        {/* MOBILE MENU */}
        {menuOpen && (
          <div className="lg:hidden border-t border-pink-100 bg-white px-4 pb-4 animate-fade-in">
            {NAV_LINKS.map((link) => (
              <Link key={link.label} href={link.href} className="block py-3 text-gray-700 hover:text-pink-500 font-medium border-b border-gray-50" onClick={() => setMenuOpen(false)}>
                {link.label}
              </Link>
            ))}
          </div>
        )}
      </nav>

      {/* SEARCH OVERLAY */}
      {searchOpen && (
        <div className="fixed inset-0 bg-black/60 z-[100] flex items-start justify-center pt-24 px-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl p-6 animate-slide-up">
            <form onSubmit={handleSearch} className="flex gap-3">
              <input
                autoFocus
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search for watches, earrings, necklaces..."
                className="input-field text-base"
              />
              <button type="submit" className="btn-primary px-6 flex-shrink-0">Search</button>
              <button type="button" onClick={() => setSearchOpen(false)} className="p-3 text-gray-400 hover:text-gray-600">
                <X size={20} />
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
