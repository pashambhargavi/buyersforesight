import { getInitials, getAvatarColor } from '../utils/helpers';
import styles from './Avatar.module.css';

export default function Avatar({ name, size = 36 }) {
  const initials = getInitials(name);
  const color = getAvatarColor(name);

  return (
    <div
      className={styles.avatar}
      style={{
        width: size,
        height: size,
        background: `${color}22`,
        border: `1.5px solid ${color}44`,
        color,
        fontSize: size * 0.35,
      }}
      aria-hidden="true"
    >
      {initials}
    </div>
  );
}
