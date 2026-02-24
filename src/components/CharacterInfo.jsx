import { useState, useEffect } from "react";
import "../App.css";
import "../index.css";
import Button from "./Button";
import Card from "./Card";

function CharacterInfo() {
  const [name, setName] = useState("");
  const [status, setStatus] = useState("");
  const [image, setImage] = useState("");
  const [isDead, setIsDead] = useState(false);
  const [characterId, setCharacterId] = useState(1);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchCharacter(1);
  }, []);

  const fetchCharacter = async (id) => {
    try {
      setError("");

      const response = await fetch(
        `https://rickandmortyapi.com/api/character/${id}`
      );

      if (!response.ok) {
        throw new Error("Character not found");
      }

      const data = await response.json();

      setName(data.name);
      setStatus(data.status);
      setImage(data.image);
      setIsDead(data.status === "Dead");

    } catch (err) {
      // Fallback Rick image + error state
      setName("Rick Sanchez");
      setStatus("Error");
      setImage("https://rickandmortyapi.com/api/character/avatar/1.jpeg");
      setIsDead(false);

      const rickResponses = [
        "You think this is the Citadel database?",
        "There aren't that many characters in this dimension, genius.",
        "Morty... that's not even canon.",
        "Try a real ID before I portal out of here.",
        "W-w-what are you doing? That character doesn't exist."
      ];

      const randomLine =
        rickResponses[Math.floor(Math.random() * rickResponses.length)];

      setError(randomLine);
    }
  };

  return (
    <Card isDead={isDead}>
      <img src={image} alt={name} />
      <h2>{name}</h2>
      <p>Status: {status}</p>

      <input
        type="number"
        value={characterId}
        onChange={(e) => setCharacterId(e.target.value)}
      />

      <Button
        text="Fetch Character"
        onClick={() => fetchCharacter(characterId)}
      />

      <Button
        text="Toggle Status"
        onClick={() => {
          const newStatus = isDead ? "Alive" : "Dead";
          setStatus(newStatus);
          setIsDead(!isDead);
        }}
      />

      {error && <p className="error">{error}</p>}
    </Card>
  );
}

export default CharacterInfo;
