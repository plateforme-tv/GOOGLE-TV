
import React, { useEffect, useState } from "react";
import { supabase } from "./supabase";
import Auth from "./Auth";

export default function App() {
  const [page, setPage] = useState("Accueil");
  const [session, setSession] = useState(null);
  const [videos, setVideos] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session);
    });

    const { data: listener } =
      supabase.auth.onAuthStateChange((_event, session) => {
        setSession(session);
      });

    return () => listener.subscription.unsubscribe();
  }, []);

  useEffect(() => {
    if (page !== "Vidéos") return;

    async function loadVideos() {
      setLoading(true);
      const { data, error } = await supabase
        .from("videos")
        .select("id,title,description,thumbnail_url,video_url")
        .eq("is_published", true)
        .order("created_at", { ascending: false });

      if (!error) setVideos(data || []);
      setLoading(false);
    }

    loadVideos();
  }, [page]);

  async function logout() {
    await supabase.auth.signOut();
    setPage("Accueil");
  }

  return (
    <div className="app">
      <header className="header">
        <h1>GOOGLE<span>-TV</span></h1>
        <nav>
          {["Accueil", "Vidéos", "Favoris"].map(item => (
            <button
              key={item}
              onClick={() => setPage(item)}
              className={page === item ? "active" : ""}
            >
              {item}
            </button>
          ))}

          <button onClick={() => setPage("Compte")}>
            {session ? "Mon compte" : "Connexion"}
          </button>
        </nav>
      </header>

      <main>
        {page === "Accueil" && (
          <section className="hero">
            <p className="tag">BIENVENUE SUR GOOGLE-TV</p>
            <h2>Le divertissement<br />à portée de clic.</h2>
            <p>Découvrez notre catalogue de vidéos.</p>
            <button className="primary"
              onClick={() => setPage("Vidéos")}>
              Découvrir les vidéos
            </button>
          </section>
        )}

        {page === "Vidéos" && (
          <section className="content">
            <h2>Notre catalogue</h2>
            {loading && <p>Chargement...</p>}
            <div className="video-grid">
              {videos.map(video => (
                <article className="video-card" key={video.id}>
                  {video.thumbnail_url && (
                    <img src={video.thumbnail_url}
                      alt={video.title} />
                  )}
                  <h3>{video.title}</h3>
                  <p>{video.description}</p>
                  <a href={video.video_url}
                    target="_blank"
                    rel="noreferrer">Regarder</a>
                </article>
              ))}
              {!loading && videos.length === 0 &&
                <p>Aucune vidéo publiée pour le moment.</p>}
            </div>
          </section>
        )}

        {page === "Favoris" && (
          <section className="content">
            <h2>Mes favoris</h2>
            <p>Cette fonctionnalité sera bientôt disponible.</p>
          </section>
        )}

        {page === "Compte" && (
          <section className="content">
            {session ? (
              <>
                <h2>Mon compte</h2>
                <p>{session.user.email}</p>
                <button className="primary" onClick={logout}>
                  Déconnexion
                </button>
              </>
            ) : <Auth />}
          </section>
        )}
      </main>

      <footer>© 2026 GOOGLE-TV</footer>
    </div>
  );
}
