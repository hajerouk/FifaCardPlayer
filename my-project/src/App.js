// Import du fichier CSS global pour le style
import './App.css';

// Import de React
import React from "react";

// Import du composant PlayersList qui affiche la liste des joueurs
import PlayersList from "./PlayersList";

// Import du CSS Bootstrap pour le style des composants Bootstrap
import 'bootstrap/dist/css/bootstrap.min.css';

function App() {
  return (
    <div className="App">
      {/* Titre principal centré */}
      <h1 style={{ textAlign: "center", margin: "20px 0" }}>FIFA Players</h1>

      {/* Affichage de la liste des joueurs */}
      <PlayersList />
    </div>
  );
}

export default App;
