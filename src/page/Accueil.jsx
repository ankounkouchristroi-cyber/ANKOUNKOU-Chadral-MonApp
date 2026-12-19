export default function Accueil({ articles }) {
  return (
    <div className="bg-white p-8 rounded-xl shadow-sm border border-slate-200">
      <h1 className="text-3xl font-bold text-slate-900 mb-3">
        Bienvenue sur MonApp
      </h1>
      <p className="text-slate-600 mb-6 max-w-2xl">
        Utilisez la barre de navigation ci-dessus pour explorer notre catalogue de{" "}
        <span className="font-semibold">{articles.length} articles</span>.
      </p>
    </div>
  );
}