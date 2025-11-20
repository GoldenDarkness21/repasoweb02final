import { useState, useEffect } from "react";
import type { Character } from "../store/characterSlice";

interface Props {
  initial?: Character;
  onSubmit: (data: Omit<Character, "id">) => void;
}

export default function CharacterForm({ initial, onSubmit }: Props) {
  const [name, setName] = useState("");
  const [status, setStatus] = useState("");
  const [species, setSpecies] = useState("");

  useEffect(() => {
    if (initial) {
      setName(initial.name);
      setStatus(initial.status);
      setSpecies(initial.species);
    }
  }, [initial]);

  return (
    <div>
      <input
        placeholder="Nombre"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <input
        placeholder="Status"
        value={status}
        onChange={(e) => setStatus(e.target.value)}
      />
      <input
        placeholder="Species"
        value={species}
        onChange={(e) => setSpecies(e.target.value)}
      />

      <button
        onClick={() => onSubmit({ name, status, species })}
      >
        Guardar
      </button>
    </div>
  );
}
