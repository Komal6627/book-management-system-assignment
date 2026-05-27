
const Navbar = ({ totalBooks, onAddBook }) => {
  return (
    <header className="sticky top-0 z-40 border-b border-slate-800/80 glass">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">

          {/* Logo + Title */}
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-violet-600 to-indigo-600 flex items-center justify-center shadow-lg shadow-violet-900/40">
              <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                <path d="M6.5 2A1.5 1.5 0 0 0 5 3.5v17A1.5 1.5 0 0 0 6.5 22h14a.5.5 0 0 0 .5-.5v-2a.5.5 0 0 0-.5-.5H7v-1h14a.5.5 0 0 0 .5-.5V3.5A1.5 1.5 0 0 0 20 2H6.5z" />
              </svg>
            </div>
            <div>
              <h1 className="text-white font-bold text-lg leading-none">
                Book<span className="gradient-text">Shelf</span>
              </h1>
              <p className="text-slate-500 text-xs mt-0.5">Management System</p>
            </div>
          </div>

      
          <div className="hidden sm:flex items-center gap-2 bg-slate-800/60 border border-slate-700/60 rounded-full px-4 py-1.5">
            <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
            <span className="text-slate-400 text-xs font-medium">
              {totalBooks} {totalBooks === 1 ? 'book' : 'books'} in library
            </span>
          </div>

          <button
            id="add-book-btn"
            onClick={onAddBook}
            className="flex items-center gap-2 px-4 py-2.5 bg-gradient-to-r from-violet-600 to-indigo-600
                       hover:from-violet-500 hover:to-indigo-500 text-white rounded-xl font-semibold text-sm
                       transition-all duration-200 shadow-lg shadow-violet-900/40 hover:shadow-violet-900/60
                       hover:-translate-y-0.5 active:translate-y-0"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
            </svg>
            <span>Add Book</span>
          </button>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
