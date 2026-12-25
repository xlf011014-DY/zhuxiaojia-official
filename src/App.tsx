import { SiteHeader } from './components/SiteHeader';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { IpManual } from './components/IpManual';
import { Experience } from './components/Experience';
import { BrandFilm } from './components/BrandFilm';
import { Collection } from './components/Collection';
import { StoreGallery } from './components/StoreGallery';
import { News } from './components/News';
import { Contact } from './components/Contact';
import { SiteFooter } from './components/SiteFooter';

export default function App() {
  return (
    <>
      <a className="skip-link" href="#main-content">
        跳到主要内容
      </a>
      <div id="scroll-sentinel" aria-hidden="true" />
      <SiteHeader />
      <main id="main-content" tabIndex={-1}>
        <Hero />
        <About />
        <IpManual />
        <Experience />
        <BrandFilm />
        <Collection />
        <StoreGallery />
        <News />
        <Contact />
      </main>
      <SiteFooter />
    </>
  );
}
