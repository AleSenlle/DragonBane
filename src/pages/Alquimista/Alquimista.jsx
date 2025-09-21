// src/pages/Alquimista/Alquimista.jsx
import { useState } from 'react';
import ProductList from '../../components/ProductList/ProductList';
import Carreta from '../../components/Carreta/Carreta';
import { 
  getAlquimistaSubcategories, 
  getProductsBySubcategory,
  alquimistaSubcategoryNames 
} from '../../data/productsData';
import '../Herreria/Herreria.css';

function Alquimista() {
  const [activeSubcategory, setActiveSubcategory] = useState('medicina');
  const subcategories = getAlquimistaSubcategories();
  
  const subcategoryProducts = getProductsBySubcategory('alquimista', activeSubcategory);

  return (
    <div className="tienda-container">
      <div className="tienda-content">
        <h2>Alquimista</h2>
        <p>Pociones, ingredientes y conocimientos mágicos</p>
        
        <div className="subcategory-nav">
          {subcategories.map(subcat => (
            <button
              key={subcat}
              className={`subcategory-btn ${activeSubcategory === subcat ? 'active' : ''}`}
              onClick={() => setActiveSubcategory(subcat)}
            >
              {alquimistaSubcategoryNames[subcat]}
            </button>
          ))}
        </div>
        
        <h3 className="active-subcategory-title">
          {alquimistaSubcategoryNames[activeSubcategory]}
        </h3>
        
        <ProductList products={subcategoryProducts} />
      </div>
      
      <Carreta />
    </div>
  );
}

export default Alquimista;