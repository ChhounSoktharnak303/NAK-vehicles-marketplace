// components/home/VehicleListings.tsx
import VehicleCard from './VehicleCard';
import Button from '../ui/Button';

// Expanded vehicles array to 8 items, with varied details
const vehicles = [
  { name: 'BMW S Series', year: 2018, price: '$45,000', mileage: '67k mi', transmission: 'Auto', fuel: 'Petrol', imageUrl: '/images/car-1.jpg' },
  { name: 'BMW 3 Series', year: 2015, price: '$30,000', mileage: '18k mi', transmission: 'Automatic', fuel: 'Diesel', imageUrl: '/images/car-2.jpg' },
  { name: 'Hyundai Veloster', year: 2016, price: '$35,000', mileage: '45k mi', transmission: 'Semi-Automatic', fuel: 'Petrol', imageUrl: '/images/car-3.jpg' },
  { name: 'Ford Explorer', year: 2015, price: '$48,000', mileage: '65k mi', transmission: 'Automatic', fuel: 'Petrol', imageUrl: '/images/car-4.jpg' }, // Reusing images for example
  { name: 'Chevrolet Malibu', year: 2015, price: '$29,999', mileage: '35k mi', transmission: 'Auto', fuel: 'Petrol', imageUrl: '/images/car-5.jpg' },
  { name: 'Chevrolet Cruze', year: 2015, price: '$27,000', mileage: '45k mi', transmission: 'Automatic', fuel: 'Petrol', imageUrl: '/images/car-6.jpg' },
  { name: 'Nissan Altima', year: 2016, price: '$24,000', mileage: '18k mi', transmission: 'Automatic', fuel: 'Petrol', imageUrl: '/images/car-7.jpg' },
  { name: 'Mercedes-Benz C-Class', year: 2015, price: '$39,000', mileage: '18k mi', transmission: 'Automatic', fuel: 'Diesel', imageUrl: '/images/car-8.jpg' },
];

const VehicleListings = () => {
  return (
    <div className="bg-background py-16 px-4 md:px-8 lg:px-16">
      <div className="container mx-auto max-w-[1400px]"> {/* Added max-width to container */}
        {/* Header and Filter */}
        <div className="flex flex-col md:flex-row justify-between items-center mb-8">
          <h2 className="text-3xl font-bold text-primary mb-4 md:mb-0">New/Used Cars</h2>
          <div className="flex space-x-4">
            <button className="text-accent bg-gray-800 py-2 px-4 rounded font-semibold transition-colors">Popular Items</button> {/* Highlighted for active */}
            <button className="text-secondary hover:text-primary py-2 px-4 rounded transition-colors">Recent Items</button>
            <button className="text-secondary hover:text-primary py-2 px-4 rounded transition-colors">Featured Items</button>
          </div>
        </div>

        {/* Grid of Vehicles */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"> {/* Adjusted grid columns */}
          {vehicles.map((vehicle, index) => (
            <VehicleCard key={index} {...vehicle} />
          ))}
        </div>

        {/* Show All Button */}
        <div className="text-center mt-12">
          <Button variant="primary">SHOW ALL</Button> {/* Changed to primary for yellow background */}
        </div>
      </div>
    </div>
  );
};

export default VehicleListings;