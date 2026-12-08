import styles from "./library.module.css";

export function FavoriteMark() {
  return (
    <span aria-label="Favorite album" className={styles.favoriteMark} role="img" title="Favorite album">
      <svg aria-hidden="true" viewBox="0 0 12 12">
        <path d="m6 1 1.5 3.1 3.4.5-2.5 2.4.6 3.4L6 8.8l-3 1.6.6-3.4L1 4.6l3.5-.5Z" fill="currentColor" />
      </svg>
    </span>
  );
}
