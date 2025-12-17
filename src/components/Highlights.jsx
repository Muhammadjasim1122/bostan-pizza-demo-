const Highlights = () => {
  const highlights = [
    {
      icon: '🍕',
      title: 'Fresh Pizza',
      description: 'Made with fresh ingredients daily'
    },
    {
      icon: '🥤',
      title: 'Fast Food',
      description: 'Quick and delicious meals'
    },
    {
      icon: '👨‍👩‍👧',
      title: 'Family Friendly',
      description: 'Perfect for families and groups'
    },
    {
      icon: '🕐',
      title: 'Open Till 1 AM',
      description: 'Late night cravings? We got you!'
    }
  ];

  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-12 text-gray-800">
          Why Choose Us?
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {highlights.map((highlight, index) => (
            <div 
              key={index}
              className="bg-white p-6 rounded-lg shadow-md text-center hover:shadow-lg transition-shadow"
            >
              <div className="text-5xl mb-4">{highlight.icon}</div>
              <h3 className="text-xl font-bold mb-2 text-gray-800">{highlight.title}</h3>
              <p className="text-gray-600">{highlight.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Highlights;

