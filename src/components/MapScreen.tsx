import React, { useState, useEffect, useCallback, useRef } from 'react';
import { Ambulance, Hospital, Shield, Map as MapIcon } from 'lucide-react';
import { EmergencyService, ServiceCategory } from '../types';
import { MapView } from './MapView';
import { NearbyServices } from './NearbyServices';

// Haversine formula
function calculateDistance(lat1: number, lon1: number, lat2: number, lon2: number) {
  const p = 0.017453292519943295;
  const c = Math.cos;
  const a = 0.5 - c((lat2 - lat1) * p) / 2 +
    c(lat1 * p) * c(lat2 * p) *
    (1 - c((lon2 - lon1) * p)) / 2;
  return 12742 * Math.asin(Math.sqrt(a));
}

function getRadiusForZoom(zoom: number): number {
  if (zoom >= 15) return 1000;
  if (zoom >= 13) return 3000;
  if (zoom >= 11) return 7000;
  return 15000;
}

function parseElement(element: any, userLat: number, userLon: number, index: number): EmergencyService {
  const tags = element.tags || {};
  let type: 'hospital' | 'police' | 'rescue' = 'hospital';

  if (tags.amenity === 'police') type = 'police';
  else if (tags.shop === 'car_repair' || tags.amenity === 'ambulance_station' || tags.amenity === 'first_aid') type = 'rescue';
  else type = 'hospital';

  let itemName = tags.name || tags['name:en'] || '';
  if (!itemName) itemName = `${type.charAt(0).toUpperCase() + type.slice(1)} (Nearby)`;

  const itemLat = element.lat;
  const itemLon = element.lon;
  const distNum = calculateDistance(userLat, userLon, itemLat, itemLon);

  return {
    id: element.id?.toString() || `poi-${index}`,
    name: itemName,
    type,
    distanceNum: distNum,
    distance: `${distNum.toFixed(1)} km`,
    status: tags.opening_hours ? 'Open' : 'Active',
    phone: tags.phone || tags['contact:phone'] || '',
    icon: type,
    address: 'Loading address...',
    latitude: itemLat,
    longitude: itemLon
  };
}

/** Pick the 10 nearest per category, max 30 total */
function pickNearestPerCategory(services: EmergencyService[]): EmergencyService[] {
  const hospitals = services.filter(s => s.type === 'hospital').sort((a, b) => a.distanceNum - b.distanceNum).slice(0, 10);
  const police = services.filter(s => s.type === 'police').sort((a, b) => a.distanceNum - b.distanceNum).slice(0, 10);
  const rescue = services.filter(s => s.type === 'rescue').sort((a, b) => a.distanceNum - b.distanceNum).slice(0, 10);
  return [...hospitals, ...police, ...rescue].sort((a, b) => a.distanceNum - b.distanceNum);
}

