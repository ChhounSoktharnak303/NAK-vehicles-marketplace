// components/home/StatsSection.tsx
const StatsSection = () => {
  const stats = [
    { value: '15500+', label: 'Cars for Sale' },
    { value: '1750+', label: 'Visitors Per Day' },
    { value: '3500+', label: 'Dealer Reviews' },
    { value: '250+', label: 'Verified Dealers' },
  ];

  return (
    <div className="relative bg-stats-pattern bg-cover bg-center py-20">
      <div className="absolute inset-0 bg-black/80"></div>
      <div className="relative z-10 container mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {stats.map((stat, index) => (
            <div key={index}>
              <p className="text-4xl md:text-5xl font-extrabold text-accent">{stat.value}</p>
              <p className="text-lg text-primary mt-2">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default StatsSection;