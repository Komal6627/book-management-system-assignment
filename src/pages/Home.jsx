import { useState } from 'react';
import { useBooks } from '../hooks/useBooks';
import Navbar from '../components/Navbar';
import SearchBar from '../components/SearchBar';
import GenreFilter from '../components/GenreFilter';
import BookList from '../components/BookList';
import BookForm from '../components/BookForm';
import ConfirmDialog from '../components/ConfirmDialog';


const Home = () => {
  const {
    books,
    filteredBooks,
    loading,
    error,
    successMessage,
    searchQuery,
    selectedGenre,
    setSearchQuery,
    setSelectedGenre,
    setError,
    handleAddBook,
    handleUpdateBook,
    handleDeleteBook,
  } = useBooks();


  const [formOpen, setFormOpen]       = useState(false);
  const [formMode, setFormMode]       = useState('add');      
  const [editingBook, setEditingBook] = useState(null);

  const [confirmOpen, setConfirmOpen]   = useState(false);
  const [deletingBook, setDeletingBook] = useState(null);

  const openAddForm = () => {
    setEditingBook(null);
    setFormMode('add');
    setFormOpen(true);
  };

  const openEditForm = (book) => {
    setEditingBook(book);
    setFormMode('edit');
    setFormOpen(true);
  };

  const openConfirm = (book) => {
    setDeletingBook(book);
    setConfirmOpen(true);
  };

  const handleFormSubmit = async (data) => {
    if (formMode === 'edit') {
      return await handleUpdateBook(editingBook.id, data);
    }
    return await handleAddBook(data);
  };

  const handleConfirmDelete = async () => {
    if (!deletingBook) return;
    const ok = await handleDeleteBook(deletingBook.id);
    if (ok) {
      setConfirmOpen(false);
      setDeletingBook(null);
    }
  };

  const activeFilters = (searchQuery ? 1 : 0) + (selectedGenre ? 1 : 0);

  return (
    <div className="min-h-screen bg-slate-950">
      <Navbar totalBooks={books.length} onAddBook={openAddForm} />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">

        <div className="mb-8">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white mb-2">
            Your <span className="gradient-text">Library</span>
          </h2>
          <p className="text-slate-500 text-sm">
            Browse, search, and manage your entire book collection.
          </p>
        </div>

        {error && (
          <div className="flex items-start gap-3 bg-rose-500/10 border border-rose-500/25 text-rose-300 rounded-xl px-4 py-3 mb-6 animate-slide-down">
            <svg className="w-5 h-5 flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v4m0 4h.01M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z" />
            </svg>
            <div className="flex-1 text-sm">{error}</div>
            <button onClick={setError} className="text-rose-400 hover:text-rose-200 transition-colors">
              <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} className="w-4 h-4">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        )}

        {successMessage && (
          <div className="fixed bottom-6 right-6 z-50 flex items-center gap-3 bg-emerald-600 text-white rounded-xl px-4 py-3 shadow-2xl shadow-emerald-900/50 animate-toast-in">
            <svg className="w-5 h-5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
            </svg>
            <span className="text-sm font-semibold">{successMessage}</span>
          </div>
        )}

        <div className="flex flex-col sm:flex-row gap-3 mb-6">
          <SearchBar value={searchQuery} onChange={setSearchQuery} />
          <GenreFilter value={selectedGenre} onChange={setSelectedGenre} />
        </div>

        <div className="flex items-center justify-between mb-5">
          <p className="text-slate-500 text-sm">
            Showing{' '}
            <span className="text-slate-300 font-semibold">{filteredBooks.length}</span>
            {' '}of{' '}
            <span className="text-slate-300 font-semibold">{books.length}</span>
            {' '}books
            {activeFilters > 0 && (
              <span className="text-violet-400 font-medium"> ({activeFilters} filter{activeFilters > 1 ? 's' : ''} active)</span>
            )}
          </p>

          {activeFilters > 0 && (
            <button
              onClick={() => { setSearchQuery(''); setSelectedGenre(''); }}
              className="text-xs text-violet-400 hover:text-violet-300 font-medium flex items-center gap-1 transition-colors"
            >
              <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} className="w-3.5 h-3.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
              Clear filters
            </button>
          )}
        </div>

        <BookList
          books={filteredBooks}
          loading={loading}
          onEdit={openEditForm}
          onDelete={openConfirm}
        />
      </main>

      <BookForm
        isOpen={formOpen}
        mode={formMode}
        initialData={editingBook}
        onSubmit={handleFormSubmit}
        onClose={() => setFormOpen(false)}
      />

      <ConfirmDialog
        isOpen={confirmOpen}
        bookTitle={deletingBook?.title ?? ''}
        onConfirm={handleConfirmDelete}
        onCancel={() => { setConfirmOpen(false); setDeletingBook(null); }}
      />
    </div>
  );
};

export default Home;
