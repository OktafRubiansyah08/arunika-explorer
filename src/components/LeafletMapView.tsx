import { useEffect, useRef } from 'react';
import L from 'leaflet';
import type { Destination } from '../types/expedition';

interface LeafletMapViewProps {
  destinations: Destination[];
  selectedDestinationId?: string | null;
  highlightedDestinationIds?: string[];
  showAttractions?: boolean;
  heightClassName?: string;
  containerClassName?: string;
  center?: [number, number];
  zoom?: number;
  onSelectDestination?: (dest: Destination) => void;
  onOpenDestinationGuide?: (dest: Destination) => void;
  onAddToTrip?: (dest: Destination) => void;
}

function createTeardropPinIcon(
  isSelected: boolean,
  isHighlighted: boolean,
  variant: 'destination' | 'attraction'
) {
  if (variant === 'attraction') {
    return L.divIcon({
      className: '',
      iconSize: [14, 18],
      iconAnchor: [7, 18],
      popupAnchor: [0, -16],
      html: `<svg width="14" height="18" viewBox="0 0 24 32" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" style="filter:drop-shadow(0 2px 4px rgba(7,28,44,0.28));display:block;">
        <path d="M12 0C5.37 0 0 5.37 0 12c0 8.25 12 20 12 20s12-11.75 12-20C24 5.37 18.63 0 12 0z" fill="#103E57" stroke="#FFFFFF" stroke-width="2"/>
        <circle cx="12" cy="11.5" r="3.5" fill="#FFFFFF"/>
      </svg>`,
    });
  }

  const width = isSelected ? 26 : 21;
  const height = isSelected ? 34 : 28;
  // Highlighted/active trip destinations use emerald accent; discoverable destinations use deep coral-crimson or navy
  const fill = isSelected ? '#071C2C' : isHighlighted ? '#15803D' : '#C2410C';
  const stroke = isSelected ? '#D8C5A5' : '#FFFFFF';

  return L.divIcon({
    className: '',
    iconSize: [width, height],
    iconAnchor: [width / 2, height],
    popupAnchor: [0, -height + 4],
    html: `<svg width="${width}" height="${height}" viewBox="0 0 24 32" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" style="filter:drop-shadow(0 3px 6px rgba(7,28,44,0.32));display:block;">
      <path d="M12 1C5.92 1 1 5.92 1 12c0 7.75 11 19 11 19s11-11.25 11-19C23 5.92 18.08 1 12 1z" fill="${fill}" stroke="${stroke}" stroke-width="2"/>
      <circle cx="12" cy="11.5" r="4" fill="#FFFFFF"/>
    </svg>`,
  });
}

