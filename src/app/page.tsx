import Nav from '@/components/Nav';
import { Hero, Work, Projects, Toolkit, Contact, Footer } from '@/components/Sections';

export default function Home() {
  return (
    <div className="shell">
      <Nav />
      <main>
        <Hero />
        <Work />
        <Projects />
        <Toolkit />
        <Contact />
        <Footer />
      </main>
    </div>
  );
}
