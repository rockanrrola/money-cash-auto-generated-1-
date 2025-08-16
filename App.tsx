
import React, { useState } from 'react';

function App() {
  const [count, setCount] = useState(0);

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #000000, #1a1a1a)',
      color: '#FFD700',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '20px',
      fontFamily: 'system-ui, -apple-system, sans-serif'
    }}>
      <div style={{
        textAlign: 'center',
        maxWidth: '600px',
        background: 'rgba(255, 215, 0, 0.05)',
        padding: '3rem',
        borderRadius: '20px',
        border: `1px solid #FFD70030`,
        backdropFilter: 'blur(10px)'
      }}>
        <h1 style={{
          fontSize: '3rem',
          fontWeight: 'bold',
          marginBottom: '1rem',
          background: `linear-gradient(135deg, #FFD700, #FFE55C)`,
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent'
        }}>
          MONEY CASH
        </h1>
        <p style={{
          fontSize: '1.2rem',
          opacity: 0.9,
          marginBottom: '2rem'
        }}>
          GANA DINERO 
        </p>
        
        <div style={{
          background: `linear-gradient(135deg, #FFD70015, #FFD70005)`,
          border: `1px solid #FFD70040`,
          borderRadius: '16px',
          padding: '2rem',
          marginBottom: '2rem'
        }}>
          <h2 style={{ fontSize: '2rem', marginBottom: '1rem' }}>
            Contador: {count}
          </h2>
          <button
            onClick={() => setCount(count + 1)}
            style={{
              background: `linear-gradient(135deg, #FFD700, #FFE55C)`,
              color: '#000000',
              border: 'none',
              padding: '12px 24px',
              borderRadius: '8px',
              fontSize: '1.1rem',
              fontWeight: 'bold',
              cursor: 'pointer',
              transition: 'transform 0.2s',
              marginRight: '10px'
            }}
            onMouseOver={(e) => e.currentTarget.style.transform = 'scale(1.05)'}
            onMouseOut={(e) => e.currentTarget.style.transform = 'scale(1)'}
          >
            Incrementar
          </button>
          <button
            onClick={() => setCount(0)}
            style={{
              background: 'transparent',
              color: '#FFD700',
              border: `2px solid #FFD700`,
              padding: '10px 22px',
              borderRadius: '8px',
              fontSize: '1.1rem',
              fontWeight: 'bold',
              cursor: 'pointer',
              transition: 'all 0.2s'
            }}
            onMouseOver={(e) => {
              e.currentTarget.style.background = '#FFD700';
              e.currentTarget.style.color = '#000000';
            }}
            onMouseOut={(e) => {
              e.currentTarget.style.background = 'transparent';
              e.currentTarget.style.color = '#FFD700';
            }}
          >
            Reset
          </button>
        </div>
        
        <div style={{
          background: 'rgba(255, 215, 0, 0.1)',
          border: `1px solid #FFD70030`,
          borderRadius: '12px',
          padding: '1rem'
        }}>
          <p style={{ margin: 0, fontSize: '0.9rem' }}>
            ®2025 IA GENTS GENIUS™ - Auto Generated Premium App
          </p>
        </div>
      </div>
    </div>
  );
}

export default App;
