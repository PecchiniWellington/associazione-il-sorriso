import Image from "next/image";
import Link from "next/link";
import { EventDetails } from "@/components/events/EventDetails";
import { PhotoGallery } from "@/components/gallery/PhotoGallery";
import { Icon } from "@/components/ui/Icon";
import { sortedEvents } from "@/data/events";
import styles from "./FeaturedEvent.module.scss";

/** In home ne basta una fila: la galleria completa sta nella pagina eventi. */
const HOME_PHOTOS = 6;

/**
 * Il prossimo evento, in evidenza subito dopo l'hero. Come la pagina eventi
 * si calcola alla build: passato l'ultimo giorno, la build successiva la
 * toglie; senza eventi in arrivo la sezione non c'è.
 */
export function FeaturedEvent() {
  const [event] = sortedEvents().upcoming;
  if (!event) return null;

  const gallery = event.gallery;

  return (
    <section
      className="section section--cream"
      aria-labelledby="evento-in-evidenza"
    >
      <div className={`container ${styles.grid}`}>
        <div className={styles.copy}>
          <p className="eyebrow" data-reveal>
            In evidenza
          </p>
          <h2 id="evento-in-evidenza" className="display-l" data-split>
            {event.title}
          </h2>
          <div data-reveal>
            <EventDetails event={event} className={styles.details} />
          </div>
          <p className="muted" data-reveal>
            {event.text}
          </p>
          <Link href="/news-eventi/" className="btn" data-reveal>
            Tutti i dettagli <Icon name="arrow" />
          </Link>
        </div>

        <div className={styles.visual} data-reveal="scale">
          <a
            href={event.image.src}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.poster}
            aria-label={`Apri il volantino: ${event.title}`}
          >
            <Image
              src={event.image.src}
              alt={event.image.alt}
              width={event.image.width}
              height={event.image.height}
              sizes="(min-width: 900px) 34vw, 78vw"
            />
          </a>
          <p className={`hand ${styles.note}`} aria-hidden="true">
            Vieni a trovarci!
          </p>
        </div>
      </div>

      {gallery && (
        <div className={`container ${styles.works}`}>
          <h3 className={`hand ${styles.worksTitle}`} data-reveal>
            {gallery.title}
          </h3>
          <div className={styles.strip} data-reveal>
            <PhotoGallery
              sets={[
                {
                  id: "in-evidenza",
                  label: gallery.title,
                  photos: gallery.photos.slice(0, HOME_PHOTOS),
                },
              ]}
            />
          </div>
        </div>
      )}
    </section>
  );
}
