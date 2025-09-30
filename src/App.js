import { useState, useEffect } from 'react';

function App() {
  // Estado para la vista actual
  const [vistaActual, setVistaActual] = useState('bloques');
  // Estado para simular carga de datos
  const [items, setItems] = useState([]);
  const [cargando, setCargando] = useState(false);

  // Datos simulados de bloques de Minecraft
  const datosSimulados = {
    bloques: [
      { id: 1, nombre: 'Piedra', emoji: '🪨' },
      { id: 2, nombre: 'Tierra', emoji: '🟫' },
      { id: 3, nombre: 'Madera', emoji: '🪵' },
      { id: 4, nombre: 'Diamante', emoji: '💎' },
      { id: 5, nombre: 'Oro', emoji: '🟨' }
    ],
    mobs: [
      { id: 1, nombre: 'Creeper', emoji: '🧟' },
      { id: 2, nombre: 'Zombie', emoji: '🧟‍♂️' },
      { id: 3, nombre: 'Enderman', emoji: '👾' },
      { id: 4, nombre: 'Cerdo', emoji: '🐷' }
    ],
    tareas: [
      { id: 1, nombre: 'Construir casa', completada: false },
      { id: 2, nombre: 'Minar diamantes', completada: true },
      { id: 3, nombre: 'Plantar cultivos', completada: false }
    ]
  };

  // Función para marcar/desmarcar tareas
  const cambiarTarea = (idTarea) => {
    setItems(items.map(item => {
      if (item.id === idTarea) {
        return { ...item, completada: !item.completada };
      }
      return item;
    }));
  };

  // Cargar contenido cuando cambia la vista
  useEffect(() => {
    cargarContenido();
  }, [vistaActual]);

  // Simula carga de contenido dinámico
  const cargarContenido = () => {
    setCargando(true);
    // Simula tiempo de carga
    setTimeout(() => {
      setItems(datosSimulados[vistaActual] || []);
      setCargando(false);
    }, 500);
  };

  return (
    <div style={{
      minHeight: '100vh',
      backgroundColor: '#8B4513',
      fontFamily: 'Arial, sans-serif'
    }}>
      {/* ENCABEZADO */}
      <header style={{
        backgroundColor: '#654321',
        color: '#FFF',
        padding: '20px',
        textAlign: 'center',
        borderBottom: '4px solid #3d2817'
      }}>
        <h1 style={{ margin: 0, fontSize: '28px' }}>⛏️ Mi Mundo Minecraft</h1>
        <p style={{ margin: '5px 0 0 0', fontSize: '14px' }}>App Shell - PWA</p>
      </header>

      {/* MENÚ PRINCIPAL */}
      <nav style={{
        backgroundColor: '#D2691E',
        padding: '15px',
        display: 'flex',
        justifyContent: 'center',
        gap: '10px',
        borderBottom: '3px solid #8B4513'
      }}>
        <button
          onClick={() => setVistaActual('bloques')}
          style={{
            backgroundColor: vistaActual === 'bloques' ? '#4CAF50' : '#8B4513',
            color: '#FFF',
            border: 'none',
            padding: '10px 20px',
            cursor: 'pointer',
            fontSize: '16px',
            borderRadius: '4px'
          }}
        >
          🧱 Bloques
        </button>
        <button
          onClick={() => setVistaActual('mobs')}
          style={{
            backgroundColor: vistaActual === 'mobs' ? '#4CAF50' : '#8B4513',
            color: '#FFF',
            border: 'none',
            padding: '10px 20px',
            cursor: 'pointer',
            fontSize: '16px',
            borderRadius: '4px'
          }}
        >
          👾 Mobs
        </button>
        <button
          onClick={() => setVistaActual('tareas')}
          style={{
            backgroundColor: vistaActual === 'tareas' ? '#4CAF50' : '#8B4513',
            color: '#FFF',
            border: 'none',
            padding: '10px 20px',
            cursor: 'pointer',
            fontSize: '16px',
            borderRadius: '4px'
          }}
        >
          ✅ Tareas
        </button>
      </nav>

      {/* CONTENIDO DINÁMICO */}
      <main style={{
        padding: '20px',
        maxWidth: '800px',
        margin: '0 auto',
        minHeight: '400px'
      }}>
        {cargando ? (
          <div style={{ textAlign: 'center', color: '#FFF', fontSize: '20px' }}>
            ⏳ Cargando...
          </div>
        ) : (
          <div style={{
            backgroundColor: '#A0522D',
            padding: '20px',
            borderRadius: '8px',
            border: '3px solid #654321'
          }}>
            <h2 style={{ color: '#FFF', marginTop: 0 }}>
              {vistaActual === 'bloques' && '🧱 Lista de Bloques'}
              {vistaActual === 'mobs' && '👾 Criaturas'}
              {vistaActual === 'tareas' && '✅ Mis Tareas'}
            </h2>
            
            {items.length === 0 ? (
              <p style={{ color: '#FFF' }}>No hay elementos</p>
            ) : (
              <ul style={{ listStyle: 'none', padding: 0 }}>
                {items.map(item => (
                  <li
                    key={item.id}
                    onClick={() => item.completada !== undefined && cambiarTarea(item.id)}
                    style={{
                      backgroundColor: '#D2691E',
                      color: '#FFF',
                      padding: '15px',
                      marginBottom: '10px',
                      borderRadius: '4px',
                      border: '2px solid #8B4513',
                      fontSize: '18px',
                      cursor: item.completada !== undefined ? 'pointer' : 'default',
                      transition: 'background-color 0.2s'
                    }}
                    onMouseEnter={(e) => {
                      if (item.completada !== undefined) {
                        e.target.style.backgroundColor = '#CD853F';
                      }
                    }}
                    onMouseLeave={(e) => {
                      e.target.style.backgroundColor = '#D2691E';
                    }}
                  >
                    {item.emoji && <span>{item.emoji} </span>}
                    {item.nombre}
                    {item.completada !== undefined && (
                      <span style={{ marginLeft: '10px', fontSize: '20px' }}>
                        {item.completada ? '✅' : '⬜'}
                      </span>
                    )}
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}
      </main>

      {/* PIE DE PÁGINA */}
      <footer style={{
        backgroundColor: '#654321',
        color: '#FFF',
        textAlign: 'center',
        padding: '15px',
        marginTop: '20px',
        borderTop: '4px solid #3d2817'
      }}>
        <p style={{ margin: 0 }}>© 2025 Mi Mundo Minecraft - PWA</p>
        <p style={{ margin: '5px 0 0 0', fontSize: '12px' }}>
          App Shell funcional con Service Worker
        </p>
      </footer>
    </div>
  );
}

export default App;