
const LoadingSpinner = ({ size = 'md', text = '' }) => {
  const sizes = {
    sm: 'w-5 h-5 border-2',
    md: 'w-9 h-9 border-[3px]',
    lg: 'w-14 h-14 border-4',
  };

  return (
    <div className="flex flex-col items-center justify-center gap-3">
      <div
        className={`${sizes[size]} border-slate-700 border-t-violet-500 rounded-full`}
        style={{ animation: 'spin 0.75s linear infinite' }}
        role="status"
        aria-label="Loading"
      />
      {text && <p className="text-slate-400 text-sm font-medium">{text}</p>}
    </div>
  );
};

export default LoadingSpinner;
