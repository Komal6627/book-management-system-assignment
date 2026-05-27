export const GENRES = [
  'Fiction',
  'Non-Fiction',
  'Science',
  'History',
  'Fantasy',
  'Mystery',
  'Biography',
  'Self-Help',
  'Romance',
  'Thriller',
  'Other',
];


const GenreFilter = ({ value, onChange }) => {
  return (
    <div className="relative">
      <svg
        className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500 pointer-events-none"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={2}
        aria-hidden="true"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2a1 1 0 01-.293.707L13 13.414V19a1 1 0 01-.553.894l-4 2A1 1 0 017 21v-7.586L3.293 6.707A1 1 0 013 6V4z"
        />
      </svg>

      <select
        id="genre-filter"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        aria-label="Filter by genre"
        className="appearance-none bg-slate-900 border border-slate-700 rounded-xl pl-9 pr-9 py-3 text-sm text-white
                   focus:outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-500/20
                   transition-all duration-200 cursor-pointer min-w-[160px]"
      >
        <option value="">All Genres</option>
        {GENRES.map((genre) => (
          <option key={genre} value={genre}>
            {genre}
          </option>
        ))}
      </select>

      
      <svg
        className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500 pointer-events-none"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={2}
        aria-hidden="true"
      >
        <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
      </svg>
    </div>
  );
};

export default GenreFilter;
