import { configureStore } from '@reduxjs/toolkit';
import pokemonReducer from '../features/pokemon/pokemonSlice';
import masterReducer from '../features/master/masterSlice';

export const store = configureStore({
  reducer: {
    pokemon: pokemonReducer,
        master: masterReducer

  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
