import React from 'react';
import { 
  Ambulance, 
  Hospital, 
  Shield, 
  Wrench, 
  Phone, 
  AlertCircle,
  LocateFixed,
  Search,
  ChevronRight
} from 'lucide-react';
import { motion } from 'motion/react';
import { Screen } from '../types';

interface HomeScreenProps {
  onNavigate: (screen: Screen) => void;
}

export const HomeScreen: React.FC<HomeScreenProps> = ({ onNavigate }) => {
  return (
    <div className="max-w-6xl mx-auto px-6 py-12 lg:py-20">
      {/* Hero Section */}
      <section className="flex flex-col items-center text-center mb-20">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-block px-4 py-1 bg-tertiary-container text-on-tertiary-container rounded-md text-[0.6875rem] font-bold uppercase tracking-widest mb-6"
        >
          Critical Response System
        </motion.div>
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-4xl md:text-6xl lg:text-7xl font-extrabold text-on-surface tracking-tight leading-tight mb-8"
        >
          Emergency Help When <br className="hidden md:block" /> 
          <span className="text-primary italic">Every Second Matters</span>
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-xl text-on-secondary-fixed-variant max-w-2xl mb-12 font-medium"
        >
          Instant connection to ambulance, police, and roadside rescue. Precise location tracking ensuring help arrives exactly where you are.
        </motion.p>
        <motion.button 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3 }}
          onClick={() => onNavigate('map')}
          className="bg-gradient-to-br from-primary to-primary-container text-white px-10 py-6 rounded-full text-xl font-bold shadow-2xl hover:scale-105 active:scale-95 transition-all duration-300 flex items-center gap-3"
        >
          <LocateFixed className="w-8 h-8" />
          Find Help Near Me
        </motion.button>
      </section>

      {/* Bento Grid Quick Access */}
      <section className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-20">
        <QuickAccessCard icon={<Ambulance className="w-10 h-10 text-primary" />} label="Ambulance" onClick={() => onNavigate('map')} />
        <QuickAccessCard icon={<Hospital className="w-10 h-10 text-primary" />} label="Trauma Center" onClick={() => onNavigate('map')} />
        <QuickAccessCard icon={<Shield className="w-10 h-10 text-secondary" />} label="Police Station" onClick={() => onNavigate('map')} />
        <QuickAccessCard icon={<Wrench className="w-10 h-10 text-on-surface-variant" />} label="Vehicle Rescue" onClick={() => onNavigate('map')} />
        <QuickAccessCard icon={<Phone className="w-10 h-10 text-on-surface-variant" />} label="Emergency Contacts" className="col-span-2 md:col-span-1" onClick={() => onNavigate('contacts')} />
      </section>

      {/* Map and Detail Split */}
      <section className="flex flex-col lg:flex-row gap-12 mb-20">
        <div className="flex-1 h-[400px] rounded-2xl overflow-hidden relative shadow-inner bg-surface-container">
          <img 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuCvRbWHwKZ82MEj7Kd70T9wm7x3OnwOqql2k9KIipTTWYHV1zpT0BZCClYr7UYWRLCsceFJtqwtHSo23Mx_HAy75ZSbCN3hOL9edT7X2mdZVcD7NcfIt8H_i_rM6sikgfeNzXiRFVfXQAykWaw9EWuF8cFS4SZHvT4Pr8FkTxpwIKkVT2bCH17yNI0rau1R5egHGbdptPzSrnu1Et01grTQWfP3hKrqUtH2E51DGy4YNXVsH5Fm3587jPrmiRckHnN17Jd9op3cHe0" 
            alt="Map Preview"
            className="w-full h-full object-cover opacity-80 grayscale"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent pointer-events-none"></div>
          
          {/* Markers */}
          <div className="absolute top-1/2 left-1/3 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center">
            <div className="text-primary"><LocateFixed className="w-10 h-10 fill-primary/20" /></div>
            <div className="bg-white px-3 py-1 rounded-full text-[10px] font-bold shadow-lg mt-1">Ambulance (2m)</div>
          </div>
          <div className="absolute bottom-1/4 right-1/4 flex flex-col items-center">
            <div className="text-secondary"><LocateFixed className="w-10 h-10 fill-secondary/20" /></div>
            <div className="bg-white px-3 py-1 rounded-full text-[10px] font-bold shadow-lg mt-1">Police Station (1.2km)</div>
          </div>
        </div>

        <div className="lg:w-1/3 flex flex-col justify-center">
          <h2 className="text-3xl font-bold text-on-surface mb-8 tracking-tight">How RoadSoS Works</h2>
          <div className="space-y-8">
            <StepItem number="01" title="Detect Location" description="We utilize high-precision GPS to pin your exact coordinates, even in remote areas." color="bg-primary-fixed text-primary" />
            <StepItem number="02" title="Find Help" description="Our system instantly cross-references the nearest available emergency services." color="bg-secondary-fixed text-secondary" />
            <StepItem number="03" title="Navigate" description="Real-time turn-by-turn navigation for responders or guided routes for you." color="bg-tertiary-fixed text-tertiary" />
          </div>
        </div>
      </section>

      {/* Statistics Banner */}
      <section className="rounded-2xl bg-on-background p-12 text-white flex flex-col md:flex-row justify-around items-center text-center gap-12">
        <StatItem value="2.4m" label="Response Avg" />
        <StatItem value="15k+" label="Active Units" />
        <StatItem value="100%" label="GPS Coverage" />
      </section>
    </div>
  );
};

const QuickAccessCard = ({ icon, label, className = "", onClick }: { icon: React.ReactNode, label: string, className?: string, onClick: () => void }) => (
  <div 
    onClick={onClick}
    className={`p-6 rounded-2xl bg-surface-container-lowest flex flex-col items-center justify-center text-center group cursor-pointer hover:bg-neutral-50 transition-colors ${className}`}
  >
    <div className="mb-3 transition-transform group-hover:scale-110">{icon}</div>
    <span className="text-[0.6875rem] font-bold uppercase tracking-widest text-on-surface">{label}</span>
  </div>
);

const StepItem = ({ number, title, description, color }: { number: string, title: string, description: string, color: string }) => (
  <div className="flex gap-6 items-start">
    <div className={`w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 font-black text-xl ${color}`}>
      {number}
    </div>
    <div>
      <h3 className="font-bold text-lg mb-1">{title}</h3>
      <p className="text-sm text-on-surface-variant">{description}</p>
    </div>
  </div>
);

const StatItem = ({ value, label }: { value: string, label: string }) => (
  <div>
    <p className="text-4xl font-black mb-2">{value}</p>
    <p className="text-[0.6875rem] font-bold uppercase tracking-widest text-neutral-400">{label}</p>
  </div>
);
