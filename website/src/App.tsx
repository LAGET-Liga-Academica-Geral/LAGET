import { Footer, Header } from '@/components/layout';
import { Hero, Nuclei, Partners, Projects, Recruitment, Summit } from '@/components/sections';
import { navigation } from '@/data/content';

/** Ordem das seções da página. Para reordenar ou remover uma seção, altere aqui. */
export default function App() {
  return (
    <>
      <a href="#conteudo" className="skip-link">
        {navigation.skipToContent}
      </a>
      <Header />
      <main id="conteudo">
        <Hero />
        <Nuclei />
        <Projects />
        <Partners />
        <Summit />
        <Recruitment />
      </main>
      <Footer />
    </>
  );
}
