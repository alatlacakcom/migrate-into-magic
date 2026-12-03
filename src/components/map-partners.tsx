import {
  siMapbox, siOpenstreetmap, siGooglemaps, siLeaflet,
} from "simple-icons";

const brands = [
  { icon: siMapbox, title: "Mapbox", url: "https://www.mapbox.com/maps" },
  { icon: siOpenstreetmap, title: "OpenStreetMap", url: "https://wiki.openstreetmap.org/wiki/API" },
  { icon: siGooglemaps, title: "Google Maps", url: "https://developers.google.com/maps" },
  { icon: siLeaflet, title: "Leaflet", url: "https://leafletjs.com" },
];

function Row({ hidden }: { hidden?: boolean }) {
  return (
    <ul className="flex shrink-0 items-center gap-10 pr-10" aria-hidden={hidden || undefined}>
      {brands.map(({ icon: b, title, url }) => (
        <li key={b.slug}>
          <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-muted-foreground transition-colors hover:text-foreground"
            aria-label={`Dokumentasi API ${title}`}
          >
            <svg viewBox="0 0 24 24" fill="currentColor" className="h-6 w-6" role="img" aria-label={hidden ? undefined : b.title}>
              <path d={b.path} />
            </svg>
            <span className="whitespace-nowrap text-sm font-medium">{title}</span>
          </a>
        </li>
      ))}
    </ul>
  );
}

export default function MapPartners() {
  return (
    <section className="py-16 border-y border-border bg-muted/40" aria-labelledby="map-partners-title">
      <div className="max-w-(--breakpoint-xl) mx-auto px-6 text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">Powered by</p>
        <h2 id="map-partners-title" className="mt-2 text-2xl font-bold tracking-tight">
          Map technology using
        </h2>
      </div>
      <div className="marquee mt-10 overflow-hidden">
        <div className="marquee-track flex w-max">
          <Row />
          <Row hidden />
        </div>
      </div>
    </section>
  );
}
