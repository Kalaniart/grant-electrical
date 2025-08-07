import React from 'react';

const About = () => {
  return (
    <section id="about" className="py-20 bg-light-gray">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center gap-12">
          <div className="md:w-1/2">
            <img 
              src="https://images.unsplash.com/photo-1556761175-5973dc0f32e7?q=80&w=1932&auto=format&fit=crop" 
              className="rounded-lg shadow-2xl w-full" 
              alt="Equipo de Grant Electrical"
            />
          </div>
          <div className="md:w-1/2">
            <h2 className="text-3xl md:text-4xl font-bold text-royal-blue mb-4">
              Comprometidos con la Excelencia
            </h2>
            <p className="text-gray-600 mb-4">
              En <strong>Grant Electrical, Lighting & Supply</strong>, tenemos más de 15 años de experiencia 
              brindando soluciones eléctricas confiables y de alta calidad. Nuestra misión es potenciar los 
              proyectos de nuestros clientes con productos de vanguardia y un servicio técnico inigualable.
            </p>
            <p className="text-gray-600">
              La seguridad, la eficiencia energética y la satisfacción del cliente son los pilares de nuestro 
              trabajo. Contamos con un equipo de profesionales certificados listos para asesorarte y ejecutar 
              tus ideas con la máxima precisión.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;