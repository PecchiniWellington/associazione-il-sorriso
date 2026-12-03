import { photo, type ImageKey, type Photo } from "@/lib/images";

export type SiteEvent = {
  title: string;
  /** Data d'inizio in formato ISO: decide l'ordine e se l'evento è passato. */
  startsOn: string;
  /** Ultimo giorno, per gli eventi di più giorni: fino ad allora resta tra i prossimi. */
  endsOn?: string;
  /** Una riga per giorno. */
  when: { day: string; hours: string }[];
  where: string;
  text: string;
  image: Photo;
  /** Foto in più, es. i lavori che si trovano al mercatino. */
  gallery?: { title: string; photos: Photo[] };
};

const natale2026: [string, string, string][] = [
  [
    "01-presepe-feltro",
    "Presepe in feltro",
    "La Sacra Famiglia in legno e stoffa, avvolta in una tasca di feltro bianco con una stella, dentro una scatolina",
  ],
  [
    "02-presepe-legno",
    "Presepe in legno",
    "Presepe in legno intagliato dentro una cornice a triangolo, con rami innevati, bacche rosse e un fiocco",
  ],
  [
    "03-angioletti",
    "Angioletti in legno",
    "Tre angioletti in legno dipinti di rosso, verde e azzurro, con le gambe snodate e i capelli di spago",
  ],
  [
    "04-albero-di-stelle",
    "Albero di stelle",
    "Albero di Natale fatto di stelle in legno intagliato, con rametti e un fiore argentato alla base",
  ],
  [
    "05-ghirlanda",
    "Ghirlanda",
    "Piccola ghirlanda di rametti con cannella, pigne, bacche rosse e un fiocco scozzese",
  ],
  [
    "06-centrotavola-candela",
    "Centrotavola con candela",
    "Centrotavola di muschio con una candela verde, pigne e decorazioni dorate",
  ],
  [
    "07-albero-a-scala",
    "Albero da parete",
    "Albero di Natale da appendere fatto di rami e spago, con fiocchi di cotone, un'arancia secca, una casetta e una renna in legno",
  ],
  [
    "08-alberelli",
    "Alberelli",
    "Due alberelli di Natale con la stella in cima e la base in juta",
  ],
  [
    "09-stella-centrotavola",
    "Stella centrotavola",
    "Centrotavola a forma di stella con muschio, cotone, pigne, arance secche e una pigna dorata al centro",
  ],
  [
    "10-angioletti",
    "Angioletti in legno",
    "Tre angioletti in legno dipinti di rosa, blu e giallo, con le gambe snodate e i capelli di spago",
  ],
];

export const events: SiteEvent[] = [
  {
    title: "Il Natale solidale",
    startsOn: "2026-12-05",
    endsOn: "2026-12-08",
    when: [
      { day: "Sabato 5 dicembre", hours: "14:30–18:30" },
      { day: "Domenica 6 dicembre", hours: "8:30–12:00 e 14:00–18:30" },
      { day: "Martedì 8 dicembre", hours: "8:30–12:00 e 14:00–18:30" },
    ],
    where: "Oratorio di Buffalora, Sala Cappella — via Buffalora 91, Brescia",
    text: "Torna la nostra bancarella solidale: presepi in legno e in feltro, angioletti, alberelli, ghirlande e centrotavola, tutti fatti a mano dalle nostre volontarie. Con quello che raccogliamo sosteniamo le giovani donne di Amini Home in Kenya, la mensa per i bambini in Perù, farmaci e ausili in Libano con l'Associazione La Speranza, cento mamme in gravidanza a Gaza con PalMed Italia e, dal 2010, la cooperativa sociale bresciana Il Calabrone.",
    image: photo(
      "eventi/natale-solidale-2026",
      "Il volantino del Natale solidale 2026 dell'Associazione Il Sorriso"
    ),
    gallery: {
      title: "Alcuni dei nostri lavori fatti a mano",
      photos: natale2026.map(([file, caption, alt]) =>
        photo(`eventi/natale-solidale-2026/${file}` as ImageKey, alt, caption)
      ),
    },
  },
  {
    title: "Mercatino di Natale",
    startsOn: "2024-11-30",
    endsOn: "2024-12-01",
    when: [
      { day: "Sabato 30 novembre", hours: "14:30–19:00" },
      { day: "Domenica 1 dicembre", hours: "8:00–19:00" },
    ],
    where: "Oratorio di Buffalora, Sala Cappella — via Buffalora 91, Brescia",
    text: "Vieni a trovarci! Gli oggetti belli emozionano; quelli pensati per una cerimonia e con un significato solidale amplificano le emozioni e rendono orgogliosi.",
    image: photo(
      "eventi/mercatino-natale-2024",
      "Il volantino del Mercatino di Natale 2024 dell'Associazione Il Sorriso"
    ),
  },
  {
    title: "La Dott.ssa Elisa Lupi a Buffalora",
    startsOn: "2024-07-22",
    when: [{ day: "Lunedì 22 luglio", hours: "ore 20:30" }],
    where: "Teatro Parrocchiale di Buffalora, Brescia",
    text: "La Dott.ssa Elisa Lupi lavora come ginecologa in un ospedale in Kenya e, con il progetto Newlife, accompagna le ragazze di strada verso una professione e una vita dignitosa. È venuta a raccontarci la sua storia.",
    image: photo(
      "eventi/elisa-lupi-buffalora",
      "La Dott.ssa Elisa Lupi con un gruppo di ragazze e bambini a Nairobi"
    ),
  },
];

function lastDay(event: SiteEvent) {
  return event.endsOn ?? event.startsOn;
}

/**
 * La data in Italia, qualunque sia il fuso del server che fa la build: in UTC
 * a mezzanotte italiana è ancora il giorno prima. Lo svedese scrive le date
 * proprio come AAAA-MM-GG.
 */
function isoDateInItaly(date: Date) {
  return date.toLocaleDateString("sv-SE", { timeZone: "Europe/Rome" });
}

export function sortedEvents(today = new Date()) {
  const isoToday = isoDateInItaly(today);
  const byDateDesc = [...events].sort((a, b) =>
    b.startsOn.localeCompare(a.startsOn)
  );
  return {
    upcoming: byDateDesc
      .filter((event) => lastDay(event) >= isoToday)
      .reverse(),
    past: byDateDesc.filter((event) => lastDay(event) < isoToday),
  };
}

export function eventYear(event: SiteEvent) {
  return event.startsOn.slice(0, 4);
}
