import React from 'react';
import PlantCard from './PlantCard';

const plants = [
  { id: 1, name: 'Monstera', category: 'Tropical', price: 25, thumbnail: 'https://via.placeholder.com/150' },
  { id: 2, name: 'Fiddle Leaf Fig', category: 'Foliage', price: 30, thumbnail: 'https://via.placeholder.com/150' },
  { id: 3, name: 'Snake Plant', category: 'Succulent', price: 20, thumbnail: 'https://via.placeholder.com/150' },
  { id: 4, name: 'Peace Lily', category: 'Flowering', price: 22, thumbnail: 'https://via.placeholder.com/150' },
  { id: 5, name: 'Aloe Vera', category: 'Succulent', price: 15, thumbnail: 'https://via.placeholder.com/150' },
  { id: 6, name: 'Spider Plant', category: 'Foliage', price: 18, thumbnail: 'https://via.placeholder.com/150' },
];

const ProductListing = () => {
  const categories = [...new Set(plants.map(p => p.category))];

  return (
    <div>
      {categories.map(cat => (
        <div key={cat}>
          <h3>{cat}</h3>
          <div className="product-grid">
            {plants.filter(p => p.category === cat).map(p => (
              <PlantCard key={p.id} plant={p} />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};

export default ProductListing;
