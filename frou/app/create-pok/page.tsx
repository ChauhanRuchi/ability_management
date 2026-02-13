'use client';

import {
  useFormik,
  FormikProvider,
  FieldArray,
} from 'formik';
import { useDispatch, useSelector } from 'react-redux';
import {
  createPokemon,
  resetState,
  uploadImage,
} from '@/features/master/masterSlice';
import { RootState, AppDispatch } from '@/store/store';
import {
  TextField,
  Button,
  Paper,
  Typography,
  Divider,
  IconButton,
} from '@mui/material';
import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import DeleteIcon from '@mui/icons-material/Delete';
import AddIcon from '@mui/icons-material/Add';

export default function CreatePokemonPage() {
  const dispatch = useDispatch<AppDispatch>();
  const router = useRouter();

  const { loading, uploadLoading, success, error, imagePath } =
    useSelector((state: RootState) => state.master);

  const formik = useFormik({
    initialValues: {
      name: '',
      image: '',
      status: '1',
      abilities: [
        {
          ability: '',
          type: '',
          damage: 0,
          status: '1',
        },
      ],
    },

    onSubmit: (values) => {
      const payload = {
        ...values,
        abilities: values.abilities.map((a) => ({
          ...a,
          damage: Number(a.damage),
          status: String(a.status),
        })),
      };

      dispatch(createPokemon(payload));
    },
  });

  useEffect(() => {
    if (imagePath) {
      formik.setFieldValue('image', imagePath);
    }
  }, [imagePath]);

  useEffect(() => {
    if (success) {
      dispatch(resetState());
      formik.resetForm();
      router.push('/');
    }
  }, [success]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex justify-center items-center p-6">
      <Paper
        elevation={6}
        className="w-full max-w-4xl p-8 rounded-3xl shadow-2xl"
      >
        <Typography variant="h4" fontWeight="bold" gutterBottom>
          Create Pokemon
        </Typography>

        <Divider className="mb-6" />

        <FormikProvider value={formik}>
          <form onSubmit={formik.handleSubmit} className="space-y-6">

            <TextField
              fullWidth
              name="name"
              label="Pokemon Name"
              variant="outlined"
              onChange={formik.handleChange}
              value={formik.values.name}
            />

            <div className="space-y-2">
              <Typography variant="subtitle1">
                Upload Image
              </Typography>

              <input
                type="file"
                accept="image/*"
                className="border p-2 rounded w-full bg-white"
                onChange={(e: any) => {
                  const file = e.target.files[0];
                  if (file) {
                    dispatch(uploadImage(file));
                  }
                }}
              />

              {uploadLoading && (
                <p className="text-blue-500 text-sm">
                  Uploading image...
                </p>
              )}

              {imagePath && (
                <img
                  src={imagePath}
                  alt="Preview"
                  className="h-32 rounded-lg border mt-2"
                />
              )}
            </div>

            <Divider />

            <Typography variant="h6" fontWeight="bold">
              Abilities
            </Typography>

            <FieldArray name="abilities">
              {(arrayHelpers) => (
                <div className="space-y-6">
                  {formik.values.abilities.map((_, index) => (
                    <Paper
                      key={index}
                      elevation={3}
                      className="p-5 rounded-xl space-y-4 bg-gray-50"
                    >
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">

                        <TextField
                          fullWidth
                          label="Ability"
                          name={`abilities[${index}].ability`}
                          onChange={formik.handleChange}
                          value={formik.values.abilities[index].ability}
                        />

                        <TextField
                          fullWidth
                          label="Type"
                          name={`abilities[${index}].type`}
                          onChange={formik.handleChange}
                          value={formik.values.abilities[index].type}
                        />

                        <TextField
                          type="number"
                          fullWidth
                          label="Damage"
                          name={`abilities[${index}].damage`}
                          onChange={(e) =>
                            formik.setFieldValue(
                              `abilities[${index}].damage`,
                              Number(e.target.value)
                            )
                          }
                          value={formik.values.abilities[index].damage}
                        />
                      </div>

                      <div className="flex justify-end">
                        <IconButton
                          color="error"
                          onClick={() => arrayHelpers.remove(index)}
                        >
                          <DeleteIcon />
                        </IconButton>
                      </div>
                    </Paper>
                  ))}

                  <Button
                    variant="outlined"
                    startIcon={<AddIcon />}
                    onClick={() =>
                      arrayHelpers.push({
                        ability: '',
                        type: '',
                        damage: 0,
                        status: '1',
                      })
                    }
                  >
                    Add Ability
                  </Button>
                </div>
              )}
            </FieldArray>

            <Button
              variant="contained"
              size="large"
              type="submit"
              disabled={loading || uploadLoading}
              fullWidth
              className="mt-4"
            >
              {loading ? 'Creating...' : 'Create Pokemon'}
            </Button>

            {error && (
              <p className="text-red-500 text-center">
                {error}
              </p>
            )}
          </form>
        </FormikProvider>
      </Paper>
    </div>
  );
}
