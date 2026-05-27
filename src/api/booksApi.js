import axios from 'axios';

const BASE_URL = 'http://localhost:3001';

const api = axios.create({
  baseURL: BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

/**
 * Fetch all books from the API
 * @returns {Promise<Array>} Array of book objects
 */
export const getBooks = async () => {
  const response = await api.get('/books');
  return response.data;
};

/**
 * Add a new book
 * @param {Object} book - Book data { title, author, genre, publicationYear }
 * @returns {Promise<Object>} Created book with server-assigned id
 */
export const addBook = async (book) => {
  const response = await api.post('/books', book);
  return response.data;
};

/**
 * Update an existing book by ID
 * @param {number|string} id - Book ID
 * @param {Object} book - Updated book data
 * @returns {Promise<Object>} Updated book object
 */
export const updateBook = async (id, book) => {
  const response = await api.put(`/books/${id}`, book);
  return response.data;
};

/**
 * Delete a book by ID
 * @param {number|string} id - Book ID
 * @returns {Promise<Object>} Deleted book data
 */
export const deleteBook = async (id) => {
  const response = await api.delete(`/books/${id}`);
  return response.data;
};
