// components/home/VehicleCard.tsx
import Image from 'next/image';
import { Gauge, GitCommit, Cog } from 'lucide-react'; // Assuming you fixed the lucide-react issue

interface VehicleCardProps {
  name: string;
  year: number;
  price: string;
  mileage: string;
  transmission: string;
  fuel: string;
  imageUrl: string;
}

const VehicleCard: React.FC<VehicleCardProps> = ({ name, year, price, mileage, transmission, fuel, imageUrl }) => {
  return (
    <div className="bg-gray-900 border border-gray-800 rounded-lg overflow-hidden group transition-all duration-300 hover:shadow-xl hover:shadow-accent/10 relative">
      <div className="relative h-48 w-full"> {/* Adjusted height */}
        <Image src={imageUrl} alt={name} layout="fill" objectFit="cover" />
        {/* Optional: Add a small badge here if needed, like the '01' in your image */}
      </div>
      <div className="p-4">
        <h3 className="text-lg font-bold text-primary">{name} <span className="text-secondary font-normal">{year}</span></h3>

        {/* Price tag styling to match the image */}
        <p className="text-2xl font-bold text-accent my-2 inline-block py-1 px-3 rounded-md border-2 border-accent">
          {price}
        </p>

        <div className="flex flex-wrap items-center text-secondary text-sm border-t border-gray-700 pt-3 mt-3 -mx-2"> {/* Added flex-wrap and negative margin */}
          <div className="flex items-center space-x-1 px-2 mb-2"> {/* Added padding and margin-bottom */}
            <Gauge size={16} className="text-accent" />
            <span>{mileage}</span>
          </div>
          <div className="flex items-center space-x-1 px-2 mb-2">
            <GitCommit size={16} className="text-accent" />
            <span>{transmission}</span>
          </div>
          <div className="flex items-center space-x-1 px-2 mb-2">
            <Cog size={16} className="text-accent" />
            <span>{fuel}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VehicleCard;