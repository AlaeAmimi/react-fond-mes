import React, { useState } from 'react';
import Catalogue from './Catalogue.jsx';

export default function App() {
  const [catalogueVisible, setCatalogueVisible] = useState(true);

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
