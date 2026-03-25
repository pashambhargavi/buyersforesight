import { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import Avatar from './Avatar';
import SearchBar from './SearchBar';
import styles from './UserTable.module.css';

const SORT_FIELDS = ['name', 'company'];

function SortIcon({ active, direction }) {
  return (
    <svg width="12" height="12" viewBox="0 0 12 12" fill="none" className={`${styles.sortIcon} ${active ? styles.sortActive : ''}`}>
      <path
        d="M6 2L9 5H3L6 2Z"
        fill={active && direction === 'asc' ? 'var(--accent)' : 'currentColor'}
        opacity={active && direction === 'desc' ? 0.3 : 1}
      />
      <path
        d="M6 10L3 7H9L6 10Z"
        fill={active && direction === 'desc' ? 'var(--accent)' : 'currentColor'}
        opacity={active && direction === 'asc' ? 0.3 : 1}
      />
    </svg>
  );
}

export default function UserTable({ users, loading, error }) {
  const navigate = useNavigate();
  const [search, setSearch] = useState('');
  const [sortField, setSortField] = useState('name');
  const [sortDir, setSortDir] = useState('asc');

  const handleSort = (field) => {
    if (sortField === field) {
      setSortDir(d => d === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortDir('asc');
    }
  };

  const filtered = useMemo(() => {
    const q = search.toLowerCase().trim();
    return users.filter(u =>
      u.name.toLowerCase().includes(q) ||
      u.email.toLowerCase().includes(q)
    );
  }, [users, search]);

  const sorted = useMemo(() => {
    return [...filtered].sort((a, b) => {
      let aVal = sortField === 'company' ? a.company.name : a.name;
      let bVal = sortField === 'company' ? b.company.name : b.name;
      aVal = aVal.toLowerCase();
      bVal = bVal.toLowerCase();
      if (aVal < bVal) return sortDir === 'asc' ? -1 : 1;
      if (aVal > bVal) return sortDir === 'asc' ? 1 : -1;
      return 0;
    });
  }, [filtered, sortField, sortDir]);

  if (error) {
    return (
      <div className={styles.state}>
        <div className={styles.errorIcon}>⚠</div>
        <p className={styles.stateTitle}>Failed to load users</p>
        <p className={styles.stateDesc}>{error}</p>
      </div>
    );
  }

  return (
    <div className={styles.container} role="region" aria-label="User Directory">
      {/* Toolbar */}
      <div className={styles.toolbar}>
        <SearchBar value={search} onChange={setSearch} count={sorted.length} />
        <div className={styles.meta}>
          <span className={styles.total}>
            <span className={styles.totalNum}>{sorted.length}</span> users
          </span>
          <div className={styles.sortBtns}>
            <span className={styles.sortLabel}>Sort:</span>
            {SORT_FIELDS.map(field => (
              <button
                key={field}
                className={`${styles.sortBtn} ${sortField === field ? styles.sortBtnActive : ''}`}
                onClick={() => handleSort(field)}
                aria-pressed={sortField === field}
              >
                {field.charAt(0).toUpperCase() + field.slice(1)}
                <SortIcon active={sortField === field} direction={sortDir} />
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Table */}
      <div className={styles.tableWrap}>
        <table className={styles.table} role="table">
          <thead>
            <tr>
              <th className={styles.th} style={{ width: 48 }}>#</th>
              <th
                className={`${styles.th} ${styles.sortable}`}
                onClick={() => handleSort('name')}
                aria-sort={sortField === 'name' ? sortDir : 'none'}
              >
                <span>Name</span>
                <SortIcon active={sortField === 'name'} direction={sortDir} />
              </th>
              <th className={styles.th}>Email</th>
              <th className={styles.th}>Phone</th>
              <th
                className={`${styles.th} ${styles.sortable}`}
                onClick={() => handleSort('company')}
                aria-sort={sortField === 'company' ? sortDir : 'none'}
              >
                <span>Company</span>
                <SortIcon active={sortField === 'company'} direction={sortDir} />
              </th>
              <th className={styles.th} style={{ width: 80 }}></th>
            </tr>
          </thead>
          <tbody>
            {loading
              ? Array.from({ length: 6 }).map((_, i) => (
                  <tr key={i} className={styles.skeletonRow}>
                    <td><div className={styles.skeleton} style={{ width: 24 }} /></td>
                    <td>
                      <div className={styles.nameCell}>
                        <div className={`${styles.skeleton} ${styles.skeletonCircle}`} />
                        <div className={styles.skeleton} style={{ width: 120 }} />
                      </div>
                    </td>
                    <td><div className={styles.skeleton} style={{ width: 160 }} /></td>
                    <td><div className={styles.skeleton} style={{ width: 110 }} /></td>
                    <td><div className={styles.skeleton} style={{ width: 100 }} /></td>
                    <td><div className={styles.skeleton} style={{ width: 56 }} /></td>
                  </tr>
                ))
              : sorted.length === 0
              ? (
                <tr>
                  <td colSpan={6}>
                    <div className={styles.empty}>
                      <div className={styles.emptyIcon}>
                        <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
                          <circle cx="16" cy="16" r="14" stroke="var(--text-muted)" strokeWidth="1.5"/>
                          <path d="M10 16h12M16 10v12" stroke="var(--text-muted)" strokeWidth="1.5" strokeLinecap="round" opacity="0.4"/>
                        </svg>
                      </div>
                      <p className={styles.emptyTitle}>No users found</p>
                      <p className={styles.emptyDesc}>Try a different search term</p>
                    </div>
                  </td>
                </tr>
              )
              : sorted.map((user, i) => (
                <tr
                  key={user.id}
                  className={styles.row}
                  onClick={() => navigate(`/user/${user.id}`)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={e => e.key === 'Enter' && navigate(`/user/${user.id}`)}
                  aria-label={`View details for ${user.name}`}
                  style={{ animationDelay: `${i * 30}ms` }}
                >
                  <td className={styles.td}>
                    <span className={styles.rowNum}>{i + 1}</span>
                  </td>
                  <td className={styles.td}>
                    <div className={styles.nameCell}>
                      <Avatar name={user.name} size={34} />
                      <div>
                        <div className={styles.name}>{user.name}</div>
                        <div className={styles.username}>@{user.username}</div>
                      </div>
                    </div>
                  </td>
                  <td className={styles.td}>
                    <span className={styles.email}>{user.email}</span>
                  </td>
                  <td className={styles.td}>
                    <span className={styles.phone}>{user.phone}</span>
                  </td>
                  <td className={styles.td}>
                    <div>
                      <div className={styles.company}>{user.company.name}</div>
                      <div className={styles.catchPhrase}>{user.company.bs}</div>
                    </div>
                  </td>
                  <td className={styles.td}>
                    <span className={styles.viewBtn} aria-hidden="true">
                      View
                      <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                        <path d="M2.5 6h7M6.5 3l3 3-3 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    </span>
                  </td>
                </tr>
              ))
            }
          </tbody>
        </table>
      </div>
    </div>
  );
}
