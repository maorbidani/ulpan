/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { AudioShowcase } from './components/AudioShowcase';
import { FloatingContact } from './components/FloatingContact';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { ServicesSection } from './components/ServicesSection';
import { WhatsAppMatcher } from './components/WhatsAppMatcher';
import { ServiceOption } from './data/studioData';
import { AudioState, audioEngine } from './utils/audioEngine';

export default function App() {
  const [audioState, setAudioState] = useState<AudioState>(() => audioEngine.getState());
  const [selectedService, setSelectedService] = useState<ServiceOption>('בת / בר מצווה');

  useEffect(() => {
    return audioEngine.subscribe(setAudioState);
  }, []);

  const scrollToMatcher = () => {
    const matcherEl = document.getElementById('matcher');
    matcherEl?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSelectServiceAndScroll = (service: ServiceOption) => {
    setSelectedService(service);
    scrollToMatcher();
  };

  return (
    <div dir="rtl" className="min-h-screen bg-[#08070C] text-[#F7F4FA]">
      <Navbar onStartMatcher={scrollToMatcher} />

      <main>
        <Hero onStartMatcher={scrollToMatcher} audioState={audioState} />
        <AudioShowcase
          audioState={audioState}
          onSelectServiceForTrack={handleSelectServiceAndScroll}
        />
        <ServicesSection onSelectService={handleSelectServiceAndScroll} />
        <WhatsAppMatcher
          selectedService={selectedService}
          onChangeService={setSelectedService}
        />
      </main>

      <Footer />
      <FloatingContact />
    </div>
  );
}
