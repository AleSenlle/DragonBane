// src/components/ProductList/ProductList.jsx
import { useState } from 'react';
import { useCarreta } from '../../context/CarretaContext';
import './ProductList.css';

function ProductList({ products = [], theme }) {
  const { dispatch } = useCarreta();
  const [cantidades, setCantidades] = useState({});

  // Función para formatear el precio según la moneda
  const formatPrice = (price, currency) => {
    switch(currency) {
      case 'cobre':
        return `${price} piezas de cobre`;
      case 'plata':
        return `${price} piezas de plata`;
      case 'oro':
      default:
        return `${price} piezas de oro`;
    }
  };

  const agregarACarreta = (product) => {
    const cantidad = cantidades[product.id] || 1;
    dispatch({
      type: 'AGREGAR_PRODUCTO',
      payload: { ...product, cantidad: cantidad }
    });
    
    // Mostrar feedback visual (opcional)
    const boton = document.getElementById(`boton-${product.id}`);
    if (boton) {
      const originalText = boton.textContent;
      boton.textContent = '✓ Agregado';
      boton.style.background = '#27ae60';

      setTimeout(() => {
        boton.textContent = 'Agregar a Carreta';
        boton.style.background = '';
      }, 1500);
    }
    // Resetear la cantidad a 1 después de agregar
      setCantidades(prev => ({
        ...prev,
        [product.id]: 1
      }));

  };

  const actualizarCantidad = (id, cantidad) => {
    setCantidades(prev => ({
      ...prev,
      [id]: Math.max(1, cantidad)
    }));
  };

  return (
    <div className="product-list">
      {products.map(product => {
        const cardClassName = `product-card ${theme === 'herreria' ? 'anvil-card' : ''}`;

        return (
        <div key={product.id} className={cardClassName}>
          <h3 className="product-name">{product.name}</h3>
          <p className="product-price">{formatPrice(product.price, product.currency)}</p>
          {product.description && (
            <p className="product-description">{product.description}</p>
          )}
          {product.nota && (
            <p className="product-nota">{product.nota}</p>
          )}
          
          <div className="product-actions">
            <div className="cantidad-control">
              <button onClick={() => actualizarCantidad(product.id, (cantidades[product.id] || 1) - 1)}>
                -
              </button>
              <input
                type="number"
                min="1"
                value={cantidades[product.id] || 1}
                onChange={(e) => actualizarCantidad(product.id, parseInt(e.target.value) || 1)}
              />
              <button onClick={() => actualizarCantidad(product.id, (cantidades[product.id] || 1) + 1)}>
                +
              </button>
            </div>
            <button
              id={`boton-${product.id}`}
              className="agregar-carreta"
              onClick={() => agregarACarreta(product)}
            >
              Agregar a Carreta
            </button>
          </div>
        </div>
        );
      })}
    </div>
  );
}

export default ProductList;