export const MapScreen: React.FC = () => {
  const [selectedType, setSelectedType] = useState<ServiceCategory>('all');
  const [userLocation, setUserLocation] = useState<[number, number] | null>(null);

  // ── Two separate datasets ──
  // 1. Fixed dataset for the Nearby Services panel (loaded once, 10 per category)
  const [userNearbyServices, setUserNearbyServices] = useState<EmergencyService[]>([]);
  const [nearbyLoading, setNearbyLoading] = useState(false);

  // 2. Dynamic dataset for map markers (updated on zoom/pan)
  const [mapVisibleServices, setMapVisibleServices] = useState<EmergencyService[]>([]);

  const [selectedServiceId, setSelectedServiceId] = useState<string | null>(null);

  // Refs
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const mapCacheRef = useRef<Map<string, EmergencyService[]>>(new Map());
  const geocodedIds = useRef<Set<string>>(new Set());
  const geocodeVersionRef = useRef(0);

  // ── 1. Get user location ──
  useEffect(() => {
    if ('geolocation' in navigator) {
      navigator.geolocation.getCurrentPosition(
        (pos) => setUserLocation([pos.coords.latitude, pos.coords.longitude]),
        () => setUserLocation([-1.2921, 36.8219]),
        { enableHighAccuracy: true }
      );
    } else {
      setUserLocation([-1.2921, 36.8219]);
    }
  }, []);

  // ── 2. Fetch NEARBY services ONCE when user location is determined ──
  const fetchNearbyServices = useCallback(async (loc: [number, number]) => {
    setNearbyLoading(true);
    const [lat, lon] = loc;
    const radius = 3000;

    const overpassQuery = `
      [out:json][timeout:25];
      (
        node["amenity"="hospital"](around:${radius},${lat},${lon});
        node["amenity"="clinic"](around:${radius},${lat},${lon});
        node["amenity"="police"](around:${radius},${lat},${lon});
        node["shop"="car_repair"](around:${radius},${lat},${lon});
        node["amenity"="ambulance_station"](around:${radius},${lat},${lon});
        node["amenity"="first_aid"](around:${radius},${lat},${lon});
      );
      out;
    `;

    try {
      const res = await fetch('https://overpass-api.de/api/interpreter', { method: 'POST', body: overpassQuery });
      const data = await res.json();
      if (data?.elements) {
        const all = data.elements.map((el: any, i: number) => parseElement(el, lat, lon, i));
        const nearest = pickNearestPerCategory(all);
        setUserNearbyServices(nearest);
        // Also seed the map markers initially
        setMapVisibleServices(all.sort((a: EmergencyService, b: EmergencyService) => a.distanceNum - b.distanceNum));
      }
    } catch (err) {
      console.error('Failed to fetch nearby services', err);
    } finally {
      setNearbyLoading(false);
    }
  }, []);

  useEffect(() => {
    if (userLocation) fetchNearbyServices(userLocation);
  }, [userLocation, fetchNearbyServices]);

  // ── 3. Fetch MAP markers on moveend / zoomend (debounced) ──
  const fetchMapServices = useCallback(async (center: [number, number], zoom: number) => {
    if (!userLocation) return;

    const [lat, lon] = center;
    const radius = getRadiusForZoom(zoom);
    const cacheKey = `${lat.toFixed(3)},${lon.toFixed(3)},${radius}`;

    if (mapCacheRef.current.has(cacheKey)) {
      setMapVisibleServices(mapCacheRef.current.get(cacheKey)!);
      return;
    }

    const overpassQuery = `
      [out:json][timeout:25];
      (
        node["amenity"="hospital"](around:${radius},${lat},${lon});
        node["amenity"="clinic"](around:${radius},${lat},${lon});
        node["amenity"="police"](around:${radius},${lat},${lon});
        node["shop"="car_repair"](around:${radius},${lat},${lon});
        node["amenity"="ambulance_station"](around:${radius},${lat},${lon});
        node["amenity"="first_aid"](around:${radius},${lat},${lon});
      );
      out;
    `;

    try {
      const res = await fetch('https://overpass-api.de/api/interpreter', { method: 'POST', body: overpassQuery });
      const data = await res.json();
      if (data?.elements) {
        const fetched = data.elements.map(
          (el: any, i: number) => parseElement(el, userLocation[0], userLocation[1], i)
        );
        fetched.sort((a: EmergencyService, b: EmergencyService) => a.distanceNum - b.distanceNum);
        mapCacheRef.current.set(cacheKey, fetched);
        setMapVisibleServices(fetched);
      }
    } catch (err) {
      console.error('Failed to fetch map services', err);
    }
  }, [userLocation]);

  const handleMapMoved = useCallback((center: [number, number], zoom: number) => {
    if (debounceRef.current) clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(() => {
      fetchMapServices(center, zoom);
    }, 800);
  }, [fetchMapServices]);

  // ── 4. Background Nominatim geocoding for the nearby panel only ──
  useEffect(() => {
    if (userNearbyServices.length === 0) return;
    const version = ++geocodeVersionRef.current;
    let mounted = true;

    const processQueue = async () => {
      for (const service of userNearbyServices) {
        if (!mounted || version !== geocodeVersionRef.current) break;
        if (geocodedIds.current.has(service.id)) continue;

        try {
          await new Promise(r => setTimeout(r, 1100));
          if (!mounted || version !== geocodeVersionRef.current) break;

          const res = await fetch(
            `https://nominatim.openstreetmap.org/reverse?format=json&lat=${service.latitude}&lon=${service.longitude}`
          );
          const data = await res.json();

          if (data?.display_name && mounted && version === geocodeVersionRef.current) {
            geocodedIds.current.add(service.id);
            setUserNearbyServices(prev =>
              prev.map(s => s.id === service.id ? { ...s, address: data.display_name } : s)
            );
          }
        } catch {
          geocodedIds.current.add(service.id);
          if (mounted && version === geocodeVersionRef.current) {
            setUserNearbyServices(prev =>
              prev.map(s => s.id === service.id ? { ...s, address: 'Address not available' } : s)
            );
          }
        }
      }
    };
    processQueue();
    return () => { mounted = false; };
  }, [userNearbyServices.length]);

  // ── Derived views ──

  // List panel: filter the fixed nearby dataset by selected category
  const panelServices = React.useMemo(() => {
    if (selectedType === 'all') return userNearbyServices;
    return userNearbyServices.filter(s => s.type === selectedType);
  }, [userNearbyServices, selectedType]);

  // Map markers: merge nearby panel services + viewport services (deduped),
  // so the user's closest services are always visible as markers
  const markerServices = React.useMemo(() => {
    const nearbyIds = new Set(userNearbyServices.map(s => s.id));
    const merged = [
      ...userNearbyServices,
      ...mapVisibleServices.filter(s => !nearbyIds.has(s.id))
    ];
    if (selectedType === 'all') return merged;
    return merged.filter(s => s.type === selectedType);
  }, [mapVisibleServices, userNearbyServices, selectedType]);

  const handleServiceSelect = useCallback((id: string | null) => {
    setSelectedServiceId(id);
  }, []);

  return (
    <div className="h-[calc(100vh-5rem)] flex flex-col md:flex-row overflow-hidden relative">
      <div className="absolute top-4 left-1/2 -translate-x-1/2 z-30 w-full max-w-2xl px-4 flex justify-center pointer-events-none">
        <div className="flex bg-white/90 backdrop-blur-md p-1.5 rounded-full shadow-lg border border-neutral-200/50 pointer-events-auto overflow-x-auto no-scrollbar max-w-full">
          {(['all', 'hospital', 'police', 'rescue'] as ServiceCategory[]).map((type) => (
            <button
              key={type}
              onClick={() => setSelectedType(type)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-full transition-all duration-300 whitespace-nowrap ${
                selectedType === type
                  ? 'bg-primary text-white shadow-md'
                  : 'text-neutral-600 hover:bg-neutral-100/80 hover:text-neutral-900'
              }`}
            >
              {type === 'all' && <MapIcon className="w-4 h-4" />}
              {type === 'hospital' && <Hospital className="w-4 h-4" />}
              {type === 'police' && <Shield className="w-4 h-4" />}
              {type === 'rescue' && <Ambulance className="w-4 h-4" />}
              <span className="text-sm font-bold tracking-tight capitalize">{type}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="flex-grow relative bg-surface-container overflow-hidden z-0">
        <MapView
          userLocation={userLocation}
          services={markerServices}
          selectedServiceId={selectedServiceId}
          onServiceSelect={handleServiceSelect}
          onMapMoved={handleMapMoved}
        />
      </div>

      <NearbyServices
        userLocation={userLocation}
        services={panelServices}
        selectedServiceId={selectedServiceId}
        onServiceClick={handleServiceSelect}
        isLoading={nearbyLoading}
      />
    </div>
  );
};
