// src/pages/Abarrotes/Abarrotes.jsx
import { useState } from 'react';
import ProductList from '../../components/ProductList/ProductList';
import Carreta from '../../components/Carreta/Carreta';
import { 
  getAbarrotesSubcategories, 
  getProductsBySubcategory,
  abarrotesSubcategoryNames 
} from '../../data/productsData';
import '../Herreria/Herreria.css';

function Abarrotes() {
  const [activeSubcategory, setActiveSubcategory] = useState('mercancías');
  const subcategories = getAbarrotesSubcategories();
  
  const subcategoryProducts = getProductsBySubcategory('abarrotes', activeSubcategory);

  return (
    <div className="tienda-container">
      <div className="tienda-content">
        <h2>Abarrotes</h2>
        <p>Suministros y provisiones para aventureros</p>
        
        <div className="subcategory-nav">
          {subcategories.map(subcat => (
            <button
              key={subcat}
              className={`subcategory-btn ${activeSubcategory === subcat ? 'active' : ''}`}
              onClick={() => setActiveSubcategory(subcat)}
            >
              {abarrotesSubcategoryNames[subcat]}
            </button>
          ))}
        </div>
        
        <h3 className="active-subcategory-title">
          {abarrotesSubcategoryNames[activeSubcategory]}
        </h3>
        
        <ProductList products={subcategoryProducts} />
      </div>
      
      <Carreta />
    </div>
  );
}

export default Abarrotes;