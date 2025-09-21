import { Link } from 'react-router-dom';
import { categories } from '../../data/productsData';
import './Home.css';

function Home() {
  return (
    <div className="home-page">
      <h2>Bienvenido a la Tienda</h2>
      <p>Selecciona una categoría para explorar nuestros productos:</p>
      
      <div className="categories-grid">
        {categories.map(category => (
          <Link 
            key={category.id} // Usamos el ID estático como key
            to={category.path}
            className="category-card"
          >
            <h3>{category.name}</h3>
            <p>{category.description}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}

export default Home;