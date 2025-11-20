import { useParams, Navigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import type { RootState, AppDispatch } from "../store";
import CharacterForm from "../components/CharacterForm";
import { updateCharacter } from "../store/characterSlice";

export default function Edit() {
  const { id } = useParams();
  const dispatch = useDispatch<AppDispatch>();
  const userType = useSelector((s: RootState) => s.user.userType);

  if (userType === "user") return <Navigate to="/" />;

  const character = useSelector((s: RootState) =>
    s.characters.list.find((c) => c.id === Number(id))
  );

  if (!character) return <div>No existe</div>;

  return (
    <div>
      <h1>Editar</h1>
      <CharacterForm
        initial={character}
        onSubmit={(data) =>
          dispatch(updateCharacter({ ...data, id: character.id }))
        }
      />
    </div>
  );
}
