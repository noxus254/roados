import { useState } from 'react';
import { Layout } from './components/Layout';
import { HomeScreen } from './components/HomeScreen';
import { MapScreen } from './components/MapScreen';
import { ContactsScreen } from './components/ContactsScreen';
import { ReportScreen } from './components/ReportScreen';
import { GuideScreen } from './components/GuideScreen';
import { Screen } from './types';
import { AnimatePresence, motion } from 'motion/react';

export default function App() {
  const [activeScreen, setActiveScreen] = useState<Screen>('home');

  const renderScreen = () => {
    switch (activeScreen) {
      case 'home':
        return <HomeScreen onNavigate={setActiveScreen} />;
      case 'map':
        return <MapScreen />;
      case 'contacts':
        return <ContactsScreen />;
      case 'report':
        return <ReportScreen />;
      case 'guide':
        return <GuideScreen />;
      default:
        return <HomeScreen onNavigate={setActiveScreen} />;
    }
  };

  return (
    <Layout activeScreen={activeScreen} onNavigate={setActiveScreen}>
      <AnimatePresence mode="wait">
        <motion.div
          key={activeScreen}
          initial={{ opacity: 0, x: 10 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -10 }}
          transition={{ duration: 0.2, ease: "easeInOut" }}
        >
          {renderScreen()}
        </motion.div>
      </AnimatePresence>
    </Layout>
  );
}
