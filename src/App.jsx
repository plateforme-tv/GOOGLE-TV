
import React, { useState } from "react";

export default function App() {
  const [page, setPage] = useState("Accueil");

  const menu = ["Accueil", "Vidéos", "Favoris", "Connexion"];

  return (
    <div className="app">
      <header className="header">
        <h1>GOOGLE<span>-TV</span></h1>
        <nav>
          {menu.map(item => (
            <button
              key={item}
              onClick={() => setPage(item)}
              className={page === item ? "active" : ""}
            >
              {item}
            </button>
          ))}
        </nav>
      </header>

      <main>
        <section className="hero">
          <p className="tag">BIENVENUE SUR GOOGLE-TV</p>
          <h2>Le divertissement<br />à portée de clic.</h2>
          <p>Découvrez des vidéos et profitez de votre espace personnel.</p>
          <button className="primary" onClick={() => setPage("Vidéos")}>
            Découvrir les vidéos
          </button>
        </section>

        <section className="content">
          <h2>{page}</h2>
          {page === "Accueil" && (
            <p>Bienvenue sur votre nouvelle plateforme vidéo.</p>
          )}
          {page === "Vidéos" && (
            <p>Notre catalogue vidéo sera bientôt disponible.</p>
          )}
          {page === "Favoris" && (
            <p>Vos vidéos favorites apparaîtront ici.</p>
          )}
          {page === "Connexion" && (
            <p>L'espace de connexion sera bientôt disponible.</p>
          )}
        </section>
      </main>

      <footer>© 2026 GOOGLE-TV — Tous droits réservés.</footer>
    </div>
  );
}
