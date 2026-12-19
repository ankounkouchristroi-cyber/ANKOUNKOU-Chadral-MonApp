import { useState } from "react";
import { Link } from "react-router-dom";

export default function Catalogue({ articles, setArticles }) {
  const [afficherFormulaire, setAfficherFormulaire] = useState(false);

  const [form, setForm] = useState({
    nom: "",
    categorie: "Informatique",
    prix: "",
    description: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const nouvelArticle = {
      id: Date.now(),
      nom: form.nom,
      categorie: form.categorie,
      prix: Number(form.prix),
      description: form.description,
    };
    setArticles([...articles, nouvelArticle]);
    setForm({ nom: "", categorie: "Informatique", prix: "", description: "" });
    setAfficherFormulaire(false);
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-slate-900">Notre Catalogue</h1>
        <button
          onClick={() => setAfficherFormulaire(true)}
          className="bg-emerald-500 hover:bg-emerald-600 text-white text-sm font-medium px-4 py-2 rounded-md"
        >
          + Nouvel article
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {articles.map((article) => (
          <div
            key={article.id}
            className="bg-white p-4 rounded-xl shadow-sm border border-slate-200"
          >
            <p className="text-xs font-semibold text-emerald-600 uppercase mb-1">
              {article.categorie}
            </p>
            <h3 className="font-bold text-slate-900 mb-1">{article.nom}</h3>
            <p className="text-sm text-slate-500 mb-3">
              {article.prix.toLocaleString("fr-FR")} FCFA
            </p>
            <Link
              to={`/catalogue/${article.id}`}
              className="block w-full text-center bg-slate-900 hover:bg-slate-800 text-white text-sm py-2 rounded-md"
            >
              Voir les détails
            </Link>
          </div>
        ))}
      </div>

      {afficherFormulaire && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl shadow-lg w-full max-w-md p-6">
            <h2 className="text-lg font-bold mb-4">Ajouter un nouvel article</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">
                  Nom de l'article
                </label>
                <input
                  type="text"
                  name="nom"
                  value={form.nom}
                  onChange={handleChange}
                  placeholder="Ex: Souris"
                  required
                  className="w-full border border-slate-300 rounded-md px-3 py-2 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">
                  Catégorie
                </label>
                <select
                  name="categorie"
                  value={form.categorie}
                  onChange={handleChange}
                  className="w-full border border-slate-300 rounded-md px-3 py-2 text-sm bg-white"
                >
                  <option>Informatique</option>
                  <option>Périphériques</option>
                  <option>Accessoires</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">
                  Prix (en FCFA)
                </label>
                <input
                  type="number"
                  name="prix"
                  value={form.prix}
                  onChange={handleChange}
                  placeholder="Ex: 15000"
                  required
                  className="w-full border border-slate-300 rounded-md px-3 py-2 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">
                  Description
                </label>
                <textarea
                  name="description"
                  value={form.description}
                  onChange={handleChange}
                  placeholder="Caractéristiques principales..."
                  rows="3"
                  className="w-full border border-slate-300 rounded-md px-3 py-2 text-sm"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setAfficherFormulaire(false)}
                  className="text-sm text-slate-600 px-4 py-2 hover:bg-slate-100 rounded-md"
                >
                  Annuler
                </button>
                <button
                  type="submit"
                  className="bg-emerald-500 hover:bg-emerald-600 text-white text-sm font-medium px-4 py-2 rounded-md"
                >
                  Enregistrer l'article
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}