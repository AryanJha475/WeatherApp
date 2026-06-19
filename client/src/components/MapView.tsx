import React, { useEffect, useRef } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';

// Fix for default marker icons in React-Leaflet
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

interface MapViewProps {
  lat: number;
  lon: number;
  locationName: string;
}

const ChangeView = ({ center }: { center: [number, number] }) => {
  const map = useMap();
  map.setView(center, map.getZoom());
  return null;
};

export const MapView: React.FC<MapViewProps> = ({ lat, lon, locationName }) => {
  const mapRef = useRef<L.Map>(null);

  // When lat/lon changes, invalidate size to prevent gray areas
  useEffect(() => {
    if (mapRef.current) {
      setTimeout(() => {
        mapRef.current?.invalidateSize();
      }, 100);
    }
  }, [lat, lon]);

  return (
    <div className="w-full bg-slate-800/80 backdrop-blur-md rounded-2xl p-4 shadow-xl border border-slate-700/50 mt-6 overflow-hidden">
      <h3 className="text-xl font-bold text-white mb-4 px-2">Map Location</h3>
      <div className="rounded-xl overflow-hidden shadow-inner border border-slate-700/50" style={{ height: '320px', zIndex: 0 }}>
        <MapContainer 
          center={[lat, lon]} 
          zoom={12} 
          style={{ height: '100%', width: '100%', zIndex: 1 }}
          ref={mapRef}
        >
          <ChangeView center={[lat, lon]} />
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          <Marker position={[lat, lon]}>
            <Popup>
              <span className="font-semibold">{locationName}</span>
            </Popup>
          </Marker>
        </MapContainer>
      </div>
    </div>
  );
};
