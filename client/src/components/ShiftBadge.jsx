export default function ShiftBadge({ session, shift }) {
  if (!session && !shift) return null;

  const label = [session, shift].filter(Boolean).join(' ');
  return (
    <span className="badge" style={{ backgroundColor: '#3b82f615', color: '#3b82f6' }}>
      {label}
    </span>
  );
}