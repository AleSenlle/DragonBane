// src/context/CarretaContext.jsx
import React, { createContext, useContext, useReducer } from 'react';
import { convertirMonedas, aCobre } from '../utils/monedas';

const CarretaContext = createContext();

// Reducer para manejar las acciones de la carreta
const carretaReducer = (state, action) => {
  switch (action.type) {
    case 'AGREGAR_PRODUCTO':
      // Verificar si el producto ya está en la carreta
      const existe = state.items.findIndex(item => item.id === action.payload.id);
      
      if (existe !== -1) {
        // Si ya existe, incrementar la cantidad
        const nuevosItems = state.items.map(item => ({ ...item })); // Crear una copia profunda
        nuevosItems[existe].cantidad += action.payload.cantidad;
        return { ...state, items: nuevosItems };
      } else {
        // Si no existe, agregar nuevo producto
        return {
          ...state,
          items: [...state.items, { ...action.payload, cantidad: action.payload.cantidad }]
        };
      }
    
    case 'ELIMINAR_PRODUCTO':
      return {
        ...state,
        items: state.items.filter(item => item.id !== action.payload)
      };
    
    case 'ACTUALIZAR_CANTIDAD':
      return {
        ...state,
        items: state.items.map(item =>
          item.id === action.payload.id
            ? { ...item, cantidad: action.payload.cantidad }
            : item
        )
      };
    
    case 'VACIAR_CARRETA':
      return {
        ...state,
        items: []
      };
    
    default:
      return state;
  }
};

// Proveedor del contexto
export const CarretaProvider = ({ children }) => {
  const [state, dispatch] = useReducer(carretaReducer, {
    items: []
  });

  return (
    <CarretaContext.Provider value={{ state, dispatch }}>
      {children}
    </CarretaContext.Provider>
  );
};

// Hook personalizado para usar el contexto
export const useCarreta = () => {
  const context = useContext(CarretaContext);
  if (!context) {
    throw new Error('useCarreta debe ser usado dentro de un CarretaProvider');
  }
  
  // Calcular total en cobre
  const calcularTotalCobre = () => {
    return context.state.items.reduce((total, item) => {
      return total + (aCobre(item.price, item.currency) * item.cantidad);
    }, 0);
  };
  
  // Calcular total convertido
  const calcularTotalConvertido = () => {
    const totalCobre = calcularTotalCobre();
    return convertirMonedas(totalCobre);
  };
  
  return {
    ...context,
    calcularTotalCobre,
    calcularTotalConvertido
  };
};