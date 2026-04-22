const SUBJECTS = ['All', 'Physics', 'Chemistry', 'Mathematics', 'Biology'];

export default function SubjectFilter({ value, onChange }) {
  return (
    <div className="flex flex-wrap gap-2">
      {SUBJECTS.map(sub => (
        <button
          key={sub}
          onClick={() => onChange(sub === 'All' ? '' : sub)}
          className="px-3 py-1.5 rounded-full text-sm font-medium transition-all duration-150"
          style={
            (sub === 'All' && !value) || sub === value
              ? { backgroundColor: '#3b82f6', color: '#fff' }
              : { backgroundColor: 'var(--border)', color: 'var(--subtext)' }
          }
        >
          {sub}
        </button>
      ))}
    </div>
  );
}