import { useState } from "react";
import axios from "axios";
import { Package, Clock, ShieldCheck, Mail, CheckCircle2 } from "lucide-react";

const BACKEND_URL = "https://projetethanscape.onrender.com";

const boxes = [
  {
    title: "La Malle du Docteur Rauch",
    badge: "À venir — début 2027",
    description:
      "Une escape box clé en main à jouer en autonomie, chez vous ou dans votre lieu d'événement. Énigmes et surprises à ouvrir en équipe, sans animateur.",
    price: "69 € la soirée pour les 5 premières locations, puis 89 €",
    details: "Caution 200 € — dépôt en fin de journée, récupération le lendemain.",
  },
  {
    title: "Escape Box Apéro",
    badge: "À venir — en fabrication",
    description:
      "Une malle escape game d'environ 1 heure dont les compartiments s'ouvrent au fil des énigmes, avec de vrais produits d'apéritif à découvrir et à déguster en équipe.",
    price: "99 € la soirée pour les 5 premières locations, puis 129 €",
    details:
      "6 personnes maximum, avec ou sans alcool au même prix. Caution 200 € — dépôt à 18h, récupération le lendemain à 10h.",
  },
];

const EscapeBoxPage = () => {
  const [emails, setEmails] = useState({});
  const [sent, setSent] = useState({});
  const [error, setError] = useState({});

  const handleNotify = async (boxTitle) => {
    const email = (emails[boxTitle] || "").trim();
    if (!email) { setError({ ...error, [boxTitle]: "Entre ton adresse e-mail." }); return; }
    try {
      await axios.post(`${BACKEND_URL}/api/contact`, {
        name: "Liste d'attente Escape Box",
        email,
        subject: `Être prévenu du lancement : ${boxTitle}`,
        message: `Je souhaite être prévenu(e) par e-mail du lancement de ${boxTitle}. Mon adresse : ${email}`,
      });
      setSent({ ...sent, [boxTitle]: true });
      setError({ ...error, [boxTitle]: "" });
    } catch (e) {
      setError({ ...error, [boxTitle]: "L'envoi a échoué, réessaie dans un instant." });
    }
  };

  return (
    <div data-testid="escape-box-page" className="min-h-screen pt-24 pb-16">
      <section className="py-12 bg-gradient-to-b from-slate-900 to-slate-950">
        <div className="max-w-7xl mx-auto px-6">
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-4 font-['Playfair_Display'] text-center">
            Nos Escape<br /><span className="text-amber-400">Box</span>
          </h1>
          <p className="text-slate-400 text-center max-w-2xl mx-auto">
            Nos malles escape game à louer pour une soirée, à jouer en
            autonomie où vous voulez. Deux nouveautés arrivent !
          </p>
        </div>
      </section>

      <section className="py-12">
        <div className="max-w-5xl mx-auto px-6 grid md:grid-cols-2 gap-8">
          {boxes.map((box) => (
            <div
              key={box.title}
              className="p-8 rounded-2xl bg-slate-900/50 border border-slate-800 hover:border-amber-400/40 transition-all flex flex-col"
            >
              <span className="inline-flex items-center gap-2 self-start px-3 py-1 rounded-full bg-amber-400/10 text-amber-400 text-xs font-semibold mb-5">
                <Clock size={14} /> {box.badge}
              </span>
              <div className="w-14 h-14 rounded-xl bg-amber-400/10 flex items-center justify-center text-amber-400 mb-5">
                <Package size={28} />
              </div>
              <h2 className="text-2xl font-bold text-white mb-3 font-['Playfair_Display']">
                {box.title}
              </h2>
              <p className="text-slate-400 text-sm leading-relaxed mb-5">
                {box.description}
              </p>
              <p className="text-amber-400 font-semibold mb-2">{box.price}</p>
              <p className="text-slate-500 text-sm flex items-start gap-2 mb-6">
                <ShieldCheck size={16} className="mt-0.5 shrink-0" />
                {box.details}
              </p>
              {sent[box.title] ? (
                <p className="mt-auto flex items-center gap-2 text-emerald-400 font-semibold">
                  <CheckCircle2 size={20} /> C'est noté ! Tu recevras un e-mail au lancement.
                </p>
              ) : (
                <div className="mt-auto">
                  <div className="flex flex-col sm:flex-row gap-2">
                    <input
                      type="email"
                      placeholder="Ton adresse e-mail"
                      value={emails[box.title] || ""}
                      onChange={(e) => setEmails({ ...emails, [box.title]: e.target.value })}
                      className="flex-1 px-4 py-3 rounded-full bg-slate-900/70 border border-slate-700 text-white placeholder-slate-500 focus:outline-none focus:border-amber-400"
                    />
                    <button
                      onClick={() => handleNotify(box.title)}
                      className="inline-flex justify-center items-center gap-2 bg-amber-400 text-slate-900 px-5 py-3 rounded-full font-semibold hover:bg-amber-300 transition-all whitespace-nowrap"
                    >
                      <Mail size={18} /> Être prévenu
                    </button>
                  </div>
                  {error[box.title] && <p className="text-red-400 text-sm mt-2">{error[box.title]}</p>}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default EscapeBoxPage;
