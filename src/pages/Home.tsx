import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import type { RootState, AppDispatch } from "../store";
import { fetchCharacters, deleteCharacter } from "../store/characterSlice";
import { Link } from "react-router-dom";
import { toggleUserType } from "../store/userSlice";

export default function Home() {
  const dispatch = useDispatch<AppDispatch>();
  const characters = useSelector((s: RootState) => s.characters.list);
  const userType = useSelector((s: RootState) => s.user.userType);
  const [search, setSearch] = useState("");

  useEffect(() => {
    dispatch(fetchCharacters());
  }, [dispatch]);

  const filtered = characters.filter((c) =>
    c.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <h1>Personajes</h1>

      <button onClick={() => dispatch(toggleUserType())}>
        Cambiar a {userType === "admin" ? "user" : "admin"}
      </button>
      <p>Usuario actual: {userType}</p>

      {userType === "admin" && <Link to="/create">Crear personaje</Link>}

      <br /><br />

      <input
        placeholder="Buscar..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <ul>
        {filtered.map((char) => (
          <li key={char.id}>
            {char.name} - {char.status} - {char.species}{" "}
            {userType === "admin" && (
              <>
                <Link to={`/edit/${char.id}`}>Editar</Link>
                <button onClick={() => dispatch(deleteCharacter(char.id))}>
                  Eliminar
                </button>
              </>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
