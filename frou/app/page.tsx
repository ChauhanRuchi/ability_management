'use client';

import { useFormik } from 'formik';
import { useDispatch, useSelector } from 'react-redux';
import { clearState, fetchPokemon } from '@/features/pokemon/pokemonSlice';
import { RootState } from '@/store/store';
import { TextField, Button, Paper } from '@mui/material';
import * as Yup from 'yup';

import Loader from '@/components/Loader';
import PokemonCard from '@/components/PokemonCard';
import EmptyState from '@/components/Empty';
import ErrorState from '@/components/Error';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

export default function Home() {
  const dispatch: any = useDispatch();

  const { data, loading, error } = useSelector(
    (state: RootState) => state.pokemon,
  );

  const pokemonSchema = Yup.object({
    name: Yup.string()
      .required('Pokemon name is required')
      .min(3, 'Minimum 3 characters'),
  });

  const formik = useFormik({
    initialValues: { name: '' },
    validationSchema: pokemonSchema,
    onSubmit: (values) => {
      dispatch(fetchPokemon(values.name));
    },
  });

  const handleRetry = () => {
    if (formik.values.name) {
      formik.resetForm()
      dispatch(clearState())
    }
  };
const router = useRouter();



  return (
    <div className="min-h-screen bg-gray-100 flex justify-center items-center p-6">
      <Paper className="w-full max-w-3xl p-6 rounded-2xl shadow-xl">

        <h1 className="text-3xl font-bold mb-6 text-center">
          Aureate React Assignment Mockup
        </h1>

        <form onSubmit={formik.handleSubmit} className="flex gap-4 mb-6">
          <TextField
            fullWidth
            name="name"
            placeholder="Which pokemon?"
            value={formik.values.name}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            error={formik.touched.name && !!formik.errors.name}
            helperText={
              formik.touched.name && formik.errors.name
            }
          />

          <Button
            variant="contained"
            type="submit"
            disabled={loading}
          >
            Fetch!
          </Button>
        </form>

        {!loading && !data && !error && <EmptyState />}

        {loading && <Loader />}

        {error && (
          <ErrorState
            message={error}
            onRetry={handleRetry}
          />
        )}

        {data && !loading && !error&&(
          <PokemonCard
            name={data[0]?.name}
            image={data[0]?.image}
            abilities={data}
          />
        )}

      </Paper>
    </div>
  );
}
