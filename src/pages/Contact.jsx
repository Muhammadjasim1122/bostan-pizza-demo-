import bostanBanner from '../assets/bostan.webp';

const Contact = () => {
  const phoneNumber = "03390336786";
  const whatsappNumber = "923390336786"; // Add country code for WhatsApp
  const address = "205C, Street 205-C, Shaheen Commercial Road, Block D, Jinnah Garden, Islamabad";

  const handleWhatsAppOrder = () => {
    const message = `Hi! I'd like to place an order from Bostan Pizza Plus.`;
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };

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
          <h1 className="text-4xl md:text-5xl font-bold mb-4 drop-shadow-2xl">Contact Us</h1>
          <p className="text-xl text-white drop-shadow-lg font-semibold">We're here to serve you!</p>
        </div>
      </section>

      <div className="container mx-auto px-4 py-12">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
            {/* Contact Information Card */}
            <div className="bg-white rounded-lg shadow-lg p-8">
              <h2 className="text-3xl font-bold mb-6 text-gray-800">Get in Touch</h2>
              
              {/* Address */}
              <div className="mb-6">
                <div className="flex items-start gap-4">
                  <div className="text-4xl">📍</div>
                  <div>
                    <h3 className="text-xl font-semibold mb-2 text-gray-800">Address</h3>
                    <p className="text-gray-600 leading-relaxed">
                      {address}
                    </p>
                  </div>
                </div>
              </div>

              {/* Phone */}
              <div className="mb-8">
                <div className="flex items-start gap-4">
                  <div className="text-4xl">📞</div>
                  <div>
                    <h3 className="text-xl font-semibold mb-2 text-gray-800">Phone</h3>
                    <a 
                      href={`tel:${phoneNumber}`}
                      className="text-red-600 hover:text-red-700 text-lg font-medium transition-colors"
                    >
                      {phoneNumber}
                    </a>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="space-y-4">
                <a
                  href={`tel:${phoneNumber}`}
                  className="block w-full bg-red-600 text-white px-6 py-4 rounded-lg hover:bg-red-700 transition-colors font-bold text-lg text-center"
                >
                  📞 Call Now
                </a>
                <button
                  onClick={handleWhatsAppOrder}
                  className="w-full bg-green-500 text-white px-6 py-4 rounded-lg hover:bg-green-600 transition-colors font-bold text-lg"
                >
                  💬 WhatsApp Order
                </button>
                <a
                  href="https://www.google.com/maps/place/Bostan+Pizza+Plus/@33.5756418,73.1638002,17z/data=!4m6!3m5!1s0x38dfed0066bc541f:0x33a4281839fbf07c!8m2!3d33.5758136!4d73.1690496!16s%2Fg%2F11ynt3w0r4?entry=ttu"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block w-full bg-blue-600 text-white px-6 py-4 rounded-lg hover:bg-blue-700 transition-colors font-bold text-lg text-center"
                >
                  📍 Get Directions
                </a>
              </div>
            </div>

            {/* Map Section */}
            <div className="bg-white rounded-lg shadow-lg overflow-hidden">
              <div className="p-6">
                <h2 className="text-3xl font-bold mb-4 text-gray-800">Find Us on Map</h2>
                <div className="h-96 w-full rounded-lg overflow-hidden bg-gray-200">
                  <iframe
                    title="Bostan Pizza Plus Location"
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    loading="lazy"
                    allowFullScreen
                    referrerPolicy="no-referrer-when-downgrade"
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3320.1234567890123!2d73.1690496!3d33.5758136!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x38dfed0066bc541f%3A0x33a4281839fbf07c!2sBostan%20Pizza%20Plus!5e0!3m2!1sen!2s!4v1234567890123!5m2!1sen!2s"
                  ></iframe>
                </div>
                <p className="text-gray-600 text-sm mt-4 text-center">
                  Click the map or use the "Get Directions" button to navigate to our location
                </p>
              </div>
            </div>
          </div>

          {/* Additional Information */}
          <div className="bg-white rounded-lg shadow-lg p-8">
            <h2 className="text-2xl font-bold mb-6 text-gray-800 text-center">How to Reach Us</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="text-5xl mb-4">🚗</div>
                <h3 className="text-lg font-semibold mb-2 text-gray-800">By Car</h3>
                <p className="text-gray-600 text-sm">
                  Located on Shaheen Commercial Road, easily accessible by car with nearby parking available.
                </p>
              </div>
              <div className="text-center">
                <div className="text-5xl mb-4">🚶</div>
                <h3 className="text-lg font-semibold mb-2 text-gray-800">Walking Distance</h3>
                <p className="text-gray-600 text-sm">
                  Conveniently located in Jinnah Garden, within walking distance from many residential areas.
                </p>
              </div>
              <div className="text-center">
                <div className="text-5xl mb-4">📱</div>
                <h3 className="text-lg font-semibold mb-2 text-gray-800">Order Online</h3>
                <p className="text-gray-600 text-sm">
                  Call us or message on WhatsApp for quick orders and delivery options.
                </p>
              </div>
            </div>
          </div>

          {/* Opening Hours Reminder */}
          <div className="mt-8 bg-gradient-to-r from-red-50 to-orange-50 rounded-lg p-6 text-center">
            <h3 className="text-xl font-bold mb-2 text-gray-800">🕐 Opening Hours</h3>
            <p className="text-gray-700 text-lg font-semibold">Open Daily - Till 1:00 AM</p>
            <p className="text-gray-600 mt-2">Perfect for late-night cravings!</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;

