import { useState, useEffect, useMemo } from 'react';
import * as booksApi from '../api/booksApi';


export const useBooks = () => {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [successMessage, setSuccessMessage] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedGenre, setSelectedGenre] = useState('');


  const showSuccess = (message) => {
    setSuccessMessage(message);
    setTimeout(() => setSuccessMessage(''), 3000);
  };

  const clearError = () => setError(null);


  const fetchBooks = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await booksApi.getBooks();
      if (Array.isArray(data)) {
        setBooks(data);
      } else {
        console.error('API did not return an array:', data);
        setBooks([]);
        setError('Failed to load books. The API returned an invalid response structure.');
      }
    } catch (err) {
      console.error('Error fetching books:', err);
      setError('Failed to load books. Make sure the API server is running (npm run server).');
      setBooks([]);
    } finally {
      setLoading(false);
    }
  };


  useEffect(() => {
    fetchBooks();
  }, []);

 

  const handleAddBook = async (bookData) => {
    setLoading(true);
    setError(null);
    try {
      const newBook = await booksApi.addBook(bookData);
      setBooks((prev) => [...prev, newBook]);
      showSuccess('Book added successfully! 🎉');
      return true;
    } catch {
      setError('Failed to add book. Please try again.');
      return false;
    } finally {
      setLoading(false);
    }
  };



  const handleUpdateBook = async (id, bookData) => {
    setLoading(true);
    setError(null);
    try {
      const updatedBook = await booksApi.updateBook(id, bookData);
      setBooks((prev) => prev.map((b) => (b.id === id ? updatedBook : b)));
      showSuccess('Book updated successfully! ✏️');
      return true;
    } catch {
      setError('Failed to update book. Please try again.');
      return false;
    } finally {
      setLoading(false);
    }
  };



  const handleDeleteBook = async (id) => {
    setLoading(true);
    setError(null);
    try {
      await booksApi.deleteBook(id);
      setBooks((prev) => prev.filter((b) => b.id !== id));
      showSuccess('Book deleted successfully! 🗑️');
      return true;
    } catch {
      setError('Failed to delete book. Please try again.');
      return false;
    } finally {
      setLoading(false);
    }
  };

 
  const filteredBooks = useMemo(() => {
    const booksArray = Array.isArray(books) ? books : [];
    return booksArray.filter((book) => {
      if (!book) return false;
      const query = searchQuery.toLowerCase().trim();
      const title = typeof book.title === 'string' ? book.title.toLowerCase() : '';
      const author = typeof book.author === 'string' ? book.author.toLowerCase() : '';
      
      const matchesSearch =
        query === '' ||
        title.includes(query) ||
        author.includes(query);
      const matchesGenre =
        selectedGenre === '' || book.genre === selectedGenre;
      return matchesSearch && matchesGenre;
    });
  }, [books, searchQuery, selectedGenre]);

  const genres = useMemo(() => {
    const booksArray = Array.isArray(books) ? books : [];
    const uniqueGenres = [...new Set(booksArray.map((b) => b?.genre))].filter(Boolean);
    return uniqueGenres.sort();
  }, [books]);

  return {
    books,
    filteredBooks,
    loading,
    error,
    successMessage,
    searchQuery,
    selectedGenre,
    genres,
    setSearchQuery,
    setSelectedGenre,
    setError: clearError,
    fetchBooks,
    handleAddBook,
    handleUpdateBook,
    handleDeleteBook,
  };
};
