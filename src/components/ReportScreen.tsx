import React, { useState } from 'react';
import { 
  Camera, 
  MapPin, 
  RefreshCw, 
  Send,
  Car,
  AlertTriangle,
  Activity
} from 'lucide-react';
import { motion } from 'motion/react';

export const ReportScreen: React.FC = () => {
  const [severity, setSeverity] = useState<'minor' | 'major' | 'medical' | null>(null);

  return (
    <div className="max-w-2xl mx-auto px-6 py-12 space-y-12">
      {/* Header */}
      <section className="space-y-2">
        <p className="text-[0.6875rem] font-bold uppercase tracking-[0.15em] text-primary">Emergency Incident Report</p>
        <h1 className="text-4xl md:text-5xl font-black tracking-tighter text-on-surface">Report Accident</h1>
        <p className="text-on-surface-variant max-w-md">Provide critical details to help first responders reach you faster. Your location is being shared in real-time.</p>
      </section>

      {/* Steps */}
      <div className="space-y-16">
        {/* Step 1: Severity */}
        <section className="space-y-6">
          <div className="flex items-center gap-4">
            <span className="w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center font-bold text-sm">1</span>
            <h2 className="text-xl font-bold">Severity Level</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <SeverityButton 
              active={severity === 'minor'} 
              onClick={() => setSeverity('minor')}
              icon={<Car className={`w-8 h-8 ${severity === 'minor' ? 'text-primary' : 'text-neutral-400'}`} />}
              label="Minor"
            />
            <SeverityButton 
              active={severity === 'major'} 
              onClick={() => setSeverity('major')}
              icon={<AlertTriangle className={`w-8 h-8 ${severity === 'major' ? 'text-primary' : 'text-neutral-400'}`} />}
              label="Major"
            />
            <SeverityButton 
              active={severity === 'medical'} 
              onClick={() => setSeverity('medical')}
              icon={<Activity className={`w-8 h-8 ${severity === 'medical' ? 'text-primary' : 'text-neutral-400'}`} />}
              label="Medical"
            />
          </div>
        </section>

        {/* Step 2: Photo */}
        <section className="space-y-6">
          <div className="flex items-center gap-4">
            <span className="w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center font-bold text-sm">2</span>
            <h2 className="text-xl font-bold">Scene Documentation</h2>
          </div>
          <div className="w-full h-64 rounded-xl bg-surface-container-high border-2 border-dashed border-outline-variant flex flex-col items-center justify-center cursor-pointer overflow-hidden transition-colors hover:bg-neutral-200">
            <Camera className="w-12 h-12 text-neutral-400 mb-2" />
            <p className="text-sm font-medium text-on-surface-variant">Tap to capture or upload scene photos</p>
          </div>
        </section>

        {/* Step 3: Location */}
        <section className="space-y-6">
          <div className="flex items-center gap-4">
            <span className="w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center font-bold text-sm">3</span>
            <h2 className="text-xl font-bold">Verified Location</h2>
          </div>
          <div className="bg-surface-container-lowest rounded-xl p-6 flex items-start gap-4 shadow-sm">
            <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
              <MapPin className="w-6 h-6 text-primary fill-primary/20" />
            </div>
            <div className="space-y-1">
              <p className="text-xs font-bold uppercase tracking-widest text-neutral-500">Current Address</p>
              <p className="text-lg font-bold leading-tight">412 High Street, North Hillside, CA 90210</p>
              <p className="text-xs text-neutral-400">GPS Accuracy: 4 meters (Active Refreshing)</p>
            </div>
            <button className="ml-auto p-2 hover:bg-neutral-100 rounded-lg transition-colors">
              <RefreshCw className="w-5 h-5 text-neutral-400" />
            </button>
          </div>
          
          <div className="w-full h-40 rounded-xl overflow-hidden bg-neutral-200 relative">
            <img 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBbO8eheZIjhiQ0jZPT9ESjr90XWNCW7qKuhdHPKFJLso6VcI8dxYqbVJEik75g_Joi9qQTFHaDDo7Nryi_FYtpUmm-WBOlSGZsPHi7vfEMY_PtLv-F2cxlYHY7yC_76f_E-BTikQ8UJMQ3my0iH3g4BWZ-I_67F6lHH3VF0r4QyMP4w9S0pfVR7ZAhJ3SIhFyx6EteqxvGaBcP-laJHlCQYKRj6DgWoZ9LEkvHLkK8OAZ3sqi6USbs-aGWKZCx7XQCC1NxYaydDzU" 
              alt="Mini Map"
              className="w-full h-full object-cover grayscale opacity-50"
            />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-6 h-6 bg-primary rounded-full border-4 border-white animate-ping"></div>
              <div className="w-4 h-4 bg-primary rounded-full border-2 border-white absolute"></div>
            </div>
          </div>
        </section>

        {/* Action */}
        <section className="pt-8 pb-12 flex flex-col items-center justify-center space-y-6">
          <button className="sos-pulse w-full max-w-md bg-gradient-to-br from-primary to-primary-container text-white py-8 rounded-full text-2xl font-black tracking-tight uppercase transition-transform active:scale-95 flex items-center justify-center gap-4 shadow-2xl">
            Send Alert
            <Send className="w-8 h-8" />
          </button>
          <p className="text-xs font-bold text-neutral-400 uppercase tracking-widest text-center">Tapping "Send Alert" will notify nearest emergency units</p>
        </section>
      </div>
    </div>
  );
};

const SeverityButton = ({ active, onClick, icon, label }: { active: boolean, onClick: () => void, icon: React.ReactNode, label: string }) => (
  <button 
    onClick={onClick}
    className={`flex flex-col items-center justify-center p-8 rounded-xl bg-surface-container-lowest border-2 transition-all active:scale-95 ${
      active ? 'border-primary' : 'border-transparent hover:border-outline-variant'
    }`}
  >
    <div className="mb-3">{icon}</div>
    <span className={`text-sm font-bold uppercase tracking-wider ${active ? 'text-primary' : 'text-neutral-500'}`}>{label}</span>
  </button>
);
