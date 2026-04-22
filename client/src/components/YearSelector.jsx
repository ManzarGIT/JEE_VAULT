export default function YearSelector({ value, onChange, min = 2002, max = 2024 }) {
  const years = [];
  for (let y = max; y >= min; y--) years.push(y);

  return (
    <select
      value={value}
      onChange={e => onChange(e.target.value)}
      className="input text-sm"
    >
      <option value="">All Years</option>
      {years.map(y => (
        <option key={y} value={y}>{y}</option>
      ))}
    </select>
  );
}