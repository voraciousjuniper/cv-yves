import React from "react";
import { motion } from "framer-motion";
import photoProfil from "./assets/profil.png";

export default function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-gray-100 text-gray-800 font-[Poppins] flex justify-center py-10">
      <div className="w-full max-w-6xl bg-white rounded-2xl shadow-2xl overflow-hidden flex">
        
        {/* --- Barre latérale gauche --- */}
        <div className="w-1/3 bg-blue-700 text-white p-8 flex flex-col items-center">
          <img
            src={photoProfil}
            alt="Photo de profil"
            className="w-40 h-40 rounded-full border-4 border-white shadow-lg mb-6 object-cover hover:scale-105 transition-transform duration-300"
          />
          <h1 className="text-2xl font-bold text-center mb-1">
            KOUA KADJO YVES MARCEL AYMARD
          </h1>
          <p className="text-sm text-blue-100 text-center mb-8">
            Étudiant en Réseaux & Télécoms
          </p>

          <div className="w-full text-sm space-y-2 mb-10">
            <p>📍 Port-Bouet, Abidjan</p>
            <p>📞 07 89 80 85 89</p>
            <p>✉️ kouakadjoyvesmarcelaymard@outlook.com</p>
            <p>🌍 Ivoirien</p>
          </div>

          <h2 className="text-lg font-semibold border-b border-blue-400 pb-1 mb-3 w-full">
            Compétences
          </h2>
          <ul className="text-sm space-y-2">
            <li>💻 Diagnostic & dépannage</li>
            <li>🛡️ Sécurité informatique</li>
            <li>📡 Réseaux & télécoms</li>
            <li>🔧 Maintenance systèmes</li>
            <li>🧰 Outils & équipements IT</li>
          </ul>

          <h2 className="text-lg font-semibold border-b border-blue-400 pb-1 mt-8 mb-3 w-full">
            Langues
          </h2>
          <ul className="text-sm space-y-1">
            <li>🇫🇷 Français : lu, parlé, écrit</li>
            <li>🇬🇧 Anglais : lu, parlé, écrit</li>
            <li>🇪🇸 Espagnol : lu, écrit</li>
          </ul>
        </div>

        {/* --- Contenu principal --- */}
        <div className="w-2/3 p-10">
          <motion.section initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="mb-8">
            <h2 className="text-2xl font-semibold text-blue-700 mb-3">Profil</h2>
            <p className="text-gray-700 leading-relaxed">
              Étudiant en Licence professionnelle Réseaux et Télécoms, motivé par
              les métiers de l’informatique et des télécommunications. Sérieux,
              rigoureux et orienté résultats, je souhaite mettre mes compétences
              techniques et humaines au service d’une entreprise innovante.
            </p>
          </motion.section>

          <motion.section initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="mb-8">
            <h2 className="text-2xl font-semibold text-blue-700 mb-3">Expériences professionnelles</h2>
            <div className="space-y-5">
              <div>
                <h3 className="font-bold text-lg">Assistant IT – Orange Côte d’Ivoire</h3>
                <p className="text-sm text-gray-500">Mai 2024 – Juil. 2024</p>
                <p className="text-gray-700 mt-1">Assistance technique, maintenance des équipements et support aux utilisateurs.</p>
              </div>
              <div>
                <h3 className="font-bold text-lg">Stagiaire – Groupe Les Chérubins SA</h3>
                <p className="text-sm text-gray-500">Oct. 2023 – Déc. 2023</p>
                <p className="text-gray-700 mt-1">Participation à la maintenance réseau et à l’installation des logiciels métiers.</p>
              </div>
              <div>
                <h3 className="font-bold text-lg">Assistant Électricien – Georges & Frères SA</h3>
                <p className="text-sm text-gray-500">Mai 2019 – Janv. 2020</p>
                <p className="text-gray-700 mt-1">Aide à l’installation de systèmes électriques et informatiques.</p>
              </div>
            </div>
          </motion.section>

          <motion.section initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <h2 className="text-2xl font-semibold text-blue-700 mb-3">Formations</h2>
            <ul className="space-y-2 text-gray-700">
              <li>🎓 <b>Licence Pro Réseaux & Télécoms</b> – ISTEMA Plateau (2023–2024)</li>
              <li>🎓 <b>BTS Systèmes Électroniques & Informatiques</b> – ISTCJF Bonoua (2022–2023)</li>
              <li>🎓 <b>Baccalauréat Série D</b> – Collège Moderne Descartes (2015)</li>
            </ul>
          </motion.section>

          <div className="text-center mt-10">
            <button onClick={() => window.print()} className="px-6 py-3 bg-blue-700 text-white rounded-full font-semibold shadow-md hover:bg-blue-800 transition-all duration-300">
              🖨️ Imprimer / Exporter en PDF
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
