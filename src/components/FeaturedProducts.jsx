import React from 'react';
import './FeaturedProducts.css';

const products = [
  {
    id: 1,
    name: 'Essential Cotton Tee',
    price: '$35',
    image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=1780&auto=format&fit=crop',
    category: 'Men'
  },
  {
    id: 2,
    name: 'Silk Blend Blouse',
    price: '$85',
    image: 'https://images.unsplash.com/photo-1551163943-3f6a855d1153?q=80&w=1964&auto=format&fit=crop',
    category: 'Women'
  },
  {
    id: 3,
    name: 'Structured Wool Coat',
    price: '$240',
    image: 'https://images.unsplash.com/photo-1539533113208-f6df8cc8b543?q=80&w=1974&auto=format&fit=crop',
    category: 'Women'
  },
  {
    id: 4,
    name: 'Classic Linen Trousers',
    price: '$95',
    image: 'https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?q=80&w=1994&auto=format&fit=crop',
    category: 'Men'
  }
];

const FeaturedProducts = () => {
  return (
    <section className="section-padding featured-products" id="new">
      <div className="container">
        <h2 className="section-title">New Arrivals</h2>
        
        <div className="product-grid">
          {products.map((product) => (
            <div key={product.id} className="product-card">
              <div className="product-image-container">
                <img src={product.image} alt={product.name} className="product-image" loading="lazy" />
                <div className="product-overlay">
                  <button className="btn-quick-add">Quick Add</button>
                </div>
                <span className="product-category-tag">{product.category}</span>
              </div>
              <div className="product-info">
                <h3 className="product-name">{product.name}</h3>
                <p className="product-price">{product.price}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="view-all-container">
          <a href="#shop" className="btn-view-all">View All Products</a>
        </div>
      </div>
    </section>
  );
};

export default FeaturedProducts;
