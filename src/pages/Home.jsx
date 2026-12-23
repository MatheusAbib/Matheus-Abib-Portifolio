import { flushSync } from 'react-dom';
import Flow from '../components/Flow';
import React, { useState } from 'react';
import Header from '../components/Header';
import Certificates from '../components/Certificados';
import HardSkills from '../components/Hard-skills';
import Portfolio from '../components/Projetos';
import ContactForm from '../components/Contato';
import Footer from '../components/Footer';
import SobreMim from '../components/Sobre-mim';
import Tragetoria from '../components/Tragetoria';
import Inicio, { Numbers } from '../components/Inicio';
import Publicacao from '../components/Publicacao';



const Home = () => {
  const [dark,setDark]=useState(()=>document.documentElement.dataset.theme==='dark');
  const theme={dark,toggle:(event)=>{
    const name=dark?'light':'dark';
    const root=document.documentElement;
    const change=()=>{
      root.dataset.theme=name;
      flushSync(()=>setDark(name==='dark'));
      try { localStorage.setItem('abib-color',name); } catch {}
    };
    if (!document.startViewTransition || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      change();
      return;
    }
    const box=event.currentTarget.getBoundingClientRect();
    root.style.setProperty('--wave-x',(box.left+box.width/2)+'px');
    root.style.setProperty('--wave-y',(box.top+box.height/2)+'px');
    document.startViewTransition(change);
  }};
  const [showCertificates, setShowCertificates] = useState(false);
  const openCertificates = () => setShowCertificates(true);
  return (
    <>
      <Header theme={theme} onCertificates={openCertificates} />
      <Flow />
      <main>
        <Inicio theme={theme} />
        <SobreMim />
        <Portfolio />
        <Numbers />
        <Tragetoria onCertificates={openCertificates} />
        <HardSkills />
        <Publicacao />
        <ContactForm />
      </main>
      <Footer />
      {showCertificates && <Certificates onClose={() => setShowCertificates(false)} />}
    </>
  );
};

export default Home;

