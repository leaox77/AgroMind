import Header from './components/Header';
//import Hero from './components/Hero';
import Identity from './components/Identity';
import Services from './components/Services';
import Impact from './components/Impact';
import Footer from './components/Footer';
import Titulo from './components/Titulo';

function App() {
  return (
    <div className="min-h-screen">
      <Header />
      <Titulo />
      <Identity />
      <Services />
      <Impact />
      <Footer />
    </div>
  );
}

export default App;
