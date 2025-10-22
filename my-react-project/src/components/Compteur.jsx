import React, { useState } from 'react';

const Compteur = () => {
  const [compteur, setCompteur] = useState(0);
  const incrementer = () => {
    setCompteur(compteur + 1);
  };
  const decrementer = () => {
    setCompteur(compteur - 1);
  };
  const reinitialiser = () => {
    setCompteur(0);
  };

  return (
    <div style={{ 
      textAlign: 'center', 
      padding: '20px', 
      border: '2px solid #007bff', 
      borderRadius: '10px',
      margin: '20px',
      backgroundColor: '#f8f9fa'
    }}>
      <h2>Compteur : {compteur}</h2>
      
      <div style={{ marginTop: '15px' }}>
        <button 
          onClick={decrementer}
          style={{
            margin: '0 10px',
            padding: '10px 15px',
            backgroundColor: '#dc3545',
            color: 'white',
            border: 'none',
            borderRadius: '5px',
            cursor: 'pointer'
          }}
        >
          - decrementer
        </button>
        
        <button 
          onClick={reinitialiser}
          style={{
            margin: '0 10px',
            padding: '10px 15px',
            backgroundColor: '#6c757d',
            color: 'white',
            border: 'none',
            borderRadius: '5px',
            cursor: 'pointer'
          }}
        >
          reinitialiser
        </button>
        
        <button 
          onClick={incrementer}
          style={{
            margin: '0 10px',
            padding: '10px 15px',
            backgroundColor: '#28a745',
            color: 'white',
            border: 'none',
            borderRadius: '5px',
            cursor: 'pointer'
          }}
        >
          + incrementer
        </button>
      </div>
      
      <p style={{ marginTop: '15px', color: '#666' }}>
        La valeur actuelle est : <strong>{compteur}</strong>
      </p>
    </div>
  );
};

export default Compteur;