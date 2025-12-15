import React from 'react';

const Services = () => {
  const services = [
    {
      title: "PC Hardware & Supplies",
      description: "Top-tier computer components, peripherals, and custom builds. We source and supply the hardware you need to keep your operations running smoothly.",
      icon: (
        <svg className="w-12 h-12 text-teal-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z" />
        </svg>
      ),
      active: true
    },
    {
      title: "Software Solutions",
      description: "Custom software development tailored to your business needs. Building robust applications with the same stability as our namesake.",
      icon: (
        <svg className="w-12 h-12 text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
        </svg>
      ),
      active: false,
      tag: "Coming Soon"
    },
    {
      title: "IT Manpower & QA",
      description: "Specialized IT talent acquisition, focusing on Quality Assurance professionals to ensure your products are bug-free and market-ready.",
      icon: (
        <svg className="w-12 h-12 text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
        </svg>
      ),
      active: false,
      tag: "Future Expansion"
    }
  ];

  return (
    <section id="services" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">Our Services</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Starting with essential hardware supplies, we are growing into a full-suite technology partner.
          </p>
          <div className="w-20 h-1 bg-teal-500 mx-auto rounded mt-4"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div key={index} className={`p-8 rounded-xl border transition duration-300 flex flex-col items-center text-center group ${service.active ? 'bg-white border-gray-200 hover:shadow-xl hover:-translate-y-1' : 'bg-gray-50 border-gray-100 grayscale opacity-80 hover:grayscale-0 hover:opacity-100 hover:shadow-lg'}`}>
              <div className="mb-6 p-4 bg-gray-50 rounded-full group-hover:bg-white transition">
                {service.icon}
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-3">{service.title}</h3>
              <p className="text-gray-600 mb-6 flex-grow">{service.description}</p>
              
              {service.tag && (
                <span className="inline-block px-3 py-1 bg-indigo-100 text-indigo-800 text-xs font-semibold rounded-full">
                  {service.tag}
                </span>
              )}
              {service.active && (
                <a href="#contact" className="text-teal-600 font-semibold hover:text-teal-700">
                  Enquire Now &rarr;
                </a>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
