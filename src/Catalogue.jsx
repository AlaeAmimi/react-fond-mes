import React, {useEffect, useState} from 'react';
import MaterielCard from './CarteMateriel';

const source = '/materiels.json';

export default function Catalogue() {
  // À compléter : chargement des données, recherche et affichage des cartes.
  const [error, setError] = useState(""); 
  const [loading, setLoading] = useState(true)
  const [materials, setMaterials] = useState([]);
  const [search, setSearch] = useState("");
  
    useEffect(() => {
    async function getMaterials() {
      try {
        const response = await fetch(source);
        const fetchedMaterials = await response.json();
        setMaterials(fetchedMaterials);
      } catch (error) {
        setError(error.message);
      } finally {
        setLoading(false);
      }
    }

    getMaterials();
  }, []);

  let filtredMateriels = materials.filter(m => m.nom.toLowerCase().includes(search.toLowerCase()))

  return (
    <section aria-label="Catalogue">
      <input type="text" value={search} onChange={(e) => setSearch(e.target.value)} />
      {/* <p>Catalogue à compléter. Source fournie · {source}</p> */}
      <ul>
        {filtredMateriels.map(m => (
          <li key={m.id}>
            <MaterielCard materiel={m} />
          </li>
        ))}
      </ul>
    </section>
  );
}
