// components/home/HeroSection.tsx
import Button from '../ui/Button';

const HeroSection = () => {
  return (
    <div className="bg-background">
      {/* Banner Image */}
      <div className="relative h-[40vh] md:h-[50vh] bg-hero-pattern bg-cover bg-center flex items-center justify-start px-4 md:px-8 lg:px-16">
        <div className="absolute inset-0 bg-black/60"></div> {/* Darker overlay */}
        <div className="relative z-10 text-white text-left max-w-lg">
          <h1 className="text-4xl md:text-5xl font-extrabold mb-2 leading-tight">
            15,000+
          </h1>
          <p className="text-xl md:text-2xl font-bold">Vehicle Available</p>
        </div>
      </div>

      {/* Search Form - Moved outside/below the banner image for the requested look */}
      <div className="bg-gray-900 shadow-lg -mt-16 relative z-20 mx-auto px-4 md:px-8 lg:px-16 py-6 max-w-[1400px] rounded-lg border border-gray-800">
        {/* Tabs */}
        <div className="flex space-x-4 mb-5 border-b border-gray-700 pb-3">
          <button className="py-2 px-4 text-accent border-b-2 border-accent font-semibold transition-colors">All Condition</button>
          <button className="py-2 px-4 text-secondary hover:text-primary transition-colors">New Cars</button>
          <button className="py-2 px-4 text-secondary hover:text-primary transition-colors">Used Cars</button>
        </div>

        {/* Filters */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <select className="bg-gray-800 border border-gray-700 text-white p-3 rounded-md w-full focus:outline-none focus:ring-2 focus:ring-accent">
            <option>Choose Make</option>
            <option>Toyota</option>
            <option>Ford</option>
            <option>Mercedes-Benz</option>
          </select>
          <select className="bg-gray-800 border border-gray-700 text-white p-3 rounded-md w-full focus:outline-none focus:ring-2 focus:ring-accent">
            <option>Choose Model</option>
            <option>Hilux</option>
            <option>Transit</option>
            <option>Sprinter</option>
          </select>
          <select className="bg-gray-800 border border-gray-700 text-white p-3 rounded-md w-full focus:outline-none focus:ring-2 focus:ring-accent">
            <option>Max Price</option>
            <option>$20,000</option>
            <option>$50,000</option>
            <option>$100,000</option>
          </select>
          <Button className="w-full py-3">Search 30 Cars</Button>
        </div>
      </div>
    </div>
  );
};

export default HeroSection;