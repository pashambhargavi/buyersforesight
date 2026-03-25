import { useParams, useNavigate } from 'react-router-dom';
import { useUser } from '../hooks/useUsers';
import Avatar from '../components/Avatar';
import styles from './UserDetail.module.css';

function InfoCard({ title, icon, children }) {
  return (
    <div className={styles.card}>
      <div className={styles.cardHeader}>
        <span className={styles.cardIcon}>{icon}</span>
        <h3 className={styles.cardTitle}>{title}</h3>
      </div>
      <div className={styles.cardBody}>{children}</div>
    </div>
  );
}

function Field({ label, value, mono }) {
  return (
    <div className={styles.field}>
      <span className={styles.fieldLabel}>{label}</span>
      <span className={`${styles.fieldValue} ${mono ? styles.mono : ''}`}>{value || '—'}</span>
    </div>
  );
}

export default function UserDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user, loading, error } = useUser(id);

  if (loading) {
    return (
      <div className={styles.page}>
        <div className={styles.loadingWrap}>
          <div className={styles.spinner} aria-label="Loading user..." />
          <p className={styles.loadingText}>Loading user profile...</p>
        </div>
      </div>
    );
  }

  if (error || !user) {
    return (
      <div className={styles.page}>
        <div className={styles.errorWrap}>
          <div className={styles.errorCode}>404</div>
          <h2 className={styles.errorTitle}>User not found</h2>
          <p className={styles.errorDesc}>{error || 'This user does not exist.'}</p>
          <button className={styles.backBtn} onClick={() => navigate('/')}>
            ← Back to Dashboard
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.page}>
      {/* Back */}
      <button className={styles.back} onClick={() => navigate(-1)}>
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
          <path d="M10 3L5 8l5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
        Back to Directory
      </button>

      {/* Hero */}
      <div className={styles.hero}>
        <div className={styles.heroLeft}>
          <Avatar name={user.name} size={72} />
          <div>
            <h1 className={styles.name}>{user.name}</h1>
            <p className={styles.username}>@{user.username}</p>
            <div className={styles.tags}>
              <span className={styles.tag}>
                <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                  <circle cx="5" cy="5" r="4" stroke="currentColor" strokeWidth="1.2"/>
                  <path d="M5 3v2l1.5 1.5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/>
                </svg>
                ID: {user.id}
              </span>
              <span className={styles.tag}>
                <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                  <path d="M5 1C3.3 1 2 2.3 2 4c0 2.5 3 5 3 5s3-2.5 3-4c0-1.7-1.3-3-3-3z" stroke="currentColor" strokeWidth="1.2"/>
                  <circle cx="5" cy="4" r="1" fill="currentColor"/>
                </svg>
                {user.address.city}
              </span>
            </div>
          </div>
        </div>
        <div className={styles.heroMeta}>
          <a href={`mailto:${user.email}`} className={styles.contactChip}>
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <rect x="1" y="3" width="12" height="8" rx="1.5" stroke="currentColor" strokeWidth="1.2"/>
              <path d="M1 4.5l6 4 6-4" stroke="currentColor" strokeWidth="1.2"/>
            </svg>
            {user.email}
          </a>
          <a href={`tel:${user.phone}`} className={styles.contactChip}>
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <path d="M2 2h3l1.5 3.5L5 7a8 8 0 004 4l1.5-1.5L14 11v3a1 1 0 01-1 1A13 13 0 011 3a1 1 0 011-1z" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            {user.phone}
          </a>
          <a href={`https://${user.website}`} target="_blank" rel="noopener noreferrer" className={styles.contactChip}>
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <circle cx="7" cy="7" r="6" stroke="currentColor" strokeWidth="1.2"/>
              <path d="M1 7h12M7 1c-2 2-2 8 0 12M7 1c2 2 2 8 0 12" stroke="currentColor" strokeWidth="1.2"/>
            </svg>
            {user.website}
          </a>
        </div>
      </div>

      {/* Cards Grid */}
      <div className={styles.grid}>
        <InfoCard title="Personal Info" icon="👤">
          <Field label="Full Name" value={user.name} />
          <Field label="Username" value={`@${user.username}`} mono />
          <Field label="Email" value={user.email} mono />
          <Field label="Phone" value={user.phone} mono />
          <Field label="Website" value={user.website} mono />
        </InfoCard>

        <InfoCard title="Address" icon="📍">
          <Field label="Street" value={user.address.street} />
          <Field label="Suite" value={user.address.suite} />
          <Field label="City" value={user.address.city} />
          <Field label="Zipcode" value={user.address.zipcode} mono />
          <Field
            label="Coordinates"
            value={`${user.address.geo.lat}, ${user.address.geo.lng}`}
            mono
          />
        </InfoCard>

        <InfoCard title="Company" icon="🏢">
          <Field label="Company Name" value={user.company.name} />
          <Field label="Catch Phrase" value={user.company.catchPhrase} />
          <Field label="Business" value={user.company.bs} />
        </InfoCard>

        <div className={styles.mapCard}>
          <div className={styles.mapCardHeader}>
            <span className={styles.cardIcon}>🗺</span>
            <h3 className={styles.cardTitle}>Location</h3>
          </div>
          <div className={styles.mapBody}>
            <div className={styles.mapGrid}>
              <div className={styles.mapDot} />
            </div>
            <div className={styles.mapInfo}>
              <p className={styles.mapCity}>{user.address.city}</p>
              <p className={styles.mapCoords}>
                {user.address.geo.lat}, {user.address.geo.lng}
              </p>
              <p className={styles.mapZip}>ZIP: {user.address.zipcode}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
