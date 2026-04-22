export default function DarkModeToggle({ dark, onToggle }) {
  return (
    <button
      onClick={onToggle}
      aria-label="Toggle dark mode"
      className="relative w-12 h-6 rounded-full transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-accent/40"
      style={{ backgroundColor: dark ? '#3b82f6' : '#cbd5e1' }}
    >
      <span
        className="absolute top-0.5 left-0.5 w-5 h-5 rounded-full shadow-md transition-transform duration-300 flex items-center justify-center text-xs"
        style={{
          backgroundColor: '#fff',
          transform: dark ? 'translateX(24px)' : 'translateX(0)',
        }}
      >
        {dark ? '🌙' : '☀️'}
      </span>
    </button>
  );
}