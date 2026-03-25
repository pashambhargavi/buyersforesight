import { useUsers } from '../hooks/useUsers';
import UserTable from '../components/UserTable';
import styles from './Dashboard.module.css';

const STATS = [
  { label: 'Total Users', getValue: (u) => u.length, icon: '👥', color: 'var(--accent)' },
  { label: 'Companies', getValue: (u) => new Set(u.map(x => x.company.name)).size, icon: '🏢', color: 'var(--green)' },
  { label: 'Cities', getValue: (u) => new Set(u.map(x => x.address.city)).size, icon: '🌆', color: 'var(--amber)' },
];

export default function Dashboard() {
  const { users, loading, error } = useUsers();

  return (
    <div className={styles.page}>
      {/* Header */}
      <header className={styles.header}>
        <div className={styles.headerLeft}>
          <p className={styles.breadcrumb}>
            <span className={styles.breadcrumbItem}>Dashboard</span>
            <span className={styles.breadcrumbSep}>/</span>
            <span>Users</span>
          </p>
          <h1 className={styles.title}>User Directory</h1>
          <p className={styles.subtitle}>
            Browse, search and explore your user base from one place.
          </p>
        </div>
        <div className={styles.headerRight}>
          <div className={styles.apiTag}>
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
              <circle cx="6" cy="6" r="5" stroke="currentColor" strokeWidth="1.2"/>
              <path d="M4 6h4M6 4l2 2-2 2" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            jsonplaceholder.typicode.com
          </div>
        </div>
      </header>

      {/* Stats */}
      <div className={styles.stats}>
        {STATS.map(stat => (
          <div key={stat.label} className={styles.statCard}>
            <div className={styles.statIcon} style={{ color: stat.color, background: `${stat.color}18` }}>
              {stat.icon}
            </div>
            <div>
              <div className={styles.statValue} style={{ color: stat.color }}>
                {loading ? <span className={styles.statSkeleton} /> : stat.getValue(users)}
              </div>
              <div className={styles.statLabel}>{stat.label}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Table */}
      <UserTable users={users} loading={loading} error={error} />
    </div>
  );
}