export function LeafletMapView({
  destinations,
  selectedDestinationId,
  highlightedDestinationIds = [],
  showAttractions = false,
  heightClassName = 'h-[420px]',
  containerClassName = 'rounded-xl border border-[#071C2C]/12 shadow-sm',
  center = [-4.0, 118.0],
  zoom = 4,
  onSelectDestination,
  onOpenDestinationGuide,
  onAddToTrip,
}: LeafletMapViewProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<L.Map | null>(null);
  const layerGroupRef = useRef<L.LayerGroup | null>(null);

  const onSelectRef = useRef(onSelectDestination);
  onSelectRef.current = onSelectDestination;

  const onOpenGuideRef = useRef(onOpenDestinationGuide);
  onOpenGuideRef.current = onOpenDestinationGuide;

  const onAddToTripRef = useRef(onAddToTrip);
  onAddToTripRef.current = onAddToTrip;

  useEffect(() => {
    if (!containerRef.current || mapRef.current) return;

    const map = L.map(containerRef.current, {
      center,
      zoom,
      scrollWheelZoom: true,
      zoomControl: true,
    });

    // Clean minimalist light cartography (pale oceans & cool-grey landmasses matching dashboard map reference, no API key watermarks)
    L.tileLayer(
      'https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Light_Gray_Base/MapServer/tile/{z}/{y}/{x}',
      {
        attribution:
          'Tiles &copy; Esri &mdash; Esri, DeLorme, NAVTEQ, TomTom, &copy; OpenStreetMap contributors',
        maxZoom: 16,
      }
    ).addTo(map);

    L.tileLayer(
      'https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Light_Gray_Reference/MapServer/tile/{z}/{y}/{x}',
      {
        maxZoom: 16,
        pane: 'overlayPane',
      }
    ).addTo(map);

    const group = L.layerGroup().addTo(map);
    mapRef.current = map;
    layerGroupRef.current = group;

    const resizeTimer = window.setTimeout(() => {
      map.invalidateSize();
    }, 150);

    return () => {
      window.clearTimeout(resizeTimer);
      map.remove();
      mapRef.current = null;
      layerGroupRef.current = null;
    };
  }, []);

  useEffect(() => {
    const map = mapRef.current;
    const group = layerGroupRef.current;
    if (!map || !group) return;

    group.clearLayers();
    const highlightedSet = new Set(highlightedDestinationIds);

    destinations.forEach((dest) => {
      const isSelected = dest.id === selectedDestinationId;
      const isHighlighted = highlightedSet.has(dest.id);
      const marker = L.marker(dest.numericCoords, {
        icon: createTeardropPinIcon(isSelected, isHighlighted, 'destination'),
        title: dest.name,
      });

      const popupEl = document.createElement('div');
      popupEl.style.padding = '8px';
      popupEl.style.minWidth = '190px';

      const title = document.createElement('strong');
      title.style.display = 'block';
      title.style.color = '#071C2C';
      title.style.fontSize = '14px';
      title.textContent = dest.name;

      const meta = document.createElement('span');
      meta.style.display = 'block';
      meta.style.color = '#103E57';
      meta.style.fontSize = '11px';
      meta.style.marginTop = '2px';
      meta.textContent = `${dest.province}, ${dest.country}`;

      const coords = document.createElement('span');
      coords.style.display = 'block';
      coords.style.color = '#64748B';
      coords.style.fontSize = '11px';
      coords.style.marginTop = '4px';
      coords.textContent = dest.coordinates;

      popupEl.appendChild(title);
      popupEl.appendChild(meta);
      popupEl.appendChild(coords);

      const actionRow = document.createElement('div');
      actionRow.style.display = 'flex';
      actionRow.style.gap = '6px';
      actionRow.style.marginTop = '10px';
      actionRow.style.flexWrap = 'wrap';

      const guideCallback = onOpenGuideRef.current ?? onSelectRef.current;
      if (guideCallback) {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.textContent = 'View Guide';
        btn.style.padding = '5px 10px';
        btn.style.background = '#071C2C';
        btn.style.color = '#FFFFFF';
        btn.style.borderRadius = '6px';
        btn.style.fontSize = '11px';
        btn.style.fontWeight = '600';
        btn.style.cursor = 'pointer';
        btn.onclick = () => {
          guideCallback(dest);
        };
        actionRow.appendChild(btn);
      }

      if (onAddToTripRef.current) {
        const addBtn = document.createElement('button');
        addBtn.type = 'button';
        addBtn.textContent = '+ Add to Trip';
        addBtn.style.padding = '5px 10px';
        addBtn.style.background = '#E8F0F2';
        addBtn.style.color = '#071C2C';
        addBtn.style.borderRadius = '6px';
        addBtn.style.fontSize = '11px';
        addBtn.style.fontWeight = '600';
        addBtn.style.cursor = 'pointer';
        addBtn.onclick = () => {
          onAddToTripRef.current?.(dest);
        };
        actionRow.appendChild(addBtn);
      }

      if (actionRow.childElementCount > 0) {
        popupEl.appendChild(actionRow);
      }

      marker.bindPopup(popupEl);
      marker.on('click', () => {
        if (onSelectRef.current) {
          onSelectRef.current(dest);
        }
      });
      marker.addTo(group);

      if (showAttractions) {
        dest.nearbyAttractions.forEach((attr) => {
          const attrMarker = L.marker(attr.coordinates, {
            icon: createTeardropPinIcon(false, false, 'attraction'),
            title: `${attr.name} (${dest.name})`,
          });
          attrMarker.bindPopup(
            `<div style="padding:6px;max-width:210px;"><strong style="color:#071C2C;font-size:13px;">${attr.name}</strong><div style="color:#103E57;font-size:11px;margin-top:2px;">${attr.kind} · ${dest.name}</div><p style="color:#334155;font-size:11px;margin-top:4px;line-height:1.4;">${attr.summary}</p></div>`
          );
          attrMarker.addTo(group);
        });
      }
    });
  }, [destinations, selectedDestinationId, highlightedDestinationIds, showAttractions]);

  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;

    if (selectedDestinationId) {
      const target = destinations.find((d) => d.id === selectedDestinationId);
      if (target) {
        map.flyTo(target.numericCoords, 8, { duration: 0.9 });
      }
    } else {
      map.setView(center, zoom);
    }
  }, [selectedDestinationId, destinations, center, zoom]);

  return (
    <div
      data-testid="leaflet-map-container"
      ref={containerRef}
      className={`arunika-leaflet-container w-full overflow-hidden ${heightClassName} ${containerClassName}`}
    />
  );
}
