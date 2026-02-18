import api from './api';

export const getAllBooks = () => api.get('/books');
export const getBookById = (id) => api.get(`/books/${id}`);
export const createBook = (book) => api.post('/books', book);
export const updateBook = (id, book) => api.put(`/books/${id}`, book);
export const deleteBook = (id) => api.delete(`/books/${id}`);

export const findByFilters = (name, author, maxPrice) => {
  return api.get('/books/search', {
    params: {
      name: name || undefined,
      author: author || undefined,
      maxPrice: maxPrice || undefined
    }
  });
};