import { Link } from 'react-router-dom';


const NotFound = () => {
  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center px-4">
      <div className="text-center animate-fade-in">
        {/* Large 404 number */}
        <div className="text-[120px] sm:text-[160px] font-extrabold leading-none gradient-text select-none mb-4">
          404
        </div>

        <div className="w-16 h-16 bg-slate-800 border border-slate-700 rounded-2xl flex items-center justify-center mx-auto mb-6">
          <svg className="w-8 h-8 text-slate-500" fill="currentColor" viewBox="0 0 24 24">
            <path d="M6.5 2A1.5 1.5 0 0 0 5 3.5v17A1.5 1.5 0 0 0 6.5 22h14a.5.5 0 0 0 .5-.5v-2a.5.5 0 0 0-.5-.5H7v-1h14a.5.5 0 0 0 .5-.5V3.5A1.5 1.5 0 0 0 20 2H6.5z" />
          </svg>
        </div>

        <h1 className="text-white font-bold text-2xl mb-2">Page Not Found</h1>
        <p className="text-slate-500 text-sm mb-8 max-w-xs mx-auto">
          The page you&apos;re looking for doesn&apos;t exist or has been moved.
        </p>

        <Link
          to="/"
          className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-violet-600 to-indigo-600
                     hover:from-violet-500 hover:to-indigo-500 text-white rounded-xl font-semibold text-sm
                     transition-all duration-200 shadow-lg shadow-violet-900/40"
        >
          <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} className="w-4 h-4">
            <path strokeLinecap="round" strokeLinejoin="round" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
          Back to Library
        </Link>
      </div>
    </div>
  );
};

export default NotFound;
