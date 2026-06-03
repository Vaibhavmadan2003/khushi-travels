'use client';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white">
      {/* Main Footer */}
      <div className="container mx-auto px-4 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="lg:col-span-2">
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-12 h-12 bg-gradient-to-r from-blue-600 to-sky-600 rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-xl">🚐</span>
              </div>
              <div>
                <h1 className="text-2xl font-black text-blue-600 tracking-wider font-serif">KHUSHI</h1>
                <p className="text-sm text-gray-400 font-medium">Travels</p>
              </div>
            </div>
            <p className="text-gray-300 mb-6 leading-relaxed">
              Khushi Travels is a premier van rental service provider located at Lobo Wado, 145/2, 
              Tivim, Goa 403502. We offer comfortable and reliable van rental services for family 
              excursions, group outings, and tourism across beautiful Goa with professional drivers 
              and well-maintained vehicles for your perfect travel experience.
            </p>
            <div className="flex space-x-4">
              <a
                href="tel:+919637777197"
                className="bg-blue-600 text-white px-6 py-2 rounded-full font-semibold hover:bg-blue-700 transition-colors"
              >
                📞 Call Now
              </a>
              <a
                href="https://wa.me/919637777197"
                className="bg-green-600 text-white px-6 py-2 rounded-full font-semibold hover:bg-green-700 transition-colors"
              >
                💬 WhatsApp
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xl font-bold mb-6">Quick Links</h3>
            <ul className="space-y-3">
              <li>
                <a href="/" className="text-gray-300 hover:text-blue-600 transition-colors">
                  Home
                </a>
              </li>
              <li>
                <a href="#about" className="text-gray-300 hover:text-blue-600 transition-colors">
                  About Us
                </a>
              </li>
              <li>
                <a href="#services" className="text-gray-300 hover:text-blue-600 transition-colors">
                  Our Services
                </a>
              </li>
              <li>
                <a href="#why-choose-us" className="text-gray-300 hover:text-blue-600 transition-colors">
                  Why Choose Us
                </a>
              </li>
              <li>
                <a href="#contact" className="text-gray-300 hover:text-blue-600 transition-colors">
                  Contact Us
                </a>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-xl font-bold mb-6">Our Services</h3>
            <ul className="space-y-3">
              <li>
                <span className="text-gray-300">🚐 Van Rental Services</span>
              </li>
              <li>
                <span className="text-gray-300">👨‍✈️ Professional Drivers</span>
              </li>
              <li>
                <span className="text-gray-300">🏖️ Tourism Services</span>
              </li>
              <li>
                <span className="text-gray-300">👨‍👩‍👧‍👦 Family Excursions</span>
              </li>
              <li>
                <span className="text-gray-300">👥 Group Outings</span>
              </li>
              <li>
                <span className="text-gray-300">🕒 24/7 Service</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Contact Info Bar */}
        <div className="border-t border-gray-800 mt-12 pt-8">
          <div className="grid md:grid-cols-2 gap-6">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center">
                <span className="text-white text-sm">📞</span>
              </div>
              <div>
                <div className="font-semibold">Phone</div>
                <div className="text-gray-400">+91 96377 77197</div>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <div className="w-10 h-10 bg-orange-600 rounded-full flex items-center justify-center">
                <span className="text-white text-sm">📍</span>
              </div>
              <div>
                <div className="font-semibold">Address</div>
                <div className="text-gray-400 text-sm">Lobo Wado, 145/2,</div>
                <div className="text-gray-400 text-sm">Tivim, Goa 403502</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-800">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="text-gray-400 text-sm mb-4 md:mb-0">
              © 2024 Khushi Travels | Premium Van Rental Services. All rights reserved.
            </div>
            <div className="flex items-center space-x-6 text-sm text-gray-400">
              <span>🚐 Premium Vans</span>
              <span>⭐ 5.0★ Rating</span>
              <span>👨‍✈️ Professional Drivers</span>
              <span>🕒 24/7 Available</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;