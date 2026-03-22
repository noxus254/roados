import React, { useEffect, useRef } from 'react';
import { EmergencyService } from '../types';
import { ServiceCard } from './ServiceCard';
import { Hospital, Shield, Ambulance } from 'lucide-react';

interface NearbyServicesProps {
  userLocation: [number, number] | null;
  services: EmergencyService[];
  selectedServiceId: string | null;
  onServiceClick: (id: string) => void;
  isLoading?: boolean;
}

const SkeletonCard = () => (
  <div className="bg-surface-container-low p-5 rounded-2xl border border-neutral-100 animate-pulse">
    <div className="flex justify-between items-start mb-3">
      <div className="flex-1 pr-3 w-full">
        <div className="h-5 bg-neutral-200 rounded w-3/4 mb-2"></div>
        <div className="h-3 bg-neutral-200 rounded w-full mb-2"></div>
        <div className="flex gap-2 mt-2">
          <div className="h-4 bg-neutral-200 rounded w-12"></div>
          <div className="h-4 bg-neutral-200 rounded w-16"></div>
        </div>
      </div>
      <div className="w-12 h-12 rounded-xl bg-neutral-200 flex-shrink-0"></div>
    </div>
    <div className="flex gap-2">
      <div className="flex-grow h-10 bg-neutral-200 rounded-xl"></div>
      <div className="flex-grow h-10 bg-neutral-200 rounded-xl"></div>
    </div>
  </div>
);

const categoryMeta: Record<string, { label: string; icon: React.ReactNode; color: string }> = {
  hospital: { label: 'Hospitals', icon: <Hospital className="w-4 h-4" />, color: 'text-red-600' },
  police: { label: 'Police Stations', icon: <Shield className="w-4 h-4" />, color: 'text-blue-600' },
  rescue: { label: 'Rescue Services', icon: <Ambulance className="w-4 h-4" />, color: 'text-orange-600' },
};

export const NearbyServices: React.FC<NearbyServicesProps> = ({ 
  userLocation,
  services, 
  selectedServiceId, 
  onServiceClick,
  isLoading 
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const selectedRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (selectedServiceId && selectedRef.current && containerRef.current) {
      selectedRef.current.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }, [selectedServiceId]);

  // Check if we're showing all categories (mixed types present)
  const hasMultipleTypes = React.useMemo(() => {
    const types = new Set(services.map(s => s.type));
    return types.size > 1;
  }, [services]);

  // Group services by category for the "All" view
  const groupedServices = React.useMemo(() => {
    if (!hasMultipleTypes) return null;
    const groups: Record<string, EmergencyService[]> = {};
    for (const s of services) {
      const t = s.type as string;
      if (!groups[t]) groups[t] = [];
      groups[t].push(s);
    }
    return groups;
  }, [services, hasMultipleTypes]);

  // Total count for the header
  const totalCount = services.length;

  const renderServiceCard = (service: EmergencyService) => (
    <div key={service.id} ref={selectedServiceId === service.id ? selectedRef : null}>
      <ServiceCard 
        service={service} 
        userLocation={userLocation}
        isSelected={selectedServiceId === service.id}
        onClick={() => onServiceClick(service.id)}
      />
    </div>
  );

  return (
    <aside className="w-full md:w-[400px] h-[400px] md:h-full bg-surface-container-lowest z-30 shadow-2xl flex flex-col overflow-hidden rounded-t-[2.5rem] md:rounded-t-none">
      <div className="md:hidden w-full flex justify-center py-4 bg-white sticky top-0 z-10">
        <div className="w-12 h-1.5 bg-neutral-200 rounded-full"></div>
      </div>
      <div className="px-6 pb-2 pt-2 md:pt-4 bg-white sticky top-0 z-10">
        <h2 className="text-2xl font-black tracking-tight text-neutral-900">Nearby Services</h2>
        <p className="text-sm text-neutral-500 font-medium mt-0.5">
          {isLoading ? 'Searching area...' : `${totalCount} providers found`}
        </p>
      </div>
      
      <div className="flex-grow overflow-y-auto px-6 pb-24 md:pb-6 pt-4 space-y-4 no-scrollbar bg-neutral-50/30" ref={containerRef}>
        {isLoading ? (
          <>
            <SkeletonCard />
            <SkeletonCard />
            <SkeletonCard />
            <SkeletonCard />
          </>
        ) : services.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full text-neutral-400 font-medium">
            <p className="text-lg">No services found.</p>
            <p className="text-sm">Try exploring a different area.</p>
          </div>
        ) : groupedServices ? (
          // Grouped by category (All view)
          (['hospital', 'police', 'rescue'] as const).map(cat => {
            const group = groupedServices[cat];
            if (!group || group.length === 0) return null;
            const meta = categoryMeta[cat];
            return (
              <div key={cat}>
                <div className={`flex items-center gap-2 mb-3 mt-2 ${meta.color}`}>
                  {meta.icon}
                  <h3 className="text-sm font-black uppercase tracking-wider">{meta.label}</h3>
                  <span className="text-xs font-bold text-neutral-400 ml-auto">{group.length}</span>
                </div>
                <div className="space-y-3">
                  {group.map(renderServiceCard)}
                </div>
              </div>
            );
          })
        ) : (
          // Single category view
          services.map(renderServiceCard)
        )}
      </div>
    </aside>
  );
};
