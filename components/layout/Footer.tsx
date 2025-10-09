// components/layout/Footer.tsx
import Link from 'next/link';
import { Facebook, Twitter, Linkedin, Instagram } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-black border-t border-gray-800 pt-12 pb-8 px-4 md:px-8 lg:px-16">
      <div className="container mx-auto">
        {/* Search Bar */}
        <div className="flex justify-center mb-8">
          <div className="relative w-full max-w-lg">
            <input
              type="text"
              placeholder="Enter Make or Model"
              className="w-full bg-gray-800 text-primary border border-gray-700 rounded-full py-3 pl-6 pr-16 focus:outline-none focus:border-accent"
            />
            <button className="absolute right-2 top-1/2 -translate-y-1/2 bg-accent text-white rounded-full px-4 py-1.5 font-semibold hover:bg-yellow-600">
              Search
            </button>
          </div>
        </div>

        {/* Links */}
        <div className="flex justify-center flex-wrap gap-x-6 gap-y-2 text-secondary mb-8">
          <Link href="#" className="hover:text-accent">Terms of Service</Link>
          <Link href="#" className="hover:text-accent">Privacy Statement</Link>
          <Link href="#" className="hover:text-accent">Ad Choices</Link>
          <Link href="#" className="hover:text-accent">About Us</Link>
          <Link href="#" className="hover:text-accent">Contact Us</Link>
        </div>

        {/* Copyright and Socials */}
        <div className="flex flex-col md:flex-row justify-between items-center text-center md:text-left text-secondary text-sm">
          <p>&copy; 2025 Commercial Vehicles. All Rights Reserved.</p>
          <div className="flex space-x-4 mt-4 md:mt-0">
            <Link href="#" className="hover:text-accent"><Facebook size={20} /></Link>
            <Link href="#" className="hover:text-accent"><Twitter size={20} /></Link>
            <Link href="#" className="hover:text-accent"><Linkedin size={20} /></Link>
            <Link href="#" className="hover:text-accent"><Instagram size={20} /></Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;