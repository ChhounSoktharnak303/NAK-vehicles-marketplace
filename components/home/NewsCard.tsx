// components/home/NewsCard.tsx
import Image from 'next/image';
import Link from 'next/link';
import { Calendar, MessageCircle } from 'lucide-react';

interface NewsCardProps {
  title: string;
  date: string;
  comments: number;
  imageUrl: string;
}

const NewsCard: React.FC<NewsCardProps> = ({ title, date, comments, imageUrl }) => {
  return (
    <div className="bg-gray-900 border border-gray-800 rounded-lg overflow-hidden group">
      <div className="relative h-52">
        <Image src={imageUrl} alt={title} layout="fill" objectFit="cover" />
      </div>
      <div className="p-5">
        <div className="flex items-center space-x-4 text-xs text-secondary mb-2">
          <div className="flex items-center space-x-1">
            <Calendar size={14} className="text-accent"/>
            <span>{date}</span>
          </div>
          <div className="flex items-center space-x-1">
            <MessageCircle size={14} className="text-accent"/>
            <span>{comments} Comments</span>
          </div>
        </div>
        <h3 className="text-lg font-bold text-primary group-hover:text-accent transition-colors">
          <Link href="#">{title}</Link>
        </h3>
      </div>
    </div>
  );
};

export default NewsCard;