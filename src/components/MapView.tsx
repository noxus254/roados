import React, { useEffect, useRef } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap, useMapEvents } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { Navigation, Phone } from 'lucide-react';
import { EmergencyService } from '../types';
import MarkerClusterGroup from 'react-leaflet-cluster';

interface MapViewProps {
  userLocation: [number, number] | null;
  services: EmergencyService[];
  selectedServiceId: string | null;
  onServiceSelect: (id: string | null) => void;
  onMapMoved?: (center: [number, number], zoom: number) => void;
}

// Handles flyTo on selection and initial center
const MapEffect: React.FC<{
  userLocation: [number, number] | null;
  selectedServiceId: string | null;
  services: EmergencyService[];
  onMapMoved?: (center: [number, number], zoom: number) => void;
}> = ({ userLocation, selectedServiceId, services, onMapMoved }) => {
  const map = useMap();
  const initialFlyDone = useRef(false);

  // Listen for moveend + zoomend to notify parent
  useMapEvents({
    moveend: () => {
      if (onMapMoved) {
        const c = map.getCenter();
        onMapMoved([c.lat, c.lng], map.getZoom());
      }
    },
    zoomend: () => {
      if (onMapMoved) {
        const c = map.getCenter();
        onMapMoved([c.lat, c.lng], map.getZoom());
      }
    }
  });

  // Fly to selected service
  useEffect(() => {
    if (selectedServiceId) {
      const service = services.find(s => s.id === selectedServiceId);
      if (service && service.latitude && service.longitude) {
        map.flyTo([service.latitude, service.longitude], 16, { duration: 1 });
      }
    }
  }, [selectedServiceId, map, services]);

  // Initial fly to user location (only once)
  useEffect(() => {
    if (userLocation && !initialFlyDone.current) {
      initialFlyDone.current = true;
      map.flyTo(userLocation, 14, { duration: 1.5 });
    }
  }, [userLocation, map]);

  return null;
};

const createUserIcon = () => {
  return L.divIcon({
    className: 'custom-user-icon',
    html: `
      <div class="relative flex items-center justify-center">
        <div class="absolute w-12 h-12 bg-blue-500/30 rounded-full animate-ping"></div>
        <div class="w-5 h-5 bg-white rounded-full flex items-center justify-center shadow-lg z-10">
          <div class="w-3.5 h-3.5 bg-blue-600 rounded-full border-2 border-white"></div>
        </div>
      </div>
    `,
    iconSize: [20, 20],
    iconAnchor: [10, 10]
  });
};

const createServiceIcon = (type: string, isSelected: boolean) => {
  const bgColor = type === 'hospital' ? 'bg-red-500' : type === 'police' ? 'bg-blue-600' : 'bg-orange-500';
  const scaleClass = isSelected ? 'scale-125 border-4 border-white z-50 shadow-2xl' : 'scale-100 border-2 border-white hover:scale-110 shadow-lg';
  
  let iconSvg = '';
  if (type === 'hospital') {
    iconSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 6v4"/><path d="M14 14h-4"/><path d="M14 18h-4"/><path d="M14 8h-4"/><path d="M18 12h2a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-9a2 2 0 0 1 2-2h2"/><path d="M18 22V4a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v18"/></svg>`;
  } else if (type === 'police') {
    iconSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/></svg>`;
  } else {
    iconSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-ambulance"><path d="M10 10H6"/><path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2"/><path d="M19 18h2a1 1 0 0 0 1-1v-3.28a1 1 0 0 0-.68-.95l-1.92-.64A1.5 1.5 0 0 0 18.92 12H14"/><path d="M8 8v4"/><circle cx="17" cy="18" r="2"/><circle cx="7" cy="18" r="2"/></svg>`;
  }

  return L.divIcon({
    className: 'custom-service-icon bg-transparent border-none',
    html: `
      <div class="w-10 h-10 rounded-full flex items-center justify-center text-white transform transition-transform ${bgColor} ${scaleClass}">
        ${iconSvg}
      </div>
    `,
    iconSize: [40, 40],
    iconAnchor: [20, 20],
    popupAnchor: [0, -20]
  });
};

export const MapView: React.FC<MapViewProps> = ({ 
  userLocation, 
  services, 
  selectedServiceId, 
  onServiceSelect,
  onMapMoved 
}) => {
  const centerPosition: [number, number] = userLocation || [-1.2921, 36.8219];
  const markerRefs = useRef<{[key: string]: L.Marker | null}>({});

  useEffect(() => {
    if (selectedServiceId && markerRefs.current[selectedServiceId]) {
      markerRefs.current[selectedServiceId]?.openPopup();
    }
  }, [selectedServiceId]);

  return (
    <div className="flex-grow w-full h-full relative z-0">
      <MapContainer 
        center={centerPosition} 
        zoom={userLocation ? 14 : 3} 
        scrollWheelZoom={true}
        className="w-full h-full z-10"
        zoomControl={false}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        
        <MapEffect 
          userLocation={userLocation} 
          selectedServiceId={selectedServiceId} 
          services={services} 
          onMapMoved={onMapMoved}
        />

        {userLocation && (
          <Marker position={userLocation} icon={createUserIcon()} zIndexOffset={100} />
        )}

        <MarkerClusterGroup chunkedLoading maxClusterRadius={40}>
          {services.map(service => {
            if (!service.latitude || !service.longitude) return null;
            const isSelected = selectedServiceId === service.id;

            return (
              <Marker 
                key={service.id} 
                position={[service.latitude, service.longitude]} 
                icon={createServiceIcon(service.type, isSelected)}
                ref={(r) => { markerRefs.current[service.id] = r; }}
                eventHandlers={{
                  click: () => onServiceSelect(service.id)
                }}
                zIndexOffset={isSelected ? 1000 : 0}
              >
                <Popup closeButton={false} className="custom-popup" offset={[0, 0]}>
                  <div className="p-1 min-w-[200px] font-sans">
                    <h3 className="font-bold text-base mb-1 m-0 pointer-events-none">{service.name}</h3>
                    <p className="text-xs text-neutral-500 mb-2 mt-0 pointer-events-none">{service.distance} • {service.status}</p>
                    <div className="flex gap-2">
                      <button 
                        className="flex-grow bg-primary text-white py-2 rounded-lg text-xs font-bold flex items-center justify-center gap-1 shadow-md hover:bg-primary-container"
                        onClick={(e) => {
                          e.stopPropagation();
                          if (userLocation) {
                            window.open(`https://www.openstreetmap.org/directions?engine=fossgis_osrm_car&route=${userLocation[0]},${userLocation[1]};${service.latitude},${service.longitude}`, '_blank');
                          } else {
                            alert("Location not available for navigation.");
                          }
                        }}
                      >
                        <Navigation className="w-3 h-3" /> Nav
                      </button>
                      {service.phone && (
                        <button 
                          className="flex-grow bg-neutral-100 py-2 rounded-lg text-xs font-bold flex items-center justify-center gap-1 shadow-sm hover:bg-neutral-200"
                          onClick={(e) => { e.stopPropagation(); window.location.href = `tel:${service.phone}`; }}
                        >
                          <Phone className="w-3 h-3" /> Call
                        </button>
                      )}
                    </div>
                  </div>
                </Popup>
              </Marker>
            );
          })}
        </MarkerClusterGroup>
      </MapContainer>
    </div>
  );
};
