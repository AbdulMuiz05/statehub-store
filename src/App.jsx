import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProductList from './components/ProductList';
import Cart from './components/Cart';
import Notification from './components/Notification';
import Footer from './components/Footer';
import './App.css';

function App() {
  return (
    <div className="app-shell">
      <Navbar />
      <main>
        <Hero />
        <ProductList />
        <Cart />
      </main>
      <Footer />
      {/* Notification reads/writes Context state, not Redux state. */}
      <Notification />
    </div>
  );
}

export default App;
