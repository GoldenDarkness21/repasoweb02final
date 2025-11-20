import { useDispatch, useSelector } from "react-redux";
import { addCharacter } from "../store/characterSlice";
import type { AppDispatch, RootState } from "../store";
import CharacterForm from "../components/CharacterForm";
import { Navigate } from "react-router-dom";

export default function Create() {
  const userType = useSelector((s: RootState) => s.user.userType);
  const dispatch = useDispatch<AppDispatch>();

  if (userType === "user") return <Navigate to="/" />;

  return (
    <div>
      <h1>Crear personaje</h1>
      <CharacterForm
        onSubmit={(data) => {
          dispatch(addCharacter(data));
        }}
      />
    </div>
  );
}
