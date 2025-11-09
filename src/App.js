import './index.css';
import { Routes, Route, Link } from 'react-router-dom';
import Header from './components/Header';
import Hero from './components/Hero';
import Featured from './components/Featured';
import Footer from './components/Footer';
import Discover from './pages/Discover.jsx';
import DriveTest from './pages/DriveTest.jsx';
import Vip from './pages/Vip.jsx';


function Home() {
  return (
    <>
      <Header />
      <main className="container">
        <Hero />
        <h2 className="section-head">Novedades destacadas</h2>
        <Featured />
      </main>
      <Footer />
    </>
  );
}

export default function App() {
  return (
    <>
      {/* Si tu Header usa <a>, lo podemos migrar a <Link> luego */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/descubrir" element={<Discover />} />
        <Route path="/drive-test" element={<DriveTest />} />
        <Route path="/vip" element={<Vip />} />  
      </Routes>
    </>
  );
}
