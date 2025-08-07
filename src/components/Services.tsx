import React from 'react';
import { Monitor, Lightbulb, Zap, Settings } from 'lucide-react';

interface ServiceCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
}

const ServiceCard = ({ icon, title, description }: ServiceCardProps) => (
  <div className="bg-white p-8 rounded-lg shadow-lg text-center transform hover:-translate-y-2 transition duration-300">
    <div className="bg-royal-blue text-white w-16 h-16 rounded-full mx-auto flex items-center justify-center mb-6">
      {icon}
    </div>
    <h3 className="text-xl font-bold mb-2">{title}</h3>
    <p className="text-gray-600">{description}</p>
  </div>
);

const Services = () => {
  const services = [
    {
      icon: <Monitor className="w-8 h-8" />,
      title: "Instalaciones Eléctricas",
      description: "Proyectos residenciales, comerciales e industriales con los más altos estándares de seguridad."
    },
    {
      icon: <Lightbulb className="w-8 h-8" />,
      title: "Diseño de Iluminación",
      description: "Creamos ambientes funcionales y estéticos con tecnología LED y sistemas de control inteligentes."
    },
    {
      icon: <Zap className="w-8 h-8" />,
      title: "Venta de Suministros",
      description: "Amplio catálogo de cables, interruptores, luminarias y todo el material eléctrico que necesitas."
    },
    {
      icon: <Settings className="w-8 h-8" />,
      title: "Mantenimiento y Reparación",
      description: "Servicio rápido y eficiente para garantizar el óptimo funcionamiento de tus instalaciones."
    }
  ];

  return (
    <section id="services" className="py-20 bg-light-gray">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-royal-blue">Nuestros Servicios</h2>
          <p className="text-gray-600 mt-2">Soluciones profesionales para cada necesidad.</p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <ServiceCard
              key={index}
              icon={service.icon}
              title={service.title}
              description={service.description}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;