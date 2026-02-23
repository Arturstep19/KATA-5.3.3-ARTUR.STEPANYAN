import React from 'react';
import { describe, it, expect } from 'vitest'; 
import { render, screen } from '@testing-library/react';
import { Provider } from 'react-redux';
import { MantineProvider } from '@mantine/core';
import { configureStore } from '@reduxjs/toolkit';
import App from '../App';
import vacanciesReducer from '../store/slices/vacanciesSlice';
import '@testing-library/jest-dom';  

const createTestStore = () => configureStore({
  reducer: {
    vacancies: vacanciesReducer,
  },
});

const renderWithProviders = (component: React.ReactNode) => {
  const store = createTestStore();
  return render(
    <Provider store={store}>
      <MantineProvider>
        {component}
      </MantineProvider>
    </Provider>
  );
};

describe('App Component', () => {
  it('renders header and title', () => {
    renderWithProviders(<App />);
    
    expect(screen.getByText(/JobSearch/i)).toBeInTheDocument();
    expect(screen.getByText(/Список вакансий/i)).toBeInTheDocument();
  });

  it('renders filters section', () => {
    renderWithProviders(<App />);
    
    expect(screen.getByText(/Фильтры/i)).toBeInTheDocument();
    expect(screen.getByText(/Ключевые навыки/i)).toBeInTheDocument();
    expect(screen.getByText(/Город/i)).toBeInTheDocument();
  });
});