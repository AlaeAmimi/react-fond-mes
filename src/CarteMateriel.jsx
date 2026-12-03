import React from 'react';
export default function MaterielCard({materiel}){
    return(
        <>
        <h1>{materiel.nom}</h1>
        <h2>{materiel.categorie}</h2>
        </>
    )
}
