// components/home/NewsSection.tsx
import NewsCard from './NewsCard';

const articles = [
  { title: "Tesla Model S: Top Secret Car Collector’s Garage", date: 'Oct 07, 2025', comments: 3, imageUrl: '/images/news-1.jpg' },
  { title: "Tap yourself on the back for being a savvy car shopper", date: 'Oct 05, 2025', comments: 5, imageUrl: '/images/news-2.jpg' },
  { title: "How The New Mercedes-Benz SLS AMG on the track", date: 'Oct 02, 2025', comments: 8, imageUrl: '/images/news-3.jpg' },
];

const NewsSection = () => {
  return (
    <div className="bg-background py-16 px-4 md:px-8 lg:px-16">
      <div className="container mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-primary">News & Reviews</h2>
          <p className="text-secondary mt-2">Read our latest news from the company or general news</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {articles.map((article, index) => (
            <NewsCard key={index} {...article} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default NewsSection;