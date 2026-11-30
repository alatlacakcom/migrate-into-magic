import {
  siMapbox, siOpenstreetmap, siGooglemaps, siLeaflet, siHere, siOpenlayers,
  siCesium, siMaplibre, siQgis, siArcgis, siTomtom, siFoursquare, siCarto, siMapillary,
} from "simple-icons";

const brands = [
  siMapbox, siOpenstreetmap, siGooglemaps, siLeaflet, siHere, siOpenlayers, siCesium,
  siMaplibre, siQgis, siArcgis, siTomtom, siFoursquare, siCarto, siMapillary,
];

function Row({ hidden }: { hidden?: boolean }) {
  return (
    <ul className="flex shrink-0 items-center gap-10 pr-10" aria-hidden={hidden || undefined}>
      {brands.map((b) => (
        <li key={b.slug} className="flex items-center gap-2 text-muted-foreground transition-colors hover:text-foreground">
          <svg viewBox="0 0 24 24" fill="currentColor" className="h-6 w-6" role="img" aria-label={hidden ? undefined : b.title}>
            <path d={b.path} />
          </svg>
          <span className="whitespace-nowrap text-sm font-medium">{b.title}</span>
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
          Map technology using Mapbox & lainnya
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
