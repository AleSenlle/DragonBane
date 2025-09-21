// src/data/productsData.js
import { v4 as uuidv4 } from 'uuid';

export const categories = [
  { 
    id: 'herreria',
    name: 'Herrería', 
    description: 'Armas y armaduras de calidad',
    path: '/herreria'
  },
  { 
    id: 'alquimista',
    name: 'Alquimista', 
    description: 'Pociones y ingredientes mágicos',
    path: '/alquimista'
  },
  { 
    id: 'abarrotes',
    name: 'Abarrotes', 
    description: 'Suministros para aventureros',
    path: '/abarrotes'
  }
];

export const herreriaSubcategoryNames = {
  'armaduras-cascos': 'Armaduras y Cascos',
  'armas-cuerpo': 'Armas Cuerpo a Cuerpo', 
  'armas-distancia': 'Armas a Distancia',
  'herramientas': 'Herramientas'
};

export const alquimistaSubcategoryNames = {
  'medicina': 'Medicina',
  'estudios-magia': 'Estudios y Magia'
};

export const abarrotesSubcategoryNames = {
  'instrumentos-musicales': 'Instrumentos Musicales',
  'mercancías': 'Mercancías',
  'fuentes-luz': 'Fuentes de Luz',
  'recipientes': 'Recipientes'
}

