"use client";

import { useEffect, useRef } from "react";
import "leaflet/dist/leaflet.css";
import type { Map as LeafletMap, Marker } from "leaflet";

interface HlrMapProps {
  latitude: number;
  longitude: number;
  mapMark: string | null;
  title: string;
  lines: string[];
}

// Pin gaya Apple Maps (map_mark 📍) dan pin netral (map_mark 🗺️ / lainnya).
function pinHtml(isLive: boolean): string {
  const [from, to] = isLive ? ["#ff6961", "#d70015"] : ["#9ca3af", "#4b5563"];
  return `
    <svg width="30" height="40" viewBox="0 0 32 42" fill="none" xmlns="http://www.w3.org/2000/svg" style="filter: drop-shadow(0 2px 3px rgba(0,0,0,0.35))">
      <defs>
        <linearGradient id="hlr-pin-${isLive ? "live" : "db"}" x1="16" y1="0" x2="16" y2="34" gradientUnits="userSpaceOnUse">
          <stop stop-color="${from}" />
          <stop offset="1" stop-color="${to}" />
        </linearGradient>
      </defs>
      <path d="M16 1C7.7 1 1 7.7 1 16c0 10.6 13.1 23.2 14.1 24.1a1.4 1.4 0 0 0 1.8 0C17.9 39.2 31 26.6 31 16 31 7.7 24.3 1 16 1Z" fill="url(#hlr-pin-${isLive ? "live" : "db"})" stroke="rgba(0,0,0,0.18)" stroke-width="1" />
      <circle cx="16" cy="16" r="6" fill="#fff" />
    </svg>
  `;
}

function buildTooltip(title: string, lines: string[]): HTMLDivElement {
  const wrapper = document.createElement("div");
  wrapper.style.fontSize = "12px";
  wrapper.style.lineHeight = "1.4";
  wrapper.style.color = "#111827";

  const heading = document.createElement("div");
  heading.style.fontWeight = "600";
  heading.style.marginBottom = lines.length ? "2px" : "0";
  heading.textContent = title;
  wrapper.appendChild(heading);

  for (const line of lines) {
    const row = document.createElement("div");
    row.textContent = line;
    wrapper.appendChild(row);
  }

  return wrapper;
}

export default function HlrMap({ latitude, longitude, mapMark, title, lines }: HlrMapProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<LeafletMap | null>(null);
  const markerRef = useRef<Marker | null>(null);
  const tooltipKey = lines.join("|");

  useEffect(() => {
    let cancelled = false;

    void (async () => {
      const L = await import("leaflet");
      const container = containerRef.current;
      if (cancelled || !container) return;

      let map = mapRef.current;
      if (!map) {
        map = L.map(container, { scrollWheelZoom: false });
        L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
          maxZoom: 19,
          attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
        }).addTo(map);
        mapRef.current = map;
      }

      markerRef.current?.remove();
      const isLive = mapMark === "📍";
      const marker = L.marker([latitude, longitude], {
        title,
        icon: L.divIcon({
          className: "hlr-map-pin",
          html: pinHtml(isLive),
          iconSize: [30, 40],
          iconAnchor: [15, 40],
        }),
        keyboard: true,
      }).addTo(map);
      marker.bindTooltip(buildTooltip(title, lines), {
        direction: "top",
        offset: [0, -34],
        opacity: 1,
      });
      markerRef.current = marker;

      map.setView([latitude, longitude], 11);
      requestAnimationFrame(() => map?.invalidateSize());
    })();

    return () => {
      cancelled = true;
    };
  }, [latitude, longitude, mapMark, title, tooltipKey]);

  useEffect(() => {
    return () => {
      markerRef.current?.remove();
      markerRef.current = null;
      mapRef.current?.remove();
      mapRef.current = null;
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="relative z-0 isolate h-64 w-full overflow-hidden rounded-2xl border border-border bg-muted sm:h-72"
      role="img"
      aria-label={`Peta lokasi ${title}`}
    />
  );
}
