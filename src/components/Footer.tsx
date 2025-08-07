import React from 'react';
import { Facebook, Twitter, Github } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-royal-blue text-electric-white">
      <div className="container mx-auto px-6 py-10">
        <div className="grid md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-xl font-bold mb-4">Grant Electrical</h3>
            <p className="text-gray-300">Tu socio confiable en soluciones eléctricas, de iluminación y suministros.</p>
          </div>
          <div>
            <h3 className="text-xl font-bold mb-4">Contacto</h3>
            <ul className="space-y-2 text-gray-300">
              <li><p>Av. Principal 123, Ciudad, País</p></li>
              <li><p>+1 (234) 567-890</p></li>
              <li><p>contacto@grantelectrical.com</p></li>
            </ul>
          </div>
          <div>
            <h3 className="text-xl font-bold mb-4">Síguenos</h3>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-300 hover:text-white transition duration-300">
                <Facebook className="w-6 h-6" />
              </a>
              <a href="#" className="text-gray-300 hover:text-white transition duration-300">
                <Twitter className="w-6 h-6" />
              </a>
              <a href="#" className="text-gray-300 hover:text-white transition duration-300">
                <Github className="w-6 h-6" />
              </a>
            </div>
          </div>
        </div>
        <div className="mt-8 border-t border-gray-700 pt-6 text-center">
          <p className="text-gray-400">&copy; 2024 Grant Electrical, Lighting & Supply. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;