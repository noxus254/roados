export type Screen = 'home' | 'map' | 'contacts' | 'report' | 'guide';

export type ServiceCategory = 'all' | 'hospital' | 'police' | 'rescue';

export interface EmergencyService {
  id: string;
  name: string;
  type: ServiceCategory; // 'hospital' | 'police' | 'rescue'
  distanceNum: number; // for exact sorting
  distance: string; // readable string e.g. "1.2 km"
  status: string;
  phone: string;
  icon: string;
  address: string;
  latitude: number;
  longitude: number;
}

export interface Contact {
  id: string;
  name: string;
  relation: string;
  phone: string;
  avatar: string;
}
