import { Link } from "react-router-dom";
import styles from "./PiesaCard.module.css";

export default function PiesaCard({ piesa, onToggle, onDelete }) {
  const clasaGen = piesa.genre ? piesa.genre.toLowerCase() : "rock";

  return (
    <article className={styles.card} data-testid={`item-${piesa.id}`}>
      <input
        type="checkbox"
        checked={piesa.done}
        onChange={() => onToggle(piesa.id)}
        aria-label={`Marchează ${piesa.title}`}
        data-testid={`toggle-${piesa.id}`}
      />

      <div className={styles.info}>
        <Link
          to={`/piese/${piesa.id}`}
          className={piesa.done ? `${styles.title} ${styles.done}` : styles.title}
        >
          {piesa.title}
        </Link>
        <div className={styles.meta}>
          <span className={`badge badge-${clasaGen}`}>{piesa.genre}</span>
          {piesa.audioFormat && (
            <span className={styles.categorie}>{piesa.audioFormat}</span>
          )}
          {piesa.categorie_nume && (
            <span className={styles.categorie}>{piesa.categorie_nume}</span>
          )}
        </div>
      </div>

      <button
        type="button"
        className="btn-danger"
        onClick={() => onDelete(piesa.id)}
        data-testid={`delete-${piesa.id}`}
      >
        Șterge
      </button>
    </article>
  );
}
