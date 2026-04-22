import { Link } from 'react-router-dom';

export default function Breadcrumb({ crumbs }) {
  // crumbs: [{ label, to? }, ...]
  return (
    <nav aria-label="breadcrumb" className="flex items-center gap-1.5 text-sm mb-6 flex-wrap">
      {crumbs.map((crumb, i) => {
        const isLast = i === crumbs.length - 1;
        return (
          <span key={i} className="flex items-center gap-1.5">
            {i > 0 && (
              <svg className="w-3.5 h-3.5 flex-shrink-0" style={{ color: 'var(--subtext)' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            )}
            {isLast || !crumb.to ? (
              <span className={isLast ? 'font-semibold' : ''} style={{ color: isLast ? 'var(--text)' : 'var(--subtext)' }}>
                {crumb.label}
              </span>
            ) : (
              <Link
                to={crumb.to}
                className="hover:text-accent transition-colors duration-150"
                style={{ color: 'var(--subtext)' }}
              >
                {crumb.label}
              </Link>
            )}
          </span>
        );
      })}
    </nav>
  );
}