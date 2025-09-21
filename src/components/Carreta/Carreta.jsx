// src/components/Carreta/Carreta.jsx
import { useCarreta } from '../../context/CarretaContext';
import { formatearPrecio } from '../../utils/monedas';
import './Carreta.css';

function Carreta() {
  const { state, dispatch, calcularTotalConvertido } = useCarreta();

  // Función para formatear el precio según la moneda
  const formatPrice = (price, currency) => {
    switch(currency) {
      case 'cobre':
        return `${price} pc`;
      case 'plata':
        return `${price} pp`;
      case 'oro':
      default:
        return `${price} po`;
    }
  };

  // Calcular total
  const totalConvertido = calcularTotalConvertido();

  // Determinar la moneda predominante para el total
  //const monedaPredominante = () => {
  //  if (state.items.length === 0) return 'oro';
    
  //  const conteoMonedas = { oro: 0, plata: 0, cobre: 0 };
  //  state.items.forEach(item => {
  //    conteoMonedas[item.currency] += item.cantidad;
  //  });
    
  //  if (conteoMonedas.oro >= conteoMonedas.plata && conteoMonedas.oro >= conteoMonedas.cobre) return 'oro';
  //  if (conteoMonedas.plata >= conteoMonedas.cobre) return 'plata';
  //  return 'cobre';
  //};

  return (
    <div className="carreta-lateral">
      <div className="carreta-footer">
        <div className='carreta-total'>
          <strong>Total: {formatearPrecio(totalConvertido.oro, totalConvertido.plata, totalConvertido.cobre)}</strong>
        </div>
        <h3>🛒 Tu Carreta</h3>
        <span className="carreta-count">
          {state.items.reduce((total, item) => total + item.cantidad, 0)} items
        </span>
      </div>
      
      {state.items.length === 0 ? (
        <p className="carreta-vacia">Agrega productos desde la tienda</p>
      ) : (
        <>
          <div className="carreta-items">
            {state.items.map(item => (
              <div key={item.id} className="carreta-item">
                <div className="item-info">
                  <h4>{item.name}</h4>
                  <p>{formatPrice(item.price, item.currency)} c/u</p>
                  <span className="item-subtotal">
                    Subtotal: {formatPrice(item.price * item.cantidad, item.currency)}
                  </span>
                </div>
                <div className="item-controls">
                  <button
                    onClick={() => {
                      if (item.cantidad > 1) {
                        dispatch({
                          type: 'ACTUALIZAR_CANTIDAD',
                          payload: { id: item.id, cantidad: item.cantidad - 1 }
                        });
                      } else {
                        dispatch({ type: 'ELIMINAR_PRODUCTO', payload: item.id });
                      }
                    }}
                  >-</button>
                  <span className="item-cantidad">{item.cantidad}</span>
                  <button
                    onClick={() => dispatch({
                      type: 'ACTUALIZAR_CANTIDAD',
                      payload: { id: item.id, cantidad: item.cantidad + 1 }
                    })}
                  >+</button>
                  <button
                    className="eliminar-item"
                    onClick={() => dispatch({ type: 'ELIMINAR_PRODUCTO', payload: item.id })}
                    title="Eliminar completamente"
                  >🗑️</button>
                </div>
              </div>
            ))}
          </div>
          
          <div className="carreta-footer">
            <div className="carreta-total">
              <strong>Total: {formatearPrecio(totalConvertido.oro, totalConvertido.plata, totalConvertido.cobre)}</strong>
            </div>
            
            <div className="carreta-acciones">
              <button
                className="vaciar-carreta"
                onClick={() => dispatch({ type: 'VACIAR_CARRETA' })}>
                Vaciar Todo
              </button>
              <button className="comprar">Realizar Compra</button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}

export default Carreta;