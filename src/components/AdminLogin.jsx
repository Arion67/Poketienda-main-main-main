import { useState } from 'react';

function AdminLogin({ onLogin }) {
  const [form, setForm] = useState({ usuario: '', password: '' });
  const [error, setError] = useState('');

  const handleChange = (e) => {
    const { id, value } = e.target;
    setForm({ ...form, [id]: value });
    setError(''); // Limpiar error al escribir
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Validación estricta: ambos campos deben ser exactamente "admin123"
    if (form.usuario.trim() === 'admin123' && form.password.trim() === 'admin123') {
      setForm({ usuario: '', password: '' });
      setError('');
      onLogin();
    } else {
      setError('❌ Usuario o contraseña incorrectos. Intenta de nuevo.');
    }
  };

  return (
    <section className="banner-color">
      <h2>Acceso Restringido</h2>
      <div className="super-oferta-card" style={{ maxWidth: '400px', margin: '40px auto', padding: '30px', border: '3px solid #EE1515' }}>
        <h3 style={{ color: '#1A237E', marginBottom: '20px' }}>Login de Administrador</h3>
        
        <form onSubmit={handleSubmit}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '15px', textAlign: 'left' }}>
            
            <div>
              <label htmlFor="usuario" style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold', color: '#333' }}>
                Usuario:
              </label>
              <input
                type="text"
                id="usuario"
                value={form.usuario}
                onChange={handleChange}
                className="btn-comprar"
                placeholder="Ingresa tu usuario"
                style={{ background: 'white', textAlign: 'left', cursor: 'text' }}
                required
              />
            </div>

            <div>
              <label htmlFor="password" style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold', color: '#333' }}>
                Contraseña:
              </label>
              <input
                type="password"
                id="password"
                value={form.password}
                onChange={handleChange}
                className="btn-comprar"
                placeholder="Ingresa tu contraseña"
                style={{ background: 'white', textAlign: 'left', cursor: 'text' }}
                required
              />
            </div>

            {error && (
              <div style={{ 
                background: '#ffebee', 
                color: '#c62828', 
                padding: '10px', 
                borderRadius: '6px', 
                textAlign: 'center',
                fontWeight: 'bold',
                marginTop: '10px'
              }}>
                {error}
              </div>
            )}

            <button
              type="submit"
              className="btn-comprar"
              style={{ background: '#1A237E', color: 'white', marginTop: '10px', fontWeight: 'bold' }}
            >
              INGRESAR AL PANEL
            </button>
          </div>
        </form>

        <p style={{ marginTop: '15px', fontSize: '0.9em', color: '#666' }}>
          Solo administradores pueden acceder a esta sección.
        </p>
      </div>
    </section>
  );
}

export default AdminLogin;
