import React from 'react';

const About = () => {
  return (
    <div className="max-w-6xl mx-auto px-4 py-12 border-t">
      {/* Header Section */}
      <header className="text-center mb-16">
        <h1 className="text-4xl md:text-5xl font-light text-gray-800 mb-4">About Forever Elegance</h1>
        <p className="text-xl text-gray-600 italic">Where timeless style meets modern fashion</p>
      </header>
      
      <div className="flex flex-col lg:flex-row gap-12">
        {/* Image Section */}
        <div className="lg:w-1/2">
          <div className="rounded-lg overflow-hidden shadow-xl">
            <img 
              src="https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80" 
              alt="Elegant western dress collection" 
              className="w-full h-auto object-cover transition-transform duration-500 hover:scale-105"
            />
          </div>
        </div>
        
        {/* Description Section */}
        <div className="lg:w-1/2">
          <div className="mb-10">
            <h2 className="text-2xl font-semibold text-gray-800 mb-4">Our Story</h2>
            <p className="text-gray-600 leading-relaxed mb-6">
              Forever Elegance was founded in 2015 with a simple mission: to bring high-quality, 
              beautifully crafted western dresses to fashion-forward women around the world. 
              We believe that every woman deserves to feel confident and elegant in her clothing.
            </p>
            
            <h2 className="text-2xl font-semibold text-gray-800 mb-4">Our Products</h2>
            <p className="text-gray-600 leading-relaxed">
              Our dresses are carefully selected and crafted from premium fabrics, with attention 
              to detail in every stitch. From casual daytime wear to sophisticated evening gowns, 
              our collection features timeless designs that celebrate femininity and elegance.
            </p>
          </div>
          
          {/* Features Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-gray-50 p-6 rounded-lg transition-all duration-300 hover:shadow-lg">
              <h3 className="font-medium text-gray-800 mb-2">✓ Premium Quality</h3>
              <p className="text-gray-600 text-sm">Only the finest materials and craftsmanship</p>
            </div>
            <div className="bg-gray-50 p-6 rounded-lg transition-all duration-300 hover:shadow-lg">
              <h3 className="font-medium text-gray-800 mb-2">✓ Ethical Production</h3>
              <p className="text-gray-600 text-sm">All partners follow fair labor practices</p>
            </div>
            <div className="bg-gray-50 p-6 rounded-lg transition-all duration-300 hover:shadow-lg">
              <h3 className="font-medium text-gray-800 mb-2">✓ Sustainable Sourcing</h3>
              <p className="text-gray-600 text-sm">Eco-friendly materials and processes</p>
            </div>
            <div className="bg-gray-50 p-6 rounded-lg transition-all duration-300 hover:shadow-lg">
              <h3 className="font-medium text-gray-800 mb-2">✓ Perfect Fit</h3>
              <p className="text-gray-600 text-sm">Designed to flatter every body type</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;