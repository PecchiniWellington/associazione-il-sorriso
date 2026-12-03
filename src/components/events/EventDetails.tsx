import type { SiteEvent } from "@/data/events";
import styles from "./EventDetails.module.scss";

/** Quando e dove, con un giorno per riga: uguale nella pagina eventi e in home. */
export function EventDetails({
  event,
  className,
}: {
  event: SiteEvent;
  className?: string;
}) {
  return (
    <dl className={`${styles.details} ${className ?? ""}`}>
      <div>
        <dt>Quando</dt>
        <dd>
          <ul className={styles.days}>
            {event.when.map(({ day, hours }) => (
              <li key={day}>
                <span className={styles.day}>{day}</span>
                <span>{hours}</span>
              </li>
            ))}
          </ul>
        </dd>
      </div>
      <div>
        <dt>Dove</dt>
        <dd className={styles.day}>{event.where}</dd>
      </div>
    </dl>
  );
}
