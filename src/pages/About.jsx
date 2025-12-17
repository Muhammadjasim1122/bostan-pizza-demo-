import bostanBanner from '../assets/bostan.webp';

const About = () => {
  const highlights = [
    {
      icon: '👨‍👩‍👧',
      title: 'Family-Friendly Environment',
      description: 'A welcoming atmosphere perfect for families, friends, and everyone in between. We create memorable dining experiences for all ages.'
    },
    {
      icon: '🥬',
      title: 'Fresh Ingredients',
      description: 'We use only the freshest, highest quality ingredients in every dish. Quality is our top priority, ensuring every bite is delicious.'
    },
    {
      icon: '🌙',
      title: 'Late-Night Availability',
      description: 'Open till 1 AM daily! Whether it\'s a late-night craving or an after-work meal, we\'re here for you when you need us most.'
    },
    {
      icon: '💰',
      title: 'Affordable Pricing',
      description: 'Great food doesn\'t have to break the bank. We offer delicious meals at prices that everyone can afford, without compromising on quality.'
    }
  ];

  const values = [
    {
      icon: '⭐',
      title: 'Quality First',
      text: 'We never compromise on the quality of our ingredients or preparation.'
    },
    {
      icon: '⚡',
      title: 'Fast Service',
      text: 'Quick preparation and delivery so you get your food fresh and hot.'
    },
    {
      icon: '😊',
      title: 'Customer Satisfaction',
      text: 'Your happiness is our success. We strive to exceed expectations every time.'
    },
    {
      icon: '🏆',
      title: 'Community Focus',
      text: 'Proudly serving the Jinnah Garden community with love and dedication.'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="relative text-white py-16 overflow-hidden">
        {/* Background Banner Image */}
        <div className="absolute inset-0 z-0">
          <img 
            src={bostanBanner} 
            alt="Bostan Pizza Plus Banner" 
            className="w-full h-full object-cover"
          />
          {/* Dark overlay for better text visibility */}
          <div className="absolute inset-0 bg-black/50"></div>
        </div>
        <div className="container mx-auto px-4 text-center relative z-10">
          <h1 className="text-4xl md:text-5xl font-bold mb-6 drop-shadow-2xl">About Bostan Pizza Plus</h1>
          <p className="text-xl md:text-2xl text-white drop-shadow-lg font-semibold max-w-3xl mx-auto">
            Serving Fresh, Delicious Pizza & Fast Food in Jinnah Garden, Islamabad
          </p>
        </div>
      </section>

      {/* Intro Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-800 mb-6">Welcome to Bostan Pizza Plus</h2>
              <p className="text-lg text-gray-700 leading-relaxed">
                Bostan Pizza Plus serves fresh, delicious pizza and fast food in Jinnah Garden, Islamabad. 
                We focus on quality ingredients, fast service, and great taste. Our commitment is to provide 
                you with the best dining experience, whether you're dining in, taking out, or ordering for delivery.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Highlights Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12 text-gray-800">Why Choose Us?</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {highlights.map((highlight, index) => (
              <div 
                key={index}
                className="bg-white p-8 rounded-lg shadow-md hover:shadow-lg transition-shadow"
              >
                <div className="text-5xl mb-4 text-center">{highlight.icon}</div>
                <h3 className="text-2xl font-bold mb-3 text-gray-800 text-center">{highlight.title}</h3>
                <p className="text-gray-600 text-center leading-relaxed">{highlight.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Values Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12 text-gray-800">Our Values</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
            {values.map((value, index) => (
              <div 
                key={index}
                className="bg-gradient-to-br from-red-50 to-orange-50 p-6 rounded-lg text-center hover:shadow-md transition-shadow"
              >
                <div className="text-4xl mb-3">{value.icon}</div>
                <h3 className="text-xl font-bold mb-2 text-gray-800">{value.title}</h3>
                <p className="text-gray-600 text-sm">{value.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Location & Hours Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="bg-white p-8 rounded-lg shadow-md">
                <div className="text-4xl mb-4 text-center">📍</div>
                <h3 className="text-2xl font-bold mb-4 text-center text-gray-800">Our Location</h3>
                <p className="text-gray-600 text-center mb-4">
                  Jinnah Garden, Islamabad
                </p>
                <a
                  href="https://www.google.com/maps/place/Bostan+Pizza+Plus/@33.5756418,73.1638002,17z/data=!4m6!3m5!1s0x38dfed0066bc541f:0x33a4281839fbf07c!8m2!3d33.5758136!4d73.1690496!16s%2Fg%2F11ynt3w0r4?entry=ttu"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block text-center bg-red-600 text-white px-6 py-3 rounded-lg hover:bg-red-700 transition-colors font-medium"
                >
                  Get Directions
                </a>
              </div>
              <div className="bg-white p-8 rounded-lg shadow-md">
                <div className="text-4xl mb-4 text-center">🕐</div>
                <h3 className="text-2xl font-bold mb-4 text-center text-gray-800">Opening Hours</h3>
                <p className="text-gray-600 text-center mb-2 text-lg font-semibold">Open Daily</p>
                <p className="text-gray-600 text-center mb-4 text-lg">Till 1:00 AM</p>
                <p className="text-gray-500 text-center text-sm">
                  Perfect for late-night cravings!
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 bg-gradient-to-r from-red-600 to-orange-600 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Order?</h2>
          <p className="text-xl mb-8 text-gray-100">Experience the taste that keeps our customers coming back!</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="tel:03390336786"
              className="bg-white text-red-600 px-8 py-4 rounded-lg font-bold text-lg hover:bg-gray-100 transition-colors"
            >
              📞 Call Now
            </a>
            <a
              href="https://wa.me/923390336786"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-green-500 text-white px-8 py-4 rounded-lg font-bold text-lg hover:bg-green-600 transition-colors"
            >
              💬 WhatsApp
            </a>
            <a
              href="/menu"
              className="bg-transparent border-2 border-white text-white px-8 py-4 rounded-lg font-bold text-lg hover:bg-white hover:text-red-600 transition-colors"
            >
              🍕 View Menu
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;

