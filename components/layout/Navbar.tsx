// components/layout/Navbar.tsx
import Link from 'next/link';
import Button from '../ui/Button';

const Navbar = () => {
  return (
    <nav className="bg-background/80 backdrop-blur-sm sticky top-0 z-50 border-b border-gray-800">
      <div className="container mx-auto flex justify-between items-center py-4 px-4 md:px-8 lg:px-16">
        {/* Logo */}
        <Link href="/" className="text-2xl font-bold">
          <span className="text-primary">CHHOUN</span>
          <span className="text-accent">SOKTHARNAK</span>
        </Link>

        {/* Menu Links */}
        <div className="hidden lg:flex items-center space-x-8">
          <Link href="/" className="text-primary hover:text-accent transition-colors">Home</Link>
          <Link href="/about" className="text-primary hover:text-accent transition-colors">About Us</Link>
          <Link href="/vehicles" className="text-primary hover:text-accent transition-colors">All Vehicles</Link>
          <Link href="/dealers" className="text-primary hover:text-accent transition-colors">Dealers List</Link>
          <Link href="/contact" className="text-primary hover:text-accent transition-colors">Contact Us</Link>
        </div>

        {/* Add Item Button */}
        <Button>Add Your Item</Button>
      </div>
    </nav>
  );
};

export default Navbar;