import React, { useState } from 'react';
import Header from '../components/Header';
import Certificates from '../components/Certificados';
import HardSkills from '../components/Hard-skills';
import Portfolio from '../components/Projetos';
import ContactForm from '../components/Contato';
import Footer from '../components/Footer';
import SobreMim from '../components/Sobre-mim';
import Tragetoria from '../components/Tragetoria';
import Inicio from '../components/Inicio';
import Publicacao from '../components/Publicacao';

const Home = () => {
  const [showCertificates, setShowCertificates] = useState(false);
  const openCertificates = () => setShowCertificates(true);
  return (
    <>
      <Header />
      <main>
        <Inicio />
        <SobreMim />
        <Portfolio />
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
