import React, { useState, useEffect } from 'react';
import Catalogue from './Catalogue.jsx';

export default function App() {
  const [catalogueVisible, setCatalogueVisible] = useState(true);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    try {
      async function getMaterials() {
        const data = await fetch('/materiels.json')
        const materials = await data.json();
        console.log(materials)
      }
      getMaterials();
    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false)
    }
  }, [])

  return (
    <main>
      <h1>Catalogue de matériel</h1>
      <button type="button" onClick={() => setCatalogueVisible(visible => !visible)}>
        {catalogueVisible ? 'Masquer le catalogue' : 'Afficher le catalogue'}
      </button>
      {catalogueVisible && <Catalogue />}
    </main>
  );
}
