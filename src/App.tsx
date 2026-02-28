import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { MantineProvider } from '@mantine/core';
import { Provider } from 'react-redux';
import { store } from './store';
import { VacancyList } from './pages/VacancyList';
import { VacancyPage } from './pages/VacancyPage';
import { Header } from './components/Header/Header';

function App() {
  return (
    <Provider store={store}>
      <BrowserRouter>
        <MantineProvider>
          <Header />
          <Routes>
            <Route path="/" element={<VacancyList />} />
            <Route path="/vacancies/:id" element={<VacancyPage />} />
          </Routes>
        </MantineProvider>
      </BrowserRouter>
    </Provider>
  );
}

export default App;