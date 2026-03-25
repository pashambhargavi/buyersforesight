import styles from './SearchBar.module.css';

export default function SearchBar({ value, onChange, count }) {
  return (
    <div className={styles.wrapper}>
      <div className={styles.inputWrap}>
        <svg className={styles.icon} width="16" height="16" viewBox="0 0 16 16" fill="none">
          <circle cx="7" cy="7" r="5.5" stroke="currentColor" strokeWidth="1.5"/>
          <path d="M11 11L14.5 14.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
        </svg>
        <input
          className={styles.input}
          type="text"
          placeholder="Search by name or email..."
          value={value}
          onChange={e => onChange(e.target.value)}
          aria-label="Search users"
        />
        {value && (
          <button className={styles.clear} onClick={() => onChange('')} aria-label="Clear search">
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <path d="M2 2L12 12M12 2L2 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
            </svg>
          </button>
        )}
      </div>
      {value && (
        <span className={styles.count}>
          {count} result{count !== 1 ? 's' : ''}
        </span>
      )}
    </div>
  );
}
