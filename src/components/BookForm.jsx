import { useState, useEffect } from 'react';
import { GENRES } from './GenreFilter';

const CURRENT_YEAR = new Date().getFullYear();

const EMPTY_FORM = {
  title: '',
  author: '',
  genre: '',
  publicationYear: '',
};


const validate = (fields) => {
  const errors = {};
  if (!fields.title.trim())
    errors.title = 'Title is required.';
  if (!fields.author.trim())
    errors.author = 'Author is required.';
  if (!fields.genre)
    errors.genre = 'Please select a genre.';
  const year = Number(fields.publicationYear);
  if (!fields.publicationYear || isNaN(year))
    errors.publicationYear = 'Enter a valid year.';
  else if (year < 1000 || year > CURRENT_YEAR)
    errors.publicationYear = `Year must be between 1000 and ${CURRENT_YEAR}.`;
  return errors;
};


const BookForm = ({ isOpen, mode, initialData, onSubmit, onClose }) => {
  const [fields, setFields]   = useState(EMPTY_FORM);
  const [errors, setErrors]   = useState({});
  const [submitting, setSubmitting] = useState(false);

  
  useEffect(() => {
    if (isOpen) {
      setFields(initialData
        ? { ...initialData, publicationYear: String(initialData.publicationYear) }
        : EMPTY_FORM
      );
      setErrors({});
    }
  }, [isOpen, initialData]);


  useEffect(() => {
    if (!isOpen) return;
    const handle = (e) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', handle);
    return () => window.removeEventListener('keydown', handle);
  }, [isOpen, onClose]);

  if (!isOpen) return null;


  const handleChange = (e) => {
    const { name, value } = e.target;
    setFields((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: undefined }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate(fields);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setSubmitting(true);
    const payload = {
      ...fields,
      publicationYear: Number(fields.publicationYear),
    };
    const success = await onSubmit(payload);
    setSubmitting(false);
    if (success) onClose();
  };

  const inputCls = (field) =>
    `w-full bg-slate-800 border rounded-xl px-4 py-3 text-white text-sm placeholder-slate-500
     focus:outline-none focus:ring-2 transition-all duration-200
     ${errors[field]
       ? 'border-rose-500/70 focus:border-rose-500 focus:ring-rose-500/20'
       : 'border-slate-700 focus:border-violet-500 focus:ring-violet-500/20'}`;

  const isEdit = mode === 'edit';

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 animate-fade-in"
      role="dialog"
      aria-modal="true"
      aria-labelledby="form-title"
    >

      <div className="absolute inset-0 bg-black/75 backdrop-blur-sm" onClick={onClose} />

      <div className="relative w-full max-w-lg bg-slate-900 border border-slate-700 rounded-2xl shadow-2xl shadow-black/70 overflow-hidden animate-slide-up">

        <div className="flex items-center justify-between px-6 py-5 border-b border-slate-800">
          <div className="flex items-center gap-3">
            <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${isEdit ? 'bg-indigo-500/20' : 'bg-violet-500/20'}`}>
              {isEdit ? (
                <svg className="w-4 h-4 text-indigo-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                </svg>
              ) : (
                <svg className="w-4 h-4 text-violet-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
                </svg>
              )}
            </div>
            <h2 id="form-title" className="text-white font-bold text-lg">
              {isEdit ? 'Edit Book' : 'Add New Book'}
            </h2>
          </div>

          <button
            onClick={onClose}
            aria-label="Close form"
            className="w-8 h-8 flex items-center justify-center text-slate-500 hover:text-white hover:bg-slate-800 rounded-lg transition-colors duration-150"
          >
            <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} className="w-5 h-5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <form onSubmit={handleSubmit} noValidate className="px-6 py-6 space-y-5">

          <div>
            <label htmlFor="field-title" className="block text-slate-300 text-sm font-medium mb-1.5">
              Title <span className="text-rose-400">*</span>
            </label>
            <input
              id="field-title"
              name="title"
              type="text"
              value={fields.title}
              onChange={handleChange}
              placeholder="e.g. The Great Gatsby"
              className={inputCls('title')}
            />
            {errors.title && <p className="mt-1.5 text-rose-400 text-xs">{errors.title}</p>}
          </div>

          <div>
            <label htmlFor="field-author" className="block text-slate-300 text-sm font-medium mb-1.5">
              Author <span className="text-rose-400">*</span>
            </label>
            <input
              id="field-author"
              name="author"
              type="text"
              value={fields.author}
              onChange={handleChange}
              placeholder="e.g. F. Scott Fitzgerald"
              className={inputCls('author')}
            />
            {errors.author && <p className="mt-1.5 text-rose-400 text-xs">{errors.author}</p>}
          </div>

          <div className="grid grid-cols-2 gap-4">

            <div>
              <label htmlFor="field-genre" className="block text-slate-300 text-sm font-medium mb-1.5">
                Genre <span className="text-rose-400">*</span>
              </label>
              <select
                id="field-genre"
                name="genre"
                value={fields.genre}
                onChange={handleChange}
                className={inputCls('genre') + ' cursor-pointer'}
              >
                <option value="">Select genre</option>
                {GENRES.map((g) => (
                  <option key={g} value={g}>{g}</option>
                ))}
              </select>
              {errors.genre && <p className="mt-1.5 text-rose-400 text-xs">{errors.genre}</p>}
            </div>

            <div>
              <label htmlFor="field-year" className="block text-slate-300 text-sm font-medium mb-1.5">
                Year <span className="text-rose-400">*</span>
              </label>
              <input
                id="field-year"
                name="publicationYear"
                type="number"
                value={fields.publicationYear}
                onChange={handleChange}
                placeholder={String(CURRENT_YEAR)}
                min={1000}
                max={CURRENT_YEAR}
                className={inputCls('publicationYear')}
              />
              {errors.publicationYear && (
                <p className="mt-1.5 text-rose-400 text-xs">{errors.publicationYear}</p>
              )}
            </div>
          </div>

          <div className="flex gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              disabled={submitting}
              className="flex-1 px-4 py-3 bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-300
                         rounded-xl font-medium text-sm transition-all duration-200 disabled:opacity-50"
            >
              Cancel
            </button>
            <button
              id="submit-book-btn"
              type="submit"
              disabled={submitting}
              className={`flex-1 px-4 py-3 rounded-xl font-semibold text-sm text-white
                          transition-all duration-200 shadow-lg disabled:opacity-60
                          flex items-center justify-center gap-2
                          ${isEdit
                            ? 'bg-indigo-600 hover:bg-indigo-500 shadow-indigo-900/40'
                            : 'bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 shadow-violet-900/40'
                          }`}
            >
              {submitting ? (
                <>
                  <span
                    className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full"
                    style={{ animation: 'spin 0.7s linear infinite' }}
                  />
                  {isEdit ? 'Saving…' : 'Adding…'}
                </>
              ) : (
                isEdit ? 'Save Changes' : 'Add Book'
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default BookForm;
