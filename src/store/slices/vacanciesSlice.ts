import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
import { fetchVacancies } from '../../api/hhApi';
import type { Vacancy, SearchParams } from '../../types/vacancy';
export const getVacancies = createAsyncThunk(
  'vacancies/getVacancies',
  async (params: SearchParams) => {
    const response = await fetchVacancies(params);
    return response;
  }
);

interface VacanciesState {
  vacancies: Vacancy[];
  loading: boolean;
  error: string | null;
  totalPages: number;
  currentPage: number;
  searchParams: SearchParams;
  availableSkills: string[];
  cities: string[];
}

const initialState: VacanciesState = {
  vacancies: [],
  loading: false,
  error: null,
  totalPages: 0,
  currentPage: 0,
  searchParams: {
    skill_set: ['TypeScript', 'React', 'Redux'],
  },
  availableSkills: ['TypeScript', 'React', 'Redux', 'Redux Toolkit', 'Next.js'],
  cities: ['Все', 'Москва', 'Санкт-Петербург'],
};

const vacanciesSlice = createSlice({
  name: 'vacancies',
  initialState,
  reducers: {
    setSearchText: (state, action: PayloadAction<string>) => {
      state.searchParams.text = action.payload;
      state.currentPage = 0;
    },
    setCity: (state, action: PayloadAction<string>) => {
      if (action.payload === 'Все') {
        delete state.searchParams.area;
      } else {
        state.searchParams.area = action.payload;
      }
      state.currentPage = 0;
    },
    addSkill: (state, action: PayloadAction<string>) => {
      if (!state.searchParams.skill_set?.includes(action.payload)) {
        state.searchParams.skill_set = [...(state.searchParams.skill_set || []), action.payload];
      }
      state.currentPage = 0;
    },
    removeSkill: (state, action: PayloadAction<string>) => {
      state.searchParams.skill_set = state.searchParams.skill_set?.filter(
        skill => skill !== action.payload
      );
      state.currentPage = 0;
    },
    setPage: (state, action: PayloadAction<number>) => {
      state.currentPage = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(getVacancies.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getVacancies.fulfilled, (state, action) => {
        state.loading = false;
        state.vacancies = action.payload.items;
        state.totalPages = action.payload.pages;
      })
      .addCase(getVacancies.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Ошибка загрузки';
      });
  },
});

export const { setSearchText, setCity, addSkill, removeSkill, setPage } = vacanciesSlice.actions;
export default vacanciesSlice.reducer;