import React from 'react';
import { 
  Map as MapIcon, 
  Contact, 
  AlertCircle, 
  BookOpen, 
  Bell, 
  Menu 
} from 'lucide-react';
import { motion } from 'motion/react';
import { Screen } from '../types';

interface LayoutProps {
  children: React.ReactNode;
  activeScreen: Screen;
  onNavigate: (screen: Screen) => void;
}

export const Layout: React.FC<LayoutProps> = ({ children, activeScreen, onNavigate }) => {
  return (
    <div className="min-h-screen flex flex-col lg:flex-row overflow-hidden">
      {/* Top Bar */}
      <header className="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-xl shadow-sm flex justify-between items-center px-6 py-4">
        <div 
          className="text-2xl font-black tracking-tighter text-primary cursor-pointer"
          onClick={() => onNavigate('home')}
        >
          RoadSoS
        </div>
        <div className="flex items-center gap-4">
          <button className="p-2 rounded-full hover:bg-neutral-100 transition-all active:scale-90">
            <Bell className="w-6 h-6 text-neutral-600" />
          </button>
          <div className="hidden md:block h-10 w-10 rounded-full bg-surface-container-high overflow-hidden border border-neutral-200">
            <img 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCsGXfmLzbYVgM1u57bfaow2Y8hnC2zKxEzmtGgJO-leflR7vXrN6JAqWCo1MvyiTMbTuyDdBg9dcMaQrrfnAOpCLcY9P8szeCrMqMS_wDse1okHBUXEhgKi6tYgs1a2_5Jovf-gYhDpsk0ZXXRxEe3HgcJI3J5-dz49Pm60RNzLW6i7TJS0oJEBRx64TxO6W1WnrMAgSp9t_M2vcAu1sAvvM76Y0Sm0uLZwxlmw54pODx-rkIsswqDwuGdmftxeW72hDcC2D6kB7U" 
              alt="User"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </header>

      {/* Sidebar (Desktop) */}
      <aside className="hidden lg:flex flex-col fixed left-0 top-0 h-screen p-6 w-64 bg-white z-40 pt-24 border-r border-neutral-100">
        <div className="mb-10">
          <h2 className="text-sm font-bold tracking-widest uppercase text-neutral-400">Emergency Ready</h2>
          <div className="flex items-center gap-2 mt-1">
            <span className="w-2 h-2 bg-green-500 rounded-full shadow-[0_0_8px_rgba(34,197,94,0.6)]"></span>
            <span className="text-[10px] font-black tracking-widest uppercase text-green-600">GPS Active</span>
          </div>
        </div>

        <nav className="flex flex-col gap-2 flex-grow">
          <NavItem 
            icon={<MapIcon className="w-5 h-5" />} 
            label="Map" 
            active={activeScreen === 'map'} 
            onClick={() => onNavigate('map')} 
          />
          <NavItem 
            icon={<Contact className="w-5 h-5" />} 
            label="Contacts" 
            active={activeScreen === 'contacts'} 
            onClick={() => onNavigate('contacts')} 
          />
          <NavItem 
            icon={<AlertCircle className="w-5 h-5" />} 
            label="Report" 
            active={activeScreen === 'report'} 
            onClick={() => onNavigate('report')} 
          />
          <NavItem 
            icon={<BookOpen className="w-5 h-5" />} 
            label="How It Works" 
            active={activeScreen === 'guide'} 
            onClick={() => onNavigate('guide')} 
          />
        </nav>

        <button 
          className="mt-auto w-full py-4 bg-primary text-white rounded-xl font-bold uppercase tracking-widest text-xs shadow-lg shadow-primary/20 hover:bg-primary-container transition-all active:scale-95"
          onClick={() => onNavigate('report')}
        >
          Trigger SOS
        </button>
      </aside>

      {/* Main Content Area */}
      <main className="flex-grow lg:ml-64 pt-20 min-h-screen relative">
        {children}
      </main>

      {/* Bottom Nav (Mobile) */}
      <nav className="lg:hidden fixed bottom-0 left-0 w-full z-50 bg-white/90 backdrop-blur-2xl flex justify-around items-center px-4 pb-8 pt-4 rounded-t-[2rem] shadow-[0_-8px_30px_rgba(0,0,0,0.04)]">
        <MobileNavItem 
          icon={<MapIcon className="w-6 h-6" />} 
          label="Map" 
          active={activeScreen === 'map'} 
          onClick={() => onNavigate('map')} 
        />
        <MobileNavItem 
          icon={<Contact className="w-6 h-6" />} 
          label="Contacts" 
          active={activeScreen === 'contacts'} 
          onClick={() => onNavigate('contacts')} 
        />
        <div className="w-16"></div> {/* Spacer for floating SOS */}
        <MobileNavItem 
          icon={<AlertCircle className="w-6 h-6" />} 
          label="Report" 
          active={activeScreen === 'report'} 
          onClick={() => onNavigate('report')} 
        />
        <MobileNavItem 
          icon={<BookOpen className="w-6 h-6" />} 
          label="Guide" 
          active={activeScreen === 'guide'} 
          onClick={() => onNavigate('guide')} 
        />
      </nav>

      {/* Floating SOS (Mobile) */}
      <button 
        className="lg:hidden fixed bottom-24 right-6 z-[60] w-20 h-20 rounded-full bg-gradient-to-br from-primary to-primary-container text-white flex flex-col items-center justify-center sos-pulse active:scale-90 transition-transform shadow-2xl"
        onClick={() => onNavigate('report')}
      >
        <AlertCircle className="w-8 h-8" />
        <span className="text-[10px] font-black tracking-tighter uppercase mt-0.5">SOS</span>
      </button>
    </div>
  );
};

const NavItem = ({ icon, label, active, onClick }: { icon: React.ReactNode, label: string, active: boolean, onClick: () => void }) => (
  <button 
    onClick={onClick}
    className={`flex items-center gap-4 px-4 py-3 rounded-xl transition-all duration-200 ease-in-out text-sm font-medium tracking-wide uppercase ${
      active 
        ? 'text-primary font-bold border-r-4 border-primary bg-primary/5' 
        : 'text-neutral-500 hover:text-primary hover:bg-primary/5'
    }`}
  >
    {icon}
    <span>{label}</span>
  </button>
);

const MobileNavItem = ({ icon, label, active, onClick }: { icon: React.ReactNode, label: string, active: boolean, onClick: () => void }) => (
  <button 
    onClick={onClick}
    className={`flex flex-col items-center justify-center transition-all duration-150 active:scale-95 ${
      active ? 'text-primary scale-110' : 'text-neutral-400'
    }`}
  >
    {icon}
    <span className="text-[10px] font-bold uppercase tracking-widest mt-1">{label}</span>
  </button>
);
