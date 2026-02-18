import { useEffect, useState } from 'react';
import { getAllBooks, deleteBook, findByFilters } from '../../services/bookService';
import BookForm from './BookForm';
import './BookCatalog.css';

export default function BookCatalog() {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [editingBook, setEditingBook] = useState(null);
  const [searchParams, setSearchParams] = useState({
    name: '',
    author: '',
    maxPrice: ''
  });

  const loadBooks = async () => {
    setLoading(true);
    try {
      const res = await getAllBooks();
      setBooks(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await findByFilters(
        searchParams.name, 
        searchParams.author, 
        searchParams.maxPrice
      );
      setBooks(res.data);
    } catch (err) {
      alert("Error en la búsqueda");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { 
    loadBooks(); 
  }, []);

  return (
    <div className="container">
      <BookForm 
        bookToEdit={editingBook} 
        onActionComplete={() => { 
          setEditingBook(null); 
          loadBooks(); 
        }} 
      />

      <div className="searchSection">
        <h3>🔍 Búsqueda Avanzada</h3>
        <form onSubmit={handleSearch} className="filterBar">
          <input 
            type="text" 
            placeholder="Título..." 
            value={searchParams.name}
            onChange={(e) => setSearchParams({...searchParams, name: e.target.value})}
            className="input"
          />
          <input 
            type="text" 
            placeholder="Autor..." 
            value={searchParams.author}
            onChange={(e) => setSearchParams({...searchParams, author: e.target.value})}
            className="input"
          />
          <input 
            type="number" 
            placeholder="Precio máx..." 
            value={searchParams.maxPrice}
            onChange={(e) => setSearchParams({...searchParams, maxPrice: e.target.value})}
            className="inputSmall"
          />
          <button type="submit" disabled={loading} className="btnSearch">
            {loading ? '...' : 'Buscar'}
          </button>
          <button type="button" onClick={loadBooks} className="btnReset">
            Reset
          </button>
        </form>
      </div>

      <div className="grid">
        {books.length > 0 ? (
          books.map(book => (
            <div key={book.id} className="card">
              <h4>{book.name}</h4>
              <p className="info">Autor: {book.author}</p>
              <p className="price">{book.price} €</p>
              <div className="actions">
                <button 
                  onClick={() => setEditingBook(book)} 
                  className="btnEdit"
                >
                  Editar
                </button>
                <button 
                  onClick={() => {
                    if(window.confirm("¿Borrar libro?")) {
                      deleteBook(book.id).then(loadBooks);
                    }
                  }} 
                  className="btnDelete"
                >
                  Borrar
                </button>
              </div>
            </div>
          ))
        ) : (
          <p className="info">No se encontraron resultados.</p>
        )}
      </div>
    </div>
  );
}