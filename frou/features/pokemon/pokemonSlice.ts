import api from '@/axios';
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

export const fetchPokemon = createAsyncThunk(
  'pokemon/fetch',
  async (name: string, { rejectWithValue }) => {
    try {
      const res = await api.get(`/master?name=${name}`);
      return res;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Error');
    }
  },
);

const pokemonSlice = createSlice({
  name: 'pokemon',
  initialState: {
    data: null,
    loading: false,
    error: null,
  },
  reducers: {
    clearState: (state) => {
  state.data = null;
  state.error = null;
  state.loading = false;
},
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchPokemon.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchPokemon.fulfilled, (state, action) => {
        state.loading = false;
        state.data = action.payload;
      })
      .addCase(fetchPokemon.rejected, (state, action: any) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});
export const { clearState } = pokemonSlice.actions;

export default pokemonSlice.reducer;
