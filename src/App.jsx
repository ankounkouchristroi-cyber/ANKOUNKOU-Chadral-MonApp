import React, { useState, useEffect } from "react";
import { BrowserRouter, Link, Routes, Route } from "react-router-dom";
import Accueil from "./page/Accueil";
import Catalogue from "./page/Catalogue";
import DetailArticle from "./page/DetailArticle";
import Contact from "./page/Contact";

const articlesParDefaut = [
  {
    id: 1,
    nom: "Ordinateur Portable Pro 14",
    categorie: "Informatique",
    prix: 450000,
    description: "Processeur rapide, 16 Go de RAM et SSD 512 Go, idéal pour le développement.",
  },
  {
    id: 2,
    nom: "Écran IPS 27 pouces",
    categorie: "Périphériques",
    prix: 135000,
    description: "Écran 4K avec dalle IPS, parfait pour le design et le montage vidéo.",
  },
  {
    id: 3,
    nom: "Clavier Mécanique Sans Fil",
    categorie: "Accessoires",
    prix: 45000,
    description: "Switches marron, rétroéclairage RGB et connexion Bluetooth.",
  },
];

export default function App() {
  const [articles, setArticles] = useState(() => {
    const sauvegarde = localStorage.getItem("articles");
    return sauvegarde ? JSON.parse(sauvegarde) : articlesParDefaut;
  });

  useEffect(() => {
    localStorage.setItem("articles", JSON.stringify(articles));
  }, [articles]);

  return (
    <BrowserRouter>
      <div className="min-h-screen bg-slate-50 text-slate-800">
        <nav className="bg-slate-900 text-white shadow-md">
          <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
            <Link to="/" className="font-bold text-emerald-400">
              MonApp
            </Link>
            <div className="flex gap-6 text-sm">
              <Link to="/">Accueil</Link>
              <Link to="/catalogue">Catalogue</Link>
              <Link to="/contact">Contact</Link>
            </div>
          </div>
        </nav>

        <main className="max-w-6xl mx-auto px-4 py-10">
          <Routes>
            <Route path="/" element={<Accueil articles={articles} />} />
            <Route
              path="/catalogue"
              element={<Catalogue articles={articles} setArticles={setArticles} />}
            />
            <Route path="/catalogue/:id" element={<DetailArticle articles={articles} />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}