import React from 'react';
import { 
  Smartphone, 
  Search, 
  Touchpad, 
  Apple, 
  Play,
  HelpCircle
} from 'lucide-react';

export const GuideScreen: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-6 md:px-12 py-12">
      {/* Hero Section */}
      <section className="mb-24 text-center md:text-left">
        <h1 className="text-5xl md:text-7xl font-black text-on-surface tracking-tighter leading-none mb-8">
          Ready When You <br />
          <span className="text-primary">Need Us Most</span>
        </h1>
        <p className="text-xl text-neutral-600 max-w-2xl leading-relaxed">
          RoadSoS transforms your smartphone into a lifesaver. Designed for high-stress moments, we provide the fastest path to professional help.
        </p>
      </section>

      {/* 3-Step Guide */}
      <section className="grid grid-cols-1 md:grid-cols-12 gap-8 mb-32">
        <GuideCard 
          step="1" 
          title="Open RoadSoS" 
          description="The app instantly detects your precise GPS coordinates, even in low-signal areas." 
          icon={<Smartphone className="w-10 h-10" />}
          color="bg-primary-fixed text-primary"
          className="md:col-span-4"
        />
        <GuideCard 
          step="2" 
          title="Find Services" 
          description="Quickly filter through Ambulance, Police, or specialized Rescue teams nearby." 
          icon={<Search className="w-10 h-10" />}
          color="bg-secondary-fixed text-secondary"
          className="md:col-span-4 md:mt-12"
        />
        <GuideCard 
          step="3" 
          title="Get Help" 
          description="One-tap call activation or real-time navigation routes to the nearest emergency facility." 
          icon={<Touchpad className="w-10 h-10" />}
          color="bg-tertiary-fixed text-tertiary"
          className="md:col-span-4"
        />
      </section>

      {/* FAQ Section */}
      <section className="mb-32">
        <div className="flex flex-col md:flex-row gap-16">
          <div className="md:w-1/3">
            <h2 className="text-3xl font-black uppercase tracking-tight text-primary mb-4">Common Questions</h2>
            <p className="text-neutral-500 font-medium">Everything you need to know about the RoadSoS emergency ecosystem.</p>
          </div>
          <div className="md:w-2/3 space-y-8">
            <FAQItem 
              question="Does it work without data?" 
              answer="RoadSoS uses SMS-based location relaying for emergency contacts if cellular data is unavailable, ensuring your signal gets through." 
            />
            <FAQItem 
              question="Who receives my location?" 
              answer="Only authorized emergency dispatchers and the trusted contacts you’ve pre-selected in your 'Contacts' tab." 
            />
            <FAQItem 
              question="Is it free to use?" 
              answer="The core SOS features and directory are always free. We believe safety shouldn't have a paywall." 
            />
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-on-background text-white rounded-[2rem] p-12 md:p-20 text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-transparent pointer-events-none"></div>
        <h2 className="text-4xl md:text-6xl font-black mb-8 relative z-10">Seconds Matter. <br />Be Prepared.</h2>
        <div className="flex flex-col md:flex-row gap-6 justify-center items-center relative z-10">
          <button className="flex items-center gap-4 bg-white text-on-background px-8 py-4 rounded-xl font-bold hover:bg-neutral-100 transition-colors w-full md:w-auto">
            <Apple className="w-8 h-8" />
            <div className="text-left">
              <div className="text-[10px] uppercase font-bold opacity-60">Download on the</div>
              <div className="text-lg leading-none">App Store</div>
            </div>
          </button>
          <button className="flex items-center gap-4 bg-white/10 text-white border border-white/20 px-8 py-4 rounded-xl font-bold hover:bg-white/20 transition-colors w-full md:w-auto backdrop-blur-md">
            <Play className="w-8 h-8 fill-white" />
            <div className="text-left">
              <div className="text-[10px] uppercase font-bold opacity-60">Get it on</div>
              <div className="text-lg leading-none">Google Play</div>
            </div>
          </button>
        </div>
      </section>
    </div>
  );
};

const GuideCard = ({ step, title, description, icon, color, className = "" }: { step: string, title: string, description: string, icon: React.ReactNode, color: string, className?: string }) => (
  <div className={`bg-surface-container-lowest p-10 rounded-xl shadow-sm flex flex-col justify-between min-h-[320px] ${className}`}>
    <div className={`w-16 h-16 rounded-full flex items-center justify-center mb-6 ${color}`}>
      {icon}
    </div>
    <div>
      <h3 className="text-2xl font-bold mb-4">{step}. {title}</h3>
      <p className="text-neutral-600 leading-snug">{description}</p>
    </div>
  </div>
);

const FAQItem = ({ question, answer }: { question: string, answer: string }) => (
  <div className="bg-surface-container-low p-8 rounded-xl">
    <h4 className="text-xl font-bold mb-3">{question}</h4>
    <p className="text-neutral-600">{answer}</p>
  </div>
);