export const products = {
  herreria: {
    // REGIÓN 1: ARMADURAS Y CASCOS
    'armaduras-cascos': [
      { id: uuidv4(), name: 'Armadura completa', price: 500, currency: 'oro' },
      { id: uuidv4(), name: 'Casco', price: 12, currency: 'oro' },
      { id: uuidv4(), name: 'Cota de malla', price: 50, currency: 'oro' },
      { id: uuidv4(), name: 'Cuero', price: 2, currency: 'oro' },
      { id: uuidv4(), name: 'Cuero tachonado', price: 10, currency: 'oro' },
      { id: uuidv4(), name: 'Yelmo', price: 100, currency: 'oro' }
    ],
    
    // REGIÓN 2: ARMAS CUERPO A CUERPO
    'armas-cuerpo': [
      { id: uuidv4(), name: 'Cuchillo', price: 5, currency: 'plata' },
      { id: uuidv4(), name: 'Daga', price: 1, currency: 'oro' },
      { id: uuidv4(), name: 'Daga de guardamano', price: 2, currency: 'oro' },
      { id: uuidv4(), name: 'Espada corta', price: 8, currency: 'oro' },
      { id: uuidv4(), name: 'Espada ancha', price: 12, currency: 'oro' },
      { id: uuidv4(), name: 'Espada larga', price: 25, currency: 'oro' },
      { id: uuidv4(), name: 'Mandoble', price: 50, currency: 'oro' },
      { id: uuidv4(), name: 'Cimitarra', price: 10, currency: 'oro' },
      { id: uuidv4(), name: 'Hacha de mano', price: 2, currency: 'oro' },
      { id: uuidv4(), name: 'Hacha de batalla', price: 10, currency: 'oro' },
      { id: uuidv4(), name: 'Hacha a dos manos', price: 25, currency: 'oro' },
      { id: uuidv4(), name: 'Maza', price: 8, currency: 'oro' },
      { id: uuidv4(), name: 'Maza de armas', price: 14, currency: 'oro' },
      { id: uuidv4(), name: 'Mayal', price: 16, currency: 'oro' },
      { id: uuidv4(), name: 'Martillo de guerra ligero', price: 10, currency: 'oro' },
      { id: uuidv4(), name: 'Martillo de guerra pesado', price: 20, currency: 'oro' },
      { id: uuidv4(), name: 'Clava de madera pequeña', price: 1, currency: 'plata' },
      { id: uuidv4(), name: 'Garrote de madera grande', price: 2, currency: 'plata' },
      { id: uuidv4(), name: 'Bastón', price: 2, currency: 'plata' },
      { id: uuidv4(), name: 'Lanza corta', price: 5, currency: 'plata' },
      { id: uuidv4(), name: 'Lanza larga', price: 1, currency: 'oro' },
      { id: uuidv4(), name: 'Lanza de caballería', price: 12, currency: 'oro' },
      { id: uuidv4(), name: 'Alabarda', price: 20, currency: 'oro' },
      { id: uuidv4(), name: 'Tridente', price: 5, currency: 'oro' },
      { id: uuidv4(), name: 'Escudo pequeño', price: 4, currency: 'oro' },
      { id: uuidv4(), name: 'Escudo grande', price: 12, currency: 'oro' }
    ],
    
    // REGIÓN 3: ARMAS A DISTANCIA
    'armas-distancia': [
      { id: uuidv4(), name: 'Arco corto', price: 15, currency: 'oro' },
      { id: uuidv4(), name: 'Arco largo', price: 30, currency: 'oro' },
      { id: uuidv4(), name: 'Ballesta', price: 45, currency: 'oro' }
    ],
    
    // REGIÓN 4: HERRAMIENTAS
    'herramientas': [
      { id: uuidv4(), name: 'Martillo de herrero', price: 8, currency: 'oro' },
      { id: uuidv4(), name: 'Tenazas', price: 5, currency: 'oro' },
      { id: uuidv4(), name: 'Yunque portátil', price: 25, currency: 'oro' }
    ]
  },

  // REGION MEDICINA DEL ALQUIMISTA
  alquimista: {
    'medicina': [
      { id: uuidv4(), name: 'Hierbas curativas', price: 1, currency: 'oro' },
      { id: uuidv4(), name: 'Instrumental quirúrgico', price: 15, currency: 'oro' },
      { id: uuidv4(), name: 'Poción curativa (dosis)', price: 50, currency: 'oro' },
      { id: uuidv4(), name: 'Vendas (10)', price: 5, currency: 'plata' },
      { id: uuidv4(), name: 'Veneno letal (dosis)', price: 2, currency: 'oro' },
      { id: uuidv4(), name: 'Veneno paralizante (dosis)', price: 12, currency: 'plata'},
      { id: uuidv4(), name: 'Veneno somnífero (dosis)', price: 6, currency: 'plata'}
    ],
    
    // REGION ESTUDIOS Y MAGIA
    'estudios-magia': [
      { id: uuidv4(), name: "Amuleto", price: 3, currency: "oro" },
      { id: uuidv4(), name: "Bola de cristal", price: 18, currency: "oro" },
      { id: uuidv4(), name: "Broche", price: 5, currency: "oro" },
      { id: uuidv4(), name: "Cuaderno", price: 5, currency: "oro" },
      { id: uuidv4(), name: "Grimorio", price: 50, currency: "oro" },
      { id: uuidv4(), name: "Libro", price: 25, currency: "oro" },
      { id: uuidv4(), name: "Papel (hoja)", price: 2, currency: "plata" },
      { id: uuidv4(), name: "Pergamino (hoja)", price: 1, currency: "plata" },
      { id: uuidv4(), name: "Pluma y tinta", price: 10, currency: "oro" },
      { id: uuidv4(), name: "Relicario", price: 5, currency: "oro" },
      { id: uuidv4(), name: "Reloj de arena", price: 25, currency: "oro" },
      { id: uuidv4(), name: "Tiza", price: 1, currency: "cobre" },
      { id: uuidv4(), name: "Varita", price: 10, currency: "oro" }
    ]
  },

  abarrotes: {
    // REGION MERCANCIAS
    'mercancías': [
      { id: uuidv4(), name: 'Ábaco', price: 2, currency: 'oro' },
      { id: uuidv4(), name: 'Arpeo', price: 3, currency: 'oro' },
      { id: uuidv4(), name: 'Baraja de cartas', price: 5, currency: 'plata' },
      { id: uuidv4(), name: 'Candado', price: 10, currency: 'oro' },
      { id: uuidv4(), name: 'Canicas', price: 1, currency: 'oro' },
      { id: uuidv4(), name: 'Carcaj de flechas con punta de hierro', price: 2, currency: 'oro' },
      { id: uuidv4(), name: 'Carcaj de flechas con punta de madera', price: 5, currency: 'plata' },
      { id: uuidv4(), name: 'Catalejo', price: 50, currency: 'oro' },
      { id: uuidv4(), name: 'Cocina de campaña', price: 4, currency: 'oro' },
      { id: uuidv4(), name: 'Cuerda de cáñamo (10 metros)', price: 1, currency: 'oro' },
      { id: uuidv4(), name: 'Cuerda de seda (10 metros)', price: 10, currency: 'oro' },
      { id: uuidv4(), name: 'Dados', price: 1, currency: 'plata' },
      { id: uuidv4(), name: 'Ganzúas de calidad', price: 20, currency: 'oro' },
      { id: uuidv4(), name: 'Ganzúas normales', price: 1, currency: 'oro' },
      { id: uuidv4(), name: 'Juego de ajedrez', price: 1, currency: 'oro' },
      { id: uuidv4(), name: 'Lupa', price: 30, currency: 'oro' },
      { id: uuidv4(), name: 'Manta', price: 5, currency: 'plata' },
      { id: uuidv4(), name: 'Ración de viaje', price: 1, currency: 'plata' },
      { id: uuidv4(), name: 'Mapa', price: 5, currency: 'oro' },
      { id: uuidv4(), name: 'Perfume (10 dosis)', price: 5, currency: 'oro' },
      { id: uuidv4(), name: 'Pieles para dormir', price: 1, currency: 'oro' },
      { id: uuidv4(), name: 'Silbato', price: 5, currency: 'plata' },
      { id: uuidv4(), name: 'Silla de montar', price: 10, currency: 'oro' },
      { id: uuidv4(), name: 'Tienda de campaña pequeña', price: 2, currency: 'oro' },
      { id: uuidv4(), name: 'Tienda de campaña grande', price: 4, currency: 'oro' }
    ],

    // REGION FUENTES DE LUZ
    'fuentes-luz': [
      { id: uuidv4(), name: 'Aceite de lámpara', price: 3, currency: 'plata' },
      { id: uuidv4(), name: 'Antorcha', price: 5, currency: 'cobre' },
      { id: uuidv4(), name: 'Lámpara', price: 1, currency: 'oro' },
      { id: uuidv4(), name: 'Linterna', price: 10, currency: 'oro' },
      { id: uuidv4(), name: 'Vela de sebo', price: 1, currency: 'cobre' },
      { id: uuidv4(), name: 'Yesca y pedernal', price: 5, currency: 'plata' },
    ],

    // RECIPIENTES
    'recipientes': [
      { id: uuidv4(), name: 'Alforja', price: 6, currency: 'oro' },
      { id: uuidv4(), name: 'Barril', price: 2, currency: 'oro' },
      { id: uuidv4(), name: 'Botella', price: 1, currency: 'oro' },
      { id: uuidv4(), name: 'Cesta', price: 4, currency: 'plata' },
      { id: uuidv4(), name: 'Cofre', price: 5, currency: 'oro' },
      { id: uuidv4(), name: 'Cubo', price: 5, currency: 'cobre' },
      { id: uuidv4(), name: 'Jarra de barro', price: 5, currency: 'plata' },
      { id: uuidv4(), name: 'Mochila', price: 3, currency: 'oro' },
    ],

    // INSTRUMENTOS MUSICALES
    'instrumentos-musicales': [
        { id: uuidv4(), name: 'Arpa', price: 8, currency: 'oro' },
        { id: uuidv4(), name: 'Cuerno', price: 6, currency: 'oro' },
        { id: uuidv4(), name: 'Gaita', price: 30, currency: 'oro' },
        { id: uuidv4(), name: 'Flauta', price: 2, currency: 'oro' },
        { id: uuidv4(), name: 'Lira', price: 20, currency: 'oro' },
        { id: uuidv4(), name: 'Tambor', price: 4, currency: 'oro' },
    ]
},
};

