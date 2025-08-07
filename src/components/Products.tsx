import React from 'react';

interface ProductCardProps {
  title: string;
  imageUrl: string;
}

const ProductCard = ({ title, imageUrl }: ProductCardProps) => (
  <div className="group relative overflow-hidden rounded-lg shadow-lg">
    <img 
      src={imageUrl} 
      alt={title} 
      className="w-full h-full object-cover group-hover:scale-110 transition duration-500"
    />
    <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center">
      <h3 className="text-white text-xl font-bold">{title}</h3>
    </div>
  </div>
);

const Products = () => {
  const products = [
    {
      title: "Iluminación LED",
      imageUrl: "https://images.pexels.com/photos/1002740/pexels-photo-1002740.jpeg?auto=compress&cs=tinysrgb&w=400"
    },
    {
      title: "Cableado",
      imageUrl: "https://images.pexels.com/photos/257736/pexels-photo-257736.jpeg?auto=compress&cs=tinysrgb&w=400"
    },
    {
      title: "Interruptores",
      imageUrl: "https://images.pexels.com/photos/221467/pexels-photo-221467.jpeg?auto=compress&cs=tinysrgb&w=400"
    },
    {
      title: "Tableros",
      imageUrl: "https://images.pexels.com/photos/1108101/pexels-photo-1108101.jpeg?auto=compress&cs=tinysrgb&w=400"
    }
  ];

  return (
    <section id="products" className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-royal-blue">Catálogo de Productos</h2>
          <p className="text-gray-600 mt-2">Materiales de las mejores marcas para garantizar la calidad.</p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {products.map((product, index) => (
            <ProductCard
              key={index}
              title={product.title}
              imageUrl={product.imageUrl}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Products;