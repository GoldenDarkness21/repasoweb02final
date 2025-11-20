import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

export interface Character {
  id: number;
  name: string;
  status: string;
  species: string;
  local?: boolean;
}

interface CharactersState {
  list: Character[];
}

const initialState: CharactersState = {
  list: [],
};

// Fetch inicial
export const fetchCharacters = createAsyncThunk(
  "characters/fetch",
  async () => {
    const res = await fetch("https://rickandmortyapi.com/api/character");
    const data = await res.json();
    return data.results.slice(0, 20);
  }
);

const charactersSlice = createSlice({
  name: "characters",
  initialState,
  reducers: {
    addCharacter: (state, action) => {
      state.list.push({
        ...action.payload,
        id: Date.now(),
        local: true,
      });
    },
    updateCharacter: (state, action) => {
      const index = state.list.findIndex((c) => c.id === action.payload.id);
      if (index !== -1) state.list[index] = action.payload;
    },
    deleteCharacter: (state, action) => {
      state.list = state.list.filter((c) => c.id !== action.payload);
    },
  },
  extraReducers: (builder) => {
    builder.addCase(fetchCharacters.fulfilled, (state, action) => {
      state.list = action.payload;
    });
  },
});

export const { addCharacter, updateCharacter, deleteCharacter } =
  charactersSlice.actions;

export default charactersSlice.reducer;
