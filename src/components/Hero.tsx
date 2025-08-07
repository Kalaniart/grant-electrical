import React from 'react';

const Hero = () => {
  return (
    <section 
      className="text-white bg-cover bg-center"
      style={{
        backgroundImage: 'url("https://i.ibb.co/1YDmCYQ/business-background.jpg")'
      }}
    >
      <div className="bg-black bg-opacity-60 min-h-[60vh] flex items-center">
        <div className="container mx-auto px-6 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-4">
            Soluciones Integrales en Electricidad e Iluminación
          </h1>
          <p className="text-lg md:text-xl mb-8 max-w-3xl mx-auto">
            Calidad, seguridad y los mejores suministros para tus proyectos residenciales, comerciales e industriales.
          </p>
          <a 
            href="#contact" 
            className="bg-royal-blue text-electric-white px-8 py-4 rounded-lg font-bold text-lg hover:bg-opacity-90 transition duration-300"
          >
            Contáctanos Ahora
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;