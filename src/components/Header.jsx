import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Music, Home, BookOpen, Users, Leaf, PenTool, Mountain } from 'lucide-react';

export default function Header() {
  const location = useLocation();

  const navLinks = [
    { to: '/hub', icon: Home, label: 'Hub' },
    { to: '/music', icon: Music, label: 'Music' },
    { to: '/garden', icon: Leaf, label: 'Garden' },
    { to: '/journal', icon: PenTool, label: 'Journal' },
    { to: '/retreat', icon: Mountain, label: 'Retreat' },
    { to: '/stories', icon: BookOpen, label: 'Stories' },
    { to: '/library', icon: BookOpen, label: 'Library' },
    { to: '/therapists', icon: Users, label: 'Therapy' },
  ];

  return (
    <header className="bg-white/70 backdrop-blur-lg sticky top-0 z-50 shadow-sm">
      <nav className="container mx-auto px-6 py-3">
        <div className="flex justify-between items-center">
          <Link to="/hub" className="text-xl font-bold text-gray-800 hover:text-purple-600 transition-colors">
            Sanctuary
          </Link>
          
          {/* Desktop Navigation */}
          <div className="hidden md:flex space-x-6">
            {navLinks.map(({ to, icon: Icon, label }) => (
              <Link
                key={to}
                to={to}
                className={`flex items-center space-x-2 px-3 py-2 rounded-lg transition-all duration-200 ${
                  location.pathname === to
                    ? 'bg-purple-100 text-purple-700 font-medium'
                    : 'text-gray-600 hover:text-purple-600 hover:bg-purple-50'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{label}</span>
              </Link>
            ))}
          </div>

          {/* Mobile Navigation */}
          <div className="md:hidden flex space-x-2">
            <Link
              to="/music"
              className={`flex items-center space-x-1 px-3 py-2 rounded-lg transition-all duration-200 ${
                location.pathname === '/music'
                  ? 'bg-purple-100 text-purple-700'
                  : 'text-gray-600 hover:text-purple-600 hover:bg-purple-50'
              }`}
            >
              <Music className="w-4 h-4" />
              <span className="text-sm">Music</span>
            </Link>
            <Link
              to="/hub"
              className={`flex items-center space-x-1 px-3 py-2 rounded-lg transition-all duration-200 ${
                location.pathname === '/hub'
                  ? 'bg-purple-100 text-purple-700'
                  : 'text-gray-600 hover:text-purple-600 hover:bg-purple-50'
              }`}
            >
              <Home className="w-4 h-4" />
              <span className="text-sm">Hub</span>
            </Link>
          </div>
        </div>
      </nav>
    </header>
  );
}