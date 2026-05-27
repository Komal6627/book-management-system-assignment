import { useEffect } from 'react';


const ConfirmDialog = ({ isOpen, bookTitle, onConfirm, onCancel }) => {
  // Close on Escape key
  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e) => { if (e.key === 'Escape') onCancel(); };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onCancel]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 animate-fade-in"
      role="dialog"
      aria-modal="true"
      aria-labelledby="confirm-title"
    >
   
      <div
        className="absolute inset-0 bg-black/70 backdrop-blur-sm"
        onClick={onCancel}
      />

      <div className="relative w-full max-w-md bg-slate-900 border border-slate-700 rounded-2xl shadow-2xl shadow-black/60 p-6 animate-slide-up">
        <div className="flex items-center justify-center w-14 h-14 bg-rose-500/10 border border-rose-500/20 rounded-full mx-auto mb-5">
          <svg
            className="w-7 h-7 text-rose-400"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M12 9v4m0 4h.01M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z"
            />
          </svg>
        </div>

        <h2
          id="confirm-title"
          className="text-white font-bold text-xl text-center mb-2"
        >
          Delete Book?
        </h2>
        <p className="text-slate-400 text-sm text-center mb-1">
          You are about to permanently delete:
        </p>
        <p className="text-violet-300 font-semibold text-center mb-6 text-base px-4">
          &ldquo;{bookTitle}&rdquo;
        </p>
        <p className="text-slate-500 text-xs text-center mb-7">
          This action cannot be undone.
        </p>

        {/* Actions */}
        <div className="flex gap-3">
          <button
            id="cancel-delete-btn"
            onClick={onCancel}
            className="flex-1 px-4 py-3 bg-slate-800 hover:bg-slate-700 border border-slate-700 hover:border-slate-600
                       text-slate-300 rounded-xl font-medium text-sm transition-all duration-200"
          >
            Cancel
          </button>
          <button
            id="confirm-delete-btn"
            onClick={onConfirm}
            className="flex-1 px-4 py-3 bg-rose-600 hover:bg-rose-500 border border-rose-600 hover:border-rose-500
                       text-white rounded-xl font-semibold text-sm transition-all duration-200 shadow-lg shadow-rose-900/40"
          >
            Yes, Delete
          </button>
        </div>
      </div>
    </div>
  );
};

export default ConfirmDialog;
