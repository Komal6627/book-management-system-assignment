import BookCard from './BookCard';
import LoadingSpinner from './LoadingSpinner';


const BookList = ({ books, loading, onEdit, onDelete }) => {

  if (loading && books.length === 0) {
    return (
      <div className="flex items-center justify-center py-24">
        <LoadingSpinner size="lg" text="Loading your library…" />
      </div>
    );
  }

  if (!loading && books.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-24 text-center animate-fade-in">
        <div className="w-20 h-20 bg-slate-800 border border-slate-700 rounded-2xl flex items-center justify-center mb-5">
          <svg className="w-10 h-10 text-slate-600" fill="currentColor" viewBox="0 0 24 24">
            <path d="M6.5 2A1.5 1.5 0 0 0 5 3.5v17A1.5 1.5 0 0 0 6.5 22h14a.5.5 0 0 0 .5-.5v-2a.5.5 0 0 0-.5-.5H7v-1h14a.5.5 0 0 0 .5-.5V3.5A1.5 1.5 0 0 0 20 2H6.5z" />
          </svg>
        </div>
        <h3 className="text-slate-300 font-bold text-xl mb-2">No books found</h3>
        <p className="text-slate-500 text-sm max-w-xs">
          Try adjusting your search or filters, or add a new book to your library.
        </p>
      </div>
    );
  }

  return (
    <div className="relative">
      {loading && (
        <div className="absolute inset-0 z-10 bg-slate-950/50 backdrop-blur-[1px] rounded-2xl flex items-center justify-center">
          <LoadingSpinner size="md" />
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 animate-fade-in">
        {books.map((book) => (
          <BookCard
            key={book.id}
            book={book}
            onEdit={onEdit}
            onDelete={onDelete}
          />
        ))}
      </div>
    </div>
  );
};

export default BookList;
