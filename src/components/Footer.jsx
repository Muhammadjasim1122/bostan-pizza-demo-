const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          {/* Restaurant Info */}
          <div>
            <h3 className="text-2xl font-bold mb-4">🍕 Bostan Pizza Plus</h3>
            <p className="text-gray-400 mb-2">
              Fast Food • Pizza • Late Night Service
            </p>
            <p className="text-gray-400 text-sm">
              Fresh Pizza & Fast Food in Jinnah Garden, Islamabad
            </p>
          </div>

          {/* Address */}
          <div>
            <h4 className="font-semibold mb-4 text-lg">📍 Address</h4>
            <p className="text-gray-400 leading-relaxed">
              205C, Street 205-C, Shaheen Commercial Road,<br />
              Block D, Jinnah Garden,<br />
              Islamabad
            </p>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold mb-4 text-lg">📞 Contact</h4>
            <ul className="space-y-2 text-gray-400">
              <li>
                <a 
                  href="tel:03390336786" 
                  className="hover:text-white transition-colors flex items-center gap-2"
                >
                  <span>Phone:</span>
                  <span className="font-medium">0339-0336786</span>
                </a>
              </li>
              <li>
                <a 
                  href="https://wa.me/923390336786" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors flex items-center gap-2"
                >
                  <span>💬 WhatsApp</span>
                </a>
              </li>
              <li>
                <a 
                  href="https://www.google.com/maps/place/Bostan+Pizza+Plus/@33.5756418,73.1638002,17z/data=!4m6!3m5!1s0x38dfed0066bc541f:0x33a4281839fbf07c!8m2!3d33.5758136!4d73.1690496!16s%2Fg%2F11ynt3w0r4?entry=ttu" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors flex items-center gap-2"
                >
                  <span>📍 Get Directions</span>
                </a>
              </li>
            </ul>
          </div>

          {/* Opening Hours */}
          <div>
            <h4 className="font-semibold mb-4 text-lg">🕐 Opening Hours</h4>
            <p className="text-gray-400 mb-2">Open Daily</p>
            <p className="text-gray-400 font-medium">Till 1:00 AM</p>
            <p className="text-gray-500 text-sm mt-4">
              Perfect for late-night cravings!
            </p>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-400 text-center md:text-left">
              &copy; 2024 Bostan Pizza Plus. All rights reserved.
            </p>
            <div className="flex gap-4">
              <a 
                href="tel:03390336786"
                className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition-colors font-medium text-sm"
              >
                📞 Call Now
              </a>
              <a 
                href="https://wa.me/923390336786"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-600 transition-colors font-medium text-sm"
              >
                💬 WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
