// src/pages/Herreria/Herreria.jsx
import { useState } from 'react';
import ProductList from '../../components/ProductList/ProductList';
import Carreta from '../../components/Carreta/Carreta';
import { 
  getHerreriaSubcategories, 
  getProductsBySubcategory,
  herreriaSubcategoryNames 
} from '../../data/productsData';
import '../../styles/themes/herreria/herreria.css';
import '../../styles/themes/herreria/anvil-shapes.css';
import '../../styles/themes/herreria/animations.css';
import './Herreria.css';

function Herreria() {
  const [activeSubcategory, setActiveSubcategory] = useState('armaduras-cascos');
  const subcategories = getHerreriaSubcategories();
  
  const subcategoryProducts = getProductsBySubcategory('herreria', activeSubcategory);

  return (
    <div className="tienda-container herreria-theme">
      <div className="tienda-content">
        <h2>Herrería</h2>
        <p>Selecciona una categoría para explorar nuestros productos:</p>
        
        <div className="subcategory-nav">
          {subcategories.map(subcat => (
            <button
              key={subcat}
              className={`subcategory-btn ${activeSubcategory === subcat ? 'active' : ''}`}
              onClick={() => setActiveSubcategory(subcat)}
            >
              {herreriaSubcategoryNames[subcat]}
            </button>
          ))}
        </div>
        
        <h3 className="active-subcategory-title">
          {herreriaSubcategoryNames[activeSubcategory]}
        </h3>
        
        <ProductList products={subcategoryProducts} theme="herreria" />
      </div>
      
      <Carreta />
    </div>
  );
}

export default Herreria;