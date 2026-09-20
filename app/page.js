import BlockchainScene from '../components/BlockchainScene';
import Nav from '../components/Nav';
import Rail from '../components/Rail';
import Hero from '../components/Hero';
import About from '../components/About';
import Activities from '../components/Activities';
import Events from '../components/Events';
import Team from '../components/Team';
import Join from '../components/Join';
import Footer from '../components/Footer';

export const dynamic = 'force-dynamic';

export default function Home() {
  return (
    <>
      <BlockchainScene />
      <Nav />
      <Rail />
      <main>
        <Hero />
        <About />
        <Activities />
        <Events />
        <Team />
        <Join />
      </main>
      <Footer />
    </>
  );
}
