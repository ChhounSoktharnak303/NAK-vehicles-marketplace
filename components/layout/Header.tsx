// components/layout/Header.tsx
import { Phone, MapPin, Clock, Facebook, Twitter, Linkedin, Instagram } from 'lucide-react';
import Link from 'next/link';

const Header = () => {
  return (
    <div className="bg-black text-secondary text-sm py-2 px-4 md:px-8 lg:px-16">
      <div className="container mx-auto flex justify-between items-center">
        {/* Contact Info */}
        <div className="flex items-center space-x-4">
          <div className="hidden md:flex items-center space-x-2">
            <Phone size={16} className="text-accent" />
            <span>0976089891</span>
          </div>
          <div className="hidden md:flex items-center space-x-2">
            <MapPin size={16} className="text-accent" />
            <span>123 Vehicle Lane, Phnom Penh City</span>
          </div>
          <div className="hidden lg:flex items-center space-x-2">
            <Clock size={16} className="text-accent" />
            <span>Mon - Fri: 09:00AM - 09:00PM</span>
          </div>
        </div>

        {/* Social and Auth */}
        <div className="flex items-center space-x-4">
          <div className="flex space-x-3">
            <Link href="#" className="hover:text-accent"><Facebook size={16} /></Link>
            <Link href="#" className="hover:text-accent"><Twitter size={16} /></Link>
            <Link href="#" className="hover:text-accent"><Linkedin size={16} /></Link>
            <Link href="#" className="hover:text-accent"><Instagram size={16} /></Link>
          </div>
          <div className="border-l border-gray-700 h-6 mx-2"></div>
          <div className="flex space-x-3">
            <Link href="#" className="hover:text-accent font-semibold">Login</Link>
            <Link href="#" className="hover:text-accent font-semibold">Register</Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Header;