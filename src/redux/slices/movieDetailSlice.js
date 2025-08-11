
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

const API_KEY = import.meta.env.VITE_TMDB_API_KEY;
const BASE_URL = 'https://api.themoviedb.org/3';

// Async thunk untuk mengambil detail film
export const fetchMovieDetails = createAsyncThunk(
    'movieDetails/fetchMovieDetails',
    async (movieId, { rejectWithValue }) => {
        try {
            const response = await axios.get(
                `${BASE_URL}/Movie/${movieId}?api_key=${API_KEY}`
            );
            return response.data;
        } catch (error) {
            return rejectWithValue(error.response?.data || error.message);
        }
    }
);

// Async thunk untuk mengambil jadwal tayang (mock data)
export const fetchShowtimes = createAsyncThunk(
    'movieDetails/fetchShowtimes',
    async (_, { rejectWithValue }) => {
        try {
            // Ini adalah mock data, bisa diganti dengan API sebenarnya
            const mockShowtimes = {
                dates: ['2023-11-01', '2023-11-02', '2023-11-03'],
                times: ['10:00', '13:00', '16:00', '19:00'],
                locations: [
                    { id: 1, name: 'CGV Plaza Indonesia', address: 'Jl. MH Thamrin No. 28-30' },
                    { id: 2, name: 'XXI Taman Anggrek', address: 'Jl. Letjen S. Parman No. 21' },
                    { id: 3, name: 'Cinépolis Lippo Mall Puri', address: 'Jl. Puri Indah Raya No. 1' }
                ],
                cinemas: [
                    { id: 1, name: 'CGV', logo: 'cgv-logo' },
                    { id: 2, name: 'XXI', logo: 'xxi-logo' },
                    { id: 3, name: 'Cinépolis', logo: 'cinepolis-logo' }
                ]
            };
            return mockShowtimes;
        } catch (error) {
            return rejectWithValue(error.message);
        }
    }
);

const movieDetailSlice = createSlice({
    name: 'movieDetails',
    initialState: {
        movie: null,
        showtimes: null,
        selectedDate: null,
        selectedTime: null,
        selectedLocation: null,
        selectedCinema: null,
        loading: false,
        error: null
    },
    reducers: {
        // Reducer untuk memilih tanggal
        selectDate: (state, action) => {
            state.selectedDate = action.payload;
        },
        // Reducer untuk memilih waktu
        selectTime: (state, action) => {
            state.selectedTime = action.payload;
        },
        // Reducer untuk memilih lokasi
        selectLocation: (state, action) => {
            state.selectedLocation = action.payload;
        },
        // Reducer untuk memilih bioskop
        selectCinema: (state, action) => {
            state.selectedCinema = action.payload;
        },
        // Reducer untuk reset pilihan
        resetSelection: (state) => {
            state.selectedDate = null;
            state.selectedTime = null;
            state.selectedLocation = null;
            state.selectedCinema = null;
        }
    },
    extraReducers: (builder) => {
        builder
            // Fetch movie details
            .addCase(fetchMovieDetails.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(fetchMovieDetails.fulfilled, (state, action) => {
                state.loading = false;
                state.movie = action.payload;
            })
            .addCase(fetchMovieDetails.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            })

            // Fetch showtimes
            .addCase(fetchShowtimes.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(fetchShowtimes.fulfilled, (state, action) => {
                state.loading = false;
                state.showtimes = action.payload;
                // Set default selections
                state.selectedDate = action.payload.dates[0];
                state.selectedTime = action.payload.times[0];
                state.selectedLocation = action.payload.locations[0];
                state.selectedCinema = action.payload.cinemas[0];
            })
            .addCase(fetchShowtimes.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            });
    }
});

// Export actions
export const {
    selectDate,
    selectTime,
    selectLocation,
    selectCinema,
    resetSelection
} = movieDetailSlice.actions;

// Export reducer
export default movieDetailSlice.reducer;