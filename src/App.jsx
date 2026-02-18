import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Home from './features/home/Home';
import BookCatalog from './features/books/BookCatalog';
import ClientProfile from './features/clients/ClientProfile';

export default function App() {
  return (
    <Router>
      <div>
        <nav style={{ padding: '20px', borderBottom: '1px solid #ccc' }}>
          <Link to="/" style={{ marginRight: '10px' }}>Inicio</Link>
          <Link to="/books" style={{ marginRight: '10px' }}>Catálogo</Link>
          <Link to="/perfil">Mi Perfil</Link>
        </nav>

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/books" element={<BookCatalog />} />
          <Route path="/perfil" element={<ClientProfile />} />
        </Routes>
      </div>
    </Router>
  );
}