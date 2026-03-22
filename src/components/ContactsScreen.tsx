import React from 'react';
import { 
  Phone, 
  Shield, 
  Ambulance, 
  UserPlus, 
  PhoneForwarded,
  AlertCircle
} from 'lucide-react';
import { Contact } from '../types';

const CONTACTS: Contact[] = [
  {
    id: '1',
    name: 'Sarah Johnson',
    relation: 'Wife',
    phone: '(555) 012-3456',
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBFNmfOWL-0R8Dfjw3lP4kcEnVZ8ojLNV3cvA9r99sr-RzQ0mYxdHMN4HUi8S5kemprDl6KGh3dpAyEXjv-baWbMRQnYYxTBFs2VPzv65-xTSv_my5wt6x9kYdOzi0Pdxr4C07j5EMvYviVlqHIEpL2a6Yby5wr_iPRBPBOg381ks8nQS2GUnofskh6kdOegbv-T2z_8_0Sj2Ox1xdKuwxFl6uWH46YjdrdHzfAmaLEt5RyvN5zzdo4d-h6vixOr2PIAbcW9mB_dv0'
  },
  {
    id: '2',
    name: 'Robert Miller',
    relation: 'Brother',
    phone: '(555) 987-6543',
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBUC5LEcMII66GqXtivAqVEo35q2Zf1R6uaCqYf_T_QAARJUm08vV_kR7CTR5caJlb1rpL7x8qkZ2JIZWY6SsOsbm9XeA8GAU-z0M2CkSIm8ohu7pmdIHNumYwYmALbbabvI1tT3fVPg31TMUwFFmYtiYUkJa3Y-BQJqML2S4qP6_umaI-RTmpa2rKATIXivuY6UWh0D4PRw4flf9M-drMKHBwVEOL4Lhm6cjHsZq92wowkz0YIiAyBo0lQUMmxl4pArf4CDt6BwHQ'
  }
];

export const ContactsScreen: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-6 lg:px-12 py-12">
      <section className="mb-12">
        <h1 className="text-[3.5rem] font-black leading-tight tracking-tighter text-on-surface mb-2 uppercase">CONTACTS</h1>
        <p className="text-xl text-on-surface-variant max-w-xl">Immediate access to critical emergency services and your trusted personal safety network.</p>
      </section>

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-8">
        {/* Global Support */}
        <div className="xl:col-span-7 space-y-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-on-surface-variant">Global Support</h2>
            <span className="px-3 py-1 bg-tertiary-container text-on-tertiary-container rounded-full text-[10px] font-bold">VERIFIED LOCAL</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Primary Emergency */}
            <div className="md:col-span-2 bg-surface-container-lowest p-8 rounded-[1.5rem] flex items-center justify-between group cursor-pointer hover:bg-neutral-50 transition-all duration-300">
              <div className="flex items-center gap-6">
                <div className="h-20 w-20 rounded-full bg-primary-fixed flex items-center justify-center">
                  <AlertCircle className="w-10 h-10 text-primary fill-primary/20" />
                </div>
                <div>
                  <h3 className="text-3xl font-black text-on-surface">911</h3>
                  <p className="text-on-surface-variant font-medium">Universal Emergency</p>
                </div>
              </div>
              <button className="h-16 w-16 bg-primary text-white rounded-full flex items-center justify-center hover:scale-105 active:scale-95 transition-transform shadow-lg shadow-primary/30">
                <Phone className="w-8 h-8" />
              </button>
            </div>

            {/* Secondary Options */}
            <SupportCard 
              icon={<Shield className="w-7 h-7 text-secondary" />} 
              title="Police" 
              subtitle="Direct Line" 
              color="bg-secondary-fixed" 
              btnColor="bg-secondary" 
            />
            <SupportCard 
              icon={<Ambulance className="w-7 h-7 text-tertiary" />} 
              title="Medical" 
              subtitle="Ambulance" 
              color="bg-tertiary-fixed" 
              btnColor="bg-tertiary" 
            />
          </div>
        </div>

        {/* Personal Contacts */}
        <div className="xl:col-span-5 space-y-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-on-surface-variant">Trusted Circle</h2>
            <button className="text-[10px] font-bold text-primary tracking-widest uppercase hover:underline">Edit List</button>
          </div>

          <div className="bg-white rounded-[1.5rem] p-6 space-y-4 shadow-sm">
            {CONTACTS.map(contact => (
              <div key={contact.id} className="flex items-center justify-between p-4 rounded-xl hover:bg-surface-container-low transition-colors group cursor-pointer">
                <div className="flex items-center gap-4">
                  <div className="h-12 w-12 rounded-full overflow-hidden bg-surface-container-high border border-neutral-100">
                    <img src={contact.avatar} alt={contact.name} className="w-full h-full object-cover" />
                  </div>
                  <div>
                    <h4 className="font-bold text-on-surface">{contact.name}</h4>
                    <p className="text-sm text-on-surface-variant">{contact.relation} • <span className="text-[10px] font-mono tracking-tighter">{contact.phone}</span></p>
                  </div>
                </div>
                <button className="h-10 w-10 flex items-center justify-center rounded-full text-on-surface-variant hover:text-primary transition-colors">
                  <PhoneForwarded className="w-5 h-5" />
                </button>
              </div>
            ))}

            <button className="w-full mt-4 flex flex-col items-center justify-center py-8 border-2 border-dashed border-outline-variant/30 rounded-xl hover:bg-surface-container-low hover:border-primary/30 transition-all group">
              <UserPlus className="w-8 h-8 text-neutral-400 mb-2 group-hover:text-primary transition-colors" />
              <span className="text-xs font-bold uppercase tracking-widest text-on-surface-variant group-hover:text-on-surface">Add Trusted Contact</span>
            </button>
          </div>

          {/* Roadside Support */}
          <div className="bg-secondary-fixed/30 p-6 rounded-[1.5rem]">
            <h3 className="font-black text-on-secondary-fixed mb-1 uppercase tracking-tight">Towing & Roadside</h3>
            <p className="text-sm text-on-secondary-fixed-variant mb-4">Coverage active through AAA #9928374</p>
            <button className="w-full py-3 bg-secondary text-white rounded-xl font-bold text-sm uppercase tracking-widest hover:bg-on-secondary-fixed-variant transition-colors shadow-md">
              Call Roadside Support
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

const SupportCard = ({ icon, title, subtitle, color, btnColor }: { icon: React.ReactNode, title: string, subtitle: string, color: string, btnColor: string }) => (
  <div className="bg-surface-container-lowest p-6 rounded-[1.5rem] flex items-center justify-between hover:bg-neutral-50 transition-all duration-300">
    <div className="flex items-center gap-4">
      <div className={`h-14 w-14 rounded-full flex items-center justify-center ${color}`}>
        {icon}
      </div>
      <div>
        <h3 className="text-xl font-bold text-on-surface">{title}</h3>
        <p className="text-xs text-on-surface-variant font-bold uppercase tracking-wider">{subtitle}</p>
      </div>
    </div>
    <button className={`h-12 w-12 text-white rounded-full flex items-center justify-center hover:scale-105 active:scale-95 transition-transform shadow-md ${btnColor}`}>
      <Phone className="w-6 h-6" />
    </button>
  </div>
);
