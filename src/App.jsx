import { useState, useEffect } from 'react';
import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Cart from './components/Cart';
import AdminLogin from './components/AdminLogin';
import Home from './pages/Home';
import Auth from './pages/Auth';
import Contacto from './pages/Contacto';
import Admin from './pages/Admin';

function App() {
  const [isRocketMode, setIsRocketMode] = useState(false);
  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState(false);
  const [cart, setCart] = useState(() => {
    const stored = localStorage.getItem('carrito');
    if (stored) {
      try {
        return JSON.parse(stored);
      } catch {
        return [];
      }
    }
    return [];
  });
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [currentUser, setCurrentUser] = useState(null);
  const [isAccessibilityOpen, setIsAccessibilityOpen] = useState(false);
  const [highContrast, setHighContrast] = useState(false);
  const [fontSizeLevel, setFontSizeLevel] = useState(0);
  const [speechEnabled, setSpeechEnabled] = useState(false);
  const [speechStatus, setSpeechStatus] = useState('');

  // Sincronizar carrito con localStorage
  useEffect(() => {
    localStorage.setItem('carrito', JSON.stringify(cart));
  }, [cart]);

  // Efecto para cambiar la clase del body según el tema
  useEffect(() => {
    if (isRocketMode) {
      document.body.classList.add('modo-rocket');
    } else {
      document.body.classList.remove('modo-rocket');
    }
  }, [isRocketMode]);

  useEffect(() => {
    if (highContrast) {
      document.body.classList.add('accessibility-contrast');
    } else {
      document.body.classList.remove('accessibility-contrast');
    }
  }, [highContrast]);

  useEffect(() => {
    document.body.classList.remove('font-size-level-0', 'font-size-level-1', 'font-size-level-2');
    if (fontSizeLevel > 0) {
      document.body.classList.add(`font-size-level-${fontSizeLevel}`);
    }
  }, [fontSizeLevel]);

  const toggleRocketMode = () => setIsRocketMode(!isRocketMode);
  const toggleCart = () => setIsCartOpen(!isCartOpen);
  const toggleAccessibilityMenu = () => setIsAccessibilityOpen((prev) => !prev);
  const toggleHighContrast = () => setHighContrast((prev) => !prev);
  const increaseFontSize = () => setFontSizeLevel((prev) => Math.min(prev + 1, 2));
  const decreaseFontSize = () => setFontSizeLevel((prev) => Math.max(prev - 1, 0));
  const toggleSpeechReader = () => setSpeechEnabled((prev) => !prev);

  // Funciones de autenticación de admin
  const handleAdminLogin = () => {
    setIsAdminAuthenticated(true);
  };

  const handleAdminLogout = () => {
    setIsAdminAuthenticated(false);
  };

  const speakCard = (nombre, tipo) => {
    if (!speechEnabled || !globalThis.speechSynthesis) return;
    const text = `${nombre}. Tipo: ${tipo || 'desconocido'}.`;
    globalThis.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'es-ES';
    globalThis.speechSynthesis.speak(utterance);
    setSpeechStatus(text);
  };

  const addToCart = (nombre, precio) => {
    setCart((prevCart) => {
      // Generar ID basado en el nombre
      const id = nombre.toLowerCase().replace(/\s+/g, '-');
      
      // Buscar si el producto ya existe
      const existingProduct = prevCart.find((item) => item.id === id);

      if (existingProduct) {
        // Si existe, incrementar cantidad
        return prevCart.map((item) =>
          item.id === id ? { ...item, cantidad: (item.cantidad || 1) + 1 } : item
        );
      } else {
        // Si no existe, agregar nuevo producto
        return [...prevCart, { id, nombre, precio, cantidad: 1 }];
      }
    });
    setIsCartOpen(true); // Abre el carrito al agregar
  };

  return (
    <>
      <Navbar 
        cartCount={cart.length} 
        toggleCart={toggleCart} 
        toggleRocketMode={toggleRocketMode}
        setSearchQuery={setSearchQuery}
        currentUser={currentUser}
        setCurrentUser={setCurrentUser}
      />
      
      <Cart 
        cart={cart}
        setCart={setCart}
        isOpen={isCartOpen} 
        toggleCart={toggleCart} 
      />

      <header>
        <h1>{isRocketMode ? "Guarida Team Rocket" : "Poké Tienda Elite"}</h1>
      </header>

      <main>
        <Routes>
          <Route path="/" element={<Home addToCart={addToCart} searchQuery={searchQuery} speakCard={speakCard} speechEnabled={speechEnabled} />} />
          <Route path="/auth" element={<Auth setCurrentUser={setCurrentUser} />} />
          <Route path="/contacto" element={<Contacto />} />
          <Route path="/admin" element={
            isAdminAuthenticated ? (
              <Admin onLogout={handleAdminLogout} />
            ) : (
              <AdminLogin onLogin={handleAdminLogin} />
            )
          } />
        </Routes>
      </main>

      <Footer />

      <div className={`accessibility-widget ${isAccessibilityOpen ? 'open' : ''}`}>
        <button
          className="accessibility-toggle"
          onClick={toggleAccessibilityMenu}
          aria-expanded={isAccessibilityOpen}
          aria-label="Abrir menú de accesibilidad"
          title="Accesibilidad"
        >
          ⚙️
        </button>
        <div className="accessibility-panel" role="menu" aria-label="Opciones de accesibilidad">
          <button className="accessibility-option" onClick={toggleHighContrast}>
            {highContrast ? 'Desactivar Alto Contraste' : 'Activar Alto Contraste'}
          </button>
          <div className="accessibility-font-controls">
            <button className="accessibility-option" onClick={decreaseFontSize}>
              Disminuir Fuente
            </button>
            <button className="accessibility-option" onClick={increaseFontSize}>
              Aumentar Fuente
            </button>
          </div>
          <button className="accessibility-option" onClick={toggleSpeechReader}>
            {speechEnabled ? 'Desactivar Lector de Voz' : 'Activar Lector de Voz'}
          </button>
          {speechStatus && <div className="accessibility-status">{speechStatus}</div>}
        </div>
      </div>

      <div className="whatsapp-container">
        <img src="/images/rotomdex.png" className="rotom-helper rotom-whatsapp" alt="Rotom Ayuda" />
        <a href="https://wa.me/56912345678" className="whatsapp-btn" target="_blank" rel="noreferrer">
          <img src="https://upload.wikimedia.org/wikipedia/commons/6/6b/WhatsApp.svg" alt="WhatsApp" />
        </a>
      </div>
    </>
  );
}

export default App;