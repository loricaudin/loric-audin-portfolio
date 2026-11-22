import './App.scss'
import Accueil from './accueil/Accueil'
import Presentation from './presentation/Presentation'
import Parcours from './parcours/Parcours'
import Competences from './competences/Competences'
import Technologies from './technologies/Technologies'
import Projets from './projets/Projets'
import Contact from './contact/Contact'
import Decorations from './decors/Decorations'
import Header from "./Header"
import Footer from "./Footer"
import { useEffect } from 'react';

function estAppareilPerformant() {
  try {
    if (
      navigator.hardwareConcurrency >= 8 &&
      (navigator.deviceMemory == undefined || navigator.deviceMemory >= 8)
    ) {
      return true;
    }
  } catch (e) {
    console.log(`Erreur de mesure des performances : ${e}`)
  }
  return false;
}

function App() {

  

  useEffect(() => {
    const classes = [];

    if (window.matchMedia("(prefers-color-scheme: dark)").matches == true) {
      classes.push("sombre");
    }


    if (estAppareilPerformant()) {
      classes.push("anime");
    }

    document.body.className = classes.join(" ");
  }, []);

  return (
    <>
      <Header />
      <main>
        <Accueil />
        <Presentation />
        <Parcours />
        <Competences />
        <Technologies />
        <Projets />
        <Contact />
      </main>
      <Footer />

      <Decorations />
    </>
  )
}

export default App;