// Función para obtener todos los productos de herrería (flat)
export const getAllHerreriaProducts = () => {
  return Object.values(products.herreria).flat();
};

// Función para obtener todos los productos de alquimista (flat)
export const getAllAlquimistaProducts = () => {
  return Object.values(products.alquimista).flat();
};

// Función para obtener todos los productos de abarrotes (flat)
export const getAllAbarrotesProducts = () => {
  return Object.values(products.abarrotes).flat();
};

// Función para obtener productos por categoría
export const getProductsByCategory = (categoryId) => {
  return products[categoryId] || {};
};

// Función para obtener todos los productos
export const getAllProducts = () => {
  return Object.values(products).flatMap(category => Object.values(category).flat());
};

// Función para obtener subcategorías de herrería
export const getHerreriaSubcategories = () => {
  return Object.keys(products.herreria);
};

// Función para obtener subcategorías de alquimista
export const getAlquimistaSubcategories = () => {
  return Object.keys(products.alquimista);
};

// Función para obtener subcategorías de abarrotes
export const getAbarrotesSubcategories = () => {
  return Object.keys(products.abarrotes);
};

// Función para obtener productos de una subcategoría específica
export const getProductsBySubcategory = (categoryId, subcategoryId) => {
  if (products[categoryId] && products[categoryId][subcategoryId]) {
    return products[categoryId][subcategoryId];
  }
  return [];
};

// Función para obtener el nombre de una subcategoría
export const getSubcategoryName = (categoryId, subcategoryId) => {
  const categoryNames = {
    'herreria': herreriaSubcategoryNames,
    'alquimista': alquimistaSubcategoryNames,
    'abarrotes': abarrotesSubcategoryNames
  };
  
  return categoryNames[categoryId]?.[subcategoryId] || subcategoryId;
};
