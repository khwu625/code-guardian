
import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ShieldCheck, ArrowRight } from 'lucide-react';

const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsMenuOpen(false);
  }, [location]);

  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [isMenuOpen]);

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-[110] transition-all duration-300 ${
        isMenuOpen 
          ? 'bg-slate-950 border-b border-slate-900 py-3 shadow-2xl' 
          : isScrolled 
            ? 'bg-slate-950/90 backdrop-blur-md border-b border-slate-800 py-3' 
            : 'bg-transparent py-5'
      }`}
    >
      <div className="container mx-auto px-6 flex items-center justify-between">
        <Link to="/" className="flex items-center space-x-2 group relative z-[120]">
          <div className="w-10 h-10 bg-orange-600 rounded-lg flex items-center justify-center shadow-lg shadow-orange-500/20 group-hover:bg-orange-500 transition-colors">
            <ShieldCheck className="h-6 w-6 text-white" />
          </div>
          <span className="text-xl font-bold tracking-tight text-white">CodeGuardian</span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-8">
          <div className="flex items-center space-x-4">
            <Link 
              to="/login" 
              className="text-sm font-semibold text-slate-300 hover:text-white transition-colors"
            >
              Login
            </Link>
            <Link 
              to="/signup" 
              className="px-5 py-2 bg-orange-600 hover:bg-orange-500 text-white rounded-full text-sm font-semibold transition-all hover:shadow-lg hover:shadow-orange-500/30"
            >
              Sign up
            </Link>
          </div>
        </nav>

        {/* Mobile Menu Button */}
        <button 
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="md:hidden relative z-[120] p-2 text-slate-300 hover:text-white transition-colors"
          aria-label="Toggle menu"
        >
          {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>

        {/* Mobile Navigation Overlay */}
        <div 
          className={`fixed inset-0 bg-slate-950 transition-all duration-300 ease-in-out z-[100] md:hidden ${
            isMenuOpen ? 'opacity-100 pointer-events-auto visible' : 'opacity-0 pointer-events-none invisible'
          }`}
        >
          <div className="flex flex-col h-full pt-28 px-8 pb-12">
            <div className="mt-auto pt-12 flex flex-col gap-4">
              <Link 
                to="/login" 
                className="w-full py-4 border border-slate-800 hover:bg-slate-900 text-white rounded-xl text-center font-bold transition-all"
              >
                Login
              </Link>
              <Link 
                to="/signup" 
                className="w-full py-4 bg-orange-600 hover:bg-orange-500 text-white rounded-xl text-center font-bold transition-all shadow-lg flex items-center justify-center gap-2"
              >
                Sign up <ArrowRight className="w-4 h-4" />
              </Link>
              <p className="mt-6 text-center text-slate-500 text-xs">
                © 2026 CodeGuardian. All rights reserved.
              </p>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
