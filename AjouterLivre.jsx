import React, { useState } from "react";

function AjouterLivre({ ajouterLivre }) {
  const [form, setForm] = useState({
    title: "",
    author: "",
    publicationYear: "",
    genre: "",
    rating: "",
    price: "",
    img: ""
  });

  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm({...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // VALIDATION
    if (
      !form.title || !form.author || !form.publicationYear ||
      !form.genre || !form.rating || !form.price
    ) {
      return setError("Tous les champs sont obligatoires !");
    }

    if (form.publicationYear < 1500) {
      return setError("L'année doit être > 1500 !");
    }

    if (form.rating < 1 || form.rating > 5) {
      return setError("La note doit être entre 1 et 5 !");
    }

    // AJOUT
    ajouterLivre(form);

    setError("");
    setForm({
      title: "",
      author: "",
      publicationYear: "",
      genre: "",
      rating: "",
      price: "",
      img: ""
    });
  };

  return (
    <form onSubmit={handleSubmit} className="ajouter-livre">

      {error && <p style={{ color: "red" }}>{error}</p>}

      <input type="text" name="title" placeholder="Titre" value={form.title} onChange={handleChange} />
      <input type="text" name="author" placeholder="Auteur" value={form.author} onChange={handleChange} />
      <input type="number" name="publicationYear" placeholder="Année" value={form.publicationYear} onChange={handleChange} />
      <input type="number" name="rating" placeholder="Note (1-5)" value={form.rating} onChange={handleChange} />
      <input type="number" name="price" placeholder="Prix" value={form.price} onChange={handleChange} />

      <select name="genre" value={form.genre} onChange={handleChange}>
        <option value="">-- Genre --</option>
        <option value="Classic">Classic</option>
        <option value="Dystopian">Dystopian</option>
        <option value="Romance">Romance</option>
        <option value="Adventure">Adventure</option>
        <option value="Philosophical Fiction">Philosophical Fiction</option>
      </select>

      <input type="text" name="img" placeholder="URL de l'image" value={form.img} onChange={handleChange} />

      <button type="submit">Ajouter</button>
      <button type="reset" onClick={() => setForm({
        title: "",
        author: "",
        publicationYear: "",
        genre: "",
        rating: "",
        price: "",
        img: ""
      })}>
        Réinitialiser
      </button>
    </form>
  );
}

export default AjouterLivre;
