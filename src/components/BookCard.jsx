
const GENRE_STYLES = {
  Fiction:       { bar: 'from-purple-600 to-violet-600',  badge: 'bg-purple-500/10 text-purple-300 border-purple-500/25',  icon: 'text-purple-400' },
  'Non-Fiction': { bar: 'from-blue-600 to-cyan-600',      badge: 'bg-blue-500/10 text-blue-300 border-blue-500/25',        icon: 'text-blue-400' },
  Science:       { bar: 'from-cyan-600 to-teal-600',      badge: 'bg-cyan-500/10 text-cyan-300 border-cyan-500/25',        icon: 'text-cyan-400' },
  History:       { bar: 'from-amber-600 to-orange-600',   badge: 'bg-amber-500/10 text-amber-300 border-amber-500/25',     icon: 'text-amber-400' },
  Fantasy:       { bar: 'from-fuchsia-600 to-pink-600',   badge: 'bg-fuchsia-500/10 text-fuchsia-300 border-fuchsia-500/25', icon: 'text-fuchsia-400' },
  Mystery:       { bar: 'from-rose-600 to-red-600',       badge: 'bg-rose-500/10 text-rose-300 border-rose-500/25',        icon: 'text-rose-400' },
  Biography:     { bar: 'from-orange-600 to-amber-600',   badge: 'bg-orange-500/10 text-orange-300 border-orange-500/25',  icon: 'text-orange-400' },
  'Self-Help':   { bar: 'from-emerald-600 to-green-600',  badge: 'bg-emerald-500/10 text-emerald-300 border-emerald-500/25', icon: 'text-emerald-400' },
  Romance:       { bar: 'from-pink-600 to-rose-600',      badge: 'bg-pink-500/10 text-pink-300 border-pink-500/25',        icon: 'text-pink-400' },
  Thriller:      { bar: 'from-red-700 to-rose-700',       badge: 'bg-red-500/10 text-red-300 border-red-500/25',           icon: 'text-red-400' },
};

const DEFAULT_STYLE = { bar: 'from-slate-600 to-slate-700', badge: 'bg-slate-500/10 text-slate-300 border-slate-500/25', icon: 'text-slate-400' };

const BookCard = ({ book, onEdit, onDelete }) => {
  const style = GENRE_STYLES[book.genre] || DEFAULT_STYLE;

  return (
    <article
      className="group relative bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden
                 transition-all duration-300 ease-out
                 hover:border-slate-600 hover:-translate-y-1.5 hover:shadow-2xl hover:shadow-black/60
                 flex flex-col"
    >
   
      <div className={`h-1 bg-gradient-to-r ${style.bar} flex-shrink-0`} />

      <div className="p-5 flex flex-col flex-1">

        <div className="flex items-start justify-between mb-4">
          <div className="w-10 h-14 bg-slate-800 border border-slate-700 rounded-lg flex items-center justify-center flex-shrink-0">
            <svg className={`w-5 h-7 ${style.icon}`} fill="currentColor" viewBox="0 0 24 24">
              <path d="M6.5 2A1.5 1.5 0 0 0 5 3.5v17A1.5 1.5 0 0 0 6.5 22h14a.5.5 0 0 0 .5-.5v-2a.5.5 0 0 0-.5-.5H7v-1h14a.5.5 0 0 0 .5-.5V3.5A1.5 1.5 0 0 0 20 2H6.5z" />
            </svg>
          </div>

          <span className="text-slate-500 text-xs font-semibold bg-slate-800 border border-slate-700 px-2.5 py-1 rounded-lg">
            {book.publicationYear}
          </span>
        </div>

        <h3 className="text-white font-bold text-base leading-snug line-clamp-2 mb-1.5 flex-grow">
          {book.title}
        </h3>

        <p className="text-slate-400 text-sm mb-4 flex items-center gap-1.5">
          <svg className="w-3.5 h-3.5 text-slate-600 flex-shrink-0" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 12a5 5 0 1 0 0-10 5 5 0 0 0 0 10zm0 2c-5.33 0-8 2.67-8 4v2h16v-2c0-1.33-2.67-4-8-4z" />
          </svg>
          <span className="truncate">{book.author}</span>
        </p>

        <div className="mt-auto">
          <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold border ${style.badge}`}>
            {book.genre}
          </span>
        </div>
      </div>

      <div
        className="absolute top-4 right-4 flex flex-col gap-2
                   opacity-0 group-hover:opacity-100
                   translate-x-2 group-hover:translate-x-0
                   transition-all duration-200 ease-out"
      >
        <button
          id={`edit-book-${book.id}`}
          onClick={() => onEdit(book)}
          title="Edit book"
          className="p-2 bg-slate-800/90 backdrop-blur-sm hover:bg-indigo-600 border border-slate-700 hover:border-indigo-500
                     rounded-lg transition-all duration-150 shadow-lg group/btn"
        >
          <svg className="w-4 h-4 text-slate-300 group-hover/btn:text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
          </svg>
        </button>

        <button
          id={`delete-book-${book.id}`}
          onClick={() => onDelete(book)}
          title="Delete book"
          className="p-2 bg-slate-800/90 backdrop-blur-sm hover:bg-rose-600 border border-slate-700 hover:border-rose-500
                     rounded-lg transition-all duration-150 shadow-lg group/btn"
        >
          <svg className="w-4 h-4 text-slate-300 group-hover/btn:text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
          </svg>
        </button>
      </div>
    </article>
  );
};

export default BookCard;
