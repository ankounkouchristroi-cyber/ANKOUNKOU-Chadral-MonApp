import { Link, useParams } from "react-router-dom";

export default function DetailArticle({ articles }) {
  const { id } = useParams();
  const article = articles.find((a) => a.id === Number(id));

  if (!article) {
    return (
      <div className="bg-white p-8 rounded-xl shadow-sm border border-slate-200">
        <p className="text-slate-600">Article introuvable.</p>
        <Link to="/catalogue" className="text-emerald-600 text-sm mt-4 block">
          ← Retour au catalogue
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 max-w-xl">
      <p className="text-xs font-semibold text-emerald-600 uppercase mb-1">
        {article.categorie}
      </p>
      <h1 className="text-2xl font-bold text-slate-900 mb-2">{article.nom}</h1>
      <p className="text-emerald-600 font-semibold mb-4">
        {article.prix.toLocaleString("fr-FR")} FCFA
      </p>
      <p className="text-slate-600 text-sm mb-6">{article.description}</p>
      <Link to="/catalogue" className="text-sm text-slate-700 hover:underline">
        ← Retour au catalogue
      </Link>
    </div>
  );
}