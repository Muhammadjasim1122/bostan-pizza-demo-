const LocationMap = () => {
  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-8 text-gray-800">Find Us</h2>
        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-lg shadow-lg overflow-hidden">
            <div className="h-96 w-full">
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
            <div className="p-6">
              <h3 className="text-xl font-bold mb-2 text-gray-800">📍 Bostan Pizza Plus</h3>
              <p className="text-gray-600 mb-4">
                205C, Street 205-C, Shaheen Commercial Road, Block D, Jinnah Garden, Islamabad
              </p>
              <a
                href="https://www.google.com/maps/place/Bostan+Pizza+Plus/@33.5756418,73.1638002,17z/data=!4m6!3m5!1s0x38dfed0066bc541f:0x33a4281839fbf07c!8m2!3d33.5758136!4d73.1690496!16s%2Fg%2F11ynt3w0r4?entry=ttu"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block bg-red-600 text-white px-6 py-3 rounded-lg hover:bg-red-700 transition-colors font-medium"
              >
                📍 Open in Google Maps
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LocationMap;
