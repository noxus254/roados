import React from 'react';
import { Phone, Navigation, Hospital, Shield, Ambulance, MapPin, Loader2 } from 'lucide-react';
import { EmergencyService } from '../types';

interface ServiceCardProps {
  service: EmergencyService;
  userLocation: [number, number] | null;
  isSelected?: boolean;
  onClick?: () => void;
}

export const ServiceCard: React.FC<ServiceCardProps> = ({ service, userLocation, isSelected, onClick }) => {
  const handleNavigate = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (userLocation && service.latitude && service.longitude) {
      window.open(`https://www.openstreetmap.org/directions?engine=fossgis_osrm_car&route=${userLocation[0]},${userLocation[1]};${service.latitude},${service.longitude}`, '_blank');
    } else {
      alert("Location data not fully available for navigation.");
    }
  };

  return (
    <div 
      onClick={onClick}
      className={`bg-surface-container-low p-5 rounded-2xl group transition-all cursor-pointer border ${
        isSelected ? 'border-primary shadow-md bg-primary/5 ring-2 ring-primary/20' : 'border-neutral-200/60 hover:border-primary/30 hover:bg-neutral-50/50'
      }`}
    >
      <div className="flex justify-between items-start mb-3">
        <div className="flex-1 pr-3">
          <h3 className="font-bold text-lg leading-tight text-neutral-900">{service.name}</h3>
          
          <div className="flex items-center gap-1 mt-1.5 mb-1 text-neutral-500">
            {service.address === 'Loading address...' ? (
              <Loader2 className="w-3.5 h-3.5 flex-shrink-0 animate-spin text-neutral-400" />
            ) : (
              <MapPin className="w-3.5 h-3.5 flex-shrink-0" />
            )}
            <span className="text-xs font-medium truncate" style={{ maxWidth: '220px' }} title={service.address || "Address unavailable"}>
              {service.address || "Address unavailable"}
            </span>
          </div>

          <div className="flex items-center gap-2 mt-2">
            <span className={`text-[10px] font-black uppercase px-2 py-0.5 rounded ${
              service.status === 'Open' || service.status === 'Active' 
                ? 'bg-green-100 text-green-700' 
                : 'bg-orange-100 text-orange-700'
            }`}>
              {service.status}
            </span>
            <span className="text-sm text-neutral-600 font-bold">{service.distance}</span>
          </div>
        </div>
        <div className={`w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 ${
          service.type === 'hospital' ? 'bg-red-100 text-red-600' :
          service.type === 'police' ? 'bg-blue-100 text-blue-600' :
          'bg-orange-100 text-orange-600'
        }`}>
          {service.type === 'hospital' ? <Hospital className="w-6 h-6" /> :
           service.type === 'police' ? <Shield className="w-6 h-6" /> :
           <Ambulance className="w-6 h-6" />}
        </div>
      </div>
      <div className="flex gap-2">
        <button 
          className="flex-grow bg-white py-2.5 rounded-xl text-sm font-bold flex items-center justify-center gap-2 border border-neutral-200 hover:bg-neutral-50 active:scale-95 transition-all"
          onClick={(e) => { e.stopPropagation(); if (service.phone) { window.location.href = `tel:${service.phone}`; } }}
        >
          <Phone className="w-4 h-4" />
          {service.phone || "N/A"}
        </button>
        <button 
          onClick={handleNavigate}
          className="flex-grow bg-primary text-white py-2.5 rounded-xl text-sm font-bold flex items-center justify-center gap-2 shadow-sm hover:bg-primary-container active:scale-95 transition-all"
        >
          <Navigation className="w-4 h-4" />
          Navigate
        </button>
      </div>
    </div>
  );
};
