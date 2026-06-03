'use client';

import { useState, useEffect } from 'react';

const About = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    const element = document.getElementById('about');
    if (element) observer.observe(element);

    return () => observer.disconnect();
  }, []);

  return (
    <section id="about" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className={`transition-all duration-1000 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'}`}>
            <div className="mb-6">
              <span className="inline-block bg-blue-100 text-blue-600 px-4 py-2 rounded-full text-sm font-semibold mb-4">
                ABOUT US
              </span>
              <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">
                Your Trusted <span className="text-blue-600">Travel</span> Partner
              </h2>
              <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                Khushi Travels is a premier van rental service provider in Goa, located at 
                Lobo Wado, 145/2, Tivim, Goa 403502. We specialize in providing comfortable 
                and reliable van rental services for family excursions, group outings, and 
                tourism across beautiful Goa.
              </p>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                Our experienced team focuses on customer satisfaction, well-maintained vehicles, 
                and professional service. We provide reliable travel solutions with comfortable 
                vans, experienced drivers, and 24/7 availability for all your travel needs in Goa.
              </p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-600 mb-2">5.0★</div>
                <div className="text-gray-600 font-medium">Customer Rating</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-600 mb-2">100%</div>
                <div className="text-gray-600 font-medium">Reliable Service</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-600 mb-2">24/7</div>
                <div className="text-gray-600 font-medium">Available</div>
              </div>
            </div>
          </div>

          {/* Right Content */}
          <div className={`transition-all duration-1000 delay-300 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'}`}>
            <div className="relative">
              {/* Main Image */}
              <div className="bg-gradient-to-br from-blue-100 to-sky-200 rounded-3xl p-8">
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-white rounded-xl p-6 text-center shadow-lg">
                    <div className="text-4xl mb-3">🚐</div>
                    <h4 className="font-bold text-gray-800 mb-2">Premium Vans</h4>
                    <p className="text-sm text-gray-600">Well-maintained fleet</p>
                  </div>
                  <div className="bg-white rounded-xl p-6 text-center shadow-lg">
                    <div className="text-4xl mb-3">👨‍✈️</div>
                    <h4 className="font-bold text-gray-800 mb-2">Expert Drivers</h4>
                    <p className="text-sm text-gray-600">Professional & experienced</p>
                  </div>
                  <div className="bg-white rounded-xl p-6 text-center shadow-lg">
                    <div className="text-4xl mb-3">🕒</div>
                    <h4 className="font-bold text-gray-800 mb-2">24/7 Service</h4>
                    <p className="text-sm text-gray-600">Always available</p>
                  </div>
                  <div className="bg-white rounded-xl p-6 text-center shadow-lg">
                    <div className="text-4xl mb-3">🏖️</div>
                    <h4 className="font-bold text-gray-800 mb-2">Goa Tourism</h4>
                    <p className="text-sm text-gray-600">Local expertise</p>
                  </div>
                </div>
              </div>

              {/* Floating Badge */}
              <div className="absolute -top-4 -right-4 bg-blue-600 text-white rounded-full p-4 shadow-lg">
                <div className="text-center">
                  <div className="text-xl font-bold">🚗</div>
                  <div className="text-xs">Travels</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;