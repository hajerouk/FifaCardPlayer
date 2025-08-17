import React from "react";
import { Card } from "react-bootstrap";

// Composant Player qui affiche les informations d'un joueur dans une carte Bootstrap
function Player({ name, team, nationality, jerseyNumber, age, image }) {
  return (
    <Card className="player-card" style={{ width: '18rem', margin: '1rem' }}>
      
      {/* Conteneur autour de l'image avec un style personnalisé  */}
      <div className="player-img-wrapper">
        {/* Image du joueur */}
        <Card.Img variant="top" src={image} alt={name} className="player-img" />
      </div>

      {/* Corps de la carte avec les détails du joueur */}
      <Card.Body className="card-body-custom">
        {/* Nom du joueur en titre */}
        <Card.Title>{name}</Card.Title>

        {/* Autres informations affichées en texte */}
        <Card.Text>
          <strong>Team:</strong> {team} <br />
          <strong>Nationality:</strong> {nationality} <br />
          <strong>Jersey Number:</strong> {jerseyNumber} <br />
          <strong>Age:</strong> {age}
        </Card.Text>
      </Card.Body>
    </Card>
  );
}

// Valeurs par défaut au cas où certaines props ne seraient pas fournies
Player.defaultProps = {
  name: "Unknown Player",
  team: "Unknown Team",
  nationality: "Unknown Nationality",
  jerseyNumber: 0,
  age: "N/A",
  image: "https://via.placeholder.com/150"
};

export default Player;
