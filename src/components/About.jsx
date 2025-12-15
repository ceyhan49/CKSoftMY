import React from 'react';

const About = () => {
  return (
    <section id="about" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">Our Story</h2>
          <div className="w-20 h-1 bg-teal-500 mx-auto rounded"></div>
        </div>

        <div className="flex flex-col md:flex-row items-center gap-12">
          <div className="md:w-1/2">
             <div className="bg-white p-8 rounded-2xl shadow-xl transform rotate-1 border-t-4 border-teal-500">
               <h3 className="text-2xl font-semibold text-gray-800 mb-4">Why "Kaya"?</h3>
               <p className="text-gray-600 leading-relaxed mb-4">
                 In Turkish, <strong>"Kaya"</strong> means <em>Rock</em>. It symbolizes strength, endurance, and a timeless foundation. 
                 This reflects our core philosophy: to build services and solutions that stand the test of time, just like a rock.
               </p>
               <p className="text-gray-600 leading-relaxed">
                 Founded by a visionary with a unique dual heritage—<strong>half Turkish, half Malaysian</strong>—Kaya represents a bridge between cultures. 
                 We bring the resilience of the rock and the adaptability of modern technology together to serve the Malaysian market and beyond.
               </p>
             </div>
          </div>
          
          <div className="md:w-1/2 text-center md:text-left">
            <h3 className="text-2xl md:text-3xl font-bold text-gray-800 mb-6">A Timeless Identity</h3>
            <p className="text-lg text-gray-600 mb-6">
              Our logo, the stacked rock, isn't just a design choice. It represents balance and stability. 
              Whether it's supplying critical PC hardware today or developing complex software solutions tomorrow, 
              we aim to be the solid ground you can rely on.
            </p>
            <div className="grid grid-cols-2 gap-4 mt-8">
              <div className="p-4 bg-white rounded-lg shadow text-center">
                <span className="block text-3xl font-bold text-teal-600 mb-1">TR</span>
                <span className="text-sm text-gray-500 uppercase tracking-wide">Heritage</span>
              </div>
              <div className="p-4 bg-white rounded-lg shadow text-center">
                <span className="block text-3xl font-bold text-red-600 mb-1">MY</span>
                <span className="text-sm text-gray-500 uppercase tracking-wide">Identity</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
