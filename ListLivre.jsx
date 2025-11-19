import React, { useState } from "react";
import Livre from "./Livre";
import AjouterLivre from "./AjouterLivre";

function ListLivre({ livres }) {

  // ----- STATE -----
  const [allLivres, setAllLivres] = useState(livres); // tous les livres
  const [genreFilter, setGenreFilter] = useState("all");
  const [sortType, setSortType] = useState("");
  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [showForm, setShowForm] = useState(false);

  const livresParPage = 5;


  // ----- FILTRAGE -----
  const filtered = allLivres.filter(livre => {
    return (
      (genreFilter === "all" || livre.genre === genreFilter) &&
      livre.title.toLowerCase().includes(search.toLowerCase())
    );
  });

  // ----- TRI -----
  const sorted = [...filtered].sort((a, b) => {
    if (sortType === "yearAsc") return a.publicationYear - b.publicationYear;
    if (sortType === "yearDesc") return b.publicationYear - a.publicationYear;
    if (sortType === "ratingAsc") return a.rating - b.rating;
    if (sortType === "ratingDesc") return b.rating - a.rating;
    return 0;
  });

  // ----- PAGINATION -----
  const indexLast = currentPage * livresParPage;
  const indexFirst = indexLast - livresParPage;
  const displayed = sorted.slice(indexFirst, indexLast);

  const totalPages = Math.ceil(sorted.length / livresParPage);


  // ----- AJOUT LIVRE -----
  const ajouterLivre = (nouveauLivre) => {
    setAllLivres([...allLivres, nouveauLivre]);
  };


  return (
    <div className="list-livre">

      <h2>Liste des livres (avec filtre, tri, recherche, pagination)</h2>

      {/* ---- BOUTON AJOUT ---- */}
      <button onClick={() => setShowForm(!showForm)}>
        {showForm ? "Cacher le formulaire" : "Ajouter un livre"}
      </button>

      {showForm && <AjouterLivre ajouterLivre={ajouterLivre} />}

      <br/><br/>

      {/* ---- BARRE DE RECHERCHE ---- */}
      <input
        type="text"
        placeholder="Rechercher par titre..."
        value={search}
        onChange={(e) => {
          setSearch(e.target.value);
          setCurrentPage(1);
        }}
      />

      {/* ---- FILTRE GENRE ---- */}
      <select
        value={genreFilter}
        onChange={(e) => {
          setGenreFilter(e.target.value);
          setCurrentPage(1);
        }}
      >
        <option value="all">Tous les genres</option>
        <option value="Classic">Classic</option>
        <option value="Dystopian">Dystopian</option>
        <option value="Romance">Romance</option>
        <option value="Adventure">Adventure</option>
        <option value="Philosophical Fiction">Philosophical Fiction</option>
      </select>

      {/* ---- TRI ---- */}
      <select
        value={sortType}
        onChange={(e) => setSortType(e.target.value)}
      >
        <option value="">Pas de tri</option>
        <option value="yearAsc">Année ↑</option>
        <option value="yearDesc">Année ↓</option>
        <option value="ratingAsc">Note ↑</option>
        <option value="ratingDesc">Note ↓</option>
      </select>

      <div className="livre-list">
        {displayed.map((livre, index) => (
          <Livre key={index} livre={livre} />
        ))}
      </div>

      {/* ---- PAGINATION ---- */}
      <div className="pagination">
        <button
          disabled={currentPage === 1}
          onClick={() => setCurrentPage(currentPage - 1)}
        >
          Précédent
        </button>

        <span> Page {currentPage} / {totalPages} </span>

        <button
          disabled={currentPage === totalPages}
          onClick={() => setCurrentPage(currentPage + 1)}
        >
          Suivant
        </button>
      </div>

    </div>
  );
}

export default ListLivre;
