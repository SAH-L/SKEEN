import { Link, useLocation } from 'react-router-dom';
import { ShoppingCart, Menu, X } from 'lucide-react';
import { Button } from './ui/button';
import { useState } from 'react';

export function Header() {
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const isActive = (path: string) => location.pathname === path;

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link to="/" className="group">
            <span className="text-xl tracking-tight text-black">
              SKEEN
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-12">
            <Link
              to="/"
              className={`text-sm tracking-wide transition-colors ${
                isActive('/') ? 'text-black' : 'text-gray-500 hover:text-black'
              }`}
            >
              Home
            </Link>
            <Link
              to="/shop"
              className={`text-sm tracking-wide transition-colors ${
                isActive('/shop') ? 'text-black' : 'text-gray-500 hover:text-black'
              }`}
            >
              Shop
            </Link>
            <Link
              to="/scan"
              className={`text-sm tracking-wide transition-colors ${
                isActive('/scan') ? 'text-black' : 'text-gray-500 hover:text-black'
              }`}
            >
              Skin Analysis
            </Link>
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-4">
            <Button
              variant="ghost"
              size="icon"
              className="relative hover:bg-gray-50"
            >
              <ShoppingCart className="w-5 h-5 stroke-[1.5]" />
              <span className="absolute -top-1 -right-1 w-4 h-4 bg-black text-white rounded-full flex items-center justify-center text-[10px]">
                3
              </span>
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? (
                <X className="w-5 h-5 stroke-[1.5]" />
              ) : (
                <Menu className="w-5 h-5 stroke-[1.5]" />
              )}
            </Button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <nav className="md:hidden py-6 border-t border-gray-200">
            <div className="flex flex-col gap-6">
              <Link
                to="/"
                className={`text-sm tracking-wide ${
                  isActive('/') ? 'text-black' : 'text-gray-500'
                }`}
                onClick={() => setMobileMenuOpen(false)}
              >
                Home
              </Link>
              <Link
                to="/shop"
                className={`text-sm tracking-wide ${
                  isActive('/shop') ? 'text-black' : 'text-gray-500'
                }`}
                onClick={() => setMobileMenuOpen(false)}
              >
                Shop
              </Link>
              <Link
                to="/scan"
                className={`text-sm tracking-wide ${
                  isActive('/scan') ? 'text-black' : 'text-gray-500'
                }`}
                onClick={() => setMobileMenuOpen(false)}
              >
                Skin Analysis
              </Link>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}