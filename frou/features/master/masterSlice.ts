import api from '@/axios';
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';


interface MasterState {
  loading: boolean;
  uploadLoading: boolean;
  success: boolean;
  error: string | null;
  imagePath: string | null;
}

const initialState: MasterState = {
  loading: false,
  uploadLoading: false,
  success: false,
  error: null,
  imagePath: null,
};

export const createPokemon = createAsyncThunk(
  'master/createPokemon',
  async (payload: any, { rejectWithValue }) => {
    try {
      const response = await api.post("/master", payload);
      return response.data;
    } catch (error: any) {
      return rejectWithValue(
        error.response?.data?.message || 'Failed to create pokemon'
      );
    }
  }
);

export const uploadImage = createAsyncThunk(
  'master/uploadImage',
  async (file: File, { rejectWithValue }) => {
    try {
      const formData = new FormData();
      formData.append('file', file);

      const response = await api.post(
        `/master/image`,
        formData,
        {
          headers: { 'Content-Type': 'multipart/form-data' },
        }
      );
      console.log("Gggg",response)
      return response.imageUrl;
    } catch (error: any) {
      return rejectWithValue('Image upload fail');
    }
  }
);

const masterSlice = createSlice({
  name: 'master',
  initialState,
  reducers: {
    resetState: (state) => {
      state.loading = false;
      state.success = false;
      state.error = null;
      state.imagePath = null;
    },
  },
  extraReducers: (builder) => {
    builder

      .addCase(createPokemon.pending, (state) => {
        state.loading = true;
        state.success = false;
        state.error = null;
      })
      .addCase(createPokemon.fulfilled, (state) => {
        state.loading = false;
        state.success = true;
      })
      .addCase(createPokemon.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })

      .addCase(uploadImage.pending, (state) => {
        state.uploadLoading = true;
        state.error = null;
      })
      .addCase(uploadImage.fulfilled, (state, action) => {
        state.uploadLoading = false;
        state.imagePath = action.payload;
      })
      .addCase(uploadImage.rejected, (state, action) => {
        state.uploadLoading = false;
        state.error = action.payload as string;
      });
  },
});

export const { resetState } = masterSlice.actions;
export default masterSlice.reducer;
